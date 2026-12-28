import { linkedInHandle, linkedInUrl } from "./profile";
import { cache } from "react";
import { fallbackCv, fallbackProjects, freelance } from "./fallbackData";
import { getProjects, getAchievements, getLatestCv } from "./portfolio";

const categories = {
  opspilot: ["AI Agents · DevOps", "robot"],
  regretmap: ["Maps · Community · AI", "geo-alt"],
  byway: ["Education · Video Streaming", "journal-bookmark"],
  mallutyping: ["Malayalam · Typing", "keyboard"],
  "zoxilsi-studio": ["Open source · Graphics", "palette"],
  "kerala-coders-cafe": ["Open source · Maps", "map"],
  tiqnia: ["Events · College IT Fest", "calendar-event"],
};

function webUrl(value) {
  if (!value || !/^https?:\/\//i.test(value)) return null;
  try {
    return new URL(value).href;
  } catch {
    return null;
  }
}

// Existing Supabase rows stay available in the admin. Client work has a separate showcase.
const excluded = new Set(["blog", "arts-management-system", "elara-stays", "fd-events", "fdevents"]);

// Older records use mixed labels and sometimes store the whole stack in one string.
const aliases = new Map([
  ["react js", "React"],
  ["react.js", "React"],
  ["supabase", "Supabase"],
  ...["django rest framework", "django rest", "drf", "rest api", "rest apis"].map((key) => [key, "REST API"]),
  ...["gemini", "google gemini", "gemini api", "google gemini api"].map((key) => [key, "Gemini API"]),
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
  const used = new Set([
    "main",
    "about",
    "skills",
    "contact",
    "experience",
    "projects",
    "freelance",
    "achievements",
  ]);
  return rows.flatMap((row) => {
    const base =
      row.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "project";
    if (excluded.has(base)) return [];
    const cvProject = fallbackProjects.find((project) => project.id === base);
    let slug = base;
    for (let i = 2; used.has(slug); i++) slug = base + "-" + i;
    used.add(slug);
    const [kicker, icon] = Object.hasOwn(categories, slug) ? categories[slug] : ["Full Stack", "code-square"];
    const name =
      row.title === row.title.toUpperCase() && row.title.length > 4
        ? row.title.toLowerCase().replace(/\b\w/g, (l) => l.toUpperCase())
        : row.title;
    const stack = technologies(row, cvProject);
    const demo = webUrl(row.demo_url);
    const description = (
      base === "tiqnia" && /WMO|Gazzali/i.test(row.description) ? cvProject.description : row.description
    ).replace(/\bDjango REST(?: Framework)?\b/gi, "REST API");
    const first = description.split(/\n/)[0];
    return {
      id: row.id,
      slug,
      name,
      kicker,
      icon,
      stack,
      summary: first.length > 260 ? first.slice(0, 255).replace(/\s+\S*$/, "") + "…" : first,
      description,
      contribution: (row.contribution ?? cvProject?.contribution)?.replace(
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
  const [rows, events, cv] = await Promise.all([getProjects(), getAchievements(), getLatestCv()]);
  const projects = projectList(rows);
  const location = "Kerala, India";
  return {
    projects,
    freelance,
    person: {
      name: "Nihal T",
      firstName: "Nihal",
      lastName: "T",
      role: "Full Stack Developer",
      focus: "MCA Student",
      location,
      status: "Open to new opportunities",
      tagline: "I build web applications, from responsive interfaces to the APIs and databases behind them.",
      about: [
        "I’m Nihal T, a full stack developer based in Kerala, India. I work on web applications for clients and contribute to open source software.",
        "On the frontend, I design interfaces that work well on small screens and slower connections. On the backend, I build REST APIs, model data and implement authentication and role-based access.",
        "I’m pursuing a Master of Computer Applications at St. Joseph’s College (Autonomous), Devagiri, Kozhikode. I expect to graduate in 2028.",
      ],
      quote:
        "I start with what someone needs to do on a small screen and work back to the data that makes it possible.",
      portrait: { src: "/taj.jpg", width: 1280, height: 1280, alt: "Portrait of Nihal T" },
      resume: { href: webUrl(cv.fileUrl) || fallbackCv.fileUrl, label: "Resume (PDF)" },
    },
    contact: {
      email: "nihal.chiyoor@gmail.com",
      location,
      message: "Email me about a project or an opening on your team.",
    },
    socials: [
      { id: "github", label: "GitHub", handle: "MrNihalT", href: "https://github.com/MrNihalT" },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: linkedInHandle,
        href: linkedInUrl,
      },
      { id: "twitter-x", label: "X", handle: "@_nihaal_t", href: "https://x.com/_nihaal_t" },
      {
        id: "instagram",
        label: "Instagram",
        handle: "@_nihaal_t",
        href: "https://www.instagram.com/_nihaal_t",
      },
    ],
    skills: [
      { group: "Languages", items: ["Python", "JavaScript", "TypeScript", "Java", "C++", "C"] },
      { group: "Frontend", items: ["React", "Next.js", "Redux Toolkit", "Tailwind CSS", "SCSS"] },
      {
        group: "Backend",
        items: ["Django", "Django ORM", "Node.js", "Express.js", "FastAPI", "REST API"],
      },
      { group: "Data", items: ["PostgreSQL", "MySQL", "Redis", "Supabase"] },
      { group: "Tools", items: ["Git", "GitHub", "Docker", "Postman", "Swagger / OpenAPI"] },
      {
        group: "Engineering",
        items: ["API design", "Role-based access", "Caching", "Unit testing", "CI/CD"],
      },
    ],
    experience: [
      {
        role: "Open Source Contributor",
        org: "Kerala Coders Cafe",
        start: { label: "May 2026", datetime: "2026-05" },
        end: { label: "Present" },
        bullets: [
          ["I worked on map navigation, the Explore page and responsive layouts."],
          [
            "I built REST API endpoints for profiles and favourite shops and connected them to the Next.js interface.",
          ],
        ],
      },
      {
        role: "Open Source Contributor",
        org: "zoxilsi Studio",
        start: { label: "Jul 2026", datetime: "2026-07" },
        end: { label: "Aug 2026", datetime: "2026-08" },
        bullets: [
          [
            "I added HSL colour blending to the mesh gradient editor and implemented the colour conversion in a WebGL shader.",
          ],
        ],
      },
    ],
    education: [
      {
        title: "Master of Computer Applications (MCA)",
        org: "St. Joseph’s College (Autonomous), Devagiri, Kozhikode",
        meta: ["2026–2028 · In progress · Current CGPA 7.11"],
      },
      {
        title: "Bachelor of Computer Applications (BCA)",
        org: "CGPA 7.27",
        meta: ["2023–2026 · Completed"],
      },
    ],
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
