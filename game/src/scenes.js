// scenes.js — the five picture pairs of Dua Jendela Senja.
//
// Each level draws one scene twice. The left panel is drawn with an empty
// "changed" set; the right panel is drawn with every difference id in the
// set, and the drawing code checks A(id) at exactly the places a player
// can find. The diffs list gives each difference a centre and a generous
// click radius, plus a plain-words label shown when it is found — so the
// art, the hit test and the explanation can never drift apart.
//
// Panel-local coordinates: every scene is 560 x 460.

import {
  rr, fillRR, circle, ellipse, line, poly, sky, cloud, star, lantern,
  person, cat, tree, windowLit, flag, bird, text,
} from './art.js';

export const PANEL_W = 560;
export const PANEL_H = 460;

// ---------------------------------------------------------------- harbor
function drawHarbor(ctx, A) {
  sky(ctx, PANEL_W, PANEL_H, [[0, '#3b2a63'], [0.42, '#a03d63'], [0.68, '#e2703a'], [0.8, '#f6b352']]);
  // sun, low over the water
  const sunGlow = ctx.createRadialGradient(428, 128, 8, 428, 128, 120);
  sunGlow.addColorStop(0, 'rgba(255,214,120,0.85)');
  sunGlow.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(300, 0, 260, 260);
  circle(ctx, 428, 128, 34, '#ffd873');
  cloud(ctx, 110, 62, 1.1, 'rgba(255,180,150,0.75)');
  cloud(ctx, 300, 44, 0.85, 'rgba(255,190,160,0.6)');
  cloud(ctx, 505, 70, 0.8, 'rgba(240,160,150,0.55)');
  bird(ctx, 205, 92, 1, '#3a2a4d');
  bird(ctx, 248, 112, 0.8, '#3a2a4d');
  if (!A('gull')) bird(ctx, 322, 84, 0.95, '#3a2a4d');
  // far hills
  poly(ctx, [[0, 262], [90, 205], [190, 248], [300, 198], [420, 252], [560, 215], [560, 300], [0, 300]], '#5d3560');
  // sea
  const sea = ctx.createLinearGradient(0, 285, 0, 400);
  sea.addColorStop(0, '#e8845a');
  sea.addColorStop(0.35, '#8e4a72');
  sea.addColorStop(1, '#3d2c5e');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 285, PANEL_W, 118);
  ctx.strokeStyle = 'rgba(255,215,150,0.65)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const y = 298 + i * 12;
    const x = 385 + ((i * 37) % 70);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 42 - i * 2, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  for (let i = 0; i < 12; i++) {
    const y = 300 + ((i * 53) % 92);
    const x = (i * 97) % 520;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 26, y);
    ctx.stroke();
  }
  // shore houses
  const houses = [
    [238, 218, 62, 68, '#7c3f58', '#4a2748'],
    [306, 200, 70, 86, '#96506a', '#54294f'],
    [382, 226, 56, 60, '#6e3a5c', '#42244a'],
  ];
  for (const [x, y, w, h, wall, roof] of houses) {
    fillRR(ctx, x, y, w, h, 4, wall);
    poly(ctx, [[x - 6, y + 4], [x + w / 2, y - 26], [x + w + 6, y + 4]], roof);
  }
  windowLit(ctx, 256, 240, 16, 20);
  windowLit(ctx, 324, 224, 16, 20);
  windowLit(ctx, 348, 224, 16, 20, A('window') ? '#3a2c50' : '#ffd873');
  windowLit(ctx, 398, 246, 15, 18);
  fillRR(ctx, 330, 256, 18, 30, 6, '#3d2340');
  // lighthouse on the rocks
  poly(ctx, [[452, 400], [478, 338], [532, 338], [556, 400]], '#46304f');
  poly(ctx, [[484, 342], [492, 218], [520, 218], [528, 342]], '#f3e6d4');
  poly(ctx, [[488, 306], [490, 272], [522, 272], [524, 306]], '#c94f4f');
  poly(ctx, [[492, 244], [493, 224], [519, 224], [520, 244]], '#c94f4f');
  fillRR(ctx, 488, 196, 36, 24, 4, '#33304a');
  circle(ctx, 506, 208, 8, A('lamp') ? '#5a5470' : '#ffe9a3');
  if (!A('lamp')) {
    const beam = ctx.createLinearGradient(506, 208, 330, 168);
    beam.addColorStop(0, 'rgba(255,233,163,0.5)');
    beam.addColorStop(1, 'rgba(255,233,163,0)');
    ctx.fillStyle = beam;
    poly(ctx, [[500, 200], [322, 150], [330, 196], [500, 216]], 'rgba(255,233,163,0.35)');
  }
  poly(ctx, [[484, 196], [506, 176], [528, 196]], '#33304a');
  // fishing boat
  ellipse(ctx, 168, 366, 96, 12, 'rgba(30,20,50,0.35)');
  poly(ctx, [[82, 330], [254, 330], [228, 362], [108, 362]], '#7a3b2e');
  fillRR(ctx, 78, 322, 180, 12, 5, '#9c5638');
  line(ctx, 168, 322, 168, 196, '#4a2c1c', 6);
  poly(ctx, [[176, 204], [176, 316], [238, 316]], A('sail') ? '#2e8b8b' : '#d9534f');
  poly(ctx, [[160, 216], [160, 316], [104, 316]], '#f3e6d4');
  flag(ctx, 168, 192, 34, 16, A('flag') ? '#f6b352' : '#2e8b8b');
  circle(ctx, 128, 346, 7, '#ffd873');
  circle(ctx, 168, 346, 7, '#ffd873');
  circle(ctx, 208, 346, 7, '#ffd873');
  person(ctx, 196, 330, 62, '#2e6f8e');
  // string of dock lights
  line(ctx, 36, 150, 36, 402, '#3a2740', 6);
  ctx.strokeStyle = 'rgba(40,25,45,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(36, 152);
  ctx.quadraticCurveTo(150, 196, 262, 168);
  ctx.stroke();
  const bulbs = [[72, 168], [112, 180], [152, 186], [192, 184], [228, 176]];
  bulbs.forEach(([x, y], i) => {
    if (A('bulb') && i === 2) return;
    lantern(ctx, x, y + 14, 10, i % 2 ? '#f6b352' : '#e2703a');
  });
  // dock
  ctx.fillStyle = '#5b3a2a';
  ctx.fillRect(0, 398, PANEL_W, 62);
  ctx.strokeStyle = 'rgba(35,20,15,0.55)';
  ctx.lineWidth = 2;
  for (let x = 28; x < PANEL_W; x += 56) line(ctx, x, 400, x - 8, 458, 'rgba(35,20,15,0.5)', 2);
  line(ctx, 0, 412, PANEL_W, 412, 'rgba(255,200,140,0.25)', 3);
  // fisherman with a rod
  person(ctx, 92, 448, 86, '#b3543f', '#f2c49b', A('hat') ? null : '#e8b34b');
  line(ctx, 118, 392, 196, 338, '#2e2438', 3);
  line(ctx, 196, 338, 196, 384, 'rgba(255,255,255,0.7)', 1.4);
  circle(ctx, 196, 388, 4, '#d9534f');
  // crates, barrel, coiled rope
  fillRR(ctx, 286, 408, 46, 40, 4, '#8a5a34');
  ctx.strokeStyle = 'rgba(50,30,15,0.6)';
  ctx.lineWidth = 2;
  rr(ctx, 286, 408, 46, 40, 4); ctx.stroke();
  line(ctx, 286, 408, 332, 448, 'rgba(50,30,15,0.5)', 2);
  fillRR(ctx, 300, 372, 38, 36, 4, '#9c6a3c');
  rr(ctx, 300, 372, 38, 36, 4); ctx.stroke();
  fillRR(ctx, 344, 402, 34, 46, 10, '#6e4a7a');
  line(ctx, 344, 416, 378, 416, '#4a2f52', 4);
  line(ctx, 344, 434, 378, 434, '#4a2f52', 4);
  ctx.strokeStyle = '#c9a15c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(240, 440, 26, 9, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(240, 440, 15, 5, 0, 0, Math.PI * 2);
  ctx.stroke();
  if (!A('cat')) cat(ctx, 438, 448, 34, '#2e2438');
  lantern(ctx, 36, 132, 13, '#e2703a');
}

// ---------------------------------------------------------------- market
function stall(ctx, x, y, w, awningA, awningB, goods) {
  fillRR(ctx, x, y + 66, w, 84, 5, '#6e4526');
  fillRR(ctx, x - 4, y + 58, w + 8, 14, 5, '#8a5a34');
  line(ctx, x + 8, y + 60, x + 8, y, '#4a2f1a', 6);
  line(ctx, x + w - 8, y + 60, x + w - 8, y, '#4a2f1a', 6);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? awningA : awningB;
    const sx = x - 8 + (i * (w + 16)) / 6;
    ctx.beginPath();
    ctx.moveTo(sx, y + 22);
    ctx.lineTo(sx + (w + 16) / 6, y + 22);
    ctx.lineTo(sx + (w + 16) / 6 - 6, y - 16);
    ctx.lineTo(sx + 6, y - 16);
    ctx.closePath();
    ctx.fill();
    ellipse(ctx, sx + (w + 16) / 12, y + 24, (w + 16) / 12, 7, i % 2 ? awningA : awningB);
  }
  goods(ctx, x, y);
}

function drawMarket(ctx, A) {
  sky(ctx, PANEL_W, PANEL_H, [[0, '#191238'], [0.55, '#33205e'], [1, '#4a2a63']]);
  // moon
  circle(ctx, 492, 62, 26, '#f6ead2');
  if (A('moon')) circle(ctx, 478, 54, 22, '#241a4a');
  for (let i = 0; i < 26; i++) {
    const x = (i * 83) % 540 + 10;
    const y = (i * 47) % 130 + 12;
    star(ctx, x, y, i % 3 === 0 ? 5 : 3, 'rgba(255,240,200,0.85)');
  }
  // rooftops behind
  poly(ctx, [[0, 210], [70, 150], [150, 210]], '#2a1c4a');
  poly(ctx, [[120, 215], [230, 140], [340, 215]], '#33235a');
  poly(ctx, [[330, 212], [445, 145], [560, 212]], '#2a1c4a');
  ctx.fillStyle = '#241842';
  ctx.fillRect(0, 205, PANEL_W, 60);
  windowLit(ctx, 60, 222, 15, 18, '#e8b34b');
  windowLit(ctx, 205, 218, 15, 18, '#e8b34b');
  windowLit(ctx, 470, 224, 15, 18, '#e8b34b');
  // string lights across the street
  for (const [y0, sag] of [[96, 46], [140, 40]]) {
    ctx.strokeStyle = 'rgba(20,14,40,0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, y0);
    ctx.quadraticCurveTo(280, y0 + sag * 2, 566, y0 - 8);
    ctx.stroke();
    for (let i = 0; i < 9; i++) {
      const t = (i + 0.5) / 9;
      const x = -6 + t * 572;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * (y0 - 8);
      if (A('bulb') && y0 === 96 && i === 4) continue;
      const colors = ['#f6b352', '#e2703a', '#7fd1c0', '#e88bb0'];
      lantern(ctx, x, y + 15, 9, colors[i % 4], false);
      circle(ctx, x, y + 15, 4, 'rgba(255,240,200,0.9)');
    }
  }
  // ground
  ctx.fillStyle = '#3a2758';
  ctx.fillRect(0, 392, PANEL_W, 68);
  ctx.strokeStyle = 'rgba(255,210,160,0.16)';
  ctx.lineWidth = 2;
  for (let x = 10; x < PANEL_W; x += 64) line(ctx, x, 452, x + 34, 396, 'rgba(255,210,160,0.13)', 2);
  ellipse(ctx, 280, 428, 260, 20, 'rgba(246,179,82,0.14)');
  // left stall: fruit
  stall(ctx, 26, 252, 168, A('awning') ? '#2e8b8b' : '#c94f4f', '#f3e6d4', (c, x, y) => {
    const fruits = ['#e2703a', '#f6b352', '#c94f4f', '#8fbf5a'];
    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < 6; i++) {
        circle(c, x + 24 + i * 24, y + 52 - row * 16, 10, fruits[(i + row) % 4]);
      }
    }
    fillRR(c, x + 12, y + 58, 144, 8, 3, '#5b3a24');
  });
  person(ctx, 110, 402, 78, '#2e6f8e', '#e8b088', A('vendorhat') ? null : '#7a3b2e');
  // middle stall: jars and spices
  stall(ctx, 216, 242, 150, '#7a4a9c', '#f3e6d4', (c, x, y) => {
    const jars = A('jars') ? 4 : 5;
    const spice = ['#e2703a', '#c94f4f', '#f6b352', '#8fbf5a', '#e88bb0'];
    for (let i = 0; i < jars; i++) {
      const jx = x + 18 + i * 27;
      fillRR(c, jx, y + 26, 20, 32, 6, 'rgba(220,235,255,0.35)');
      fillRR(c, jx + 2, y + 38, 16, 18, 4, spice[i]);
      fillRR(c, jx + 1, y + 20, 18, 8, 3, '#8a5a34');
    }
  });
  // hanging sign over the middle stall
  line(ctx, 291, 196, 291, 212, '#2a1c4a', 3);
  fillRR(ctx, 252, 212, 78, 30, 8, '#f3e6d4');
  if (A('sign')) {
    circle(ctx, 291, 227, 9, '#7a4a9c');
    circle(ctx, 286, 223, 8, '#f3e6d4');
  } else {
    star(ctx, 291, 227, 11, '#e8a33d');
  }
  // right stall: lanterns for sale
  stall(ctx, 388, 252, 150, '#2e8b8b', '#f3e6d4', (c, x, y) => {
    lantern(c, x + 32, y + 44, 15, '#e2703a', false);
    lantern(c, x + 75, y + 40, 17, A('lantern') ? '#7fd1c0' : '#c94f4f', false);
    lantern(c, x + 118, y + 44, 15, '#f6b352', false);
  });
  person(ctx, 462, 402, 78, '#b3543f');
  // child with a balloon, cat by the crates
  person(ctx, 196, 448, 58, '#e8a33d', '#f2c49b');
  line(ctx, 214, 402, 238, 352, 'rgba(255,255,255,0.75)', 1.6);
  ellipse(ctx, 240, 330, 17, 21, A('balloon') ? '#7fd1c0' : '#e88bb0');
  poly(ctx, [[236, 350], [244, 350], [240, 358]], A('balloon') ? '#5aa79a' : '#c96a92');
  fillRR(ctx, 330, 410, 44, 36, 4, '#8a5a34');
  fillRR(ctx, 340, 378, 36, 32, 4, '#9c6a3c');
  if (!A('cat')) cat(ctx, 412, 450, 30, '#e8e2d4');
  person(ctx, 522, 448, 84, '#4a6fa5', '#c98a5e', '#33304a');
}

// --------------------------------------------------------------- village
function pine(ctx, x, y, s, leaf = '#2e6f5e') {
  fillRR(ctx, x - 4, y - s * 0.22, 8, s * 0.22, 3, '#5b3a24');
  for (let i = 0; i < 3; i++) {
    const w = s * (0.52 - i * 0.13);
    const top = y - s * (0.32 + i * 0.26);
    poly(ctx, [[x - w / 2, top], [x + w / 2, top], [x, top - s * 0.34]], leaf);
  }
}

function drawVillage(ctx, A) {
  sky(ctx, PANEL_W, PANEL_H, [[0, '#8ec9e8'], [0.6, '#cfe8f2'], [1, '#f2ecd8']]);
  circle(ctx, 84, 70, 30, '#ffd873');
  cloud(ctx, 250, 58, 1, 'rgba(255,255,255,0.92)');
  cloud(ctx, 452, 84, 0.85, 'rgba(255,255,255,0.85)');
  if (!A('cloud')) cloud(ctx, 356, 40, 0.6, 'rgba(255,255,255,0.8)');
  bird(ctx, 170, 96, 0.9, '#4a5a72');
  bird(ctx, 205, 116, 0.7, '#4a5a72');
  // mountains
  poly(ctx, [[-20, 300], [130, 110], [280, 300]], '#7a8fb0');
  poly(ctx, [[150, 300], [330, 84], [510, 300]], '#677fa3');
  poly(ctx, [[380, 300], [500, 150], [590, 300]], '#7a8fb0');
  if (!A('snow')) {
    poly(ctx, [[330, 84], [298, 128], [316, 120], [332, 136], [348, 118], [364, 130]], '#ffffff');
  }
  poly(ctx, [[130, 110], [106, 142], [122, 136], [134, 150], [148, 134], [158, 144]], '#ffffff');
  // meadow
  const meadow = ctx.createLinearGradient(0, 290, 0, 460);
  meadow.addColorStop(0, '#8fbf5a');
  meadow.addColorStop(1, '#5d9448');
  ctx.fillStyle = meadow;
  ctx.fillRect(0, 290, PANEL_W, 170);
  ellipse(ctx, 120, 330, 190, 42, 'rgba(255,255,220,0.22)');
  // river and bridge
  ctx.strokeStyle = '#7fc4d8';
  ctx.lineWidth = 26;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(300, 300);
  ctx.quadraticCurveTo(280, 370, 330, 462);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(292, 330);
  ctx.quadraticCurveTo(282, 380, 316, 440);
  ctx.stroke();
  for (let i = 0; i < 5; i++) {
    fillRR(ctx, 252 + i * 4, 356 + i * 3, 96, 9, 4, i === 2 && A('plank') ? '#c94f4f' : '#8a5a34');
  }
  line(ctx, 250, 352, 352, 366, '#6e4526', 5);
  // houses
  const house = (x, y, w, h, wall, roof) => {
    fillRR(ctx, x, y, w, h, 4, wall);
    poly(ctx, [[x - 10, y + 6], [x + w / 2, y - h * 0.62], [x + w + 10, y + 6]], roof);
  };
  house(52, 300, 104, 76, '#f3e6d4', '#b3543f');
  house(392, 292, 118, 84, '#f6ead2', '#7a4a3a');
  house(196, 268, 76, 56, '#efe0c8', '#96506a');
  windowLit(ctx, 74, 322, 18, 22, '#bfe3f2');
  windowLit(ctx, 116, 322, 18, 22, A('window') ? '#5a6a7a' : '#ffd873');
  windowLit(ctx, 418, 316, 18, 22, '#ffd873');
  windowLit(ctx, 462, 316, 18, 22, '#bfe3f2');
  windowLit(ctx, 222, 286, 16, 18, '#ffd873');
  fillRR(ctx, 94, 342, 22, 34, 8, '#6e4526');
  fillRR(ctx, 438, 340, 24, 36, 8, '#5b3a24');
  // chimney smoke
  fillRR(ctx, 472, 238, 16, 30, 3, '#8a7a72');
  if (!A('smoke')) {
    circle(ctx, 482, 226, 9, 'rgba(255,255,255,0.85)');
    circle(ctx, 492, 208, 12, 'rgba(255,255,255,0.7)');
    circle(ctx, 506, 188, 15, 'rgba(255,255,255,0.5)');
  }
  // flag on the small house
  line(ctx, 234, 232, 234, 196, '#5b3a24', 4);
  flag(ctx, 234, 196, 36, 18, A('flag') ? '#2e8b8b' : '#e2703a');
  // pines and a round tree
  pine(ctx, 30, 356, 96);
  pine(ctx, 176, 340, 76);
  if (!A('pine')) pine(ctx, 540, 366, 104);
  tree(ctx, 366, 386, 92, '#4a9448');
  circle(ctx, 344, 322, 6, '#c94f4f');
  circle(ctx, 388, 312, 6, '#c94f4f');
  circle(ctx, 366, 340, 6, '#c94f4f');
  // goat on the meadow
  if (!A('goat')) {
    const gx = 128, gy = 436;
    ellipse(ctx, gx, gy - 22, 30, 17, '#f6f0e2');
    circle(ctx, gx + 34, gy - 38, 12, '#f6f0e2');
    ctx.strokeStyle = '#c9b48a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(gx + 30, gy - 50, 9, Math.PI * 0.9, Math.PI * 1.9);
    ctx.stroke();
    circle(ctx, gx + 38, gy - 40, 2.6, '#33304a');
    line(ctx, gx - 18, gy - 12, gx - 18, gy, '#e2d6bc', 6);
    line(ctx, gx + 18, gy - 12, gx + 18, gy, '#e2d6bc', 6);
    poly(ctx, [[gx - 30, gy - 30], [gx - 42, gy - 44], [gx - 24, gy - 18]], '#f6f0e2');
  }
  // flowers
  const flowerAt = (x, y, color) => {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      circle(ctx, x + Math.cos(a) * 6, y + Math.sin(a) * 6, 5, color);
    }
    circle(ctx, x, y, 4, '#ffd873');
    line(ctx, x, y + 6, x, y + 18, '#3f7a3a', 3);
  };
  flowerAt(52, 424, '#e88bb0');
  flowerAt(196, 442, A('flower') ? '#7a4a9c' : '#e88bb0');
  flowerAt(470, 438, '#f6b352');
  flowerAt(520, 420, '#e88bb0');
  person(ctx, 252, 448, 72, '#c94f4f', '#f2c49b', '#f3e6d4');
  cat(ctx, 420, 450, 28, '#8a6a4a');
}

// -------------------------------------------------------------- aquarium
function fish(ctx, x, y, s, body, fin, flip = 1) {
  ellipse(ctx, x, y, s, s * 0.52, body);
  poly(ctx, [
    [x - s * 0.9 * flip, y],
    [x - s * 1.55 * flip, y - s * 0.55],
    [x - s * 1.55 * flip, y + s * 0.55],
  ], fin);
  poly(ctx, [[x - s * 0.1 * flip, y - s * 0.45], [x + s * 0.35 * flip, y - s * 0.45], [x + s * 0.1 * flip, y - s * 0.95]], fin);
  circle(ctx, x + s * 0.55 * flip, y - s * 0.12, s * 0.13, '#ffffff');
  circle(ctx, x + s * 0.58 * flip, y - s * 0.12, s * 0.07, '#22304a');
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + s * 0.28 * flip, y, s * 0.42, -0.9, 0.9);
  ctx.stroke();
}

function drawAquarium(ctx, A) {
  const water = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  water.addColorStop(0, '#2e7fa8');
  water.addColorStop(0.6, '#1d5f8a');
  water.addColorStop(1, '#14486e');
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // light rays
  ctx.fillStyle = 'rgba(190,235,255,0.13)';
  for (const x of [70, 200, 340, 470]) {
    poly(ctx, [[x, 0], [x + 44, 0], [x + 96, 330], [x + 30, 330]], 'rgba(190,235,255,0.10)');
  }
  ellipse(ctx, 280, 26, 300, 30, 'rgba(220,245,255,0.35)');
  // distant rocks and a sunken arch
  poly(ctx, [[0, 460], [0, 330], [70, 290], [130, 460]], '#1a4a66');
  poly(ctx, [[560, 460], [560, 320], [486, 282], [428, 460]], '#1a4a66');
  ctx.strokeStyle = '#2a6a8a';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.arc(280, 330, 118, Math.PI, Math.PI * 2);
  ctx.stroke();
  // sand
  ellipse(ctx, 280, 486, 340, 74, '#e8d8a8');
  ellipse(ctx, 120, 452, 130, 26, '#dcc491');
  ellipse(ctx, 460, 456, 120, 24, '#dcc491');
  // seaweed
  const weed = (x, h, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, 452);
    ctx.quadraticCurveTo(x - 16, 452 - h * 0.5, x + 6, 452 - h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 18, 452);
    ctx.quadraticCurveTo(x + 32, 452 - h * 0.45, x + 16, 452 - h * 0.78);
    ctx.stroke();
  };
  weed(58, 150, '#2e9e6b');
  weed(500, A('weed') ? 84 : 164, '#2e9e6b');
  weed(150, 96, '#3ab87a');
  // coral
  const coral = (x, y, s, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    for (const [dx, dy] of [[-26, -34], [0, -52], [26, -36], [-12, -22], [14, -24]]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + dx * 0.4, y + dy * 0.6, x + dx * (s / 40), y + dy * (s / 40));
      ctx.stroke();
      circle(ctx, x + dx * (s / 40), y + dy * (s / 40), 7, color);
    }
  };
  coral(112, 448, 46, A('coral') ? '#7a4a9c' : '#e2707a');
  coral(452, 452, 40, '#f0a35e');
  // treasure chest
  fillRR(ctx, 238, 402, 84, 44, 6, '#7a4a26');
  if (A('chest')) {
    fillRR(ctx, 234, 382, 92, 26, 12, '#8a5a34');
  } else {
    ctx.save();
    ctx.translate(238, 404);
    ctx.rotate(-0.62);
    fillRR(ctx, 0, -24, 92, 26, 12, '#8a5a34');
    ctx.restore();
    circle(ctx, 262, 398, 9, '#ffd873');
    circle(ctx, 284, 392, 10, '#f6b352');
    circle(ctx, 304, 398, 9, '#ffd873');
  }
  fillRR(ctx, 272, 398, 16, 22, 4, '#e8b34b');
  circle(ctx, 280, 408, 4, '#7a4a26');
  // fish
  fish(ctx, 150, 140, 34, A('fish') ? '#7fd1c0' : '#f0a35e', A('fish') ? '#4a9e8e' : '#d9534f');
  fish(ctx, 392, 108, 26, '#e88bb0', '#c96a92', -1);
  fish(ctx, 452, 196, 30, '#ffd873', '#e8a33d', -1);
  fish(ctx, 108, 248, 22, '#8ec9e8', '#4a7fb0');
  fish(ctx, 318, 262, 20, '#b8a8e8', '#7a6ab0');
  // turtle
  if (!A('turtle')) {
    ellipse(ctx, 238, 196, 42, 28, '#4a9448');
    ellipse(ctx, 238, 192, 32, 21, '#6ab85e');
    circle(ctx, 288, 190, 13, '#8fbf7a');
    circle(ctx, 292, 187, 2.6, '#22304a');
    ellipse(ctx, 206, 222, 16, 8, '#8fbf7a', 0.6);
    ellipse(ctx, 268, 222, 16, 8, '#8fbf7a', -0.6);
    ctx.strokeStyle = 'rgba(40,90,40,0.5)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(238, 192, 18, 12, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // jellyfish
  const jelly = (x, y, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 24, Math.PI, Math.PI * 2);
    ctx.quadraticCurveTo(x + 12, y + 14, x, y + 8);
    ctx.quadraticCurveTo(x - 12, y + 14, x - 24, y);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.4;
    for (const dx of [-15, -5, 5, 15]) {
      ctx.beginPath();
      ctx.moveTo(x + dx, y + 8);
      ctx.quadraticCurveTo(x + dx - 6, y + 30, x + dx + 3, y + 48);
      ctx.stroke();
    }
    circle(ctx, x - 8, y - 8, 3, 'rgba(255,255,255,0.8)');
    circle(ctx, x + 8, y - 8, 3, 'rgba(255,255,255,0.8)');
  };
  jelly(70, 92, 'rgba(232,139,176,0.85)');
  if (A('jelly')) jelly(492, 78, 'rgba(143,201,232,0.85)');
  // bubbles
  const bubbles = [[196, 300, 7], [208, 268, 5], [192, 238, 9], [420, 300, 6], [434, 268, 8], [424, 234, 5]];
  bubbles.forEach(([x, y, r], i) => {
    if (A('bubbles') && i < 3) return;
    ctx.strokeStyle = 'rgba(230,248,255,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.22, 'rgba(255,255,255,0.9)');
  });
  // starfish and crab
  if (!A('starfish')) star(ctx, 176, 428, 20, '#f0a35e');
  star(ctx, 392, 438, 15, '#e88bb0');
  if (!A('crab')) {
    ellipse(ctx, 356, 428, 22, 14, '#d9534f');
    circle(ctx, 330, 410, 11, '#d9534f');
    circle(ctx, 382, 410, 11, '#d9534f');
    circle(ctx, 348, 412, 4, '#ffffff');
    circle(ctx, 364, 412, 4, '#ffffff');
    circle(ctx, 348, 412, 2, '#22304a');
    circle(ctx, 364, 412, 2, '#22304a');
    for (const s of [-1, 1]) {
      line(ctx, 356 + s * 20, 436, 356 + s * 34, 446, '#b03a3a', 5);
      line(ctx, 356 + s * 18, 442, 356 + s * 30, 452, '#b03a3a', 5);
    }
  }
}

// ---------------------------------------------------------------- bakery
function drawBakery(ctx, A) {
  sky(ctx, PANEL_W, PANEL_H, [[0, '#f2c49b'], [0.5, '#f6dcae'], [1, '#f9ecd2']]);
  circle(ctx, 502, 64, 28, '#ffb35c');
  cloud(ctx, 120, 56, 0.95, 'rgba(255,250,240,0.9)');
  cloud(ctx, 330, 40, 0.7, 'rgba(255,250,240,0.8)');
  // neighbouring houses
  fillRR(ctx, 0, 150, 96, 250, 4, '#e8b8a0');
  poly(ctx, [[-8, 156], [48, 104], [104, 156]], '#96506a');
  fillRR(ctx, 452, 138, 108, 262, 4, '#c9d4e8');
  poly(ctx, [[444, 144], [506, 92], [568, 144]], '#5a6a8a');
  windowLit(ctx, 24, 190, 22, 30, '#fff2cf');
  windowLit(ctx, 24, 262, 22, 30, '#fff2cf');
  windowLit(ctx, 486, 182, 22, 30, '#fff2cf');
  windowLit(ctx, 486, 254, 22, 30, '#fff2cf');
  // the bakery itself
  fillRR(ctx, 108, 128, 332, 272, 6, '#fdf3dc');
  poly(ctx, [[96, 136], [274, 58], [452, 136]], '#b3543f');
  fillRR(ctx, 96, 128, 356, 14, 6, '#96503a');
  // round sign with a croissant
  line(ctx, 274, 92, 274, 116, '#6e4526', 5);
  circle(ctx, 274, 150, 36, '#fff8e8');
  ctx.strokeStyle = '#b3543f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(274, 150, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = A('croissant') ? '#7a4a9c' : '#d98a3d';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(274, 154, 17, Math.PI * 0.85, Math.PI * 2.15);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(120,70,25,0.6)';
  for (const a of [1.15, 1.5, 1.85]) {
    line(ctx, 274 + Math.cos(a * Math.PI) * 10, 154 + Math.sin(a * Math.PI) * 10,
      274 + Math.cos(a * Math.PI) * 23, 154 + Math.sin(a * Math.PI) * 23, 'rgba(120,70,25,0.6)', 3);
  }
  if (A('birdsign')) bird(ctx, 274, 106, 1.1, '#4a3a5a');
  text(ctx, 'ROTI SENJA', 274, 212, 25, '#96503a', 'center', 800);
  // clock on the wall
  circle(ctx, 146, 176, 22, '#fff8e8');
  ctx.strokeStyle = '#6e4526';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(146, 176, 21, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, 146, 176, 146, 162, '#33304a', 4);
  if (A('clock')) line(ctx, 146, 176, 158, 184, '#33304a', 4);
  else line(ctx, 146, 176, 136, 186, '#33304a', 4);
  circle(ctx, 146, 176, 3.4, '#b3543f');
  // striped awning over the shop window
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? (A('awning') ? '#2e8b8b' : '#c94f4f') : '#fdf3dc';
    const sx = 132 + i * 29;
    ctx.beginPath();
    ctx.moveTo(sx, 252);
    ctx.lineTo(sx + 29, 252);
    ctx.lineTo(sx + 24, 224);
    ctx.lineTo(sx + 5, 224);
    ctx.closePath();
    ctx.fill();
    ellipse(ctx, sx + 14.5, 254, 14.5, 7, i % 2 ? (A('awning') ? '#2e8b8b' : '#c94f4f') : '#fdf3dc');
  }
  // shop window with bread shelves
  fillRR(ctx, 140, 262, 216, 118, 8, '#ffe9bd');
  ctx.strokeStyle = '#96503a';
  ctx.lineWidth = 5;
  rr(ctx, 140, 262, 216, 118, 8);
  ctx.stroke();
  line(ctx, 248, 262, 248, 380, '#96503a', 4);
  const loaf = (x, y, s, color = '#d98a3d') => {
    ellipse(ctx, x, y, s, s * 0.55, color);
    ctx.strokeStyle = 'rgba(120,70,25,0.55)';
    ctx.lineWidth = 2.4;
    for (const dx of [-0.4, 0, 0.4]) {
      ctx.beginPath();
      ctx.moveTo(x + dx * s - 4, y - s * 0.34);
      ctx.lineTo(x + dx * s + 4, y - s * 0.1);
      ctx.stroke();
    }
  };
  loaf(176, 306, 24);
  loaf(222, 306, 24, '#c97a34');
  if (!A('bread')) loaf(292, 306, 24);
  loaf(332, 306, 20, '#e8a35e');
  line(ctx, 148, 322, 348, 322, '#b07a44', 5);
  loaf(180, 356, 20, '#e8a35e');
  loaf(224, 356, 22);
  // round cakes on the lower shelf
  circle(ctx, 292, 352, 17, '#e88bb0');
  circle(ctx, 292, 340, 5, '#c94f4f');
  circle(ctx, 330, 356, 14, '#7fd1c0');
  circle(ctx, 330, 346, 4, '#c94f4f');
  line(ctx, 148, 372, 348, 372, '#b07a44', 5);
  // cat asleep in the window corner
  if (!A('cat')) {
    ellipse(ctx, 168, 282, 20, 11, '#4a3a5a');
    circle(ctx, 186, 276, 10, '#4a3a5a');
    poly(ctx, [[179, 269], [181, 259], [188, 267]], '#4a3a5a');
    poly(ctx, [[188, 267], [194, 259], [196, 269]], '#4a3a5a');
    ctx.strokeStyle = '#4a3a5a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(150, 282, 10, Math.PI * 0.4, Math.PI * 1.3);
    ctx.stroke();
  }
  // door
  fillRR(ctx, 376, 262, 54, 138, 10, A('door') ? '#2e6f8e' : '#7a9e4a');
  windowLit(ctx, 388, 278, 30, 42, '#ffe9bd');
  circle(ctx, 420, 340, 4.4, '#e8b34b');
  fillRR(ctx, 368, 394, 70, 10, 4, '#c9b48a');
  // street
  ctx.fillStyle = '#a89a8a';
  ctx.fillRect(0, 400, PANEL_W, 60);
  ctx.strokeStyle = 'rgba(90,75,60,0.4)';
  ctx.lineWidth = 2;
  for (let x = 16; x < PANEL_W; x += 58) line(ctx, x, 402, x - 10, 458, 'rgba(90,75,60,0.35)', 2);
  line(ctx, 0, 428, PANEL_W, 428, 'rgba(255,250,235,0.5)', 3);
  // bicycle with a flower basket
  const wheel = (x, y) => {
    ctx.strokeStyle = '#33304a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, 21, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI;
      line(ctx, x - Math.cos(a) * 20, y - Math.sin(a) * 20, x + Math.cos(a) * 20, y + Math.sin(a) * 20, 'rgba(51,48,74,0.5)', 1.6);
    }
  };
  wheel(76, 428);
  wheel(150, 428);
  line(ctx, 76, 428, 108, 392, '#b3543f', 5);
  line(ctx, 108, 392, 150, 428, '#b3543f', 5);
  line(ctx, 108, 392, 142, 390, '#b3543f', 5);
  line(ctx, 142, 390, 150, 428, '#b3543f', 5);
  line(ctx, 96, 388, 118, 388, '#33304a', 6);
  line(ctx, 142, 390, 152, 374, '#33304a', 5);
  fillRR(ctx, 150, 378, 34, 24, 5, '#b07a44');
  const basketColor = A('flowers') ? '#7a4a9c' : '#e88bb0';
  circle(ctx, 158, 376, 8, basketColor);
  circle(ctx, 172, 370, 9, basketColor);
  circle(ctx, 184, 378, 7, '#f6b352');
  // planter by the door
  fillRR(ctx, 442, 416, 44, 30, 5, '#b3543f');
  tree(ctx, 464, 420, 54, '#5d9448');
  if (!A('planter')) {
    circle(ctx, 448, 392, 6, '#e88bb0');
    circle(ctx, 478, 386, 6, '#e88bb0');
    circle(ctx, 464, 374, 6, '#f6b352');
  }
  // baker at the door with a tray
  person(ctx, 338, 448, 80, '#fdf3dc', '#c98a5e', '#ffffff');
  fillRR(ctx, 356, 398, 40, 7, 3, '#b07a44');
  loaf(368, 392, 13);
  loaf(386, 392, 11, '#e8a35e');
  // street lamp
  line(ctx, 528, 448, 528, 330, '#33304a', 6);
  lantern(ctx, 528, 316, 14, A('lamp') ? '#8a94a8' : '#f6b352', !A('lamp'));
}

// ---------------------------------------------------------------- park
function drawPark(ctx, A) {
  sky(ctx, PANEL_W, PANEL_H, [[0, '#2c3a6e'], [0.5, '#7a4a7e'], [0.78, '#e2703a']]);
  circle(ctx, 92, 74, 26, '#f3e6d4');
  circle(ctx, 104, 66, 22, '#4a3a72');
  for (let i = 0; i < 26; i++) star(ctx, (i * 211) % 540 + 10, (i * 47) % 120 + 8, 2.4, 'rgba(255,240,200,0.7)');
  cloud(ctx, 330, 58, 0.9, 'rgba(255,190,170,0.55)');
  cloud(ctx, 490, 92, 0.75, 'rgba(240,170,180,0.5)');
  bird(ctx, 210, 86, 0.9, '#2e2438');
  if (!A('bird')) bird(ctx, 258, 104, 0.8, '#2e2438');
  // skyline behind the trees
  const towers = [[18, 150, 54, 150], [84, 118, 62, 182], [392, 132, 58, 168], [462, 104, 66, 196]];
  for (const [x, y, w, h] of towers) {
    fillRR(ctx, x, y, w, h, 4, '#3a2c58');
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++)
      windowLit(ctx, x + 9 + c * (w / 3), y + 16 + r * 30, 11, 14,
        (r * 3 + c) % 3 ? '#ffd873' : '#574a7a');
  }
  if (A('towerwindow')) windowLit(ctx, 486, 150, 11, 14, '#574a7a');
  else windowLit(ctx, 486, 150, 11, 14, '#ffd873');
  // lawn and path
  ctx.fillStyle = '#2e6f4e';
  ctx.fillRect(0, 298, PANEL_W, 162);
  ctx.fillStyle = '#35855c';
  ctx.fillRect(0, 298, PANEL_W, 26);
  poly(ctx, [[238, 460], [322, 460], [298, 316], [262, 316]], '#c9a15c');
  poly(ctx, [[252, 460], [308, 460], [292, 330], [268, 330]], '#dcb877');
  // big trees
  tree(ctx, 92, 372, 150, '#2e7d5b');
  tree(ctx, 470, 378, 140, '#2e7d5b');
  tree(ctx, 188, 348, 96, '#35855c');
  if (!A('tree')) tree(ctx, 372, 352, 92, '#35855c');
  // string lights between the big trees
  ctx.strokeStyle = 'rgba(30,20,45,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(92, 252);
  ctx.quadraticCurveTo(280, 312, 470, 258);
  ctx.stroke();
  const bulbs = [[150, 272], [212, 286], [280, 290], [348, 284], [410, 272]];
  bulbs.forEach(([x, y], i) => {
    if (A('bulb') && i === 2) return;
    lantern(ctx, x, y + 12, 10, i % 2 ? '#e88bb0' : '#f6b352');
  });
  // fountain
  ellipse(ctx, 280, 402, 86, 20, '#7a8aa8');
  ellipse(ctx, 280, 398, 76, 16, '#5ab0c9');
  fillRR(ctx, 270, 348, 20, 46, 6, '#8a9ab8');
  ellipse(ctx, 280, 350, 34, 9, '#7a8aa8');
  ctx.strokeStyle = 'rgba(190,235,250,0.9)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  const jets = A('jet') ? 3 : 5;
  for (let i = 0; i < jets; i++) {
    const dx = (i - (jets - 1) / 2) * 22;
    ctx.beginPath();
    ctx.moveTo(280, 338);
    ctx.quadraticCurveTo(280 + dx * 1.6, 306, 280 + dx * 2.4, 394);
    ctx.stroke();
  }
  circle(ctx, 280, 334, 7, '#bfe9fa');
  // benches, people, dog
  for (const bx of [96, 404]) {
    fillRR(ctx, bx, 404, 76, 10, 4, '#8a5a34');
    fillRR(ctx, bx, 386, 76, 9, 4, '#9c6a3c');
    line(ctx, bx + 8, 414, bx + 8, 436, '#4a2f1a', 6);
    line(ctx, bx + 68, 414, bx + 68, 436, '#4a2f1a', 6);
  }
  person(ctx, 126, 436, 62, A('coat') ? '#2e8b8b' : '#d9534f', '#c98a5e', '#f6b352');
  person(ctx, 438, 436, 62, '#7a4a9c', '#f2c49b', A('hat') ? null : '#e88bb0');
  if (!A('dog')) {
    ellipse(ctx, 196, 432, 24, 13, '#e8b34b');
    circle(ctx, 220, 420, 11, '#e8b34b');
    poly(ctx, [[214, 412], [222, 398], [228, 414]], '#c98a3e');
    line(ctx, 174, 426, 160, 412, '#e8b34b', 6);
    line(ctx, 184, 442, 184, 454, '#c98a3e', 6);
    line(ctx, 208, 442, 208, 454, '#c98a3e', 6);
    circle(ctx, 224, 418, 2.6, '#2e2438');
  }
  // kite, ice-cream cart, flowers
  if (!A('kite')) {
    poly(ctx, [[356, 128], [380, 154], [356, 186], [332, 154]], '#e88bb0');
    poly(ctx, [[356, 128], [380, 154], [356, 154]], '#ffd873');
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(356, 186);
    ctx.quadraticCurveTo(330, 250, 300, 330);
    ctx.stroke();
  }
  fillRR(ctx, 492, 384, 56, 44, 6, '#f3e6d4');
  poly(ctx, [[486, 384], [520, 356], [554, 384]], A('cart') ? '#2e8b8b' : '#d9534f');
  circle(ctx, 506, 434, 9, '#33304a');
  circle(ctx, 536, 434, 9, '#33304a');
  text(ctx, 'ES', 520, 408, 17, '#d9534f', 'center', 800);
  const flowerCols = ['#e88bb0', '#ffd873', '#ffffff', '#e2703a'];
  for (let i = 0; i < 14; i++) {
    const x = 26 + (i * 83) % 510;
    const y = 440 + (i * 29) % 16;
    circle(ctx, x, y, 5, A('flower') && i === 5 ? '#7a4a9c' : flowerCols[i % 4]);
  }
  lantern(ctx, 40, 330, 12, '#f6b352');
  line(ctx, 40, 342, 40, 420, '#33304a', 6);
}

// ------------------------------------------------------------ level list
// Difficulty rises by count and by subtlety: early differences change a
// whole sail or a cat; later ones move clock hands and thin out bubbles.

export const LEVELS = [
  {
    id: 'harbor',
    name: 'Dermaga Senja',
    english: 'Harbor at Dusk',
    time: 150,
    draw: drawHarbor,
    diffs: [
      { id: 'gull', x: 322, y: 84, r: 38, label: 'A gull has flown away' },
      { id: 'flag', x: 186, y: 200, r: 34, label: 'The mast flag changed colour' },
      { id: 'bulb', x: 152, y: 202, r: 34, label: 'One dock lantern is missing' },
      { id: 'window', x: 356, y: 234, r: 34, label: 'A house window went dark' },
      { id: 'lamp', x: 506, y: 206, r: 40, label: 'The lighthouse lamp is out' },
      { id: 'sail', x: 206, y: 268, r: 44, label: 'The big sail changed colour' },
      { id: 'hat', x: 92, y: 368, r: 36, label: 'The fisherman lost his hat' },
      { id: 'cat', x: 438, y: 424, r: 40, label: 'The dock cat is gone' },
    ],
  },
  {
    id: 'market',
    name: 'Pasar Malam',
    english: 'Night Market',
    time: 160,
    draw: drawMarket,
    diffs: [
      { id: 'moon', x: 492, y: 62, r: 40, label: 'The moon is no longer full' },
      { id: 'bulb', x: 280, y: 150, r: 36, label: 'A string light went missing' },
      { id: 'sign', x: 291, y: 227, r: 38, label: 'The sign star became a moon' },
      { id: 'awning', x: 110, y: 256, r: 44, label: 'The fruit awning changed colour' },
      { id: 'jars', x: 352, y: 284, r: 36, label: 'One spice jar is missing' },
      { id: 'lantern', x: 463, y: 294, r: 40, label: 'The middle lantern changed colour' },
      { id: 'vendorhat', x: 110, y: 336, r: 36, label: 'The fruit seller lost his hat' },
      { id: 'balloon', x: 240, y: 330, r: 38, label: 'The balloon changed colour' },
      { id: 'cat', x: 412, y: 434, r: 38, label: 'The market cat is gone' },
    ],
  },
  {
    id: 'village',
    name: 'Desa Pegunungan',
    english: 'Mountain Village',
    time: 160,
    draw: drawVillage,
    diffs: [
      { id: 'cloud', x: 356, y: 42, r: 40, label: 'A small cloud drifted off' },
      { id: 'snow', x: 330, y: 110, r: 42, label: 'The peak lost its snow' },
      { id: 'smoke', x: 494, y: 206, r: 40, label: 'The chimney stopped smoking' },
      { id: 'flag', x: 252, y: 205, r: 36, label: 'The house flag changed colour' },
      { id: 'window', x: 125, y: 333, r: 34, label: 'A cottage window went dark' },
      { id: 'pine', x: 538, y: 322, r: 44, label: 'A pine tree is missing' },
      { id: 'plank', x: 300, y: 368, r: 40, label: 'One bridge plank turned red' },
      { id: 'goat', x: 128, y: 410, r: 44, label: 'The goat wandered away' },
      { id: 'flower', x: 196, y: 440, r: 34, label: 'A flower changed colour' },
    ],
  },
  {
    id: 'aquarium',
    name: 'Akuarium Kaca',
    english: 'Glass Aquarium',
    time: 170,
    draw: drawAquarium,
    diffs: [
      { id: 'jelly', x: 492, y: 84, r: 42, label: 'A second jellyfish appeared' },
      { id: 'fish', x: 150, y: 140, r: 46, label: 'The big fish changed colour' },
      { id: 'turtle', x: 244, y: 196, r: 50, label: 'The turtle swam away' },
      { id: 'bubbles', x: 200, y: 268, r: 42, label: 'A trail of bubbles vanished' },
      { id: 'weed', x: 506, y: 340, r: 44, label: 'The seaweed grew shorter' },
      { id: 'chest', x: 280, y: 398, r: 48, label: 'The treasure chest closed' },
      { id: 'coral', x: 112, y: 416, r: 44, label: 'The coral changed colour' },
      { id: 'starfish', x: 176, y: 428, r: 36, label: 'A starfish is missing' },
      { id: 'crab', x: 356, y: 424, r: 44, label: 'The crab scuttled off' },
    ],
  },
  {
    id: 'bakery',
    name: 'Jalan Roti Pagi',
    english: 'Bakery Street',
    time: 180,
    draw: drawBakery,
    diffs: [
      { id: 'birdsign', x: 274, y: 104, r: 30, label: 'A bird landed on the sign' },
      { id: 'croissant', x: 274, y: 152, r: 36, label: 'The sign croissant turned purple' },
      { id: 'clock', x: 146, y: 176, r: 34, label: 'The clock hands moved' },
      { id: 'awning', x: 248, y: 242, r: 42, label: 'The awning stripes changed colour' },
      { id: 'cat', x: 172, y: 280, r: 36, label: 'The window cat woke and left' },
      { id: 'bread', x: 292, y: 306, r: 38, label: 'A loaf is missing from the shelf' },
      { id: 'lamp', x: 528, y: 316, r: 38, label: 'The street lamp went out' },
      { id: 'door', x: 403, y: 332, r: 44, label: 'The bakery door changed colour' },
      { id: 'flowers', x: 170, y: 374, r: 38, label: 'The basket flowers changed colour' },
      { id: 'planter', x: 464, y: 386, r: 40, label: 'The planter lost its flowers' },
    ],
  },
  {
    id: 'park',
    name: 'Taman Kota',
    english: 'City Park at Dusk',
    time: 180,
    draw: drawPark,
    diffs: [
      { id: 'bird', x: 258, y: 104, r: 36, label: 'A bird has flown away' },
      { id: 'kite', x: 356, y: 154, r: 42, label: 'The kite is gone' },
      { id: 'towerwindow', x: 491, y: 157, r: 32, label: 'A tower window went dark' },
      { id: 'bulb', x: 280, y: 302, r: 36, label: 'A string light went missing' },
      { id: 'tree', x: 372, y: 322, r: 44, label: 'A small tree is missing' },
      { id: 'jet', x: 280, y: 352, r: 44, label: 'The fountain lost two jets' },
      { id: 'cart', x: 520, y: 372, r: 38, label: 'The ice-cream cart roof changed colour' },
      { id: 'coat', x: 126, y: 404, r: 38, label: 'Her coat changed colour' },
      { id: 'hat', x: 438, y: 404, r: 36, label: 'She lost her pink hat' },
      { id: 'dog', x: 196, y: 428, r: 40, label: 'The little dog ran off' },
    ],
  },
];
