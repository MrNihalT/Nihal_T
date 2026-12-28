// Shared by the editor and the server. Only these keys reach Supabase.
const field = (label, type = "text", optional = false) => ({ label, type, optional });
const long = (label, optional) => field(label, "long", optional);
const link = (label, optional) => field(label, "url", optional);
const list = (label, fields) => ({ label, type: "list", fields });
const pairs = (label, left, right) => list(label, [field(left), long(right)]);
const lines = (label) => field(label, "lines");

export const studyFields = {
  subtitle: field("Subtitle"),
  role: field("My role"),
  overview: long("Overview"),
  facts: pairs("Overview table", "Property", "Value"),
  apiDocs: link("API documentation", true),
  stepsIntro: long("Workflow introduction", true),
  steps: pairs("How the project works", "Step", "Explanation"),
  toolsIntro: long("Technology introduction", true),
  tools: pairs("Tools and technologies", "Area", "Technology and use"),
  languages: list("Language breakdown", [field("Language"), field("Percentage", "percent")]),
  skillsIntro: long("Skills introduction", true),
  skills: pairs("Skills achieved", "Skill", "Description"),
  features: pairs("Key features", "Feature", "Description"),
  contributions: lines("My contributions"),
  commits: list("Commit links", [field("Change"), field("Git commit ID", "sha")]),
  folders: field("Manual folder structure or fallback", "code", true),
  architectureIntro: long("Architecture introduction", true),
  architecture: list("System architecture", [field("Layer"), lines("Components")]),
  decisions: pairs("Architecture notes", "Topic", "Decision"),
  teamIntro: long("Team introduction", true),
  team: list("Contributors", [
    field("Name"),
    field("GitHub handle", "github", true),
    long("Responsibilities", true),
    field("Badge", "text", true),
    link("Portfolio", true),
  ]),
  metrics: list("Project metrics", [field("Value"), field("Label")]),
  pipeline: pairs("CI/CD pipeline", "Stage", "Checks"),
  tags: lines("Sidebar tech stack"),
  links: list("Additional quick links", [field("Label"), link("Destination")]),
  reference: link("Project snapshot source", true),
};

export const projectFields = {
  title: field("Project name"),
  slug: field("URL slug", "slug"),
  category: field("Category"),
  icon: field("Bootstrap icon name", "icon"),
  description: long("Description"),
  contribution: long("My contribution", true),
  tech_stack: lines("Project technologies"),
  source_url: link("Source code", true),
  demo_url: link("Live project", true),
  display_order: field("Order", "order"),
  is_featured: field("Show on site", "toggle"),
};
export const achievementFields = {
  title: field("Hackathon or achievement"),
  event_dates: field("Dates"),
  venue: field("Venue"),
  result: field("Result"),
  description: long("Description"),
  project_id: field("Related project", "project", true),
  certificate_url: link("Certificate", true),
  display_order: field("Order", "order"),
  is_visible: field("Show on site", "toggle"),
};
export const sections = {
  profile: {
    label: "Profile",
    fields: {
      name: field("Name"),
      role: field("Role"),
      focus: field("Current focus"),
      status: field("Availability"),
      tagline: long("Introduction"),
      about: lines("About paragraphs"),
      photo: field("Portrait URL or local image path", "image"),
      location: field("Location"),
      timeZone: field("Time zone, e.g. Asia/Kolkata", "timezone"),
      zoneLabel: field("Clock abbreviation, e.g. IST"),
      email: field("Contact email", "email"),
      message: long("Contact invitation"),
      github: field("GitHub username for calendar and commits", "github"),
      resumeLabel: field("Résumé link label"),
      description: long("Search description"),
    },
  },
  socials: {
    label: "Social links",
    fields: {
      items: list("Social links", {
        id: field("Icon name", "icon"),
        label: field("Network"),
        handle: field("Display handle"),
        href: link("Profile URL"),
      }),
    },
  },
  skills: {
    label: "Skills",
    fields: {
      items: list("Skill groups", {
        group: field("Group"),
        items: lines("Skills"),
      }),
    },
  },
  experience: {
    label: "Experience",
    fields: {
      items: list("Roles", {
        role: field("Role"),
        org: field("Organisation"),
        start: field("Start"),
        end: field("End"),
        bullets: lines("Responsibilities"),
      }),
    },
  },
  education: {
    label: "Education",
    fields: {
      items: list("Qualifications", {
        title: field("Qualification"),
        org: field("Institution or grade"),
        meta: lines("Dates, grades and notes"),
      }),
    },
  },
  freelance: {
    label: "Freelance",
    fields: {
      items: list("Client sites", {
        name: field("Client"),
        description: long("Description"),
        href: link("Website"),
        preview: field("Screenshot URL or local image path", "image"),
      }),
    },
  },
  pages: {
    label: "Page headings",
    fields: Object.fromEntries(
      ["projects", "about", "achievements", "contact"].flatMap((key) => [
        [key, field(key[0].toUpperCase() + key.slice(1) + " title")],
        [key + "Intro", long("Subtitle")],
      ]),
    ),
  },
};
export const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const reserved = new Set([
  "main",
  "about",
  "skills",
  "contact",
  "experience",
  "projects",
  "freelance",
  "achievements",
  "app",
  "hero-title",
  "project-list",
  "elara-stays",
]);
export function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
export function emptyRecord(fields) {
  const record = Array.isArray(fields) ? [] : {};
  for (const [key, f] of Object.entries(fields))
    record[key] =
      f.type === "list" || f.type === "lines" ? [] : f.type === "toggle" ? true : f.type === "order" ? 0 : "";
  return record;
}
export function safeUrl(value) {
  if (typeof value !== "string" || !/^https:\/\//i.test(value) || /[\s\\]/.test(value)) return false;
  try {
    const url = new URL(value);
    return Boolean(url.hostname && !url.username && !url.password);
  } catch {
    return false;
  }
}
export class InputError extends Error {}
export function validate(fields, data) {
  if (!data || typeof data !== "object" || Array.isArray(fields) !== Array.isArray(data))
    throw new InputError("Invalid editor data.");
  const row = emptyRecord(fields);
  for (const [key, f] of Object.entries(fields)) {
    const raw = data[key];
    const fail = (reason) => {
      throw new InputError(f.label + " " + reason);
    };
    if (f.type === "list" || f.type === "lines") {
      if (!Array.isArray(raw) || raw.length > 80) fail("must be a list with up to 80 entries.");
      const items = f.type === "lines" ? raw.filter((item) => typeof item !== "string" || item.trim()) : raw;
      row[key] = items.map((item, i) => {
        if (f.type === "lines") {
          if (typeof item !== "string" || !item.trim() || item.length > 2000 || /[\r\n\0]/.test(item))
            fail("contains an invalid line.");
          return item.trim();
        }
        try {
          return validate(f.fields, item);
        } catch (error) {
          fail("row " + (i + 1) + " — " + error.message);
        }
      });
      continue;
    }
    if (f.type === "toggle") {
      if (typeof raw !== "boolean") fail("must be on or off.");
      row[key] = raw;
      continue;
    }
    if (f.type === "percent" || f.type === "order") {
      const n = Number(raw);
      if (
        (typeof raw !== "string" && typeof raw !== "number") ||
        String(raw).trim() === "" ||
        !Number.isFinite(n) ||
        (f.type === "order" ? !Number.isInteger(n) || Math.abs(n) > 1000000 : n < 0 || n > 100)
      )
        fail("is outside its allowed range.");
      row[key] = n;
      continue;
    }
    if (raw == null && f.optional) {
      row[key] = "";
      continue;
    }
    if (typeof raw !== "string" || raw.includes("\0")) fail("is invalid.");
    const v = raw.trim();
    if (!v && !f.optional) fail("is required.");
    if (
      v.length >
      (f.type === "code" ? 24000 : f.type === "long" ? 12000 : ["url", "image"].includes(f.type) ? 2048 : 240)
    )
      fail("is too long.");
    if (v) {
      if (f.type === "url" && !safeUrl(v)) fail("must be an HTTPS address.");
      if (f.type === "image" && !safeUrl(v) && !/^\/(?:[\w-]+\/)*[\w.-]+\.(?:png|webp|jpe?g|avif)$/i.test(v))
        fail("must be an HTTPS link or local image path.");
      if (f.type === "email" && !/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(v)) fail("is invalid.");
      if (f.type === "project" && !uuid.test(v)) fail("is invalid.");
      if (f.type === "slug" && (!slugPattern.test(v) || reserved.has(v) || v.length > 96))
        fail("must be a unique project URL using lowercase letters, digits and hyphens.");
      if (f.type === "icon" && !/^[a-z0-9-]{1,48}$/.test(v)) fail("is invalid.");
      if (f.type === "timezone") {
        try {
          new Intl.DateTimeFormat("en-GB", { timeZone: v });
        } catch {
          fail("is invalid.");
        }
      }
      if (f.type === "github" && !/^[a-z0-9][a-z0-9-]{0,38}$/i.test(v)) fail("is invalid.");
      if (f.type === "sha" && !/^[a-f0-9]{7,40}$/i.test(v))
        fail("must contain 7 to 40 hexadecimal characters.");
    }
    row[key] = v;
  }
  return row;
}
export function readStudy(value) {
  if (!value) return null;
  const study = validate(studyFields, value);
  if (study.languages.reduce((n, [, percent]) => n + percent, 0) > 100.51)
    throw new InputError("Language percentages exceed 100%.");
  return study;
}

// Contributor-only records share the existing case_study JSON column.
// Turning off a detailed write-up does not remove the project credits.
export function projectDetails(study, team, autoFolders = true) {
  const people = validate({ team: studyFields.team }, { team }).team;
  if (typeof autoFolders !== "boolean") throw new InputError("Choose a folder display mode.");
  const details = study ? readStudy({ ...study, team: people }) : { team: people };
  if (!autoFolders) return { ...details, autoFolders: false };
  return study || people.length ? details : null;
}
export function contributorsFor(data) {
  try {
    return validate({ team: studyFields.team }, data).team;
  } catch {
    return [];
  }
}
