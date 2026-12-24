import { createHmac, timingSafeEqual } from "node:crypto";
import { MAX_ANSWER_LENGTH, MAX_EXCHANGES, MAX_MESSAGE_LENGTH } from "../../data/chatLimits";

// An earlier question with the answer this server gave to it. The signature
// proves that the answer is ours, so a visitor can't invent one.
export type Exchange = { question: string; answer: string; signature: string };

// Room for a full history with every character escaped in JSON.
const MAX_BODY_LENGTH = 40_000;

function isText(value: unknown, maxLength: number): value is string {
  return typeof value === "string" && value.trim() !== "" && value.length <= maxLength;
}

function isExchange(value: unknown): value is Exchange {
  const { question, answer, signature } = (value ?? {}) as Record<string, unknown>;
  return isText(question, MAX_MESSAGE_LENGTH) && isText(answer, MAX_ANSWER_LENGTH) && isText(signature, 100);
}

// Returns null for anything that isn't a question with an optional history.
export async function readChatRequest(req: Request): Promise<{ message: string; history: Exchange[] } | null> {
  const raw = await req.text();
  if (raw.length > MAX_BODY_LENGTH) return null;

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return null;
  }

  const { message, history = [] } = (body ?? {}) as Record<string, unknown>;
  if (!isText(message, MAX_MESSAGE_LENGTH)) return null;
  if (!Array.isArray(history) || history.length > MAX_EXCHANGES || !history.every(isExchange)) return null;
  return { message, history };
}

export function signExchange(question: string, answer: string, secret: string): string {
  // A separate key for this purpose, so the API key itself never signs anything.
  const key = createHmac("sha256", secret).update("portfolio chat history").digest();
  return createHmac("sha256", key).update(JSON.stringify([question, answer])).digest("base64url");
}

export function isOurs({ question, answer, signature }: Exchange, secret: string): boolean {
  const expected = Buffer.from(signExchange(question, answer, secret));
  const given = Buffer.from(signature);
  return given.length === expected.length && timingSafeEqual(given, expected);
}
