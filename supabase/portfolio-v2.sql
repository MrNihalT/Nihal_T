-- Apply once to an existing portfolio, or after setup.sql on a new project.
-- Safe to rerun. Existing project descriptions, visibility and CVs stay intact.
begin;

alter table public.projects add column if not exists contribution text;

create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null unique,
  event_dates text not null,
  venue text not null,
  result text not null,
  description text not null,
  project_id uuid references public.projects(id) on delete set null,
  certificate_url text check (certificate_url is null or certificate_url like 'https://%'),
  display_order integer not null default 0,
  is_visible boolean not null default true
);

alter table public.achievements enable row level security;
grant select on public.achievements to anon, authenticated;
grant select, insert, update, delete on public.achievements to service_role;
drop policy if exists "Visible portfolio achievements" on public.achievements;
create policy "Visible portfolio achievements" on public.achievements
  for select to anon, authenticated using (is_visible);

insert into public.projects
  (title, description, contribution, tech_stack, source_url, demo_url, display_order)
values
  ('OpsPilot',
   'An incident response copilot that checks logs and deployment history, suggests a fix and waits for a human to approve it.',
   'I worked on the incident and service screens, built the review interface and fixed API integration issues with the team at Gateways 2026.',
   array['Next.js', 'FastAPI', 'PostgreSQL', 'Gemini', 'Docker'],
   'https://github.com/shamil-tp/OopsPilot', 'https://opspilot.shamiltp.me/', -2),
  ('RegretMap',
   'Travellers pin lessons from their trips on a shared map. An AI assistant answers questions using those first-hand accounts.',
   'I redesigned the interface, built the landing page and added a persistent AI assistant and PWA support. Shamil TP and I built RegretMap together at Layover 2026.',
   array['Next.js', 'Supabase', 'Leaflet', 'Gemini', 'Zod'],
   'https://github.com/shamil-tp/RegretMap', 'https://regret-map.shamiltp.me/', -1)
on conflict (title) do nothing;

insert into public.achievements
  (title, event_dates, venue, result, description, project_id, display_order)
values
  ('Layover 2026', '10–11 Oct 2026', 'TinkerHub · TinkerSpace Calicut', 'Top 13',
   'Our team built RegretMap overnight and made the top 13 projects.',
   (select id from public.projects where title = 'RegretMap'), 1),
  ('Gateways 2026', '30 Sep – 1 Oct 2026', 'CHRIST University · Bengaluru', 'Top 37',
   'Our team placed in the top 37 with OpsPilot at 24° Shift, the international hackathon at Gateways.',
   (select id from public.projects where title = 'OpsPilot'), 2)
on conflict (title) do nothing;

commit;
