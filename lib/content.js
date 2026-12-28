import { cache } from "react";
import { fallbackCv } from "./fallbackData";
import { getProjects, getAchievements, getLatestCv } from "./portfolio";

const categories = {
  opspilot: ["AI Agents · DevOps", "robot"],
  regretmap: ["Maps · Community · AI", "geo-alt"],
  byway: ["Education · Video Streaming", "journal-bookmark"],
  "arts-management-system": ["Events · Live Rankings", "trophy"],
  "elara-stays": ["Travel · Booking", "buildings"],
  tiqnia: ["Events · College IT Fest", "calendar-event"],
  blog: ["Publishing · Web", "pencil"],
};

function webUrl(value) {
  if (!value || !/^https?:\/\//i.test(value)) return null;
  try {
    return new URL(value).href;
  } catch {
    return null;
  }
}

// Keep project keys safe for HTML attributes, command names, URLs and the 3D landmarks.
function projectList(rows) {
  const used = new Set(["main", "about", "skills", "contact", "experience", "projects"]);
  return rows.map((row) => {
    const base =
      row.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "project";
    let slug = base;
    for (let i = 2; used.has(slug); i++) slug = base + "-" + i;
    used.add(slug);
    const [kicker, icon] = Object.hasOwn(categories, slug)
      ? categories[slug]
      : ["Full Stack", "code-square"];
    const name =
      row.title === row.title.toUpperCase() && row.title.length > 4
        ? row.title.toLowerCase().replace(/\b\w/g, (l) => l.toUpperCase())
        : row.title;
    const stack = [...new Set(row.tech_stack.map((t) => t?.trim()).filter(Boolean))];
    const demo = webUrl(row.demo_url);
    const first = row.description.split(/\n/)[0];
    return {
      id: row.id,
      slug,
      name,
      kicker,
      icon,
      stack,
      summary: first.length > 260 ? first.slice(0, 255).replace(/\s+\S*$/, "") + "…" : first,
      description: row.description,
      contribution: row.contribution,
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
    person: {
      name: "Nihal T",
      firstName: "Nihal",
      lastName: "T",
      role: "Full Stack Developer",
      focus: "MCA Student",
      location,
      status: "Open to new opportunities",
      tagline:
        "I study at St. Joseph’s College, Devagiri. At Layover 2026, my classmate Shamil and I built a map of things travellers wish they’d known before a trip.",
      about: [
        "I’m Nihal, a full stack developer from Kerala. I’m studying for my MCA at St. Joseph’s College (Autonomous), Devagiri, in the 2026–28 batch.",
        "I built a live scoreboard for a college arts festival. Judges could enter scores after each event, and the audience could follow the rankings as they changed.",
        "My friend and classmate Shamil TP and I built RegretMap overnight at Layover 2026. I worked on the landing page, map interface and the chat that stays open while you explore a destination.",
      ],
      quote: "Judges could enter scores after each event, and the audience could follow the rankings as they changed.",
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
        handle: "in/nihal-t-8863b3293",
        href: "https://www.linkedin.com/in/nihal-t-8863b3293",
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
      { group: "Languages", items: ["Python", "JavaScript", "Java", "C++", "C"] },
      { group: "Frontend", items: ["React", "Next.js", "Redux Toolkit", "Tailwind CSS", "SCSS"] },
      { group: "Backend", items: ["Django", "Django REST Framework", "Django ORM", "REST APIs"] },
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
        org: "Kerala Toddy Finder",
        start: { label: "May 2026", datetime: "2026-05" },
        end: { label: "Present" },
        bullets: [
          ["I worked on map navigation, the Explore page and responsive layouts."],
          [
            "I built the profile and favourite shops APIs in Django REST Framework and connected them to the Next.js interface.",
          ],
        ],
      },
    ],
    education: [
      {
        title: "Master of Computer Applications (MCA)",
        org: "St. Joseph’s College (Autonomous), Devagiri, Kozhikode",
        meta: ["2026–2028 · In progress"],
      },
      {
        title: "Bachelor of Computer Applications",
        org: "WMO Imam Gazzali Arts and Science College, Wayanad",
        meta: ["Aug 2023 – May 2026"],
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
