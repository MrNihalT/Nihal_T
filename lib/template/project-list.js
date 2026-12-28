// The Blueprint diagram stays complete even when its schedule is collapsed.
const limit = 3;

export function initProjectList(root, ctx) {
  const section = root.querySelector("#projects, .project-grid");
  if (!section) return;
  const list = section.querySelector(".gn-grid, .os-files, .tm-files, .bp-table-wrap") ?? section;
  const rows = [
    ...section.querySelectorAll(
      ".gn-grid > li, .os-files > li, .tm-files > li, .bp-table--schedule tbody > tr, .project-card",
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
    const compact = small.matches && !expanded;
    rows.forEach((row, index) => row.toggleAttribute("data-collapsed", compact && index >= limit));
    button.hidden = !small.matches;
    button.setAttribute("aria-expanded", String(!compact));
    button.textContent = compact ? "Show all projects" : "Show less";
  }
  button.addEventListener(
    "click",
    () => {
      expanded = !expanded;
      update();
      const target = expanded ? rows[limit] : section;
      target.scrollIntoView({
        block: expanded ? "nearest" : "start",
        behavior: ctx.reducedMotion ? "instant" : "smooth",
      });
      if (expanded)
        (target.matches("a") ? target : target.querySelector("a"))?.focus({ preventScroll: true });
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
