"use client";
import { useEffect, useState, useTransition } from "react";
import { githubRepo } from "../../lib/githubTree.mjs";
import { useRouter } from "next/navigation";
import { saveContent, deleteItem } from "./actions";
import {
  sections,
  projectFields,
  achievementFields,
  studyFields,
  emptyRecord,
  slugify,
} from "../../lib/editor-schema.mjs";

const { team, ...detailsFields } = studyFields;
const contributorFields = { team };
function Fields({ fields, value, onChange, projects }) {
  const update = (key, v) => {
    const next = Array.isArray(value) ? [...value] : { ...value };
    if (
      key === "title" &&
      fields === projectFields &&
      !value.id &&
      (!value.slug || value.slug === slugify(value.title))
    )
      next.slug = slugify(v);
    next[key] = v;
    onChange(next);
  };
  return (
    <div className="fields">
      {Object.entries(fields).map(([key, f]) => {
        const v = value[key] ?? "";
        const change = (x) => update(key, x);
        if (f.type === "list") {
          const rows = value[key] || [];
          const move = (i, j) => {
            const next = [...rows];
            next.splice(j, 0, ...next.splice(i, 1));
            change(next);
          };
          return (
            <details key={key} className="wide group">
              <summary>
                {f.label}
                <span>{rows.length}</span>
              </summary>
              {rows.map((row, i) => (
                <div className="entry" key={i}>
                  <div className="entrybar">
                    <b>
                      {i + 1} &nbsp;{" "}
                      {Object.values(row)
                        .find((x) => typeof x === "string")
                        ?.slice(0, 42)}
                    </b>
                    <button type="button" aria-label="Move up" disabled={!i} onClick={() => move(i, i - 1)}>
                      ↑
                    </button>
                    <button
                      type="button"
                      aria-label="Move down"
                      disabled={i === rows.length - 1}
                      onClick={() => move(i, i + 1)}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => change(rows.filter((_, j) => i !== j))}
                    >
                      Remove
                    </button>
                  </div>
                  <Fields
                    fields={f.fields}
                    value={row}
                    onChange={(item) => change(rows.map((r, j) => (i === j ? item : r)))}
                    projects={projects}
                  />
                </div>
              ))}
              <button className="add" type="button" onClick={() => change([...rows, emptyRecord(f.fields)])}>
                ＋ {key === "team" ? "Add contributor" : "Add row"}
              </button>
            </details>
          );
        }
        const input = { value: v, onChange: (e) => change(e.target.value) };
        if (f.type === "toggle")
          return (
            <label className="toggle" key={key}>
              <input type="checkbox" checked={!!v} onChange={(e) => change(e.target.checked)} />
              {f.label}
            </label>
          );
        const multi = ["lines", "long", "code"].includes(f.type);
        return (
          <label key={key} className={multi ? "wide" : ""}>
            {f.label}
            {f.optional && <small> · optional</small>}
            {f.type === "lines" && <small> · one per line</small>}
            {f.type === "project" ? (
              <select {...input}>
                <option value="">None</option>
                {projects.map((p) => (
                  <option value={p.id} key={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
            ) : f.type === "lines" ? (
              <textarea
                rows={Math.min(12, Math.max(3, v.length + 1))}
                value={v.join("\n")}
                onChange={(e) => change(e.target.value.split("\n"))}
              />
            ) : multi ? (
              <textarea rows={f.type === "code" ? 14 : 4} className={f.type} {...input} />
            ) : (
              <input
                type={
                  ["order", "percent"].includes(f.type)
                    ? "number"
                    : f.type === "email"
                      ? "email"
                      : f.type === "url"
                        ? "url"
                        : "text"
                }
                step={f.type === "percent" ? "any" : undefined}
                {...input}
              />
            )}
          </label>
        );
      })}
    </div>
  );
}

export default function Editor({ kind, initial, projects }) {
  const router = useRouter();
  const id = initial?.id || null;
  const project = kind === "projects";
  const fields = project
    ? projectFields
    : kind === "achievements"
      ? achievementFields
      : sections[kind].fields;
  const [value, setValue] = useState(
    () =>
      (project && initial
        ? {
            ...initial,
            autoFolders: initial.case_study?.autoFolders !== false,
            team: initial.case_study?.team ?? [],
            case_study: initial.case_study?.subtitle ? initial.case_study : null,
          }
        : initial) || {
        ...emptyRecord(fields),
        ...(project ? { icon: "code-square", category: "Full Stack", team: [], autoFolders: true } : {}),
      },
  );
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState("");
  const [pending, start] = useTransition();
  useEffect(() => {
    if (!dirty) return;
    function warn(e) {
      e.preventDefault();
      e.returnValue = "";
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  function edit(next) {
    setValue(next);
    setMessage("");
    setDirty(true);
  }
  function submit(remove) {
    if (remove && !confirm("Permanently delete " + value.title + "?")) return;
    start(async () => {
      setMessage("");
      const data = value;
      const result = remove ? await deleteItem(kind, id) : await saveContent(kind, id, data);
      if (result.error) {
        setMessage(result.error);
        return;
      }
      setDirty(false);

      setMessage("Saved");
      if (remove || (!id && result.id))
        router.replace("/admin?tab=" + kind + (remove ? "" : "&id=" + result.id) + "&status=saved");
      router.refresh();
    });
  }
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit(false);
      }}
    >
      <fieldset disabled={pending}>
        <Fields fields={fields} value={value} onChange={edit} projects={projects} />
        {project && (
          <div className="study">
            <label className="toggle">
              <input
                type="checkbox"
                checked={value.autoFolders}
                onChange={(e) => edit({ ...value, autoFolders: e.target.checked })}
              />
              Automatically show folders from GitHub
            </label>
            <p>
              {value.autoFolders
                ? githubRepo(value.source_url)
                  ? "The case study checks " +
                    githubRepo(value.source_url) +
                    " for updates hourly. A saved manual tree is used if GitHub is unavailable."
                  : "Enter a public GitHub repository URL in Source code to enable automatic folders."
                : "Only a manual folder tree from the detailed case study will be shown."}
            </p>
            <Fields
              fields={contributorFields}
              value={{ team: value.team }}
              onChange={({ team }) => edit({ ...value, team })}
              projects={projects}
            />
            <label className="toggle">
              <input
                type="checkbox"
                checked={Boolean(value.case_study)}
                onChange={(e) => {
                  if (
                    !e.target.checked &&
                    !confirm("Remove the detailed case study when you save this project?")
                  )
                    return;
                  edit({ ...value, case_study: e.target.checked ? emptyRecord(detailsFields) : null });
                }}
              />
              Detailed case study
            </label>
            {value.case_study && (
              <Fields
                fields={detailsFields}
                value={value.case_study}
                onChange={(case_study) => edit({ ...value, case_study })}
                projects={projects}
              />
            )}
          </div>
        )}
      </fieldset>
      <div className="savebar">
        {id && (
          <button type="button" className="danger" disabled={pending} onClick={() => submit(true)}>
            Delete
          </button>
        )}
        <span aria-live="polite" className={message && message !== "Saved" ? "danger" : ""}>
          {message || (dirty ? "Unsaved changes" : "")}
        </span>
        <button className="primary" disabled={pending} type="submit">
          {pending ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
