import { Suspense } from "react";
import { githubRepo, loadGithubTree } from "../../lib/githubTree.mjs";

function Entries({ items, depth = 0 }) {
  return (
    <ul>
      {items.map(({ name, folder, children }) => {
        const label = (
          <>
            <i className={folder ? "bi bi-folder2" : "bi bi-file-earmark-text"} aria-hidden="true" />
            {name}
            {folder ? "/" : ""}
          </>
        );
        return (
          <li key={name}>
            {children.length ? (
              <details open={depth === 0 && items.length <= 12}>
                <summary>{label}</summary>
                <Entries items={children} depth={depth + 1} />
              </details>
            ) : (
              <span>{label}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

async function LiveTree({ source, fallback }) {
  const tree = await loadGithubTree(source);
  if (!tree) return fallback;
  return (
    <>
      <p className="repo-caption">
        <a href={"https://github.com/" + tree.repo} target="_blank" rel="noopener noreferrer">
          {tree.repo} ↗
        </a>
        <span>{tree.limited ? "Partial outline" : "Folders and key files"}</span>
      </p>
      <div className="code-block repo-tree" tabIndex={0} role="region" aria-label="Folder structure">
        <Entries items={tree.items} />
      </div>
    </>
  );
}

// Let the surrounding page and any saved tree render while GitHub responds.
export default function FolderTree({ project, Section }) {
  const saved = project.study?.folders;
  const fallback = saved ? (
    <div className="code-block" tabIndex={0} role="region" aria-label="Folder structure">
      <pre>
        <code>{saved}</code>
      </pre>
    </div>
  ) : null;
  const automatic = project.autoFolders && githubRepo(project.source);
  if (!automatic && !saved) return null;
  return (
    <Section heading="Folder Structure">
      {automatic ? (
        <Suspense fallback={fallback || <p>Loading folders…</p>}>
          <LiveTree
            source={project.source}
            fallback={
              fallback || (
                <a href={project.source} target="_blank" rel="noopener noreferrer">
                  Browse files on GitHub ↗
                </a>
              )
            }
          />
        </Suspense>
      ) : (
        fallback
      )}
    </Section>
  );
}
