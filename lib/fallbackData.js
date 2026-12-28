export const fallbackCv = {
  title: "Nihal T Full Stack Developer Resume",
  fileUrl: "/Nihal_T_FullStack_Developer_Python_.pdf",
};

export const teamProjects = [
  {
    id: "opspilot",
    title: "OpsPilot",
    description:
      "An incident response copilot that checks logs and deployment history, suggests a fix and waits for a human to approve it.",
    contribution:
      "I worked on the incident and service screens, built the review interface and fixed API integration issues with the team at Gateways 2026.",
    tech_stack: ["Next.js", "FastAPI", "PostgreSQL", "Gemini", "Docker"],
    source_url: "https://github.com/shamil-tp/OopsPilot",
    demo_url: "https://opspilot.shamiltp.me/",
    display_order: -2,
    is_featured: true,
  },
  {
    id: "regretmap",
    title: "RegretMap",
    description:
      "Travellers pin lessons from their trips on a shared map. An AI assistant answers questions using those first-hand accounts.",
    contribution:
      "I redesigned the interface, built the landing page and added a persistent AI assistant and PWA support. Shamil TP and I built RegretMap together at Layover 2026.",
    tech_stack: ["Next.js", "Supabase", "Leaflet", "Gemini", "Zod"],
    source_url: "https://github.com/shamil-tp/RegretMap",
    demo_url: "https://regret-map.shamiltp.me/",
    display_order: -1,
    is_featured: true,
  },
];

export const fallbackAchievements = [
  {
    id: "layover",
    title: "Layover 2026",
    event_dates: "10–11 Oct 2026",
    venue: "TinkerHub · TinkerSpace Calicut",
    result: "Top 13",
    description: "Our team built RegretMap overnight and made the top 13 projects.",
    project_id: "regretmap",
  },
  {
    id: "gateways",
    title: "Gateways 2026",
    event_dates: "30 Sep – 1 Oct 2026",
    venue: "CHRIST University · Bengaluru",
    result: "Top 37",
    description:
      "Our team placed in the top 37 with OpsPilot at 24° Shift, the international hackathon at Gateways.",
    project_id: "opspilot",
  },
];

export const fallbackProjects = [
  ...teamProjects,
  {
    id: "mallutyping",
    title: "MalluTyping",
    description:
      "A Malayalam typing tutor with guided lessons, a 3D InScript keyboard and instant feedback on each keystroke.",
    contribution:
      "I built the keyboard and Malayalam character lessons, then added progress tracking for speed, accuracy and completed stages so learners can resume where they left off.",
    tech_stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
    source_url: "https://github.com/MrNihalT/mallutyping",
    demo_url: "https://mallutyping.nihalt.in/",
  },
  {
    id: "byway",
    title: "BYWAY",
    description:
      "A learning platform where instructors publish courses, students take quizzes and both can follow progress through to certification.",
    contribution:
      "I built over 80 REST endpoints for the three user roles, including payments, assignments and chat. I integrated Razorpay and added email verification.",
    tech_stack: ["React", "Django REST", "PostgreSQL", "Razorpay"],
    source_url: "https://github.com/MrNihalT/Byway-E-Learning-Platform",
    demo_url: "https://byway-e-learning-platform.vercel.app/",
    display_order: 1,
    is_featured: true,
  },
  {
    id: "zoxilsi-studio",
    title: "zoxilsi Studio",
    description: "An open-source mesh gradient editor that renders colour transitions in the browser.",
    contribution:
      "I added an HSL blending mode, wrote the HSL-to-RGB conversion in GLSL and connected the shader to the editor controls.",
    tech_stack: ["Next.js", "Three.js", "WebGL", "GLSL"],
    source_url: "https://github.com/zoxilsi/studio",
    demo_url: "https://studio.zoxilsi.cc/",
  },
  {
    id: "kerala-coders-cafe",
    title: "Kerala Coders Cafe",
    description: "A community-built map for finding local food shops across Kerala.",
    contribution:
      "I improved map navigation and the Explore page, built profile and favourite shop features, and reduced repeated database queries.",
    tech_stack: ["Next.js", "Django REST", "PostgreSQL"],
    source_url: "https://github.com/KERALACODERSCAFE/Kerala-toddy-finder",
    demo_url: "https://www.keralacoderscafe.in/contributors",
  },
  {
    id: "tiqnia",
    title: "Tiqnia",
    description:
      "A college IT festival website with the event schedule, registration details and sponsor listings.",
    contribution:
      "I built the responsive event pages and connected them to Firebase so the organisers could update event information.",
    tech_stack: ["React", "Vite", "Firebase"],
    source_url: "https://github.com/MrNihalT/tiqnia-website",
    demo_url: "https://igfest.nihalt.in/",
  },
];

export const freelance = [
  {
    name: "Elara Stays",
    preview: "/portfolio/assets/elara-stays.jpg",
    domain: "elarastays.nihalt.in",
    href: "https://elarastays.nihalt.in/",
    description:
      "A Wayanad resort website where guests can compare stays, browse galleries and send booking enquiries.",
  },
  {
    name: "FD Events",
    preview: "/portfolio/assets/fd-events.jpg",
    domain: "fdevents.org",
    href: "https://fdevents.org/",
    description:
      "An event management and catering website for a Wayanad team, with service pages, event galleries and client reviews.",
  },
];
