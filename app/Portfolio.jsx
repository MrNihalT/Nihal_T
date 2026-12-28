"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  Shuffle,
  ChevronDown,
  Check,
  Menu,
  X,
  ArrowRight,
  Download,
  MapPin,
  ArrowDown,
  MoveHorizontal,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  List,
  Box,
} from "lucide-react";
import { titles, intro, skills, Socials, Sections, CaseStudy, slug, projectName } from "./Content";
import { Desktop, Terminal } from "./Modes";

const designs = {
  depth: "Depth",
  brutalist: "Brutalist",
  os: "Desktop OS",
  editorial: "Editorial",
  terminal: "Terminal",
  blueprint: "Blueprint",
};
const ids = Object.keys(designs);

function Dock({ design, change }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    function outside(e) {
      if (!ref.current?.contains(e.target) || e.key === "Escape") setExpanded(false);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", outside);
    };
  }, []);
  function choose(id) {
    setExpanded(false);
    change(id);
  }
  return (
    <aside className="dock" aria-label="Site design" ref={ref}>
      {expanded && (
        <div className="options">
          {ids.map((id) => (
            <button key={id} onClick={() => choose(id)} aria-pressed={id === design}>
              {designs[id]} {id === design && <Check size={16} />}
            </button>
          ))}
        </div>
      )}
      <button aria-expanded={expanded} className="current" onClick={() => setExpanded(!expanded)}>
        <span>Design</span> {designs[design]} <small>{ids.indexOf(design) + 1}/6</small>{" "}
        <ChevronDown size={14} />
      </button>
      <button
        className="shuffle"
        aria-label="Surprise me"
        onClick={() =>
          choose(
            ids[(ids.indexOf(design) + 1 + Math.floor(Math.random() * (ids.length - 1))) % ids.length],
          )
        }
      >
        <Shuffle size={16} /> <span>Surprise me</span>
      </button>
    </aside>
  );
}

function Logo() {
  return (
    <a className="brand" href="#top" aria-label="Nihal T home">
      <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
        <path d="M2 27V5h6l13 13V5h6v22h-6L8 14v13Z" />
        <circle cx="29" cy="3" r="3" fill="var(--accent)" />
      </svg>
      Nihal T
    </a>
  );
}
function Header({ sections, design, cv }) {
  const [open, setOpen] = useState(false);
  const date = new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const resume = (
    <a className="resume" href={cv.fileUrl} target="_blank" rel="noreferrer">
      Résumé <Download size={16} />
    </a>
  );
  return (
    <header className="mast">
      <div className="wrap">
        {design === "editorial" ? (
          <>
            <div className="issue">
              Kerala, India <span>{date}</span>
              {resume}
            </div>
            <h1>Nihal T</h1>
            <em>Full Stack Developer · Python & React</em>
          </>
        ) : (
          <Logo />
        )}
        {design === "blueprint" && (
          <div className="spec">
            Discipline
            <br />
            Full Stack Development
          </div>
        )}
        <nav className={open ? "expanded" : ""} aria-label="Primary">
          {sections.map((id, i) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
              {design === "blueprint" && "0" + (i + 1) + " "}
              {titles[id]}
            </a>
          ))}
        </nav>
        {design !== "editorial" && resume}
        <button
          className="mobile-nav"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function City({ projects, openProject }) {
  const canvas = useRef(null),
    labels = useRef(null),
    model = useRef(null);
  const [mode, setMode] = useState("loading");
  const [list, setList] = useState(false);
  useEffect(() => {
    let cancelled = false;
    import("./city")
      .then(({ createCity }) => {
        if (cancelled) return;
        if (!canvas.current.getContext("webgl2", { alpha: true, antialias: true })) {
          setMode("static");
          return;
        }
        model.current = createCity(canvas.current, Array.from(labels.current.children), (i) =>
          openProject(projects[i]),
        );
        setMode("ready");
      })
      .catch(() => {
        if (!cancelled) setMode("static");
      });
    return () => {
      cancelled = true;
      model.current?.dispose();
    };
  }, [projects, openProject]);
  return (
    <div
      className="city"
      onKeyDown={(e) => {
        if (!list && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          model.current?.rotate(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className={"scene " + mode + (list ? " off" : "")}>
        <canvas
          ref={canvas}
          aria-label="3D project map. Use left and right arrows to rotate."
          tabIndex={list ? -1 : 0}
        />
        <div className="pins" ref={labels}>
          {projects.slice(0, 8).map((p) => (
            <button key={p.id} onClick={() => openProject(p)} aria-label={p.title}>
              <i />
              <span>
                {p.title.toLowerCase() === "arts management system" ? "Arts Fest" : projectName(p.title)}
              </span>
            </button>
          ))}
        </div>
      </div>
      {list && (
        <div className="model-list">
          <h2>Projects</h2>
          {projects.map((p, i) => (
            <button key={p.id} onClick={() => openProject(p)}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {projectName(p.title)} <ArrowRight size={17} />
            </button>
          ))}
        </div>
      )}
      <div className="model-tools">
        {!list && mode === "ready" && (
          <>
            <button aria-label="Rotate left" onClick={() => model.current.rotate(-1)}>
              <ChevronLeft />
            </button>
            <button onClick={() => model.current.rotate(0)}>
              <RotateCcw /> Reset view
            </button>
            <button aria-label="Rotate right" onClick={() => model.current.rotate(1)}>
              <ChevronRight />
            </button>
          </>
        )}
        <button onClick={() => setList(!list)}>
          {list ? (
            <>
              <Box /> Model view
            </>
          ) : (
            <>
              <List /> List view
            </>
          )}
        </button>
      </div>
      {!list && mode === "ready" && (
        <p className="drag">
          <MoveHorizontal size={16} /> Drag to rotate <b>·</b> Select a building
        </p>
      )}
    </div>
  );
}

function Blueprint({ projects, openProject }) {
  return (
    <div className="schematic">
      <span>Fig. 01 / Project index</span>
      {projects.map((p, i) => (
        <button key={p.id} onClick={() => openProject(p)}>
          <span>P{String(i + 1).padStart(2, "0")}</span>
          <strong>{projectName(p.title)}</strong>
          <i />
          <span>{p.tech_stack[0]}</span>
        </button>
      ))}
    </div>
  );
}

function Standard(props) {
  const { design } = props;
  return (
    <>
      <Header {...props} />
      {design === "brutalist" && (
        <div className="ticker" aria-hidden="true">
          {Object.values(skills)
            .join(" · ")
            .split(" · ")
            .map((s, i) => (
              <span key={i}>{s} ◆ </span>
            ))}
        </div>
      )}
      <main id="main">
        <section className="hero wrap">
          <div className="lead">
            {design !== "editorial" && (
              <>
                <div className="location">
                  <MapPin size={16} /> Kerala, India
                </div>
                <h1>
                  Nihal <span>T</span>
                  <b>.</b>
                </h1>
                <h2>Full Stack Developer</h2>
              </>
            )}
            <p>{intro}</p>
            <div className="actions">
              <a className="primary" href="#projects">
                View projects <ArrowRight />
              </a>
              <a className="secondary" href="/api/resume/download" download>
                Résumé <Download />
              </a>
            </div>
            <Socials />
          </div>
          {design === "depth" && <City {...props} />}
          {design === "brutalist" && (
            <div className="stamp">
              KERALA
              <br />
              INDIA ✸
            </div>
          )}
          {design === "editorial" && (
            <figure>
              <img src="/taj.jpg" alt="Nihal at the Taj Mahal" />
              <figcaption>Fig. 01 &nbsp; Nihal T, Agra</figcaption>
            </figure>
          )}
          {design === "blueprint" && <Blueprint {...props} />}
          {design === "depth" && (
            <a href="#about" className="scroll">
              <ArrowDown size={17} /> Scroll to explore
            </a>
          )}
        </section>
        <Sections {...props} />
      </main>
    </>
  );
}

export default function Portfolio({ projects, achievements, cv, initialDesign, initialProject }) {
  const [design, setDesign] = useState(ids.includes(initialDesign) ? initialDesign : "depth");
  const [project, setProject] = useState(projects.find((p) => slug(p) === initialProject));
  const sections = Object.keys(titles).filter(
    (id) => (id !== "achievements" || achievements.length) && (id !== "projects" || projects.length),
  );
  const openProject = useCallback((p) => {
    const url = new URL(location.href);
    if (p) url.searchParams.set("project", slug(p));
    else url.searchParams.delete("project");
    history.replaceState(null, "", url);
    setProject(p);
  }, []);
  function change(id) {
    const url = new URL(location.href);
    url.searchParams.set("design", id);
    url.hash = "";
    history.replaceState(null, "", url);
    setDesign(id);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  const props = { design, projects, achievements, cv, sections, openProject };
  return (
    <div id="top" className={"site " + design}>
      {design === "os" ? (
        <Desktop {...props} />
      ) : design === "terminal" ? (
        <Terminal {...props} />
      ) : (
        <Standard key={design} {...props} />
      )}
      <Dock design={design} change={change} />
      {project && (
        <CaseStudy
          project={project}
          event={achievements.find((a) => a.project_id === project.id)}
          close={() => openProject(null)}
        />
      )}
    </div>
  );
}
