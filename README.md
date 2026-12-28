# Nihal T

Run `pnpm install --frozen-lockfile` and `pnpm dev` for a local preview.
Build with `pnpm build`. Without a Supabase connection the site uses
[local content](lib/fallbackData.js) and the bundled résumé.

For an existing database, apply the local file `supabase/portfolio-v3.sql`.
Supabase SQL files are intentionally excluded from Git.
See [Supabase setup](SUPABASE_SETUP.md) for configuration and admin instructions.

## Portfolio views

My portfolio runs on Next.js with Supabase content management, local fonts and four interactive designs. The first visit in a tab opens a visual chooser. The selected design stays in place across pages and reloads. Open the design name in the dock to switch or click “Surprise me” for another view.

The four IDs are `os`, `terminal`, `blueprint` and `generative`.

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

## GitHub folder structure

For a project with a public GitHub repository, enter the repository root in **Source code**. The case study shows expandable folders and selected entry files from the default branch. The server requests [GitHub tree metadata](https://docs.github.com/en/rest/git/trees#get-a-tree) on demand with one-hour revalidation. No token, webhook or SQL migration is needed. Large trees are limited to six levels and 180 entries. Build output and dependency folders are omitted.

To use a handwritten outline, turn off **Automatically show folders from GitHub** under Projects. The saved manual tree is also the fallback for unavailable repositories. Without a saved tree, the page links to the repository.

## Project credits

Each project can list contributors, responsibilities and profile links. Edit these under **Projects → Contributors**. The detailed case studies for [OpsPilot](https://nihalt.in/projects/opspilot) and [RegretMap](https://nihalt.in/projects/regretmap) include team credits and my individual commits.

## Desktop wallpaper

The [green hill wallpaper](public/portfolio/assets/green-hill.jpg) is an original Windows XP–inspired image made with the built-in image generator and exported as a JPEG.

**Generation prompt**

> Create a widescreen, photorealistic Windows XP–inspired wallpaper with a single rolling green hill, vivid blue sky and scattered white clouds. Keep the left edge clear for icons. No text, buildings, trees or interface.

## Copyright

© 2026 Nihal T. All rights reserved for my original portfolio content and code. Third-party components retain their respective licenses.
