# Nihal T

Run `pnpm install --frozen-lockfile` and `pnpm dev` for a local preview.
Build with `pnpm build`. Without a Supabase connection the site uses
[local content](lib/fallbackData.js) and the bundled résumé.

For an existing database, apply the local file `supabase/portfolio-v2.sql`.
Supabase SQL files are intentionally excluded from Git.
See [Supabase setup](SUPABASE_SETUP.md) for configuration and admin instructions.

## Portfolio views

The six designs, design engine, variation presets, and styles in
[`lib/template`](lib/template) and [`public/portfolio`](public/portfolio)
are adapted from [Shamil TP’s portfolio at 99c847b](https://github.com/shamil-tp/portfolio./tree/99c847b).
That revision has no license file. Confirm permission with Shamil before publishing.
The Next.js app supplies [Nihal’s content](lib/content.js), reads Supabase on
the server, and uses local fonts and custom contact cards.

Open the design name in the dock to choose a view or click “Surprise me”.
The available IDs are `brutalist`, `depth`, `os`, `editorial`, `terminal` and
`blueprint`. Internal navigation keeps the current look in the same tab.
Reloading the homepage picks a different design unless the URL selects one.

- `/?design=blueprint&variation=19#projects` opens the horizontal cyanotype schematic.
  Select a project to highlight the technologies it shares with other projects.
  On small screens, the project schedule presents the same links.
- `/?design=blueprint&variation=1` opens the vertical schematic on desktop.
- `/?design=terminal` opens a macOS-style window with a simulated zsh prompt.
  Try `help`, `ls projects` or `open regretmap`. Use ⌘K or Ctrl+L to clear the session.
  Depth and Terminal keep a fixed palette. The other four designs vary with the seed.
- `/?design=depth` displays up to twelve project landmarks in the 3D scene.

Share project pages at `/projects/opspilot` or `/projects/regretmap`.
Project URLs are derived from titles. The earlier `/?project=opspilot` links
redirect to the corresponding page. The contact form opens a draft in the
visitor’s email app, and the visitor sends it from there.

## Content sources

- [Team project details](lib/caseStudies.js) use snapshot data from [RegretMap](https://shamiltp.me/myProjectDetails/regretmap.html) and [OpsPilot](https://shamiltp.me/myProjectDetails/oopspilot.html).
- [Design reference](https://shamiltp.me/) and [team results](https://shamiltp.me/achievements/)
- [OpsPilot contributions](https://github.com/shamil-tp/OopsPilot/commits?author=MrNihalT)
- [RegretMap contributions](https://github.com/shamil-tp/RegretMap/commits?author=MrNihalT)
- Experience, skills and undergraduate education come from Nihal’s bundled résumé. Nihal confirmed the 2026–28 MCA batch at Devagiri.
