import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Project lots around the central square, in viewing order.
const lots = [
  [-3, -3, 5],
  [0, -3, 4],
  [3, -3, 3],
  [-3, 0, 3],
  [3, 0, 2],
  [-3, 3, 2],
  [0, 3, 1],
  [3, 3, 1],
];
const roofs = [0xff813d, 0xf6ae45, 0x6395bb, 0x87aa8c, 0xe36c53, 0xd79c55, 0x669c96, 0xb492be];
const ivory = 0xf4e4c8,
  trim = 0xfff0d6,
  glass = 0x395463,
  road = 0x827e79;
const start = 0.605;

export function createCity(canvas, labels, select) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(Math.max(1.5, window.devicePixelRatio), 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-8, 8, 6, -6, 0.1, 100);
  const sun = new THREE.DirectionalLight(0xffedd0, 2.45);
  sun.position.set(-7, 13, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 36 });
  sun.shadow.normalBias = 0.018;
  sun.shadow.bias = -0.0002;
  sun.shadow.radius = 4;
  scene.add(sun, new THREE.HemisphereLight(0xfffaff, 0xffdec3, 1.55));
  const fill = new THREE.DirectionalLight(0xc5e3ff, 0.55);
  fill.position.set(6, 6, -5);
  scene.add(fill);

  // Batch each building into a single draw call while retaining independent picking.
  let parts = [];
  const buildings = [];
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
  function add(geometry, color, x, y, z) {
    const geo = geometry.index ? geometry.toNonIndexed() : geometry;
    geo.translate(x, y, z);
    geo.deleteAttribute("uv");
    const rgb = new THREE.Color(color);
    const buffer = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < buffer.length; i += 3) rgb.toArray(buffer, i);
    geo.setAttribute("color", new THREE.BufferAttribute(buffer, 3));
    parts.push(geo);
  }
  function box(x, y, z, w, h, d, color, r = 0) {
    add(r ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d), color, x, y, z);
  }
  function round(x, y, z, top, bottom, h, color, sides = 12) {
    add(new THREE.CylinderGeometry(top, bottom, h, sides), color, x, y, z);
  }
  function finish() {
    const mesh = new THREE.Mesh(mergeGeometries(parts), material);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
    parts = [];
    return mesh;
  }
  function tree(x, z, s, kind = 0) {
    round(x, 0.23 * s, z, 0.045 * s, 0.056 * s, 0.45 * s, 0x79503e, 7);
    const green = [0x447965, 0x91a35e, 0x617e55, 0xbe813f][kind];
    if (kind === 0) {
      round(x, 0.68 * s, z, 0.045 * s, 0.25 * s, 0.92 * s, green, 9);
      round(x, 0.92 * s, z, 0.01 * s, 0.205 * s, 0.74 * s, green, 9);
    } else {
      add(new THREE.DodecahedronGeometry(0.33 * s).scale(0.88, 1.24, 0.88), green, x, 0.64 * s, z);
    }
  }
  function park(x, z) {
    box(x, 0.048, z, 2.14, 0.11, 2.12, 0xa8b778, 0.08);
    tree(x - 0.61, z - 0.54, 1.36);
    tree(x + 0.65, z - 0.58, 0.96, 2);
    tree(x + 0.47, z - 0.12, 1.12, 1);
    tree(x - 0.6, z + 0.39, 0.74, 2);
    box(x + 0.25, 0.19, z + 0.64, 0.81, 0.16, 0.22, 0xaf6738);
    box(x + 0.25, 0.32, z + 0.51, 0.81, 0.22, 0.048, 0xb86c3c);
    for (let i = 0; i < 4; i++) box(x - 0.07, 0.111, z + 0.89 - i * 0.33, 0.32, 0.03, 0.24, ivory);
  }
  box(0, -0.42, 0, 9.62, 0.48, 9.62, 0xbe9f7f, 0.13);
  box(0, -0.17, 0, 9.64, 0.25, 9.64, 0xe5d2b4, 0.09);
  box(0, -0.049, 0, 9.38, 0.07, 9.38, road);
  for (const x of [-3, 0, 3])
    for (const z of [-3, 0, 3]) {
      box(x, 0.004, z, 2.34, 0.095, 2.34, 0xe6d4b7, 0.056);
    }
  for (const n of [-1.5, 1.5]) {
    for (let j = -10; j <= 10; j++) {
      const pos = j * 0.449;
      if (Math.abs(Math.abs(pos) - 1.5) < 0.51) continue;
      box(n, -0.006, pos, 0.026, 0.02, 0.2, trim);
      box(pos, -0.006, n, 0.2, 0.02, 0.026, trim);
    }
    for (const m of [-1.5, 1.5])
      for (const side of [-1, 1])
        for (let j = -2; j <= 2; j++) {
          box(n + j * 0.109, 0, m + side * 0.433, 0.063, 0.02, 0.14, trim);
          box(n + side * 0.433, 0, m + j * 0.109, 0.14, 0.02, 0.063, trim);
        }
  }
  for (const [x, z, c, a] of [
    [-1.5, 3.37, 0xde663f, 0],
    [2.72, 1.5, 0xffd283, 1],
    [-3.33, -1.5, trim, 1],
    [1.5, -2.55, 0x3c6384, 0],
  ]) {
    box(x, 0.086, z, a ? 0.55 : 0.267, 0.165, a ? 0.267 : 0.55, c, 0.04);
    box(x, 0.189, z, a ? 0.32 : 0.247, 0.115, a ? 0.247 : 0.32, glass, 0.04);
    box(x, 0.251, z, a ? 0.22 : 0.23, 0.037, a ? 0.23 : 0.22, c, 0.012);
  }
  // Fountain, stone coping, planting and lights in the square.
  round(0, 0.12, 0, 0.69, 0.73, 0.18, ivory, 32);
  round(0, 0.21, 0, 0.59, 0.59, 0.05, 0x69b7bc, 32);
  round(0, 0.42, 0, 0.1, 0.2, 0.44, ivory);
  round(0, 0.65, 0, 0.35, 0.16, 0.15, trim, 20);
  round(0, 0.73, 0, 0.3, 0.3, 0.03, 0x69b7bc, 20);
  round(0, 0.845, 0, 0.04, 0.09, 0.24, ivory);
  for (const a of [-1, 1])
    for (const b of [-1, 1]) {
      tree(a * 0.847, b * 0.85, a === b ? 0.82 : 1.13, a === b ? 1 : 0);
      tree(a * 4.19, b * 3.35, 1.05, 2);
      tree(a * 4.19, b * 3.95, 0.85);
      tree(a * 2.05, b * 4.19, 0.81, 1);
      for (const [x, z] of [
        [a * 2.02, b * 1.99],
        [a * 4, b * 1.015],
        [a * 1.04, b * 4.039],
      ]) {
        round(x, 0.32, z, 0.025, 0.035, 0.59, glass, 6);
        round(x, 0.631, z, 0.083, 0.083, 0.136, 0xffc456, 8);
        round(x, 0.719, z, 0.025, 0.115, 0.052, glass, 8);
      }
    }
  for (const [index, [x, z, floors]] of lots.entries()) {
    if (!labels[index]) park(x, z);
    else {
      tree(x - 0.93, z + 0.83, 0.84, index % 3);
      tree(x + 0.91, z - 0.8, 0.96, (index + 1) % 3);
    }
  }
  finish();
  const anchors = [];
  labels.forEach((label, i) => {
    const [x, z, floors] = lots[i];
    const roof = roofs[i];
    const w = i % 3 === 2 ? 1.75 : 1.58;
    const d = i % 2 ? 1.4 : 1.56;
    box(x, 0.15, z, w + 0.17, 0.19, d + 0.17, ivory, 0.044);
    box(x, 0.18, z + d * 0.5 + 0.136, 0.71, 0.14, 0.25, trim);
    box(x, 0.1, z + d * 0.5 + 0.21, 0.85, 0.09, 0.21, ivory);
    for (let k = 0; k <= floors; k++) {
      const y = 0.237 + k * 0.524;
      box(x, y + 0.211, z, w - 0.098, 0.439, d - 0.098, i % 2 ? 0x516a72 : glass, 0.022);
      box(x, y + 0.47, z, w + 0.045, 0.118, d + 0.045, trim, 0.021);
      for (const side of [-1, 1]) {
        for (let j = -2; j <= 2; j++) {
          const corner = Math.abs(j) === 2;
          const width = corner ? 0.12 : i % 2 ? 0.082 : 0.047;
          box(
            x + (j * (w - 0.12)) / 4,
            y + 0.21,
            z + (side * (d - 0.108)) / 2,
            width,
            0.43,
            0.11,
            ivory,
          );
          box(
            x + (side * (w - 0.108)) / 2,
            y + 0.21,
            z + (j * (d - 0.12)) / 4,
            0.11,
            0.43,
            width,
            ivory,
          );
        }
      }
      if ((k + i) % 2 === 0)
        box(x + w * 0.124, y + 0.222, z + d / 2 - 0.04, w * 0.19, 0.329, 0.018, 0xffc582);
    }
    box(x, 0.514, z + d / 2 + 0.1, 1, 0.093, 0.37, roof, 0.023);
    const y = 0.24 + (floors + 1) * 0.524;
    box(x, y + 0.089, z, w + 0.105, 0.19, d + 0.105, roof, 0.038);
    box(x, y + 0.185, z, w - 0.13, 0.048, d - 0.13, roof, 0.014);
    box(x - 0.22, y + 0.322, z - 0.21, 0.59, 0.24, 0.49, ivory, 0.025);
    box(x - 0.22, y + 0.462, z - 0.21, 0.64, 0.066, 0.54, trim, 0.018);
    for (const a of [0, 0.31]) {
      box(x + 0.38, y + 0.29, z + a - 0.2, 0.32, 0.17, 0.26, 0xb5b3a6, 0.014);
      round(x + 0.38, y + 0.38, z + a - 0.2, 0.091, 0.091, 0.024, glass);
    }
    if (i === 0 || i === 3) {
      round(x - 0.38, y + 0.82, z - 0.2, 0.017, 0.037, 0.78, glass);
      round(x - 0.38, y + 1.224, z - 0.2, 0.05, 0.05, 0.092, 0xff572b);
    }
    buildings.push(finish());
    anchors.push(new THREE.Vector3(x, y + (i === 0 || i === 3 ? 1.12 : 0.61), z));
    label.style.setProperty("--roof", "#" + roof.toString(16).padStart(6, "0"));
  });
  renderer.shadowMap.needsUpdate = true;
  let angle = start,
    destination = start,
    frame,
    pointer,
    width,
    height;
  const ray = new THREE.Raycaster();
  function draw() {
    const span = Math.max(14.55, (11.62 * width) / height);
    const half = span * 0.5,
      vertical = (half * height) / width;
    Object.assign(camera, { left: -half, right: half, top: vertical, bottom: -vertical });
    camera.position.set(Math.sin(angle) * 19, 13.9, Math.cos(angle) * 19);
    camera.lookAt(0, 1.31, 0);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    const boxes = [];
    anchors.forEach((anchor, i) => {
      const v = anchor.clone().project(camera);
      const label = labels[i],
        w = label.offsetWidth,
        h = label.offsetHeight;
      const x = Math.max(w / 2, Math.min(width - w / 2, ((1 + v.x) * width) / 2));
      const original = ((1 - v.y) * height) / 2;
      let y = original;
      for (let k = 0; k < boxes.length + 1; k++) {
        const hit = boxes.find(
          (b) => Math.abs(b.x - x) < (w + b.w) / 2 + 3 && Math.abs(b.y - y) < h + 4,
        );
        if (!hit) break;
        y = hit.y - h - 5;
      }
      y = Math.max(h + 3, y);
      boxes.push({ x, y, w });
      label.style.transform = "translate(" + Math.round(x - w / 2) + "px," + Math.round(y - h) + "px)";
      label.style.setProperty("--stem", Math.max(6, original - y + 9) + "px");
    });
  }
  const observer = new ResizeObserver(() => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    draw();
  });
  observer.observe(canvas);
  function rotate(direction) {
    cancelAnimationFrame(frame);
    if (!direction) destination = start + Math.round((angle - start) / (Math.PI * 2)) * Math.PI * 2;
    else destination += (direction * Math.PI) / 4;
    const immediate = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function tick() {
      angle += (destination - angle) * 0.17;
      if (immediate || Math.abs(destination - angle) < 0.002) angle = destination;
      else frame = requestAnimationFrame(tick);
      draw();
    }
    tick();
  }
  function pick(e) {
    const rect = canvas.getBoundingClientRect();
    ray.setFromCamera(
      { x: ((e.clientX - rect.left) / width) * 2 - 1, y: 1 - ((e.clientY - rect.top) / height) * 2 },
      camera,
    );
    return buildings.indexOf(ray.intersectObjects(buildings, false)[0]?.object);
  }
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    cancelAnimationFrame(frame);
    canvas.setPointerCapture(e.pointerId);
    pointer = { x: e.clientX, angle };
  };
  canvas.onpointermove = (e) => {
    if (pointer) {
      angle = destination = pointer.angle - (e.clientX - pointer.x) * 0.009;
      draw();
    } else {
      const hit = pick(e);
      canvas.style.cursor = hit < 0 ? "grab" : "pointer";
      labels.forEach((label, i) => label.classList.toggle("hot", hit === i));
    }
  };
  canvas.onpointerup = (e) => {
    if (pointer && Math.abs(e.clientX - pointer.x) < 5) {
      const hit = pick(e);
      if (hit >= 0) select(hit);
    }
    pointer = null;
  };
  canvas.onpointercancel = () => {
    pointer = null;
  };
  canvas.onpointerleave = () => labels.forEach((label) => label.classList.remove("hot"));
  return {
    rotate,
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.onpointerdown =
        canvas.onpointermove =
        canvas.onpointerup =
        canvas.onpointercancel =
        canvas.onpointerleave =
          null;
      scene.traverse((node) => node.geometry?.dispose());
      material.dispose();
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
