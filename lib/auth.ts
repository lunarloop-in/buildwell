import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "bw_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

/** The admin password. A development default is used only outside production. */
export function adminPassword() {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD;
  return process.env.NODE_ENV === "production" ? null : "buildwell";
}

function secret() {
  return process.env.ADMIN_SECRET || adminPassword() || "";
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function checkPassword(input: string) {
  const expected = adminPassword();
  return Boolean(expected) && safeEqual(sign(input), sign(expected!));
}

export function createSessionToken() {
  const expires = String(Date.now() + MAX_AGE * 1000);
  return `${expires}.${sign(expires)}`;
}

export function verifySessionToken(token: string | undefined) {
  if (!token || !secret()) return false;
  const [expires, mac] = token.split(".");
  if (!expires || !mac || !safeEqual(mac, sign(expires))) return false;
  return Number(expires) > Date.now();
}

export async function isAdmin() {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  // The expiry check reads the clock. With Partial Prefetching, cookies() can resolve during a
  // runtime prerender, so tell Next.js real IO follows and keep the check out of any prerender.
  await io();
  return verifySessionToken(token);
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE,
};
