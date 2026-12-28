import { linkedInHandle } from "../profile";

// Original contact artwork using the same two-sided 700 × 420 format as the template.
function face(background, ink, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="420" viewBox="0 0 700 420">
    <rect width="700" height="420" rx="26" fill="${background}"/>
    <g fill="${ink}" font-family="Arial,sans-serif" font-weight="700" font-size="20">
    <g fill="none" stroke="${ink}" stroke-width="2">${body.frames}</g>
    ${body.text.map(([x, y, size, label]) => `<text x="${x}" y="${y}" font-size="${size}">${label}</text>`).join("")}
    </g></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

const front = {
  frames:
    '<rect x="24" y="24" width="235" height="372" rx="18"/><rect x="275" y="24" width="401" height="222" rx="18"/><rect x="275" y="262" width="401" height="134" rx="18"/>',
  text: [
    [48, 65, 18, "●  ●  ●"],
    [42, 358, 74, "NT"],
    [298, 70, 18, "FULL STACK DEVELOPER"],
    [298, 145, 65, "Nihal T"],
    [298, 206, 20, "MCA Student  /  Devagiri"],
    [298, 307, 17, "KERALA, INDIA"],
    [298, 371, 52, "nihalt.in"],
  ],
};
const back = {
  frames:
    '<rect x="24" y="24" width="412" height="278" rx="18"/><rect x="452" y="24" width="224" height="278" rx="18"/><rect x="24" y="318" width="652" height="78" rx="18"/>',
  text: [
    [46, 108, 62, "Nihal T"],
    [46, 160, 21, "Full Stack Developer"],
    [46, 232, 24, "nihal.chiyoor@gmail.com"],
    [46, 270, 22, "nihalt.in"],
    [482, 120, 48, "MCA"],
    [482, 225, 23, "Kerala, India"],
    [48, 365, 18, "GH / MrNihalT"],
    [290, 365, 18, `linkedin.com/in/${linkedInHandle}`],
  ],
};
const ticket = {
  frames: '<path d="M20 20H680V400H20ZM20 168H680M20 295H680M490 20V295" stroke-width="4"/>',
  text: [
    [44, 96, 68, "DEV"],
    [44, 142, 27, "NIHAL T"],
    [520, 104, 38, "↗ IND"],
    [44, 220, 22, "FULL STACK DEVELOPER"],
    [44, 266, 19, "MCA STUDENT   /   2026–28"],
    [520, 231, 25, "KERALA"],
    [44, 358, 24, "GATE 01   //   NIHALT.IN"],
    [440, 358, 24, "▌▌▐▌▌ ▐▐▌▌ ▐▌"],
  ],
};

export const CARDS = [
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
  altFront: "Nihal T, Full Stack Developer · MCA Student in Kerala, India",
  altBack: `Nihal T · nihal.chiyoor@gmail.com · nihalt.in · linkedin.com/in/${linkedInHandle}`,
}));
