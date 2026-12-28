import { useState, useRef } from "react";
import {
  FileText,
  Folder,
  Cpu,
  Briefcase,
  Trophy,
  Mail,
  Minus,
  Square,
  X,
  FileDown,
} from "lucide-react";
import { titles, intro, SectionBody, Sections } from "./Content";

const icons = {
  projects: Folder,
  about: FileText,
  skills: Cpu,
  experience: Briefcase,
  achievements: Trophy,
  contact: Mail,
};
const extensions = { about: ".txt", skills: ".cfg", experience: ".log" };

function Window({ id, index, front, focus, close, minimize, ...props }) {
  const [max, setMax] = useState(false);
  const [pos, setPos] = useState(null);
  const drag = useRef(null);
  const Icon = icons[id];
  return (
    <section
      id={id}
      className={"window " + (front ? "front " : "") + (max ? "max" : "")}
      style={{ zIndex: index + 1, ...(max ? {} : pos) }}
      onPointerDown={focus}
      onFocus={focus}
    >
      <div
        className="bar"
        onDoubleClick={() => setMax(!max)}
        onPointerDown={(e) => {
          if (max || e.target.closest("button")) return;
          const box = e.currentTarget.parentElement.getBoundingClientRect();
          drag.current = [e.clientX - box.x, e.clientY - box.y];
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          setPos({
            left: Math.max(0, Math.min(innerWidth - 140, e.clientX - drag.current[0])),
            top: Math.max(0, Math.min(innerHeight - 90, e.clientY - drag.current[1])),
          });
        }}
        onLostPointerCapture={() => (drag.current = null)}
      >
        <Icon size={16} />
        {titles[id]}
        <button aria-label="Minimize" onClick={minimize}>
          <Minus />
        </button>
        <button aria-label="Maximize or restore" onClick={() => setMax(!max)}>
          <Square />
        </button>
        <button aria-label="Close window" onClick={close}>
          <X />
        </button>
      </div>
      <div className="address">
        Address <span>C:&#92;Nihal&#92;{titles[id]}</span>
      </div>
      <div className="window-body">
        <SectionBody id={id} {...props} />
      </div>
      <div className="status">
        {id === "projects" ? props.projects.length + " objects" : titles[id] + (extensions[id] || "")}
      </div>
    </section>
  );
}

export function Desktop(props) {
  const [windows, setWindows] = useState(props.projects.length ? ["about", "projects"] : ["about"]);
  const [hidden, setHidden] = useState([]);
  const [start, setStart] = useState(false);
  function show(id) {
    setStart(false);
    setWindows((prev) => (prev.at(-1) === id ? prev : [...prev.filter((k) => k !== id), id]));
    setHidden((prev) => prev.filter((k) => k !== id));
  }
  const front = windows.filter((id) => !hidden.includes(id)).at(-1);
  const shortcuts = (
    <>
      {props.sections.map((id) => {
        const Icon = icons[id];
        return (
          <button key={id} onClick={() => show(id)}>
            <Icon />
            {titles[id]}
            {extensions[id]}
          </button>
        );
      })}
      <a href="/api/resume/download" download>
        <FileDown />
        Résumé.pdf
      </a>
    </>
  );
  return (
    <main className="desk">
      <h1>
        Nihal T <small>Full Stack Developer</small>
      </h1>
      <nav aria-label="Desktop shortcuts">{shortcuts}</nav>
      {windows.map((id, i) => (
        <div key={id} hidden={hidden.includes(id)}>
          <Window
            {...props}
            id={id}
            index={i}
            front={id === front}
            focus={() => show(id)}
            close={() => setWindows((prev) => prev.filter((k) => k !== id))}
            minimize={() => setHidden((prev) => [...prev, id])}
          />
        </div>
      ))}
      <div className="taskbar">
        {start && <div className="start-menu">{shortcuts}</div>}
        <button onClick={() => setStart(!start)} aria-expanded={start}>
          <i />
          Start
        </button>
        {windows.map((id) => (
          <button key={id} aria-pressed={id === front} onClick={() => show(id)}>
            {titles[id]}
          </button>
        ))}
      </div>
    </main>
  );
}

export function Terminal(props) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [cleared, setCleared] = useState(false);
  const history = useRef([]),
    cursor = useRef(0);
  const commands = ["help", ...props.sections, "resume", "clear"];
  function run(value) {
    const command = value.trim().toLowerCase();
    if (!command) return;
    history.current.push(command);
    cursor.current = history.current.length;
    setInput("");
    if (command === "clear") {
      setCleared(true);
      setMessages([]);
      return;
    }
    setCleared(false);
    if (props.sections.includes(command)) {
      requestAnimationFrame(() => document.getElementById(command)?.scrollIntoView());
      return;
    }
    if (command === "resume") {
      location.assign("/api/resume/download");
      return;
    }
    setMessages((prev) => [
      ...prev.slice(-4),
      {
        command,
        text:
          command === "help"
            ? "Available commands → " + commands.join("  ")
            : "Unknown command. Type help for a list.",
      },
    ]);
    window.scrollTo(0, 0);
  }
  return (
    <main>
      <nav>
        <strong>[portfolio]</strong>
        {props.sections.map((id, i) => (
          <button key={id} onClick={() => run(id)}>
            {i}:{id}
          </button>
        ))}
      </nav>
      <div className="shell">
        <div className="lights">
          <i />
          <i />
          <i />
        </div>
        {!cleared && (
          <>
            <p>
              <b>nihal@portfolio</b>:~$ cat README.md
            </p>
            <h1># Nihal T</h1>
            <strong>Full Stack Developer · Kerala, India</strong>
            <p>{intro}</p>
            <p>
              Type <button onClick={() => run("help")}>help</button> or choose a command below.
            </p>
          </>
        )}
        <div aria-live="polite">
          {messages.map(({ command, text }, i) => (
            <p key={i}>
              $ {command}
              <br />
              {text}
            </p>
          ))}
        </div>
        {!cleared && <Sections {...props} />}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(input);
        }}
      >
        <div>
          {commands.map((id) => (
            <button key={id} type="button" onClick={() => run(id)}>
              {id}
            </button>
          ))}
        </div>
        <label>
          nihal@portfolio:~${" "}
          <input
            aria-label="Portfolio command"
            placeholder="type a command"
            autoComplete="off"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (!["ArrowUp", "ArrowDown"].includes(e.key)) return;
              e.preventDefault();
              cursor.current = Math.max(
                0,
                Math.min(history.current.length, cursor.current + (e.key === "ArrowUp" ? -1 : 1)),
              );
              setInput(history.current[cursor.current] || "");
            }}
          />
        </label>
      </form>
    </main>
  );
}
