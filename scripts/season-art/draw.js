// Draws the Christmas pictures used by app/season/*.webp. Same seed, same pictures.
// Open draw.html in a browser, or run render.py next to this file.
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const between = (a, b) => a + rnd() * (b - a);
const pick = (list) => list[Math.floor(rnd() * list.length)];

function canvas(w, h, scale) {
  const c = document.createElement("canvas");
  c.width = Math.round(w * scale);
  c.height = Math.round(h * scale);
  const g = c.getContext("2d");
  g.scale(scale, scale);
  g.lineCap = "round";
  return [c, g];
}

// Shade 0 = deep inside the bough, 1 = tips that catch the light.
const GREENS = [
  ["#04140e", "#071d14", "#0a2519"],
  ["#0d3323", "#113d29", "#0f4230"],
  ["#1a5638", "#226343", "#1d6a4a"],
  ["#3a8258", "#4b9166", "#6aa67c"],
];

function sprig(g, x, y, angle, length, shade, { needle = 13, frost = 0, width = 1.3 } = {}) {
  const bend = between(-0.25, 0.25);
  const steps = Math.max(6, Math.round(length / 1.9));
  let px = x;
  let py = y;
  const stem = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = angle + bend * t;
    stem.push([px, py, a, t]);
    px += Math.cos(a) * (length / steps);
    py += Math.sin(a) * (length / steps);
  }
  g.strokeStyle = shade > 1 ? "#4a3423" : "#1d150f";
  g.lineWidth = width * 1.2;
  g.beginPath();
  stem.forEach(([sx, sy], i) => (i ? g.lineTo(sx, sy) : g.moveTo(sx, sy)));
  g.stroke();
  for (const [sx, sy, a, t] of stem) {
    for (const side of [-1, 1]) {
      const spread = between(0.5, 0.95) * (1 - t * 0.45);
      const na = a + side * spread;
      const nl = needle * between(0.7, 1.1) * (1 - t * 0.35);
      const ex = sx + Math.cos(na) * nl;
      const ey = sy + Math.sin(na) * nl;
      const up = Math.sin(na) < 0 ? 1 : 0;
      const tone = Math.min(3, Math.max(0, shade + (rnd() < 0.3 ? 1 : 0) * up - (rnd() < 0.25 ? 1 : 0)));
      g.strokeStyle = pick(GREENS[tone]);
      g.lineWidth = width * between(0.75, 1.15);
      g.beginPath();
      g.moveTo(sx, sy);
      g.quadraticCurveTo((sx + ex) / 2 + Math.cos(a) * 1.5, (sy + ey) / 2 + Math.sin(a) * 1.5, ex, ey);
      g.stroke();
      if (up && rnd() < frost) {
        g.strokeStyle = `rgba(240,248,247,${between(0.5, 0.95)})`;
        g.lineWidth = width * between(0.8, 1.5);
        g.beginPath();
        g.moveTo(sx + (ex - sx) * 0.45, sy + (ey - sy) * 0.45);
        g.lineTo(ex, ey);
        g.stroke();
      }
    }
  }
}

function ball(g, x, y, r, [light, mid, dark]) {
  const f = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r);
  f.addColorStop(0, light);
  f.addColorStop(0.42, mid);
  f.addColorStop(1, dark);
  g.fillStyle = f;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}
const RED = ["#ff9d92", "#c21f2f", "#5a0a14"];
const GOLD = ["#fff1c4", "#e0a33e", "#7a4a10"];

function bauble(g, x, y, r, tone) {
  g.strokeStyle = "rgba(255,220,150,.55)";
  g.lineWidth = 0.9;
  g.beginPath();
  g.moveTo(x, y - r - 16);
  g.lineTo(x, y - r);
  g.stroke();
  ball(g, x, y, r, tone);
  g.fillStyle = "#d9a441";
  g.fillRect(x - r * 0.2, y - r - 2.4, r * 0.4, 4);
  g.fillStyle = "rgba(255,255,255,.5)";
  g.beginPath();
  g.ellipse(x - r * 0.38, y - r * 0.42, r * 0.16, r * 0.27, 0.7, 0, 7);
  g.fill();
  // light bounced back from below
  const rim = g.createRadialGradient(x, y, r * 0.72, x, y, r);
  rim.addColorStop(0, "rgba(255,200,130,0)");
  rim.addColorStop(1, "rgba(255,200,130,.28)");
  g.fillStyle = rim;
  g.beginPath();
  g.arc(x, y, r, 0.2, 2.6);
  g.fill();
}

function bulb(g, x, y, r = 3.1) {
  const f = g.createRadialGradient(x, y, 0, x, y, r);
  f.addColorStop(0, "#fffdf2");
  f.addColorStop(0.5, "#ffe2a0");
  f.addColorStop(1, "#ffb54a");
  g.fillStyle = f;
  g.beginPath();
  g.arc(x, y, r, 0, 7);
  g.fill();
}
function glow(g, x, y, r) {
  const f = g.createRadialGradient(x, y, 0, x, y, r);
  f.addColorStop(0, "rgba(255,226,160,.85)");
  f.addColorStop(0.18, "rgba(255,196,104,.42)");
  f.addColorStop(0.5, "rgba(255,170,70,.12)");
  f.addColorStop(1, "rgba(255,160,60,0)");
  g.fillStyle = f;
  g.fillRect(x - r, y - r, r * 2, r * 2);
}

function bow(g, x, y, s) {
  const loop = (dir) => {
    const f = g.createLinearGradient(x, y - 16 * s, x + dir * 40 * s, y + 14 * s);
    f.addColorStop(0, "#7c0f1c");
    f.addColorStop(0.35, "#d32a3a");
    f.addColorStop(0.6, "#a51626");
    f.addColorStop(1, "#5a0a14");
    g.fillStyle = f;
    g.beginPath();
    g.moveTo(x, y);
    g.bezierCurveTo(x + dir * 12 * s, y - 27 * s, x + dir * 45 * s, y - 29 * s, x + dir * 42 * s, y - 4 * s);
    g.bezierCurveTo(x + dir * 40 * s, y + 17 * s, x + dir * 14 * s, y + 11 * s, x, y);
    g.fill();
    g.fillStyle = "#43070f";
    g.beginPath();
    g.moveTo(x + dir * 9 * s, y - 3 * s);
    g.bezierCurveTo(x + dir * 18 * s, y - 15 * s, x + dir * 34 * s, y - 16 * s, x + dir * 34 * s, y - 5 * s);
    g.bezierCurveTo(x + dir * 32 * s, y + 5 * s, x + dir * 17 * s, y + 3 * s, x + dir * 9 * s, y - 3 * s);
    g.fill();
    g.strokeStyle = "rgba(255,170,160,.45)";
    g.lineWidth = 1.1 * s;
    g.beginPath();
    g.moveTo(x + dir * 5 * s, y - 9 * s);
    g.bezierCurveTo(x + dir * 15 * s, y - 25 * s, x + dir * 38 * s, y - 25 * s, x + dir * 40 * s, y - 8 * s);
    g.stroke();
  };
  const tail = (dir) => {
    const f = g.createLinearGradient(x, y, x + dir * 24 * s, y + 62 * s);
    f.addColorStop(0, "#6b0c18");
    f.addColorStop(0.4, "#c42233");
    f.addColorStop(1, "#86101f");
    g.fillStyle = f;
    g.beginPath();
    g.moveTo(x - dir * 2 * s, y + 2 * s);
    g.bezierCurveTo(x + dir * 5 * s, y + 24 * s, x + dir * 20 * s, y + 34 * s, x + dir * 14 * s, y + 64 * s);
    g.lineTo(x + dir * 23 * s, y + 57 * s);
    g.lineTo(x + dir * 33 * s, y + 61 * s);
    g.bezierCurveTo(x + dir * 36 * s, y + 32 * s, x + dir * 20 * s, y + 20 * s, x + dir * 8 * s, y);
    g.fill();
  };
  tail(-1);
  tail(1);
  loop(-1);
  loop(1);
  const k = g.createRadialGradient(x - 3 * s, y - 5 * s, 1, x, y, 11 * s);
  k.addColorStop(0, "#e8505c");
  k.addColorStop(0.6, "#a51626");
  k.addColorStop(1, "#5a0a14");
  g.fillStyle = k;
  g.beginPath();
  g.roundRect(x - 8 * s, y - 9 * s, 16 * s, 17 * s, 5 * s);
  g.fill();
}

// One swag of fir garland that repeats sideways without a seam.
export function garland() {
  seed = 41;
  const W = 720;
  const H = 210;
  const SAG = 74;
  const y = (x) => 14 + SAG * (1 - Math.pow((2 * x) / W - 1, 2));
  const slope = (x) => Math.atan((-SAG * 4 * ((2 * x) / W - 1)) / W);
  const S = 2;
  const [c, g] = canvas(W, H, S);
  const [ca, ga] = canvas(W, H, 1);
  const [cb, gb] = canvas(W, H, 1);
  const wrap = (ctx, draw, x) => {
    const start = seed;
    for (const dx of x < 110 ? [0, W] : x > W - 110 ? [0, -W] : [0]) {
      seed = start;
      ctx.save();
      ctx.translate(dx, 0);
      draw();
      ctx.restore();
    }
  };
  for (const [shade, count, len, needle, frost] of [
    [0, 300, 44, 15, 0],
    [1, 280, 42, 14, 0],
    [2, 210, 36, 13, 0.05],
    [3, 74, 27, 11, 0.16],
  ]) {
    for (let i = 0; i < count; i++) {
      const x = ((i + rnd()) / count) * W;
      const dir = rnd() < 0.5 ? 0 : Math.PI;
      const off = between(-1.05, 1.05);
      const l = len * between(0.7, 1.15);
      const dy = between(-7, 9);
      wrap(g, () => sprig(g, x, y(x) + dy, slope(x) + dir + off, l, shade, { needle, frost }), x);
    }
  }
  for (const x of [92, 205, 300, 418, 520, 640]) {
    for (let i = 0; i < 5; i++) ball(g, x + between(-9, 9), y(x) + between(-5, 11), between(3.4, 4.8), RED);
  }
  bauble(g, 252, y(252) + 47, 13, GOLD);
  bauble(g, 360, y(360) + 53, 16, RED);
  bauble(g, 474, y(474) + 45, 12, GOLD);
  for (let i = 0; i < 26; i++) {
    const x = (i + 0.5) * (W / 26);
    const by = y(x) + Math.sin(i * 2.1) * 15 + 4;
    const halo = i % 2 ? ga : gb;
    wrap(g, () => bulb(g, x, by), x);
    wrap(halo, () => glow(halo, x, by, 32), x);
  }
  for (const dx of [0, W]) bow(g, dx, 27, 1.02);
  return { garland: c, "garland-glow-a": ca, "garland-glow-b": cb };
}

function bough(g, x, y, dx, dy, shade, scale, snow) {
  const len = Math.hypot(dx, dy);
  const n = Math.max(4, Math.round(len / (9 * scale)));
  const at = (t) => [x + dx * t, y + dy * t + len * 0.1 * t * t];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const [sx, sy] = at(t);
    const a = Math.atan2(dy + len * 0.2 * t, dx);
    const l = (15 + 15 * (1 - t)) * scale;
    for (const side of [-1, 1]) {
      sprig(g, sx, sy, a + side * between(0.35, 0.75), l * between(0.7, 1.1), shade, {
        needle: 8.5 * scale,
        width: 1.05 * scale,
        frost: snow * 0.32,
      });
    }
  }
  if (snow && rnd() < snow) {
    for (let i = 0; i < n * 1.5; i++) {
      const t = between(0.3, 0.98);
      const [sx, sy] = at(t);
      g.fillStyle = `rgba(${pick(["244,250,250", "226,238,240", "255,255,255"])},${between(0.55, 0.95)})`;
      g.beginPath();
      g.ellipse(sx + between(-4, 4) * scale, sy - between(1, 5) * scale, between(2.5, 7) * scale, between(1.2, 2.7) * scale, Math.atan2(dy, dx), 0, 7);
      g.fill();
    }
  }
}

function fir(g, cx, top, bottom, half, { scale = 1, snow = 0.4, dark = 0, tiers = 15 } = {}) {
  g.fillStyle = "#2b1c12";
  g.fillRect(cx - 7 * scale, bottom - 34 * scale, 14 * scale, 40 * scale);
  const height = bottom - top;
  for (let k = tiers; k >= 0; k--) {
    const t = k / tiers;
    const y = top + height * (0.03 + 0.89 * Math.pow(t, 0.92));
    const r = half * (0.05 + 0.95 * Math.pow(t, 0.95));
    for (const [layer, count] of [[0, 15], [1, 13], [2, 9]]) {
      const n = Math.max(4, Math.round(count * (0.35 + 0.65 * t)));
      for (let i = 0; i < n; i++) {
        const u = ((i + rnd()) / n) * 2 - 1;
        const reach = r * between(0.76, 1.04) * (0.55 + 0.45 * Math.abs(u));
        const dx = u * reach;
        const dy = (height / tiers) * (0.42 + (1 - Math.abs(u)) * 1.15) * between(0.8, 1.1);
        bough(g, cx + dx * 0.1, y - 9 * scale, dx, dy, Math.max(0, layer - dark), scale * (0.62 + 0.38 * t), layer === 2 ? snow : 0);
      }
    }
  }
}

function star(g, x, y, r) {
  glow(g, x, y, r * 4.6);
  for (let i = 0; i < 10; i++) {
    const p = (k) => {
      const a = -Math.PI / 2 + (k * Math.PI) / 5;
      const q = k % 2 ? r * 0.42 : r;
      return [x + Math.cos(a) * q, y + Math.sin(a) * q];
    };
    g.fillStyle = i % 2 ? "#f2b34a" : "#fff0bd";
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(...p(i));
    g.lineTo(...p(i + 1));
    g.fill();
  }
}

export function tree() {
  seed = 1234;
  const W = 620;
  const H = 900;
  const cx = W / 2;
  const [c, g] = canvas(W, H, 1.5);
  const [ca, ga] = canvas(W, H, 0.75);
  const top = 118;
  const bottom = 880;
  fir(g, cx, top, bottom, 268, { snow: 0.42, tiers: 19 });
  const half = (y) => 262 * Math.pow((y - top) / (bottom - top - 60), 0.95);
  for (let i = 0; i < 24; i++) {
    const y = between(top + 110, bottom - 70);
    const x = cx + between(-0.68, 0.68) * half(y);
    bauble(g, x, y, between(6.5, 11), rnd() < 0.6 ? RED : GOLD);
  }
  for (let row = 0; row < 9; row++) {
    const y0 = top + 58 + row * 76;
    const n = 4 + row * 2;
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.5) / n) * 2 - 1;
      const x = cx + u * half(y0) * 0.86;
      const y = y0 + (1 - u * u) * 26 + between(-5, 5) - u * 12;
      bulb(g, x, y, 2.7);
      glow(g, x, y, 20);
      glow(ga, x, y, 40);
    }
  }
  star(g, cx, top - 14, 23);
  return { tree: c, "tree-glow": ca };
}

// Snowy firs standing in a row, seamless sideways.
export function forest() {
  seed = 99;
  const W = 1440;
  const H = 250;
  const [c, g] = canvas(W, H, 1.35);
  const row = (n, lo, hi, dark, snow, alpha) => {
    for (let i = 0; i < n; i++) {
      const h = between(lo, hi);
      const x = ((i + between(0.15, 0.85)) / n) * W;
      const [tc, tg] = canvas(h * 0.8, h + 10, 1.35);
      fir(tg, h * 0.4, 4, h, h * 0.3, { scale: h / 420, snow, dark, tiers: 10 });
      g.globalAlpha = alpha;
      for (const dx of [-W, 0, W]) g.drawImage(tc, x + dx - h * 0.4, H - h - between(-2, 2), h * 0.8, h + 10);
      g.globalAlpha = 1;
    }
  };
  row(26, 90, 165, 1, 0.5, 0.5);
  row(15, 120, 236, 0, 0.75, 1);
  return { forest: c };
}

// Snow lying on the top edge of the clip.
export function snowcap() {
  seed = 5;
  const W = 440;
  const H = 62;
  const [c, g] = canvas(W, H, 2);
  const base = 26;
  const crest = (x) => 11 + Math.sin(x / 47) * 3.4 + Math.sin(x / 19 + 1) * 1.7 + 12 * Math.pow(Math.abs((2 * x) / W - 1), 9);
  g.beginPath();
  g.moveTo(3, base + 2);
  for (let x = 3; x <= W - 3; x += 2) g.lineTo(x, crest(x));
  let x = W - 3;
  g.lineTo(x, base + 3);
  while (x > 3) {
    let w = Math.min(x - 3, between(17, 44));
    if (x - 3 - w < 14) w = x - 3;
    const d = between(4, 21);
    g.bezierCurveTo(x - w * 0.12, base + d, x - w * 0.4, base + d + 3, x - w * 0.52, base + d * 0.8);
    g.bezierCurveTo(x - w * 0.7, base + d * 0.3, x - w * 0.85, base + 2, x - w, base + 3);
    x -= w;
  }
  g.closePath();
  const f = g.createLinearGradient(0, 4, 0, 50);
  f.addColorStop(0, "#ffffff");
  f.addColorStop(0.45, "#eef5f6");
  f.addColorStop(1, "#b9ced4");
  g.shadowColor = "rgba(4,20,16,.45)";
  g.shadowBlur = 9;
  g.shadowOffsetY = 5;
  g.fillStyle = f;
  g.fill();
  g.shadowColor = "transparent";
  g.save();
  g.clip();
  for (let i = 0; i < 260; i++) {
    g.fillStyle = `rgba(${pick(["255,255,255", "170,196,204"])},${between(0.1, 0.4)})`;
    g.beginPath();
    g.arc(between(0, W), between(6, 48), between(0.5, 1.5), 0, 7);
    g.fill();
  }
  g.restore();
  return { snowcap: c };
}
