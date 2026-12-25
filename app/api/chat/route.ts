import { GoogleGenerativeAI, GoogleGenerativeAIResponseError } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { systemInstruction } from "../../data/assistant";
import { MAX_MESSAGE_LENGTH, UNAVAILABLE_MESSAGE } from "../../data/chatLimits";
import { isRateLimited } from "./rateLimit";
import { isOurs, readChatRequest, signExchange } from "./request";

// Each model gets one attempt, in this order, so a visitor waits about 14 seconds
// at most. The second one is Google's fastest and has its own rate limit.
const MODELS = [
  { model: "gemini-3.6-flash", timeout: 8_000 },
  { model: "gemini-3.5-flash-lite", timeout: 6_000 },
];

// Above the two timeouts together, so the visitor gets our message and not a 504.
export const maxDuration = 20;

const generationConfig = {
  // Thinking counts too, so this leaves room for it above a short answer.
  maxOutputTokens: 8192,
  // The answers are in the instructions, so more thinking only makes them slower.
  thinkingConfig: { thinkingLevel: "LOW" },
};

function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

function errorResponse(error: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ error }, { status, headers });
}

// Busy, over quota, too slow or empty: the other model may still answer. A bad
// key fails there too, and a question that Google blocked stays blocked.
function isWorthAnotherTry(error: unknown): boolean {
  const status = (error as { status?: number }).status ?? 0;
  return !(error instanceof GoogleGenerativeAIResponseError) && ![400, 401, 403].includes(status);
}

export async function POST(req: Request) {
  // Browsers only let another website send JSON here if we allow it, and we don't.
  if (!req.headers.get("content-type")?.startsWith("application/json")) {
    return errorResponse("Please send the question as JSON.", 415);
  }

  const chat = await readChatRequest(req);
  if (!chat) {
    return errorResponse(`Please send a question of at most ${MAX_MESSAGE_LENGTH} characters.`, 400);
  }

  if (isRateLimited(getClientIp(req))) {
    return errorResponse(
      "That's a lot of questions at once. Please wait a minute and try again.",
      429,
      { "Retry-After": "60" }
    );
  }

  // Only text goes in, and only answers that this server gave.
  const apiKey = process.env.GEMINI_API_KEY!;
  const { message, history } = chat;
  const contents = history
    .filter((exchange) => isOurs(exchange, apiKey))
    .flatMap(({ question, answer }) => [
      { role: "user", parts: [{ text: question }] },
      { role: "model", parts: [{ text: answer }] },
    ]);
  contents.push({ role: "user", parts: [{ text: message }] });

  for (const { model, timeout } of MODELS) {
    try {
      const result = await new GoogleGenerativeAI(apiKey)
        .getGenerativeModel({ model, systemInstruction, generationConfig }, { timeout })
        .generateContent({ contents });
      const text = result.response.text();
      if (!text.trim()) throw new Error("Gemini returned an empty answer");

      return NextResponse.json({ text, signature: signExchange(message, text, apiKey) });
    } catch (error: unknown) {
      console.error(`Gemini API Error (${model}):`, error);
      if (!isWorthAnotherTry(error)) break;
    }
  }
  return errorResponse(UNAVAILABLE_MESSAGE, 503);
}
