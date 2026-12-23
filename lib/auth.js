// ─────────────────────────────────────────────────────────────
// Admin login. SERVER ONLY.
// The password lives in an environment variable (never in the
// browser). After a correct password, the server gives the browser
// a signed cookie that JavaScript can't read (httpOnly).
// ─────────────────────────────────────────────────────────────
import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "fw_admin";
const MAX_AGE = 60 * 60 * 8; // 8 hours, then log in again

function secret() {
  const s = process.env.ADMIN_SECRET;
  if (!s) {
    throw new Error(
      "ADMIN_SECRET is missing. Add it to .env.local (and to Vercel later).",
    );
  }
  return s;
}

function sign(value) {
  return crypto.createHmac("sha256", secret()).update(value).digest("hex");
}

// Compare in constant time, so attackers can't guess from response speed
function sameText(a, b) {
  const x = crypto.createHash("sha256").update(String(a)).digest();
  const y = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}

export function passwordMatches(input) {
  const real = process.env.ADMIN_PASSWORD;
  if (!real) {
    throw new Error(
      "ADMIN_PASSWORD is missing. Add it to .env.local (and to Vercel later).",
    );
  }
  return sameText(input ?? "", real);
}

export async function startAdminSession() {
  const expires = String(Date.now() + MAX_AGE * 1000);
  const store = await cookies();
  store.set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endAdminSession() {
  const store = await cookies();
  store.delete(COOKIE);
}

export async function isAdmin() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return false;
  const [expires, sig] = token.split(".");
  if (!expires || !sig) return false;
  return sameText(sig, sign(expires)) && Number(expires) > Date.now();
}
