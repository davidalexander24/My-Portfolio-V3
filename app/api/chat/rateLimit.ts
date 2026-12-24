// Kept in memory, so it only counts what this one server instance has seen, and
// a new instance starts from zero. It slows down a single visitor or a simple
// script. A hard limit has to sit in front of the function (Vercel Firewall) or
// on the Gemini key itself.
const WINDOW_MS = 60_000;
const MAX_PER_VISITOR = 8;
const MAX_IN_TOTAL = 30;

let recent: { ip: string; time: number }[] = [];

export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  recent = recent.filter((call) => now - call.time < WINDOW_MS);

  const fromVisitor = recent.filter((call) => call.ip === ip).length;
  if (fromVisitor >= MAX_PER_VISITOR || recent.length >= MAX_IN_TOTAL) return true;

  recent.push({ ip, time: now });
  return false;
}
