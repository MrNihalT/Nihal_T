import { linkedInHandle, linkedInUrl } from "./profile.js";
import { freelance } from "./fallbackData.js";
export const siteDefaults = {
  profile: {
    name: "Nihal T",
    role: "Full Stack Developer",
    focus: "MCA Student",
    status: "Open to new opportunities",
    tagline: "I build applications with a focus on backend engineering, system design and scalability.",
    about: [
      "I’m Nihal T, a full stack developer based in Kerala, India. I build applications for clients and contribute to open source projects, with a focus on backend engineering.",
      "I design REST APIs, model data in PostgreSQL and build authentication and access controls. My main interest is how systems scale, from choosing indexes and caching frequently requested data to keeping services reliable under load.",
      "I’m pursuing a Master of Computer Applications at St. Joseph’s College (Autonomous), Devagiri, Kozhikode. I expect to graduate in 2028.",
    ],
    photo: "/taj.jpg",
    location: "Kerala, India",
    email: "nihal.chiyoor@gmail.com",
    message: "Email me about a project or an opening on your team.",
    github: "MrNihalT",
    resumeLabel: "Resume (PDF)",
    description:
      "Nihal T, full stack developer and MCA student in Kerala, India. Explore my work in backend engineering, scalable applications and system design.",
    timeZone: "Asia/Kolkata",
    zoneLabel: "IST",
  },
  socials: {
    items: [
      {
        id: "github",
        label: "GitHub",
        handle: "MrNihalT",
        href: "https://github.com/MrNihalT",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: linkedInHandle,
        href: linkedInUrl,
      },
      {
        id: "twitter-x",
        label: "X",
        handle: "@_nihaal_t",
        href: "https://x.com/_nihaal_t",
      },
      {
        id: "instagram",
        label: "Instagram",
        handle: "@_nihaal_t",
        href: "https://www.instagram.com/_nihaal_t",
      },
    ],
  },
  skills: {
    items: [
      {
        group: "Languages",
        items: ["Python", "JavaScript", "TypeScript", "Java", "C++", "C"],
      },
      {
        group: "Frontend",
        items: ["React", "Next.js", "Redux Toolkit", "Tailwind CSS", "SCSS"],
      },
      {
        group: "Backend",
        items: ["Django", "Django ORM", "Node.js", "Express.js", "FastAPI", "REST API"],
      },
      {
        group: "Data",
        items: ["PostgreSQL", "MySQL", "Redis", "Supabase"],
      },
      {
        group: "Tools",
        items: ["Git", "GitHub", "Docker", "Postman", "Swagger / OpenAPI"],
      },
      {
        group: "Engineering",
        items: ["API design", "Role-based access", "Caching", "Unit testing", "CI/CD"],
      },
    ],
  },
  education: {
    items: [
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
  },
  experience: {
    items: [
      {
        role: "Open Source Contributor",
        org: "Kerala Coders Cafe",
        start: "May 2026",
        end: "Present",
        bullets: [
          "I worked on map navigation, the Explore page and responsive layouts.",
          "I built REST API endpoints for profiles and favourite shops and connected them to the Next.js interface.",
        ],
      },
      {
        role: "Open Source Contributor",
        org: "zoxilsi Studio",
        start: "Jul 2026",
        end: "Aug 2026",
        bullets: [
          "I added HSL colour blending to the mesh gradient editor and implemented the colour conversion in a WebGL shader.",
        ],
      },
    ],
  },
  freelance: { items: freelance.map(({ domain, ...site }) => site) },
  pages: {
    about: "About Nihal T",
    aboutIntro: "Full Stack Developer · MCA Student at St. Joseph’s College (Autonomous), Devagiri.",
    projects: "Project Contributions",
    projectsIntro: "A look at how each project works, the technologies behind it and my contributions.",
    achievements: "Hackathons & Achievements",
    achievementsIntro: "The hackathons I’ve entered, what our teams built and how we placed.",
    contact: "Contact & Inquiries",
    contactIntro: "Get in touch about engineering roles, freelance projects or technical collaboration.",
  },
};
export const categories = {
  opspilot: ["AI Agents · DevOps", "robot"],
  regretmap: ["Maps · Community · AI", "geo-alt"],
  byway: ["Education · Video Streaming", "journal-bookmark"],
  mallutyping: ["Malayalam · Typing", "keyboard"],
  "zoxilsi-studio": ["Open source · Graphics", "palette"],
  "kerala-coders-cafe": ["Open source · Maps", "map"],
};
