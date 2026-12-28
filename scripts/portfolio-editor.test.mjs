import test from "node:test";
import assert from "node:assert/strict";
import { siteDefaults } from "../lib/siteDefaults.js";
import { caseStudies } from "../lib/caseStudies.js";
import { makeCards } from "../lib/template/cards.js";
import {
  sections,
  projectFields,
  achievementFields,
  emptyRecord,
  validate,
  projectDetails,
  contributorsFor,
  readStudy,
  InputError,
  slugify,
} from "../lib/editor-schema.mjs";

test("each managed site section can round-trip through the editor", () => {
  assert.deepEqual(Object.keys(sections).sort(), Object.keys(siteDefaults).sort());
  for (const [key, section] of Object.entries(sections)) {
    assert.deepEqual(validate(section.fields, siteDefaults[key]), siteDefaults[key]);
  }
});

test("both team studies retain the complete structure and optional collaborator columns", () => {
  for (const key of ["regretmap", "opspilot"]) {
    const sample = caseStudies.get(key);
    const study = readStudy(sample);
    assert.deepEqual(study, sample);
    assert.equal(study.features.length, 10);
    assert.equal(study.team.length, key === "opspilot" ? 4 : 2);
    assert.equal(study.commits.length, 5);
    assert.ok(
      study.steps.length && study.metrics.length && study.pipeline.length && study.architecture.length,
    );
    study.team[1][3] = "";
    assert.deepEqual(readStudy(study).team[1], study.team[1]);
  }
  assert.equal(readStudy(null), null);
});

test("invalid links, numeric values and malformed lists cannot be saved", () => {
  const study = caseStudies.get("opspilot");
  for (const changes of [
    {
      languages: [
        ["A", 70],
        ["B", 50],
      ],
    },
    { commits: [["Bad reference", "not-a-commit"]] },
    { team: [["A", "invalid handle", "Role", "", ""]] },
    { links: [["Profile", "javascript:alert(1)"]] },
    { links: [["URL", "https://user:secret@example.com/"]] },
    { steps: Array(81).fill(["One", "Step"]) },
    { tools: [{ name: "Malformed" }] },
  ])
    assert.throws(() => readStudy({ ...study, ...changes }), InputError);
  for (const changes of [
    { photo: "//external.invalid" },
    { timeZone: "unknown" },
    { github: "user/path" },
    { email: "not-an-email" },
  ]) {
    assert.throws(
      () => validate(sections.profile.fields, { ...siteDefaults.profile, ...changes }),
      InputError,
    );
  }
});

test("project fields exclude unknown keys and keep a stable URL", () => {
  const row = {
    ...emptyRecord(projectFields),
    title: "Example",
    slug: slugify("New Project!"),
    description: "Description",
    category: "Web",
    icon: "code-square",
    tech_stack: [" React ", "", "Node.js"],
    id: "ignored",
    extra: "ignored",
  };
  const saved = validate(projectFields, row);
  assert.equal(saved.slug, "new-project");
  assert.deepEqual(saved.tech_stack, ["React", "Node.js"]);
  assert.ok(!("id" in saved || "extra" in saved));
  for (const changes of [
    { slug: "elara-stays" },
    { slug: "/admin" },
    { display_order: 2.5 },
    { is_featured: "yes" },
    { demo_url: "http://example.com" },
  ]) {
    assert.throws(() => validate(projectFields, { ...row, ...changes }), InputError);
  }
  const achievement = {
    ...emptyRecord(achievementFields),
    title: "Event",
    event_dates: "2026",
    venue: "College",
    description: "Description",
    result: "Result",
    project_id: "invalid",
  };
  assert.throws(() => validate(achievementFields, achievement), InputError);
});

test("contact artwork escapes edited labels and uses the profile and social link", () => {
  const profile = { ...siteDefaults.profile, name: "A <B> & Co" };
  const cards = makeCards({
    person: profile,
    contact: profile,
    socials: siteDefaults.socials.items,
    github: profile.github,
  });
  const back = decodeURIComponent(cards[0].back);
  assert.match(back, /A &lt;B&gt; &amp; Co/);
  assert.match(back, /linkedin.com\/in\/mrnihalt/);
});

test("project credits can be edited without requiring a detailed write-up", () => {
  const contributor = ["Developer", "", "Backend", "", "https://example.com"];
  const brief = projectDetails(null, [contributor]);
  assert.deepEqual(brief, { team: [contributor] });
  const detailed = projectDetails(caseStudies.get("opspilot"), brief.team);
  assert.deepEqual(detailed.team, [contributor]);
  assert.deepEqual(projectDetails(null, detailed.team), brief);
  assert.equal(projectDetails(null, []), null);
  assert.deepEqual(contributorsFor(null), []);
  assert.throws(() => projectDetails(null, [["Name", "bad name", "", "", ""]]), InputError);
  assert.throws(() => projectDetails(null, [["Name", "", "", "", "javascript:alert(1)"]]), InputError);
});
