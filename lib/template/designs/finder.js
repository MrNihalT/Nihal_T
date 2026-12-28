// Enhance the server-rendered document only while the desktop theme is active.
export function enhanceCase(ctx) {
  const desk = document.querySelector(".finder");
  if (!desk) return;
  const frame = desk.querySelector(".finder-frame");
  const toolbar = desk.querySelector(".finder-toolbar");
  const page = desk.querySelector(".finder-page");
  const sidebar = desk.querySelector(".finder-sidebar");
  const restore = desk.querySelector(".finder-restore");
  const button = (action) => toolbar.querySelector('[data-command="' + action + '"]');
  const narrow = matchMedia("(max-width:900px)");
  const listen = (el, event, fn) => el.addEventListener(event, fn, { signal: ctx.signal });
  const menus = Array.from(desk.querySelectorAll(".finder-menu"));
  const closeMenus = (except) =>
    menus.forEach((menu) => {
      if (menu !== except) menu.open = false;
    });
  const isMinimized = () => desk.classList.contains("minimized");
  const setMini = (mini) => {
    desk.classList.toggle("minimized", mini);
    if (mini) restore.focus();
    else button("minimize").focus();
  };
  function setSidebar(on) {
    desk.classList.toggle("show-folders", on);
    button("sidebar").setAttribute("aria-expanded", String(on));
  }
  function center() {
    frame.style.removeProperty("translate");
  }
  function resetLayout() {
    center();
    setSidebar(!narrow.matches);
  }
  resetLayout();
  listen(narrow, "change", resetLayout);
  listen(window, "resize", center);
  function zoom() {
    center();
    if (isMinimized()) setMini(false);
    const expanded = desk.classList.toggle("maximized");
    button("zoom").setAttribute("aria-pressed", String(expanded));
  }
  // Use real browser history when it points to another portfolio page. A shared
  // direct link always has a safe route back to its enclosing folder.
  function adjacent(delta) {
    const nav = window.navigation;
    if (!nav?.currentEntry) return null;
    const url = nav.entries()[nav.currentEntry.index + delta]?.url;
    if (!url) return null;
    const target = new URL(url);
    return target.origin === location.origin &&
      /^\/(?:projects(?:\/[a-z0-9-]+)?|about|contact|achievements)?$/.test(target.pathname)
      ? target
      : null;
  }
  const update = () => {
    button("forward").disabled = !adjacent(1);
  };
  update();
  listen(window, "pageshow", update);
  listen(window, "hashchange", update);
  const commands = {
    minimize: () => setMini(true),
    restore: () => setMini(false),
    zoom,
    center: () => {
      desk.classList.remove("maximized");
      button("zoom").setAttribute("aria-pressed", "false");
      center();
      setMini(false);
    },
    sidebar: () => setSidebar(!desk.classList.contains("show-folders")),
    print: () => window.print(),
    back: () => {
      if (adjacent(-1)) history.back();
      else location.assign(location.pathname.startsWith("/projects/") ? "/projects" : "/");
    },
    forward: () => {
      if (adjacent(1)) history.forward();
    },
  };
  listen(document, "click", (event) => {
    const menu = event.target.closest(".finder-menu");
    closeMenus(event.target.closest("summary") ? menu : null);
    const action = event.target.closest("[data-command]")?.dataset.command;
    if (action && Object.hasOwn(commands, action)) commands[action]();
    else if (narrow.matches && !sidebar.contains(event.target)) setSidebar(false);
  });
  listen(document, "keydown", (event) => {
    if (event.key !== "Escape") return;
    const open = menus.find((m) => m.open);
    if (open) {
      closeMenus();
      open.querySelector("summary").focus();
    } else if (narrow.matches) setSidebar(false);
  });
  listen(toolbar, "dblclick", (event) => {
    if (!event.target.closest("a, button, details")) zoom();
  });
  let drag;
  listen(toolbar, "pointerdown", (event) => {
    if (
      event.button !== 0 ||
      narrow.matches ||
      desk.classList.contains("maximized") ||
      event.target.closest("a, button, details")
    )
      return;
    const box = frame.getBoundingClientRect();
    drag = { left: box.left - event.clientX, top: box.top - event.clientY };
    toolbar.setPointerCapture(event.pointerId);
  });
  listen(toolbar, "lostpointercapture", () => {
    drag = null;
  });
  listen(toolbar, "pointermove", (event) => {
    if (!drag) return;
    const x = Math.max(0, Math.min(innerWidth - frame.offsetWidth, event.clientX + drag.left));
    const y = Math.max(34, Math.min(innerHeight - toolbar.offsetHeight - 8, event.clientY + drag.top));
    frame.style.translate = x - frame.offsetLeft + "px " + (y - frame.offsetTop) + "px";
  });
  if (location.hash)
    requestAnimationFrame(() =>
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: "start" }),
    );
  ctx.onCleanup(() => {
    closeMenus();
    center();
    desk.classList.remove("maximized", "minimized", "show-folders");
    page.scrollTop = 0;
  });
}
