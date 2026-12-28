# Nihal T

Run `pnpm install --frozen-lockfile` and `pnpm dev` for a local preview.
Build with `pnpm build`. Without a Supabase connection the site uses
[local content](lib/fallbackData.js) and the bundled résumé.

For an existing database, apply [portfolio-v2.sql](supabase/portfolio-v2.sql).
See [Supabase setup](SUPABASE_SETUP.md) for configuration and admin instructions.

## Portfolio views

Depth opens by default. Use the design picker, shuffle button or a query parameter
such as `/?design=terminal`. The other values are `depth`, `brutalist`, `os`,
`editorial` and `blueprint`. Share a case study with `/?project=opspilot` or
`/?design=editorial&project=regretmap`. Project links are derived from titles.

The 3D map shows the first eight visible projects in display order. List view and
the Projects section contain all of them. Drag the map or focus it and use the
left and right arrow keys. Browsers without WebGL get a static render and the list.
The terminal accepts section names, help, resume and clear. Desktop OS uses a
Start menu, draggable windows and a taskbar.

## Content sources

- [Design reference](https://shamiltp.me/) and [team results](https://shamiltp.me/achievements/)
- [OpsPilot contributions](https://github.com/shamil-tp/OopsPilot/commits?author=MrNihalT)
- [RegretMap contributions](https://github.com/shamil-tp/RegretMap/commits?author=MrNihalT)
- Experience, skills and education come from Nihal’s bundled résumé.
