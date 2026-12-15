// art.js — small canvas drawing helpers shared by every scene.
// Everything is drawn with plain paths: no images, no fonts, no network.

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function fillRR(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, w, h, r);
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function sky(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 13 * s, color);
  ellipse(ctx, x - 24 * s, y + 4 * s, 22 * s, 10 * s, color);
  ellipse(ctx, x + 26 * s, y + 4 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 12 * s, color);
}

export function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(ang) * rad;
    const py = y + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function lantern(ctx, x, y, r, body, glow = true) {
  if (glow) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, r * 3.2);
    g.addColorStop(0, 'rgba(255,196,86,0.55)');
    g.addColorStop(1, 'rgba(255,196,86,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ellipse(ctx, x, y, r * 0.78, r, body);
  ctx.strokeStyle = 'rgba(90,40,10,0.45)';
  ctx.lineWidth = 1.4;
  for (const f of [-0.45, 0, 0.45]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * r + r * 0.18, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  fillRR(ctx, x - r * 0.34, y - r - 4, r * 0.68, 6, 2, '#5b3418');
  fillRR(ctx, x - r * 0.34, y + r - 2, r * 0.68, 6, 2, '#5b3418');
  line(ctx, x, y + r + 4, x, y + r + 13, '#e8b34b', 2);
  circle(ctx, x, y + r + 16, 3, '#e8b34b');
}

export function person(ctx, x, y, s, coat, skin = '#f2c49b', hat = null) {
  // y is the ground line under the feet; s is overall height in px.
  const headR = s * 0.13;
  const headY = y - s + headR;
  line(ctx, x - s * 0.1, y - s * 0.34, x - s * 0.13, y, '#33304a', s * 0.09);
  line(ctx, x + s * 0.1, y - s * 0.34, x + s * 0.14, y, '#33304a', s * 0.09);
  poly(ctx, [
    [x - s * 0.2, y - s * 0.3],
    [x + s * 0.2, y - s * 0.3],
    [x + s * 0.15, y - s * 0.78],
    [x - s * 0.15, y - s * 0.78],
  ], coat);
  line(ctx, x - s * 0.15, y - s * 0.72, x - s * 0.3, y - s * 0.42, coat, s * 0.09);
  line(ctx, x + s * 0.15, y - s * 0.72, x + s * 0.3, y - s * 0.46, coat, s * 0.09);
  circle(ctx, x, headY, headR, skin);
  ctx.fillStyle = '#2e2438';
  ctx.beginPath();
  ctx.arc(x, headY - headR * 0.25, headR, Math.PI, Math.PI * 2);
  ctx.fill();
  if (hat) {
    ellipse(ctx, x, headY - headR * 0.55, headR * 1.7, headR * 0.42, hat);
    fillRR(ctx, x - headR * 0.85, headY - headR * 1.7, headR * 1.7, headR * 1.2, 4, hat);
  }
}

export function cat(ctx, x, y, s, fur) {
  ellipse(ctx, x, y - s * 0.32, s * 0.52, s * 0.34, fur);
  circle(ctx, x + s * 0.48, y - s * 0.62, s * 0.3, fur);
  poly(ctx, [[x + s * 0.28, y - s * 0.82], [x + s * 0.34, y - s * 1.12], [x + s * 0.52, y - s * 0.88]], fur);
  poly(ctx, [[x + s * 0.55, y - s * 0.88], [x + s * 0.72, y - s * 1.12], [x + s * 0.76, y - s * 0.8]], fur);
  ctx.strokeStyle = fur;
  ctx.lineWidth = s * 0.16;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - s * 0.48, y - s * 0.4);
  ctx.quadraticCurveTo(x - s * 0.95, y - s * 0.75, x - s * 0.8, y - s * 1.15);
  ctx.stroke();
  circle(ctx, x + s * 0.56, y - s * 0.64, s * 0.055, '#26203a');
  line(ctx, x - s * 0.3, y - s * 0.12, x - s * 0.3, y, fur, s * 0.14);
  line(ctx, x + s * 0.3, y - s * 0.12, x + s * 0.3, y, fur, s * 0.14);
}

export function tree(ctx, x, y, s, leaf, trunk = '#5b3a24') {
  fillRR(ctx, x - s * 0.06, y - s * 0.55, s * 0.12, s * 0.55, 4, trunk);
  circle(ctx, x, y - s * 0.82, s * 0.34, leaf);
  circle(ctx, x - s * 0.28, y - s * 0.62, s * 0.26, leaf);
  circle(ctx, x + s * 0.28, y - s * 0.62, s * 0.26, leaf);
  circle(ctx, x, y - s * 0.55, s * 0.3, leaf);
}

export function windowLit(ctx, x, y, w, h, color = '#ffd873') {
  fillRR(ctx, x, y, w, h, 3, color);
  ctx.strokeStyle = 'rgba(70,40,20,0.55)';
  ctx.lineWidth = 2;
  rr(ctx, x, y, w, h, 3);
  ctx.stroke();
  line(ctx, x + w / 2, y, x + w / 2, y + h, 'rgba(70,40,20,0.45)', 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, 'rgba(70,40,20,0.45)', 2);
}

export function flag(ctx, x, y, w, h, color, flip = 1) {
  poly(ctx, [[x, y], [x + w * flip, y + h / 2], [x, y + h]], color);
}

export function bird(ctx, x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 11 * s, y);
  ctx.quadraticCurveTo(x - 4 * s, y - 7 * s, x, y);
  ctx.quadraticCurveTo(x + 4 * s, y - 7 * s, x + 11 * s, y);
  ctx.stroke();
}

export function text(ctx, str, x, y, size, color, align = 'center', weight = 700) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
