"use client";
import { useEffect } from "react";

export default function Portfolio({ content }) {
  useEffect(() => {
    let cancelled = false;
    const lifetime = new AbortController();
    if (!content && document.querySelector(".nt-github")) {
      import("../lib/template/calendar").then(({ initCalendar }) => {
        if (!cancelled) initCalendar(document, lifetime.signal);
      });
    }
    const picker = document.querySelector(".choose-design");
    const dismiss = (event) => {
      if (!picker?.open) return;
      if (event.type === "keydown") {
        if (event.key !== "Escape") return;
        picker.querySelector("summary").focus();
      } else if (picker.contains(event.target)) return;
      picker.open = false;
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", dismiss);
    const engine = content ? import("../lib/template/design-engine") : import("../lib/template/case-main");
    engine
      .then((module) => {
        if (!cancelled) return module.start(content);
      })
      .catch((error) => {
        console.error("Portfolio design unavailable", error);
        document.documentElement.classList.remove("is-design-loading");
      });
    return () => {
      cancelled = true;
      lifetime.abort();
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", dismiss);
    };
  }, [content]);
  return null;
}
