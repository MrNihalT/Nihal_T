// Project snapshots from Shamil TP’s project pages at 99c847b and Nihal’s commit history.
// Supabase continues to own visibility, descriptions, contributions, links and event results.
export const caseStudies = new Map([
  [
    "regretmap",
    {
      subtitle: "A community map of travel lessons",
      role: "Co-developer · Interface, chat and PWA",
      overview:
        "My friend and MCA classmate Shamil TP and I built RegretMap overnight at Layover 2026. We wanted someone planning a trip to be able to read the story behind a recommendation, right down to the spot where it happened.",
      steps: [
        [
          "Find a destination",
          "Search places already on RegretMap or use Photon to find a town worldwide. If a place has no stories, the search suggests nearby destinations that do.",
        ],
        [
          "Explore the map",
          "Open a pin to read the story behind it. Filter by season or category, or switch to the heatmap to see where people have posted most often.",
        ],
        [
          "Before you go",
          "The destination page collects lessons from published stories. Each tip links to the accounts it draws on.",
        ],
        [
          "Ask travellers",
          "The chat stays in reach while you browse. If the stories don’t support an answer, the assistant says so.",
        ],
        ["Join a discussion", "Sign in to react to a travel lesson or follow a thread of replies."],
        [
          "Share a story",
          "Pick a point on the map, describe what happened and publish it. Moderators can review flagged posts.",
        ],
      ],
      tools: [
        ["Application", "Next.js 16 App Router, React 19 and TypeScript"],
        ["Interface", "Tailwind CSS 4 and an installable progressive web app"],
        ["Maps", "Leaflet, React Leaflet and OpenStreetMap tiles"],
        ["Place search", "Photon geocoding and autocomplete"],
        ["Storage & accounts", "Supabase PostgreSQL, row-level security and Supabase Auth"],
        ["Chat & summaries", "Google Gemini with server-side citation checks"],
        ["Validation", "Zod schemas and submission rate limits"],
        ["Tests & releases", "Vitest and GitHub Actions"],
      ],
      languages: [
        ["TypeScript", 44.4],
        ["PL/pgSQL", 25.7],
        ["JavaScript", 25.7],
        ["CSS + HTML", 4.1],
      ],
      skills: [
        ["Map navigation", "Keeping search, pins and the story feed easy to reach on small screens."],
        ["Persistent chat", "Letting someone ask a question without losing their place on the map."],
        ["PWA support", "Making the site installable from a browser."],
        ["Integration testing", "Tracing issues across the comments interface and AI responses."],
      ],
      features: [
        "Readers can trace a summary back to the traveller who shared the experience.",
        "A separate set of editorial notes covers destinations with fewer community stories.",
        "Travellers can pick an exact location, post a lesson and follow replies up to six levels deep.",
      ],
      commits: [
        ["Redesigned the interface", "5fc9e7db86b35d76bd3f43643b6680bd379ae724"],
        ["Added the landing page", "8a4bf17d941e77cd3ba1b5830bf4b4a704da7421"],
        ["Kept chat available while browsing", "20f8e6856f183c5eff1d9bde8bf2aad2aeaf51ad"],
        ["Updated the map", "989d7e0a956b0524ac7bf4eb3a6367c588628376"],
        ["Added PWA support", "df858463b3717af4f09409c0aba56b0c9cca5f26"],
      ],
      folders: `RegretMap/
├── src/
│   ├── app/             Pages and routes
│   ├── components/      Map, stories, chat and forms
│   └── lib/
│       ├── ai/          Gemini and citation checks
│       ├── chat/        Story retrieval and answers
│       └── data.ts      Destination and story queries
├── supabase/            Migrations, seed data and tests
└── .github/workflows/   Checks and releases`,
      architecture: [
        ["Browser and installed app", ["Map", "Story feed", "Chat", "Comments"]],
        ["Next.js server", ["Story retrieval", "Citation checks", "Summary cache", "Validation"]],
        ["Storage and identity", ["PostgreSQL", "Supabase Auth", "Row-level security"]],
        ["External services", ["OpenStreetMap", "Photon", "Gemini"]],
      ],
      team: [
        ["Nihal T", "MrNihalT", "Landing page, interface redesign, persistent chat and PWA support"],
        [
          "Shamil TP",
          "shamil-tp",
          "Project setup, map, database, authentication, comments and Gemini integration",
        ],
      ],
      metrics: [
        ["18", "My commits"],
        ["2", "Developers"],
        ["~300", "Tests"],
        ["9", "Migrations"],
        ["329", "Travel notes"],
        ["52", "Countries"],
      ],
      pipeline: [
        ["Push and pull request", "Lint, check types, run tests and build."],
        ["Release tag", "Validate the tag, rerun checks and create the GitHub release."],
      ],
      reference: "https://shamiltp.me/myProjectDetails/regretmap.html",
    },
  ],
  [
    "opspilot",
    {
      subtitle: "Incident investigation and recovery",
      role: "Co-developer · Dashboard, review workflow and API integration",
      overview:
        "We built OpsPilot as a team of four at Gateways 2026. My part was to help the person on call see which service failed, examine the proposed fix and decide whether to approve it.",
      steps: [
        [
          "Detect",
          "Repeated failed health checks open an incident. The timeline shows deployments and CI runs alongside the failures.",
        ],
        [
          "Investigate",
          "The backend collects logs, service health and dependency changes around the time of the incident.",
        ],
        [
          "Identify the cause",
          "Gemini proposes a cause and cites the evidence. The server drops references it cannot match to the incident.",
        ],
        [
          "Propose a fix",
          "The backend checks the suggested action against its allowed operations and records the exact parameters for review.",
        ],
        [
          "Review",
          "An operator can approve or reject the action. On approval, the backend checks the stored parameters again before running it.",
        ],
        ["Verify", "Six recovery checks determine whether the service is healthy again."],
        ["Report", "Operators can download the incident timeline and results as Markdown, JSON or PDF."],
      ],
      tools: [
        ["Dashboard", "Next.js, React, TypeScript and Tailwind CSS"],
        ["Event stream", "FastAPI and WebSockets"],
        ["Validation", "Pydantic request and response models"],
        ["Database", "PostgreSQL, SQLAlchemy and Alembic"],
        ["Investigation", "Gemini and read-only evidence queries"],
        ["Delivery", "GitHub Actions, webhooks and Docker Compose"],
      ],
      languages: [
        ["Python", 76.6],
        ["TypeScript", 23],
        ["Other", 0.4],
      ],
      skills: [
        ["Incident dashboards", "Connecting a service’s health to the incident that needs attention."],
        ["Review workflows", "Showing what an operator is being asked to approve."],
        ["API integration", "Following a failed request from a screen to the backend response."],
        ["Team development", "Integrating changes across the dashboard, API and webhook handlers."],
      ],
      features: [
        "The incident timeline updates as each check completes.",
        "Operators can review the evidence and the exact action before approval.",
        "A repeatable demo gives the team a way to walk through an incident together.",
      ],
      commits: [
        ["Worked on the initial project structure", "4fb1bc425781a6e941b6353030e16c4edeaf17d2"],
        ["Fixed service issues", "ead562adab511b431bc296b2886a36fa8ec8899d"],
        ["Fixed incident handling", "8f40e7920cc604405a5fc5af556b9d19d8932e46"],
        ["Built the review section", "285ff63d77be32b4c9956a6d942166051369184b"],
        ["Resolved API issues", "efe0ccc139d9bc0ec6c69ca35a068c76218b1151"],
      ],
      folders: `OopsPilot/
├── backend/
│   ├── app/
│   │   ├── api/         HTTP routes
│   │   ├── agents/      Investigation and recovery
│   │   └── websocket/   Live incident updates
│   ├── alembic/         Database migrations
│   └── tests/
├── frontend/            Next.js dashboard
└── .github/workflows/   Backend, frontend and Docker checks`,
      architecture: [
        ["Next.js dashboard", ["Service status", "Incident timeline", "Review screen"]],
        ["FastAPI", ["REST endpoints", "WebSockets", "Approval checks"]],
        ["Incident records", ["PostgreSQL", "SQLAlchemy", "Alembic"]],
        ["External services", ["GitHub", "Gemini"]],
      ],
      team: [
        ["Nihal T", "MrNihalT", "Service and incident views, review interface and API fixes"],
        ["Shamil TP", "shamil-tp", "Backend, deployment, CI and GitHub webhooks"],
        ["GiftyMerin", "GiftyMerin", "Team contributor"],
        ["ekthavijayesh", "ekthavijayesh", "Team contributor"],
      ],
      metrics: [
        ["17", "My commits"],
        ["4", "Contributors"],
        ["33", "API endpoints"],
        ["6", "Recovery checks"],
        ["10", "Tables"],
        ["6", "Migrations"],
      ],
      pipeline: [
        ["Backend", "Lint, run tests against PostgreSQL and check migrations."],
        ["Frontend", "Lint, check types and build the dashboard."],
        ["Docker", "Start the services and smoke-test the containers."],
      ],
      reference: "https://shamiltp.me/myProjectDetails/oopspilot.html",
    },
  ],
]);
