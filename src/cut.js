// The puppet maker's tools: smooth outlines, paint, ornament and holes, on a 2D canvas. Units are millimetres; y goes down.
export const C = { black: '#0b0605', red: '#c01d10', deep: '#7d0f0b', green: '#2f7d2a', leaf: '#5da02f', ochre: '#eb9f1c', gold: '#f6c648', hide: '#f1b95e', skin: '#f0a63a', pale: '#fbe3a0', orange: '#e2641a', blue: '#1d3f8f', plum: '#5e1a3a' };
let seed = 7; export const reseed = s => { seed = s; }; export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const TAU = Math.PI * 2;
// points are [x, y] on a smooth curve, or [x, y, 1] for a sharp corner. Returns a dense list of points
export function curve(P, closed = true, step = 2.2) {
  const n = P.length, out = [], at = i => closed ? P[(i + n * 4) % n] : P[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i), b = at(i + 1); let p = at(i - 1), q = at(i + 2); if (a[2]) p = [2 * a[0] - b[0], 2 * a[1] - b[1]]; if (b[2]) q = [2 * b[0] - a[0], 2 * b[1] - a[1]];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(d / step)), k = .5, d0 = Math.max(1, Math.hypot(a[0] - p[0], a[1] - p[1])), d2 = Math.max(1, Math.hypot(q[0] - b[0], q[1] - b[1]));
    // tangents scaled to this span, so uneven spacing does not make loops
    let t1 = [(b[0] - p[0]) / (d0 + d) * d, (b[1] - p[1]) / (d0 + d) * d], t2 = [(q[0] - a[0]) / (d + d2) * d, (q[1] - a[1]) / (d + d2) * d]; void k;
    for (let j = 0; j < m; j++) { const t = j / m, t22 = t * t, t3 = t22 * t, h1 = 2 * t3 - 3 * t22 + 1, h2 = -2 * t3 + 3 * t22, h3 = t3 - 2 * t22 + t, h4 = t3 - t22; out.push([h1 * a[0] + h2 * b[0] + h3 * t1[0] + h4 * t2[0], h1 * a[1] + h2 * b[1] + h3 * t1[1] + h4 * t2[1]]); } }
  if (!closed) out.push(P[n - 1].slice(0, 2)); return out;
}
export const path = (pts, closed = true) => { const p = new Path2D(); pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); if (closed) p.closePath(); return p; };
const area = p => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return a / 2; };
// walk along a list of points at even spacing: calls f(x, y, angle, i, total)
export function along(pts, gap, f, { closed = false, off = 0, from = 0, to = 1 } = {}) {
  const Q = closed ? [...pts, pts[0]] : pts, L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
  const a = L.at(-1) * from, b = L.at(-1) * to, n = Math.max(1, Math.round((b - a) / gap)), sgn = closed && area(pts) < 0 ? -1 : 1; let k = 1;
  for (let i = 0; i < n + (closed ? 0 : 1); i++) { const s = a + (b - a) * i / n; while (k < L.length - 1 && L[k] < s) k++; const u = (s - L[k - 1]) / Math.max(1e-6, L[k] - L[k - 1]), p = Q[k - 1], q = Q[k], an = Math.atan2(q[1] - p[1], q[0] - p[0]); const x = p[0] + (q[0] - p[0]) * u, y = p[1] + (q[1] - p[1]) * u; f(x - Math.sin(an) * off * sgn, y + Math.cos(an) * off * sgn, an, i, n); }
}
export function tools(g) {
  const T = { g };
  T.hole = f => { g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.strokeStyle = '#000'; f(g); g.restore(); };
  T.dot = (x, y, r) => T.hole(() => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); });
  T.disc = (x, y, r, col, line = 1.6) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = col; g.fill(); if (line) { g.lineWidth = line; g.strokeStyle = C.black; g.stroke(); } };
  // a petal shape from (0,0) pointing along +x
  T.petal = (x, y, a, l, w, k = .55) => { const c = Math.cos(a), s = Math.sin(a), t = (u, v) => [x + u * c - v * s, y + u * s + v * c]; g.beginPath(); g.moveTo(...t(0, 0)); g.bezierCurveTo(...t(l * .25, -w * .75), ...t(l * k + l * .1, -w * .62), ...t(l, 0)); g.bezierCurveTo(...t(l * k + l * .1, w * .62), ...t(l * .25, w * .75), ...t(0, 0)); g.closePath(); };
  T.cutPetal = (...a) => T.hole(() => { T.petal(...a); g.fill(); });
  T.paint = (pts, col, { line = 2.6, stroke = C.black } = {}) => { const p = path(pts); g.fillStyle = col; g.fill(p); if (line) { g.lineJoin = 'round'; g.lineWidth = line; g.strokeStyle = stroke; g.stroke(p); } return p; };
  T.line = (pts, w = 1.6, col = C.black, closed = false) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = w; g.strokeStyle = col; g.stroke(path(pts, closed)); };
  T.clip = (pts, f) => { g.save(); g.clip(path(pts)); f(); g.restore(); };
  // a row of small round holes just inside an outline
  T.perf = (pts, off = 5, gap = 5.5, r = 1.25, o = {}) => along(pts, gap, (x, y) => T.dot(x, y, r), { closed: true, off, ...o });
  T.rosette = (x, y, R, n = 8, { ring = true, col, rot = 0, core = true } = {}) => { if (col) T.disc(x, y, R, col, 1.8); for (let i = 0; i < n; i++) T.cutPetal(x, y, rot + i / n * TAU, 0, 0); const r0 = R * .26; for (let i = 0; i < n; i++) { const a = rot + i / n * TAU; T.cutPetal(x + Math.cos(a) * r0, y + Math.sin(a) * r0, a, R * .5, R * 2.1 / n); } if (core) T.dot(x, y, R * .12); if (ring) for (let i = 0; i < n; i++) { const a = rot + (i + .5) / n * TAU; T.dot(x + Math.cos(a) * R * .76, y + Math.sin(a) * R * .76, R * .06 + .35); } };
  // an ornamental band laid along a line: a coloured strip, two black edges and a row of cut or painted motifs
  T.band = (pts, w, col, kind = 'diamond', { gap = w * 1.15, line = 1.7, col2 = C.gold, closed = false, edge = true } = {}) => {
    g.lineCap = 'butt'; g.lineJoin = 'round'; if (edge) T.lineB(pts, w + line * 2, C.black, closed); T.lineB(pts, w, col, closed);
    along(pts, gap, (x, y, a, i) => { g.save(); g.translate(x, y); g.rotate(a); const h = w * .34;
      if (kind === 'diamond') T.hole(() => { g.beginPath(); g.moveTo(-h * .8, 0); g.lineTo(0, -h); g.lineTo(h * .8, 0); g.lineTo(0, h); g.fill(); });
      else if (kind === 'dot') T.dot(0, 0, h * .8);
      else if (kind === 'petal') { T.cutPetal(0, h * 1.05, -Math.PI / 2, h * 2.1, gap * .5); }
      else if (kind === 'flower') { for (let j = 0; j < 5; j++) T.cutPetal(0, 0, -1.57 + j / 5 * TAU, h * 1.15, h * .62); g.fillStyle = C.black; g.beginPath(); g.arc(0, 0, h * .22, 0, TAU); g.fill(); }
      else if (kind === 'zig') { g.fillStyle = col2; g.beginPath(); g.moveTo(-gap / 2, w / 2); g.lineTo(0, -w / 2); g.lineTo(gap / 2, w / 2); g.fill(); T.dot(0, w * .2, w * .12); }
      else if (kind === 'slit') T.hole(() => { g.beginPath(); g.ellipse(0, 0, gap * .16, h * 1.05, .5, 0, TAU); g.fill(); });
      else if (kind === 'bead') { g.fillStyle = i % 2 ? col2 : C.pale; g.beginPath(); g.arc(0, 0, w * .4, 0, TAU); g.fill(); g.lineWidth = 1; g.strokeStyle = C.black; g.stroke(); T.dot(0, 0, w * .13); }
      g.restore(); }, { closed }); };
  T.lineB = (pts, w, col, closed = false) => { g.lineWidth = w; g.strokeStyle = col; g.stroke(path(pts, closed)); };
  // a creeper: a stem with leaves cut on both sides
  T.vine = (pts, gap, l, { stem = 1.3, col = C.black, cut = true, w = l * .5, closed = false } = {}) => { T.line(pts, stem, col, closed); along(pts, gap, (x, y, a, i) => { const s = i % 2 ? 1 : -1; if (cut) T.cutPetal(x + Math.cos(a + s) * 1.6, y + Math.sin(a + s) * 1.6, a + s * .95, l, w); else { T.petal(x, y, a + s * .95, l, w); g.fillStyle = col; g.fill(); } }, { closed }); };
  // a cloth pattern tiled inside an outline
  T.tile = (pts, sx, sy, f, { rot = 0, half = true } = {}) => T.clip(pts, () => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } g.save(); const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2 + sx; g.translate(cx, cy); g.rotate(rot); let r = 0; for (let y = -Math.ceil(R / sy) * sy; y <= R; y += sy, r++) for (let x = -Math.ceil(R / sx) * sx + (half && r % 2 ? sx / 2 : 0); x <= R; x += sx) f(x, y, r); g.restore(); });
  // the big almond eye of a profile face
  T.eye = (x, y, s, dir = 1, { white = C.pale } = {}) => { g.save(); g.translate(x, y); g.scale(dir * s, s); const up = curve([[-15, 1, 1], [-6, -7], [5, -7.5], [17, 0, 1]], false, 1), dn = curve([[17, 0, 1], [6, 6], [-6, 6], [-15, 1, 1]], false, 1), sh = [...up, ...dn]; T.hole(() => g.fill(path(sh))); g.fillStyle = white; g.globalAlpha = .35; g.fill(path(sh)); g.globalAlpha = 1; g.lineWidth = 2; g.strokeStyle = C.black; g.stroke(path(sh)); T.line(up, 3.2); g.fillStyle = C.black; g.beginPath(); g.arc(3, -.8, 5.4, 0, TAU); g.fill(); T.dot(4.6, -2.4, 1.2); g.restore(); };
  return T;
}
