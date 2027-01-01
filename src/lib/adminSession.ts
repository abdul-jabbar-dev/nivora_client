// The admin cookie: "expiry.signature". Only the server knows the signing key,
// so a visitor cannot make one. No Next.js imports, so it can be tested alone.
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "admin_session";
export const SESSION_SECONDS = 60 * 60 * 24 * 7;

type Env = Record<string, string | undefined>;

const digest = (value: string) => createHash("sha256").update(value).digest();
const same = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

const secretOf = (env: Env) => {
  const s = env.ADMIN_SECRET;
  return s && s.length >= 16 && s !== "admin_secret_12345" ? s : null;
};
const signature = (expires: string, env: Env, secret: string) =>
  createHmac("sha256", secret).update(`${expires}.${env.ADMIN_EMAIL}.${env.ADMIN_PASSWORD}`).digest("hex");

export function checkLogin(email: string | undefined, password: string | undefined, env: Env) {
  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD || !email || !password) return false;
  const emailOk = same(email, env.ADMIN_EMAIL);
  return same(password, env.ADMIN_PASSWORD) && emailOk;
}

export function createSession(env: Env, now = Date.now()) {
  const secret = secretOf(env);
  if (!secret) throw new Error("ADMIN_SECRET must be set to 16 or more random characters");
  const expires = String(now + SESSION_SECONDS * 1000);
  return `${expires}.${signature(expires, env, secret)}`;
}

export function isValidSession(value: string | undefined, env: Env, now = Date.now()) {
  const secret = secretOf(env);
  const [expires, sig, extra] = (value || "").split(".");
  if (!secret || !sig || extra !== undefined || !(Number(expires) > now)) return false;
  return same(sig, signature(expires, env, secret));
}
