// A narrow project directory with the same reading order on phones and laptops.
const marks = {
  opspilot: '<path d="M2 12h5l3-8 4 16 3-8h5"/>',
  regretmap: '<path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  mallutyping:
    '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8"/>',
  byway: '<path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7"/>',
  "zoxilsi-studio": '<circle cx="9" cy="9" r="6"/><circle cx="15" cy="15" r="6"/>',
  "kerala-coders-cafe":
    '<path d="M4 8h13v6a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6ZM17 9h2a3 3 0 0 1 0 6h-2M8 3v2m5-2v2"/>',
  tiqnia: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v5m8-5v5M3 11h18m-13 5h3"/>',
};
function mark(slug) {
  return `<svg aria-hidden="true" class="ix-mark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(marks, slug) ? marks[slug] : '<path d="m8 6-6 6 6 6m8-12 6 6-6 6"/>'}</svg>`;
}

export function render(c, h) {
  const { person, projects, achievements } = c;
  const topics = ["All", "Hackathons", "Open source"];
  const rows = projects
    .map((p) => {
      const event = achievements.find((e) => e.project === p.slug);
      const topic = event ? 1 : p.kicker.startsWith("Open source") ? 2 : 0;
      return `<li data-topic="${topic}"><a class="ix-entry" href="${h.esc(p.caseStudy)}">
      <span class="ix-symbol">${mark(p.slug)}</span>
      <div><h3>${h.esc(p.name)}</h3><p>${h.esc(event ? event.event + " · " + event.result : p.kicker)}</p></div>
      <span class="ix-arrow" aria-hidden="true">↗</span></a></li>`;
    })
    .join("");
  return `<main class="ix" id="main" tabindex="-1">
    <header class="ix-hero">
      <div class="ix-profile">${h.portrait(person.portrait, { loading: "eager" })}
        <div><h1>${h.esc(person.name)}</h1><p>${h.esc(person.role)} · ${h.esc(person.focus)}</p></div>
      </div>
      <p class="ix-intro">${h.esc(person.tagline)}</p>
      <nav class="ix-links" aria-label="Quick links"><a href="#about">Profile</a><a href="#freelance">Freelance</a><a href="${h.esc(person.resume.href)}">Résumé ↗</a><a href="/contact">Contact ↗</a></nav>
    </header>
    <section id="projects">
      <div class="ix-title"><h2>Project index</h2><output aria-live="polite">${projects.length} projects</output></div>
      <div class="ix-filter" role="group" aria-label="Filter projects">
      ${topics.map((topic, i) => `<button type="button" data-filter="${i}" aria-pressed="${i === 0}">${topic}</button>`).join("")}</div>
      <ul class="ix-list">${rows}</ul><p class="ix-empty" hidden>No projects in this category.</p>
    </section>
    <section id="achievements"><h2>Hackathons &amp; achievements</h2>
      ${achievements.map((e) => `<a class="ix-event" href="/achievements#event-${h.esc(e.id)}"><span>${h.esc(e.event)}<small>${h.esc(e.org)}</small></span><strong>${h.esc(e.result)} ↗</strong></a>`).join("")}
    </section>
    <section id="about"><h2>About me</h2>
      ${person.about.map((p) => `<p>${h.esc(p)}</p>`).join("")}
      <a href="/about">Full profile ↗</a>
    </section>
    <section id="skills"><h2>Skills</h2><dl>${c.skills.map((g) => `<div><dt>${h.esc(g.group)}</dt><dd>${g.items.map(h.esc).join(" · ")}</dd></div>`).join("")}</dl></section>
    <section id="experience"><h2>Experience &amp; education</h2>
      ${c.experience.map((e) => `<article><small>${h.dateRange(e)}</small><h3>${h.esc(e.org)}</h3><p>${h.esc(e.role)}</p></article>`).join("")}
      ${c.education.map((e) => `<article><small>${h.esc(e.meta[0])}</small><h3>${h.esc(e.title)}</h3><p>${h.esc(e.org)}</p></article>`).join("")}
    </section>
    ${h.highlights(c)}
    <section id="contact"><h2>Get in touch</h2>
      <a href="${h.esc(h.mailto(c.contact.email))}">${h.esc(c.contact.email)} ↗</a>
      <nav class="ix-links" aria-label="Profiles">${h.socialLinksHTML(c.socials)}</nav>
    </section>
  </main>`;
}

export function init(root, ctx) {
  const items = [...root.querySelectorAll("[data-topic]")];
  const buttons = root.querySelectorAll("[data-filter]");
  for (const button of buttons)
    button.addEventListener(
      "click",
      () => {
        const value = button.dataset.filter;
        for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
        for (const item of items) item.hidden = value !== "0" && value !== item.dataset.topic;
        const count = items.filter((item) => !item.hidden).length;
        root.querySelector("output").textContent = count + (count === 1 ? " project" : " projects");
        root.querySelector(".ix-empty").hidden = count > 0;
      },
      { signal: ctx.signal },
    );
}
