import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { systemInstruction } from "../../data/assistant";
import { MAX_MESSAGE_LENGTH } from "../../data/chatLimits";
import { isRateLimited } from "./rateLimit";
import { isOurs, readChatRequest, signExchange } from "./request";

// Allow up to 60s. The default 10s limit was killing the
// Gemini call mid-flight and surfacing as a 504 / "Server is busy" in prod.
export const maxDuration = 60;

function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

function errorResponse(error: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ error }, { status, headers });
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

  try {
    const apiKey = process.env.GEMINI_API_KEY!;
    const model = new GoogleGenerativeAI(apiKey).getGenerativeModel({
      model: "gemini-3.5-flash",
      systemInstruction,
      // Thinking counts too, so this leaves room for it above a short answer.
      generationConfig: { maxOutputTokens: 8192 },
    });

    // Only text goes in, and only answers that this server gave.
    const { message, history } = chat;
    const contents = history
      .filter((exchange) => isOurs(exchange, apiKey))
      .flatMap(({ question, answer }) => [
        { role: "user", parts: [{ text: question }] },
        { role: "model", parts: [{ text: answer }] },
      ]);
    contents.push({ role: "user", parts: [{ text: message }] });

    const result = await model.generateContent({ contents });
    const text = result.response.text();
    if (!text.trim()) throw new Error("Gemini returned an empty answer");

    return NextResponse.json({ text, signature: signExchange(message, text, apiKey) });
  } catch (error: unknown) {
    console.error("Gemini API Error:", error);

    const apiError = error as { status?: number; message?: string };
    const isBusy =
      apiError?.status === 503 ||
      /service unavailable|high demand|503/i.test(apiError?.message ?? "");

    return isBusy
      ? errorResponse("Server is busy right now, please try again in a few moments.", 503)
      : errorResponse("Unable to process your request right now. Please try again.", 500);
  }
}
