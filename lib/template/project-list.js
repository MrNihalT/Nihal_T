// Keep the theme's own markup and filters. Only limit the rows that match.
const limit = 3;

export function initProjectList(root, ctx) {
  const section = root.querySelector("#projects, .project-grid");
  if (!section) return;
  const list =
    section.querySelector(".br-wall, .ed-stories, .os-files, .tm-files, .ix-list, .bp-table-wrap") ?? section;
  const rows = [
    ...section.querySelectorAll(
      ".ed-lead, .br-wall > li, .ed-stories > li, .os-files > li, .tm-files > li, .ix-list > li, .bp-table--schedule tbody > tr, .project-card",
    ),
  ];
  if (rows.length <= limit) return;

  const small = matchMedia("(max-width: 760px)");
  const options = { signal: ctx.signal };
  const button = document.createElement("button");
  const previousId = list.id;
  if (!previousId) list.id = "project-list";
  button.setAttribute("aria-controls", list.id);
  button.type = "button";
  button.className = "nt-project-toggle";
  list.after(button);
  let expanded = false;

  function update() {
    const matching = rows.filter((row) => !row.hidden);
    const compact = small.matches && !expanded && matching.length > limit;
    const hidden = new Set(compact ? matching.slice(limit) : []);
    rows.forEach((row) => row.toggleAttribute("data-collapsed", hidden.has(row)));
    button.hidden = !small.matches || matching.length <= limit;
    button.setAttribute("aria-expanded", String(!compact));
    button.textContent = compact ? "Show all projects" : "Show less";
    const output = section.querySelector("output");
    if (output && compact) output.textContent = `${limit} of ${matching.length} projects`;
    else if (output)
      output.textContent = matching.length + (matching.length === 1 ? " project" : " projects");
    section.dispatchEvent(new CustomEvent("projectschange", { detail: compact ? limit : rows.length }));
  }
  button.addEventListener(
    "click",
    () => {
      expanded = !expanded;
      update();
      const target = expanded ? rows.filter((row) => !row.hidden)[limit] : section;
      target.scrollIntoView({
        block: expanded ? "nearest" : "start",
        behavior: ctx.reducedMotion ? "instant" : "smooth",
      });
      if (expanded)
        (target.matches("a") ? target : target.querySelector("a"))?.focus({ preventScroll: true });
    },
    options,
  );
  section.addEventListener(
    "click",
    (event) => {
      if (event.target.closest("[data-filter]")) {
        expanded = false;
        update();
      }
    },
    options,
  );
  small.addEventListener("change", update, options);
  update();
  ctx.onCleanup(() => {
    rows.forEach((row) => row.removeAttribute("data-collapsed"));
    if (!previousId) list.removeAttribute("id");
    button.remove();
  });
}
