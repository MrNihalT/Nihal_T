# Nihal T

Run `pnpm install --frozen-lockfile` and `pnpm dev` for a local preview.
Build with `pnpm build`. Without a Supabase connection the site uses
[local content](lib/fallbackData.js) and the bundled résumé.

For an existing database, apply the local file `supabase/portfolio-v2.sql`.
Supabase SQL files are intentionally excluded from Git.
See [Supabase setup](SUPABASE_SETUP.md) for configuration and admin instructions.

## Portfolio views

The original designs, design engine, variation presets, and styles in
[`lib/template`](lib/template) and [`public/portfolio`](public/portfolio)
are adapted from [Shamil TP’s portfolio at 99c847b](https://github.com/shamil-tp/portfolio./tree/99c847b).
That revision has no license file. Confirm permission with Shamil before publishing.
The Next.js app supplies [Nihal’s content](lib/content.js), reads Supabase on
the server, and uses local fonts and custom contact cards.

A fresh session starts on the blue Blueprint layout (variation 19). Open the design name in the dock to choose a view or click “Surprise me”.
The six IDs are `brutalist`, `os`, `editorial`, `terminal`, `blueprint` and `index`. Internal navigation keeps the current look in the same tab.
Reloading the homepage picks a different design unless the URL selects one.

- `/?design=blueprint&variation=19#projects` opens the horizontal cyanotype schematic.
  Select a project to highlight the technologies it shares with other projects.
  On small screens the schematic uses two columns, followed by the project schedule. At widths up to 760px, lists start with three projects and can expand in place.
- `/?design=blueprint&variation=1` opens the vertical schematic on desktop.
- `/?design=terminal` opens a macOS-style window with a simulated zsh prompt.
  Try `help`, `ls projects` or `open regretmap`. Use ⌘K or Ctrl+L to clear the session.
  Desktop OS, Terminal and Project Index keep a fixed palette. The other three designs vary with the seed.
- `/?design=index` opens the mobile-first Project Index with hackathon and open-source filters.
- `/?design=os` opens a Mac-inspired desktop with a menu bar and app dock.

Share project pages at `/projects/opspilot` or `/projects/regretmap`.
Project URLs are derived from titles. The earlier `/?project=opspilot` links
redirect to the corresponding page. The contact form opens a draft in the
visitor’s email app, and the visitor sends it from there.

## Activity and project data

- The clock always shows `Asia/Kolkata`. The server checks the public [GitHub calendar](https://github.com/MrNihalT) hourly through `/api/github`. A dated snapshot covers upstream outages and calendar markup changes. Run `node --test scripts/github-calendar.test.mjs` to check the parser.
- [Public content](lib/content.js) filters out Blog and Arts Management System without deleting Supabase rows. Elara Stays and FD Events appear under Freelance showcase. Update their links and preview images in [fallbackData.js](lib/fallbackData.js).
- Supabase visibility and ordering still control the main project list. Local project records supplement older tech labels and missing contribution descriptions.

## Content sources

- [Team project details](lib/caseStudies.js) use snapshot data from [RegretMap](https://shamiltp.me/myProjectDetails/regretmap.html) and [OpsPilot](https://shamiltp.me/myProjectDetails/oopspilot.html).
- [Design reference](https://shamiltp.me/) and [team results](https://shamiltp.me/achievements/)
- [OpsPilot contributions](https://github.com/shamil-tp/OopsPilot/commits?author=MrNihalT)
- [RegretMap contributions](https://github.com/shamil-tp/RegretMap/commits?author=MrNihalT)
- Experience and project information follow [Nihal’s active résumé](https://www.nihalt.in/api/resume/download). The public education section lists the current MCA course at Devagiri.
