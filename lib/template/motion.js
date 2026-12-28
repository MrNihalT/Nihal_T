import { gsap } from "gsap";
import { media } from "./interactions.js";

// Existing data-reveal elements keep their theme animation. Everything else
// remains readable before initialization and when motion is disabled.
const targets = [
  ".bp-section__head",
  ".bp-table tbody tr",
  ".bp-detail",
  ".br-section h2",
  ".ed-section h2",
  ".ix-hero",
  ".ix > section > h2",
  ".ix-list > li",
  ".ix-event",
  ".ix article",
  ".ix #about p",
  ".ix #skills dl > div",
  ".ix #contact nav",
  ".tm-cmd",
  ".tm-files > li",
  ".os-file",
  ".os-log__entry",
  ".os-group",
  ".os-about",
  ".nt-github",
  ".nt-client",
  ".card-3d-toolbar",
  ".project-header .header-info",
  ".page-header .container",
  ".content-section",
  ".sidebar-widget",
  ".project-card",
].join(",");

export function initMotion(root, ctx) {
  if (!window.IntersectionObserver) return;
  const running = new Set();
  let observer;
  function stop() {
    observer?.disconnect();
    running.forEach((tween) => tween.revert());
    running.clear();
  }
  function setup() {
    stop();
    if (ctx.reducedMotion) return;
    observer = new IntersectionObserver((entries) => {
      let i = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const tween = gsap.fromTo(
          target,
          { opacity: 0.25, y: 12 },
          {
            opacity: 1,
            y: 0,
            delay: Math.min(i++, 5) * 0.045,
            duration: 0.44,
            ease: "power2.out",
            clearProps: "opacity,transform",
            onComplete: () => running.delete(tween),
          },
        );
        running.add(tween);
      }
    });
    root.querySelectorAll(targets).forEach((item) => {
      if (!item.closest("[data-reveal]")) observer.observe(item);
    });
  }
  setup();
  media.reduce.addEventListener("change", setup, { signal: ctx.signal });
  ctx.onCleanup(stop);
}
