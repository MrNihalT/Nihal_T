// Original contact artwork using the same two-sided 700 × 420 format as the template.
function face(background, ink, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="420" viewBox="0 0 700 420">
    <rect width="700" height="420" rx="26" fill="${background}"/>
    <g fill="${ink}" font-family="Arial,sans-serif" font-weight="700" font-size="20">
    <g fill="none" stroke="${ink}" stroke-width="2">${body.frames}</g>
    ${body.text.map(([x, y, size, label]) => `<text x="${x}" y="${y}" font-size="${size}">${label.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</text>`).join("")}
    </g></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

export function makeCards({ person, contact, socials, github }) {
  const { role, focus, name, location } = person;
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
  const linkedIn =
    socials
      .find((s) => s.id === "linkedin")
      ?.href.replace(/^https:\/\/(www\.)?/, "")
      .replace(/\/$/, "") || "";
  const front = {
    frames:
      '<rect x="24" y="24" width="235" height="372" rx="18"/><rect x="275" y="24" width="401" height="222" rx="18"/><rect x="275" y="262" width="401" height="134" rx="18"/>',
    text: [
      [48, 65, 18, "●  ●  ●"],
      [42, 358, 74, initials],
      [298, 70, 18, role.toUpperCase()],
      [298, 145, 65, name],
      [298, 206, 20, focus],
      [298, 307, 17, location.toUpperCase()],
      [298, 371, 52, "nihalt.in"],
    ],
  };
  const back = {
    frames:
      '<rect x="24" y="24" width="412" height="278" rx="18"/><rect x="452" y="24" width="224" height="278" rx="18"/><rect x="24" y="318" width="652" height="78" rx="18"/>',
    text: [
      [46, 108, 62, name],
      [46, 160, 21, role],
      [46, 232, 24, contact.email],
      [46, 270, 22, "nihalt.in"],
      [482, 120, 48, focus.split(" ")[0]],
      [482, 225, 23, location],
      [48, 365, 18, "GH / " + github],
      [290, 365, 18, linkedIn],
    ],
  };
  const ticket = {
    frames: '<path d="M20 20H680V400H20ZM20 168H680M20 295H680M490 20V295" stroke-width="4"/>',
    text: [
      [44, 96, 68, "DEV"],
      [44, 142, 27, name.toUpperCase()],
      [520, 104, 38, "↗ IND"],
      [44, 220, 22, role.toUpperCase()],
      [44, 266, 19, focus.toUpperCase()],
      [520, 231, 25, location.split(",")[0].toUpperCase()],
      [44, 358, 24, "GATE 01   //   NIHALT.IN"],
      [440, 358, 24, "▌▌▐▌▌ ▐▐▌▌ ▐▌"],
    ],
  };

  return [
    ["ruby", "#92032e", "#fff2d9"],
    ["citron", "#dce775", "#18141e"],
    ["forest", "#0a3628", "#e1fcfa"],
    ["flight", "#1e1e27", "#ff5575"],
  ].map(([id, bg, ink]) => ({
    id,
    name: id === "flight" ? "Boarding Pass" : "Bento Grid",
    variant: id,
    front: face(bg, ink, id === "flight" ? ticket : front),
    back: face(ink, bg, back),
    altFront: [name, role, focus, location].join(", "),
    altBack: [name, contact.email, "nihalt.in", linkedIn].filter(Boolean).join(" · "),
  }));
}
