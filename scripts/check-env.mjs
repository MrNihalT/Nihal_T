import fs from "node:fs";
import path from "node:path";

const envPath = path.join(process.cwd(), ".env.local");

if (fs.existsSync(envPath)) {
  const envText = fs.readFileSync(envPath, "utf8");
  for (const line of envText.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;

    const [key, ...valueParts] = trimmed.split("=");
    const value = valueParts
      .join("=")
      .trim()
      .replace(/^["']|["']$/g, "");
    process.env[key.trim()] ||= value;
  }
}

const required = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "ADMIN_PASSWORD",
];

for (const name of required) {
  const value = process.env[name]?.trim();
  const status = !value
    ? "missing"
    : name === "ADMIN_PASSWORD" && value.length < 16
      ? "too short (minimum 16 characters)"
      : "set";
  console.log(`${name}: ${status}`);
}
