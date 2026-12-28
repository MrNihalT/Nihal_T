import snapshot from "../githubSnapshot.json";

const day = 86400000;
const dateLabel = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC",
  day: "numeric",
  month: "short",
  year: "numeric",
});
const month = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", month: "short" });
let pending;

function fetchActivity() {
  pending ??= fetch("/api/github")
    .then((res) => {
      if (!res.ok) throw new Error("Calendar unavailable");
      return res.json();
    })
    .catch(() => ({ ...snapshot, snapshot: true }));
  return pending;
}

export async function initCalendar(root, signal) {
  const card = root.querySelector(".nt-github");
  if (!card) return;
  const data = await fetchActivity();
  if (signal.aborted || !card.isConnected) return;
  if (data.unavailable || (data.snapshot && !card.querySelector(".nt-profile").href.toLowerCase().endsWith("/mrnihalt"))) {
    card.querySelector(".nt-total").textContent = "View activity on GitHub.";
    return;
  }
  const { start, counts, levels } = data;
  const first = Date.parse(start);
  const offset = new Date(first).getUTCDay();
  const weeks = Math.ceil((offset + counts.length) / 7);
  const date = (i) => first + i * day;
  const total = counts.reduce((a, b) => a + b, 0);
  const endLabel = dateLabel.format(date(counts.length - 1));
  const range = data.snapshot ? "Snapshot through " + endLabel : dateLabel.format(first) + " – " + endLabel;
  card.querySelector(".nt-total").textContent = total.toLocaleString("en-IN") + " contributions";
  const readout = card.querySelector(".nt-day");
  readout.textContent = range;
  const grid = card.querySelector(".nt-calendar");
  grid.style.setProperty("--weeks", weeks);
  const cells = counts.map((count, i) => {
    const column = Math.floor((offset + i) / 7) + 1;
    const row = (offset + i) % 7;
    const current = new Date(date(i));
    if (current.getUTCDate() === 1 && column <= weeks - 3) {
      const label = document.createElement("span");
      label.textContent = month.format(current);
      label.style.gridArea = "1 / " + column + " / 2 / span 3";
      grid.append(label);
    }
    const cell = document.createElement("i");
    cell.dataset.day = i;
    cell.style.gridArea = row + 2 + " / " + column;
    cell.dataset.level = levels[i];
    grid.append(cell);
    return cell;
  });
  let selected = cells.length - 1;
  function show(i) {
    cells[selected].classList.remove("is-active");
    selected = Math.min(cells.length - 1, Math.max(0, i));
    const text =
      dateLabel.format(date(selected)) +
      " · " +
      counts[selected] +
      (counts[selected] === 1 ? " contribution" : " contributions");
    cells[selected].classList.add("is-active");
    readout.textContent = text;
    grid.setAttribute("aria-valuenow", selected);
    grid.setAttribute("aria-valuetext", text);
  }
  function reset() {
    cells[selected].classList.remove("is-active");
    readout.textContent = range;
  }
  grid.hidden = false;
  grid.tabIndex = 0;
  grid.setAttribute("role", "slider");
  grid.setAttribute("aria-label", "Daily GitHub contributions");
  grid.setAttribute("aria-valuemin", 0);
  grid.setAttribute("aria-valuemax", selected);
  const opts = { signal };
  grid.addEventListener("focus", () => show(selected), opts);
  grid.addEventListener("blur", reset, opts);
  grid.addEventListener(
    "pointerover",
    (event) => {
      const index = event.target.dataset.day;
      if (index !== undefined) show(Number(index));
    },
    opts,
  );
  grid.addEventListener(
    "pointerleave",
    (e) => {
      if (e.pointerType === "mouse" && document.activeElement !== grid) reset();
    },
    opts,
  );
  grid.addEventListener(
    "keydown",
    (e) => {
      const movement = {
        ArrowRight: 7,
        ArrowLeft: -7,
        ArrowUp: -1,
        ArrowDown: 1,
        Home: -cells.length,
        End: cells.length,
      };
      if (!Object.hasOwn(movement, e.key)) return;
      e.preventDefault();
      show(selected + movement[e.key]);
    },
    opts,
  );
  show(selected);
  reset();
}
