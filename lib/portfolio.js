import "server-only";
import { cache } from "react";
import { siteDefaults } from "./siteDefaults";
import { sections, validate } from "./editor-schema.mjs";
import { unstable_noStore as noStore } from "next/cache";
import { fallbackCv, fallbackProjects, fallbackAchievements, teamProjects } from "./fallbackData";
import { createPublicSupabaseClient } from "./supabase";

export const revalidate = 300;

export async function getProjects() {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return fallbackProjects;

  const fetchProjects = (columns) => {
    const query = supabase
      .from("projects")
      .select(columns)
      .order("display_order")
      .order("created_at", { ascending: false });
    return query.eq("is_featured", true);
  };
  const columns = "id,title,description,tech_stack,source_url,demo_url,display_order,is_featured,created_at";
  let result = await fetchProjects(columns + ",contribution,slug,category,icon,case_study,updated_at");
  if (result.error?.code === "42703") result = await fetchProjects(columns + ",contribution");
  const legacy = result.error?.code === "42703";
  if (legacy) result = await fetchProjects(columns);
  if (result.error) {
    console.error("Supabase projects fetch failed:", result.error.message);
    return [];
  }
  if (legacy) {
    const titles = new Set(result.data.map((p) => p.title.toLowerCase()));
    return [...teamProjects.filter((p) => !titles.has(p.title.toLowerCase())), ...result.data];
  }
  return result.data;
}

export async function getAchievements() {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return fallbackAchievements;

  let query = supabase
    .from("achievements")
    .select(
      "id,title,event_dates,venue,result,description,project_id,certificate_url,display_order,is_visible",
    )
    .order("display_order")
    .order("title");
  query = query.eq("is_visible", true);
  const { data, error } = await query;
  if (error) {
    console.error("Supabase achievements fetch failed:", error.message);
    return error.code === "PGRST205" || error.code === "42P01" ? fallbackAchievements : [];
  }
  return data;
}

export async function getLatestCv({ noCache = false } = {}) {
  if (noCache) noStore();

  const supabase = createPublicSupabaseClient();
  if (!supabase) return fallbackCv;

  const { data, error } = await supabase
    .from("cv_files")
    .select("title,file_url,created_at")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error("Supabase CV fetch failed:", error.message);
    return fallbackCv;
  }

  if (data) {
    try {
      const url = new URL(data.file_url);
      const base = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL);
      if (
        url.origin === base.origin &&
        url.pathname.startsWith("/storage/v1/object/public/portfolio/") &&
        !url.username &&
        !url.password
      )
        return { title: data.title, fileUrl: url.href };
    } catch {}
  }
  return fallbackCv;
}

export const getSiteSections = cache(async function getSiteSections() {
  const db = createPublicSupabaseClient();
  if (!db) return siteDefaults;
  const { data, error } = await db.from("portfolio_content").select("section,content");
  if (error) return siteDefaults;
  const result = { ...siteDefaults };
  for (const row of data) {
    if (!Object.hasOwn(sections, row.section)) continue;
    try {
      result[row.section] = validate(sections[row.section].fields, row.content);
    } catch {
      console.error("Invalid portfolio section", row.section);
    }
  }
  return result;
});
