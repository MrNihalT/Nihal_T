import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCalendar } from "../lib/githubCalendar.mjs";

function calendar(size) {
  return Array.from({ length: size }, (_, i) => {
    const date = new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10);
    const text = i === 0 ? "No contributions" : i === 1 ? "1 contribution" : "2 contributions";
    return `<td id="cell-${i}" data-date="${date}" data-level="${i % 5}"></td>
    <tool-tip for="cell-${i}">${text} on ${date}.</tool-tip>`;
  })
    .reverse()
    .join("");
}

test("matches GitHub tooltips by cell and reorders dates", () => {
  const data = parseCalendar(calendar(365));
  assert.equal(data.start, "2026-01-01");
  assert.equal(data.levels.slice(0, 7), "0123401");
  assert.deepEqual(data.counts.slice(0, 3), [0, 1, 2]);
  assert.equal(data.counts.length, 365);
});
test("rejects incomplete, empty or ambiguous calendars", () => {
  const html = calendar(365);
  for (const input of [
    "",
    calendar(50),
    html.replace("cell-83", "missing"),
    html.replace("2026-03-02", "2026-03-03"),
  ]) {
    assert.throws(() => parseCalendar(input), /Incomplete/);
  }
});
