import "server-only";
import { createHmac, randomBytes, timingSafeEqual, createHash } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createAdminSupabaseClient, hasAdminSupabaseConfig, hasPublicSupabaseConfig } from "./supabase";

const cookieName = "portfolio_session";
const lifetime = 8 * 3600;
const options = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/admin",
};
export function configured() {
  return Boolean(
    process.env.ADMIN_PASSWORD?.trim().length >= 16 && hasAdminSupabaseConfig() && hasPublicSupabaseConfig(),
  );
}
const digest = (token) => createHmac("sha256", process.env.ADMIN_PASSWORD).update(token).digest("hex");
const hash = (value) => createHash("sha256").update(value).digest();

// Next.js checks the Origin against the host for server actions. Also reject missing origins.
export async function checkOrigin() {
  const origin = (await headers()).get("origin");
  if (!origin || origin === "null") redirect("/admin?status=denied");
}

export async function authenticatedDb() {
  if (!configured()) return null;
  const token = (await cookies()).get(cookieName)?.value;
  if (!/^[a-f0-9]{64}$/.test(token || "")) return null;
  const db = createAdminSupabaseClient();
  const { data, error } = await db
    .from("portfolio_admin_sessions")
    .select("expires_at")
    .eq("token_hash", digest(token))
    .gt("expires_at", new Date().toISOString())
    .maybeSingle();
  return !error && data ? db : null;
}
export async function requireAdmin() {
  await checkOrigin();
  const db = await authenticatedDb();
  if (!db) redirect("/admin?status=expired");
  return db;
}
export async function startSession(password) {
  await checkOrigin();
  if (!configured()) return "unavailable";
  const db = createAdminSupabaseClient();
  const { data, error } = await db.rpc("portfolio_login_attempt");
  if (error) return "unavailable";
  if (data !== true) return "limited";
  if (
    typeof password !== "string" ||
    password.length > 1024 ||
    !timingSafeEqual(hash(password), hash(process.env.ADMIN_PASSWORD))
  )
    return "denied";
  const token = randomBytes(32).toString("hex");
  const session = await db
    .from("portfolio_admin_sessions")
    .insert({ token_hash: digest(token), expires_at: new Date(Date.now() + lifetime * 1000).toISOString() });
  if (session.error) return "unavailable";
  await db.from("portfolio_admin_login").delete().eq("id", 1);
  (await cookies()).set(cookieName, token, { ...options, maxAge: lifetime });
  return "";
}
export async function endSession() {
  await checkOrigin();
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (configured() && /^[a-f0-9]{64}$/.test(token || "")) {
    const { error } = await createAdminSupabaseClient()
      .from("portfolio_admin_sessions")
      .delete()
      .eq("token_hash", digest(token));
    if (error) redirect("/admin?status=logoutFailed");
  }
  jar.set(cookieName, "", { ...options, maxAge: 0 });
}
