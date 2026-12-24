import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';
import { systemInstruction } from '../../data/assistant';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// Allow up to 60s. The default 10s limit was killing the
// Gemini call mid-flight and surfacing as a 504 / "Server is busy" in prod.
export const maxDuration = 60;

// Basic in-memory rate limiting (per warm server instance).
const RATE_LIMIT = 8;
const WINDOW_MS = 60_000;
const ipHits = new Map<string, number[]>();

function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recentHits = (ipHits.get(ip) ?? []).filter(t => now - t < WINDOW_MS);

  if (recentHits.length >= RATE_LIMIT) {
    ipHits.set(ip, recentHits);
    return true;
  }

  recentHits.push(now);
  ipHits.set(ip, recentHits);
  return false;
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "You're sending messages too quickly. Please wait a moment and try again." },
        { status: 429, headers: { "Retry-After": "60" } }
      );
    }

    const { message } = await req.json();

    // Configure model
    const model = genAI.getGenerativeModel({
      model: "gemini-3.5-flash",
      systemInstruction,
    });

    const result = await model.generateContent(message);
    const responseText = result.response.text();

    return NextResponse.json({ text: responseText });
    
  } catch (error: unknown) {
    console.error("Gemini API Error:", error);

    const apiError = error as { status?: number; message?: string };
    const errorMessage = apiError?.message ?? "";
    const isBusy =
      apiError?.status === 503 ||
      /service unavailable|high demand|503/i.test(errorMessage);

    return NextResponse.json(
      {
        error: isBusy
          ? "Server is busy right now, please try again in a few moments."
          : "Unable to process your request right now. Please try again."
      },
      { status: isBusy ? 503 : 500 }
    );
  }
}