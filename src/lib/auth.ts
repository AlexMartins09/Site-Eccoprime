// Usa Web Crypto (globalThis.crypto) em vez de node:crypto para funcionar
// tanto no runtime Node quanto no Edge Runtime do middleware.

export const ADMIN_SESSION_COOKIE = "eccoprime_admin_session";

function sessionSecret(): string {
  return process.env.SESSION_SECRET || "eccoprime-dev-secret-change-me";
}

async function sha256Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function getExpectedSessionValue(): Promise<string> {
  return sha256Hex(`eccoprime-admin:${sessionSecret()}`);
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

export function isValidPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (!expected) return false;
  return timingSafeEqual(password, expected);
}

export async function isValidSessionValue(value: string | undefined): Promise<boolean> {
  if (!value) return false;
  const expected = await getExpectedSessionValue();
  return timingSafeEqual(value, expected);
}
