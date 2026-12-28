// The public profile calendar has one cell per date and one associated tooltip
// per cell. Keep only dates, numeric counts and GitHub's colour levels.
export function parseCalendar(html) {
  const counts = new Map();
  for (const [, tag, value] of html.matchAll(/<tool-tip\b([^>]*)>\s*(No|[\d,]+) contributions? on /gi)) {
    const id = tag.match(/\bfor="([^"]+)"/)?.[1];
    if (id) counts.set(id, value.toLowerCase() === "no" ? 0 : Number(value.replaceAll(",", "")));
  }
  const days = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/gi)) {
    const date = cell.match(/data-date="(\d{4}-\d\d-\d\d)"/)?.[1];
    const level = cell.match(/data-level="([0-4])"/)?.[1];
    const count = counts.get(cell.match(/\bid="([^"]+)"/)?.[1]);
    if (date && level && Number.isSafeInteger(count)) days.push({ date, level, count });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  if (
    days.length < 350 ||
    days.length > 371 ||
    days.some((day, i) => Date.parse(day.date) !== Date.parse(days[0].date) + i * 86400000)
  ) {
    throw new Error("Incomplete contribution calendar");
  }
  return { start: days[0].date, levels: days.map((d) => d.level).join(""), counts: days.map((d) => d.count) };
}
