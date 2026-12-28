import { cache } from "react";
import { connection } from "next/server";
import { hasPublicSupabaseConfig } from "./supabase";
import { fallbackCv, fallbackProjects } from "./fallbackData";
import { getProjects, getAchievements, getLatestCv, getSiteSections } from "./portfolio";
import { categories } from "./siteDefaults";
import { caseStudies } from "./caseStudies";
import { slugPattern, reserved, slugify, readStudy, safeUrl, contributorsFor } from "./editor-schema.mjs";

const webUrl = (value) => (safeUrl(value) ? value : null);
function studyFor(row, slug) {
  if (!Object.hasOwn(row, "case_study")) return caseStudies.get(slug);
  try {
    return row.case_study?.subtitle ? readStudy(row.case_study) : null;
  } catch {
    return null;
  }
}

// Existing Supabase rows stay available in the admin. Client work has a separate showcase.
const excluded = new Set([
  "tiqnia",
  "blog",
  "arts-management-system",
  "elara-stays",
  "fd-events",
  "fdevents",
]);

// Older records use mixed labels and sometimes store the whole stack in one string.
const aliases = new Map([
  ["react js", "React"],
  ["react.js", "React"],
  ["supabase", "Supabase"],
  ...["django rest framework", "django rest", "drf", "rest api", "rest apis"].map((key) => [key, "REST API"]),
  ...["ai", "gemini", "google gemini", "gemini api", "google gemini api", "gemini api key"].map((key) => [
    key,
    "AI",
  ]),
]);
function technologies(row, local) {
  const values = [...row.tech_stack, ...(local?.tech_stack ?? [])];
  return [
    ...new Set(
      values
        .flatMap((value) => value?.split("·") ?? [])
        .map((value) => value.trim())
        .filter((value) => value && value.toLowerCase() !== "full stack")
        .map((value) => aliases.get(value.toLowerCase()) ?? value),
    ),
  ];
}

// Keep project keys safe for HTML attributes, commands and links.
function projectList(rows) {
  const used = new Set(reserved);
  return rows.flatMap((row) => {
    const managed = slugPattern.test(row.slug ?? "");
    const base = managed ? row.slug : slugify(row.title) || "project";
    if (!managed && excluded.has(base)) return [];
    const cvProject = fallbackProjects.find((project) => project.id === base);
    let slug = base;
    for (let i = 2; used.has(slug); i++) slug = base + "-" + i;
    used.add(slug);
    const [kicker, icon] = Object.hasOwn(categories, slug) ? categories[slug] : ["Full Stack", "code-square"];
    const name =
      !managed && row.title === row.title.toUpperCase() && row.title.length > 4
        ? row.title.toLowerCase().replace(/\b\w/g, (l) => l.toUpperCase())
        : row.title;
    const stack = managed ? row.tech_stack : technologies(row, cvProject);
    const demo = webUrl(row.demo_url);
    const description = managed
      ? row.description
      : row.description.replace(/\bDjango REST(?: Framework)?\b/gi, "REST API");
    const study = studyFor(row, slug);
    const first = description.split(/\n/)[0];
    return {
      id: row.id,
      slug,
      name,
      kicker: row.category || kicker,
      icon: row.icon || icon,
      study,
      autoFolders: row.case_study?.autoFolders !== false,
      contributors: study?.team ?? contributorsFor(row.case_study),
      stack,
      summary: first.length > 260 ? first.slice(0, 255).replace(/\s+\S*$/, "") + "…" : first,
      description,
      contribution: managed
        ? row.contribution
        : (row.contribution ?? cvProject?.contribution)?.replace(
            " Shamil TP and I built RegretMap together at Layover 2026.",
            "",
          ),
      source: webUrl(row.source_url),
      live: demo ? { label: "Live", href: demo } : null,
      caseStudy: "/projects/" + slug,
    };
  });
}

export const getContent = cache(async function getContent() {
  // Supabase reads use no-store. Start them only at request time, including the sitemap.
  if (hasPublicSupabaseConfig()) await connection();
  const [rows, events, cv, site] = await Promise.all([
    getProjects(),
    getAchievements(),
    getLatestCv(),
    getSiteSections(),
  ]);
  const projects = projectList(rows);
  const { profile: p } = site;
  const [firstName, ...last] = p.name.split(/\s+/);
  return {
    projects,
    pages: site.pages,
    github: p.github,
    freelance: site.freelance.items.map((site) => ({ ...site, domain: new URL(site.href).hostname })),
    person: {
      ...p,
      firstName,
      lastName: last.join(" "),
      portrait: { src: p.photo, width: 1280, height: 1280, alt: "Portrait of " + p.name },
      resume: { href: webUrl(cv.fileUrl) || fallbackCv.fileUrl, label: p.resumeLabel },
    },
    contact: { email: p.email, location: p.location, message: p.message },
    skills: site.skills.items,
    education: site.education.items,
    socials: site.socials.items,
    experience: site.experience.items.map((e) => ({
      ...e,
      start: { label: e.start },
      end: { label: e.end },
      bullets: e.bullets.map((text) => [text]),
    })),
    achievements: events.map((e) => {
      const project = projects.find((p) => p.id === e.project_id);
      return {
        id: e.id,
        event: e.title,
        title: e.title + " · " + e.result + (project ? " with " + project.name : ""),
        date: { label: e.event_dates },
        org: e.venue,
        result: e.result,
        meta: [e.event_dates, e.description],
        project: project?.slug,
        certificate: webUrl(e.certificate_url),
      };
    }),
    aboutHref: "/about",
    achievementsHref: "/achievements",
    contactHref: "/contact",
    caseStudiesHref: "/projects",
  };
});
