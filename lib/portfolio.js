import { unstable_noStore as noStore } from "next/cache";
import { fallbackCv, fallbackProjects, fallbackAchievements, teamProjects } from "./fallbackData";
import { createAdminSupabaseClient, createPublicSupabaseClient } from "./supabase";

export const revalidate = 300;

export async function getProjects({ includeHidden = false, noCache = false } = {}) {
  if (noCache) noStore();

  const supabase = includeHidden ? createAdminSupabaseClient() : createPublicSupabaseClient();
  if (!supabase) return includeHidden ? [] : fallbackProjects;

  const fetchProjects = (columns) => {
    let query = supabase
      .from("projects")
      .select(columns)
      .order("display_order")
      .order("created_at", { ascending: false });
    return includeHidden ? query : query.eq("is_featured", true);
  };
  const columns =
    "id,title,description,tech_stack,source_url,demo_url,display_order,is_featured,created_at";
  let result = await fetchProjects(columns + ",contribution");
  const legacy = result.error?.code === "42703";
  if (legacy) result = await fetchProjects(columns);
  if (result.error) {
    console.error("Supabase projects fetch failed:", result.error.message);
    return includeHidden ? [] : fallbackProjects;
  }
  if (legacy && !includeHidden) {
    const titles = new Set(result.data.map((p) => p.title.toLowerCase()));
    return [...teamProjects.filter((p) => !titles.has(p.title.toLowerCase())), ...result.data];
  }
  return result.data;
}

export async function getAchievements({ includeHidden = false } = {}) {
  const supabase = includeHidden ? createAdminSupabaseClient() : createPublicSupabaseClient();
  if (!supabase) return includeHidden ? null : fallbackAchievements;

  let query = supabase
    .from("achievements")
    .select(
      "id,title,event_dates,venue,result,description,project_id,certificate_url,display_order,is_visible",
    )
    .order("display_order")
    .order("title");
  if (!includeHidden) query = query.eq("is_visible", true);
  const { data, error } = await query;
  if (error) {
    console.error("Supabase achievements fetch failed:", error.message);
    return includeHidden ? null : fallbackAchievements;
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

  return data ? { title: data.title, fileUrl: data.file_url } : fallbackCv;
}

export async function getCvFiles({ noCache = false } = {}) {
  if (noCache) noStore();

  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return [
      {
        id: "fallback-cv",
        title: fallbackCv.title,
        file_url: fallbackCv.fileUrl,
        file_path: "",
        is_active: true,
        created_at: null,
      },
    ];
  }

  const { data, error } = await supabase
    .from("cv_files")
    .select("id,title,file_path,file_url,is_active,created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase CV list fetch failed:", error.message);
    return [];
  }

  return data || [];
}

export async function getAdminCvFiles({ noCache = false } = {}) {
  if (noCache) noStore();

  const supabase = createAdminSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("cv_files")
    .select("id,title,file_path,file_url,is_active,created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase admin CV list fetch failed:", error.message);
    return [];
  }

  return data || [];
}
