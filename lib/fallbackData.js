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
    id: "arts-management-system",
    title: "ARTS MANAGEMENT SYSTEM",
    description:
      "An event management platform built to streamline arts competitions. It supports custom user roles, judge scoring, and dynamic rankings. To ensure high performance, I implemented a Redis caching layer for the leaderboard. Built with React, Django, PostgreSQL, and Redis.",
    tech_stack: ["React", "Django", "PostgreSQL", "Redis"],
    source_url: "https://github.com/MrNihalT/Arts-Management",
    demo_url: "",
    display_order: 2,
    is_featured: true,
  },
  {
    id: "elara-stays",
    title: "ELARA STAYS",
    description:
      "ELARA STAYS is a luxury resort discovery and booking platform featuring dynamic category filtering, touch-responsive gallery modals, and an instant booking-enquiry system. To optimize performance and visibility, I implemented structured JSON-LD schemas for SEO and fluid GSAP scroll animations. Built with Next.js, React, GSAP, and Tailwind CSS.",
    tech_stack: ["Next.js", "React", "GSAP", "Tailwind CSS"],
    source_url: "https://github.com/MrNihalT/ELARA-STAYS",
    demo_url: "https://elarastays.nihalt.in/",
    display_order: 3,
    is_featured: true,
  },
  {
    id: "tiqnia",
    title: "TIQNIA",
    description:
      "Built and maintained the official IT Fest website for the Department of Computer Applications, WMO IG Arts and Science College, Wayanad using React.js, Vite, and Firebase. Developed responsive pages for event details, schedules, sponsors, and registration information, providing an intuitive user experience across devices.",
    tech_stack: ["React", "Vite", "Firebase"],
    source_url: "https://github.com/MrNihalT/tiqnia-website",
    demo_url: "https://igfest.nihalt.in/",
    display_order: 4,
    is_featured: true,
  },
  {
    id: "blog",
    title: "Blog",
    description:
      "A Django blog where writers create accounts, publish articles and manage their own posts.",
    tech_stack: ["Django"],
    source_url: "https://github.com/MrNihalT/blog",
    demo_url: "",
    display_order: 5,
    is_featured: true,
  },
];
