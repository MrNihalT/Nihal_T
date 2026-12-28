import test from "node:test";
import assert from "node:assert/strict";
import { githubRepo, folderOutline, loadGithubTree } from "../lib/githubTree.mjs";
import { projectDetails, readStudy } from "../lib/editor-schema.mjs";
import { caseStudies } from "../lib/caseStudies.js";

const source = "https://github.com/example/my-app.git/";
const tree = (path) => ({ path, type: "tree" });
const file = (path) => ({ path, type: "blob" });

test("only GitHub repository roots can trigger public folder requests", async () => {
  assert.equal(githubRepo(source), "example/my-app");
  assert.equal(githubRepo("https://www.github.com/Org/project#readme"), "Org/project");
  for (const url of [
    "https://github.com/fake/..",
    "https://github.com.evil.invalid/org/project",
    "https://github.com@localhost/a/b",
    "https://github.com/org/project/tree/main",
    null,
  ]) {
    let called = false;
    assert.equal(
      await loadGithubTree(url, () => {
        called = true;
      }),
      null,
    );
    assert.equal(called, false);
  }
});

test("loads the default branch without credentials and groups folders and entry files", async () => {
  const result = await loadGithubTree(source, async (url, options) => {
    assert.equal(url, "https://api.github.com/repos/example/my-app/git/trees/HEAD?recursive=1");
    assert.equal(options.redirect, "error");
    assert.equal(options.next.revalidate, 3600);
    assert.equal(options.headers.Authorization, undefined);
    return Response.json({
      tree: [
        file("src/main.ts"),
        tree("src/lib"),
        tree("src"),
        tree("node_modules"),
        tree("dist"),
        tree(".github"),
        file(".env"),
        file("README.md"),
        file("photo.jpg"),
      ],
    });
  });
  assert.deepEqual(
    result.items.map(({ name }) => name),
    ["src", ".github", "README.md"],
  );
  assert.deepEqual(
    result.items[0].children.map((n) => n.name),
    ["lib", "main.ts"],
  );
});

test("failed requests and truncated API responses fall back, oversized views are bounded", async () => {
  for (const request of [
    () => Response.json({ message: "no" }, { status: 404 }),
    () => {
      throw Error("offline");
    },
    () => Response.json({ tree: [tree("src")], truncated: true }),
  ]) {
    assert.equal(await loadGithubTree(source, request), null);
  }
  const list = folderOutline({ tree: Array.from({ length: 400 }, (_, i) => tree("app" + i)) });
  assert.equal(list.items.length, 180);
  assert.equal(list.limited, true);
});

test("auto mode is optional and independent of contributor-only records", () => {
  assert.deepEqual(projectDetails(null, [], false), { team: [], autoFolders: false });
  const details = projectDetails({ ...caseStudies.get("opspilot"), folders: "" }, [], true);
  assert.equal(readStudy(details).folders, "");
  assert.throws(() => projectDetails(null, [], "false"));
});
