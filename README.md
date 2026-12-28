# Nihal T

Run `pnpm install --frozen-lockfile` and `pnpm dev` for a local preview.
Build with `pnpm build`. Without a Supabase connection the site uses
[local content](lib/fallbackData.js) and the bundled résumé.

For an existing database, apply the local file `supabase/portfolio-v3.sql`.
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
The four IDs are `os`, `terminal`, `blueprint` and `generative`. Internal navigation keeps the current look in the same tab.
Reloading the homepage picks a different design unless the URL selects one.

- `/?design=blueprint&variation=19#projects` opens the horizontal cyanotype schematic.
  Select a project to highlight the technologies it shares with other projects.
  On small screens the schematic shows all projects in two columns, followed by the project schedule. At widths up to 760px, lists start with three projects and can expand in place.
- `/?design=blueprint&variation=1` opens the vertical schematic on desktop.
- `/?design=terminal` opens a macOS-style window with a simulated zsh prompt.
  Try `help`, `ls projects` or `open regretmap`. Use ⌘K or Ctrl+L to clear the session.
  Desktop OS and Terminal keep a fixed palette. Blueprint and Generative vary with the seed.
- `/?design=generative` opens the tile pattern. Select “Regenerate pattern” to rotate the tiles. Each project keeps its own symbol across the homepage and case study.
- `/?design=os` starts with all windows closed. Select a folder or file to open it, or use the app dock on larger screens.

Share project pages at `/projects/opspilot` or `/projects/regretmap`.
The editor suggests a slug from the title when creating a project. Renaming an existing project preserves its URL unless you also edit the slug. The earlier `/?project=opspilot` links
redirect to the corresponding page. The contact form opens a draft in the
visitor’s email app, and the visitor sends it from there.

## Activity and project data

- The profile clock defaults to `Asia/Kolkata` (IST). The server checks the public [GitHub calendar](https://github.com/MrNihalT) hourly through `/api/github`. A dated snapshot covers upstream outages and calendar markup changes. Run `node --test scripts/github-calendar.test.mjs` to check the parser.
- The migration hides Tiqnia, Blog, Arts Management System and duplicate freelance projects on first setup. Use the visibility switch in Projects to publish or hide a row. The Freelance tab controls the separate showcase for Elara Stays and FD Events.
- Edit the site at `/admin`. Both team projects have a detailed case study in the project editor. The local defaults in [siteDefaults.js](lib/siteDefaults.js) and [caseStudies.js](lib/caseStudies.js) support disconnected previews.
- Run `node --test scripts/*.test.mjs` to check the calendar, editor, case studies and contact cards.

## Content sources

- [Team project details](lib/caseStudies.js) use snapshot data from [RegretMap](https://shamiltp.me/myProjectDetails/regretmap.html) and [OpsPilot](https://shamiltp.me/myProjectDetails/oopspilot.html).
- [Design reference](https://shamiltp.me/) and [team results](https://shamiltp.me/achievements/)
- [OpsPilot contributions](https://github.com/shamil-tp/OopsPilot/commits?author=MrNihalT)
- [RegretMap contributions](https://github.com/shamil-tp/RegretMap/commits?author=MrNihalT)
- Experience and project information follow [Nihal’s active résumé](https://www.nihalt.in/api/resume/download). The public education section lists the current MCA course at Devagiri.

## Desktop wallpaper

The [green hill wallpaper](public/portfolio/assets/green-hill.jpg) is an original Windows XP–inspired image made with the built-in image generator and exported as a JPEG.

**Generation prompt**

> Create a widescreen, photorealistic Windows XP–inspired wallpaper with a single rolling green hill, vivid blue sky and scattered white clouds. Keep the left edge clear for icons. No text, buildings, trees or interface.
