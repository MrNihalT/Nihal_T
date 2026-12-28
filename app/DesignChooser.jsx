"use client";

import { useEffect, useRef } from "react";
import { registry } from "../lib/template/design-registry";

const labels = {
  blueprint: "Project schematic",
  os: "Files and folders",
  terminal: "Interactive shell",
  generative: "Geometric patterns",
};

function Preview({ id, name }) {
  if (id === "os")
    return (
      <div className="preview-os">
        <div>
          <b>▣</b> Finder　 File　 View
        </div>
        <span />
        <span />
        <span />
        <footer>
          {["#4eaafe", "#fff", "#ffbd26", "#2fb575", "#fc7356"].map((color) => (
            <i key={color} style={{ background: color }} />
          ))}
        </footer>
      </div>
    );
  if (id === "terminal")
    return (
      <div className="preview-shell">
        <div>
          <header>
            <i />
            <i />
            <i />
            　-zsh
          </header>
          <b>~ %</b> whoami
          <br />
          {name}
          <br />
          <br />
          <b>~ %</b> ls
          <br />
          <em>projects/　about.md</em>
          <br />
          <b>~ %</b> ▌
        </div>
      </div>
    );
  if (id === "blueprint")
    return (
      <div className="preview-plan">
        <svg viewBox="0 0 320 148" fill="none" stroke="currentColor">
          <path d="M15 15H305V133H15Z M15 109H305M220 109V133M270 109V133" opacity=".68" />
          <path d="M82 44H120V82H144M82 86H113V43H144M176 43H202V86H238M176 82H196V44H238M83 86H144" />
          {[
            [36, 32],
            [36, 74],
            [238, 32],
            [238, 74],
          ].map(([x, y], i) => (
            <g key={i} transform={"translate(" + x + " " + y + ")"}>
              <rect width="46" height="24" />
              <path d="M6 7H34M6 13H25M6 17H17" opacity=".7" />
            </g>
          ))}
          <circle cx="160" cy="43" r="16" />
          <circle cx="160" cy="43" r="5" fill="currentColor" />
          <circle cx="160" cy="82" r="16" />
          <path d="M154 82H166M160 76V88" />
          <g fill="currentColor" stroke="none" fontSize="10" fontFamily="monospace">
            <text x="23" y="125">
              SYSTEM DESIGN
            </text>
            <text x="228" y="125">
              01/04
            </text>
            <text x="279" y="125">
              A3
            </text>
          </g>
        </svg>
      </div>
    );
  return (
    <div className="preview-art">
      <svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 32 }, (_, i) => {
          const colors = ["#1c211c", "#efeccf", "#ff5c30", "#abaaf9", "#e2ed72"];
          const x = (i % 8) * 40,
            y = Math.floor(i / 8) * 40;
          return (
            <g
              key={i}
              transform={"translate(" + x + " " + y + ") rotate(" + (((i * 17) % 7) % 4) * 90 + " 20 20)"}
            >
              <rect width="40.2" height="40.2" fill={colors[i % 5]} />
              <path
                fill={colors[(i + (i % 3) + 1) % 5]}
                d={
                  [
                    "M0 0H40A40 40 0 0 1 0 40Z",
                    "M0 40Q0 0 40 0Q40 40 0 40",
                    "M0 20A20 20 0 1 0 40 20A20 20 0 1 0 0 20",
                    "M0 0L40 40H0Z",
                    "M0 0H40V20A20 20 0 0 1 0 20Z",
                  ][((i * 7) % 6) % 5]
                }
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
export default function DesignChooser({ person, choose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    el.querySelector("h2").focus({ preventScroll: true });
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="first-view"
      aria-labelledby="first-title"
      onCancel={(e) => {
        e.preventDefault();
        choose("blueprint");
      }}
    >
      <div className="first-wrap">
        <div className="first-person">
          <img width="42" height="42" src={person.photo} alt="" />
          <div>
            <strong>{person.name}</strong>
            <span>
              {person.role} · {person.focus}
            </span>
          </div>
        </div>
        <h2 id="first-title" tabIndex={-1}>
          Choose your view
        </h2>
        <div className="first-grid">
          {Object.keys(labels).map((id) => (
            <button type="button" key={id} onClick={() => choose(id)}>
              <div aria-hidden="true" className="first-art">
                <Preview id={id} name={person.name} />
              </div>
              <span>
                <strong>{registry.designs.find((d) => d.id === id).name}</strong>
                <small>{labels[id]}</small>
              </span>
              <svg
                aria-hidden="true"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
              >
                <path d="M4 12h16m-7-7 7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
        <p>Switch views anytime from the Design menu.</p>
      </div>
    </dialog>
  );
}
