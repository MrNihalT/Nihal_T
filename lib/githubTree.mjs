// Only a public repository root can supply a tree. Never forward credentials or
// fetch a visitor-supplied host. HEAD follows the repository's default branch.
export function githubRepo(url) {
  if (typeof url !== "string") return null;
  const match =
    /^https:\/\/(?:www\.)?github\.com\/([a-z0-9][a-z0-9-]{0,38})\/([\w.-]{1,104})\/?(?:[?#].*)?$/i.exec(url);
  if (!match) return null;
  const name = match[2].replace(/\.git$/i, "");
  return /[a-z0-9_-]/i.test(name) && name.length <= 100 ? match[1] + "/" + name : null;
}

const skip = new Set([
  "node_modules",
  "build",
  "dist",
  "coverage",
  "vendor",
  "target",
  "__pycache__",
  "venv",
  "out",
]);
const visible = (name) => name === ".github" || (!name.startsWith(".") && !skip.has(name));
const entryFile =
  /^(readme(?:\.md)?|package\.json|pyproject\.toml|requirements\.txt|manage\.py|dockerfile|(?:docker-)?compose\.ya?ml|(?:index|main|app|page|layout|server|routes)\.(?:[jt]sx?|html|py|rs|go)|go\.mod|cargo\.toml)$/i;

// Keep the response small even when a repo contains thousands of assets.
// Prefer shallow directories to deeply nested paths and always report limits.
export function folderOutline(data) {
  if (!Array.isArray(data?.tree) || data.truncated) return null;
  const paths = [];
  let limited = false;
  for (const item of data.tree) {
    if (typeof item?.path !== "string" || /[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(item.path))
      continue;
    const parts = item.path.split("/");
    if (!parts.every((name) => name && visible(name))) continue;
    const folder = item.type === "tree";
    if (!folder && (item.type !== "blob" || !entryFile.test(parts.at(-1)))) continue;
    if (parts.length > 6) {
      limited = true;
      continue;
    }
    paths.push({ parts, folder });
  }
  paths.sort((a, b) => a.parts.length - b.parts.length || Number(b.folder) - Number(a.folder));
  const root = { children: [] };
  const nodes = new Map([["", root]]);
  const limit = 180;
  for (const { parts, folder } of paths.slice(0, limit)) {
    const name = parts.pop();
    const parent = nodes.get(parts.join("/"));
    if (!parent) continue;
    const node = { name, folder, children: [] };
    parent.children.push(node);
    if (folder) nodes.set([...parts, name].join("/"), node);
  }
  if (!root.children.length) return null;
  return { items: root.children, limited: limited || paths.length > limit };
}

export async function loadGithubTree(source, request = fetch) {
  const repo = githubRepo(source);
  if (!repo) return null;
  try {
    const res = await request("https://api.github.com/repos/" + repo + "/git/trees/HEAD?recursive=1", {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "nihalt.in-portfolio" },
      redirect: "error",
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const tree = folderOutline(await res.json());
    return tree ? { repo, ...tree } : null;
  } catch {
    // Rate limits, private repositories and network failures use the saved outline.
    return null;
  }
}
