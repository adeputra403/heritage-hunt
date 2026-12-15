// objects.js — the shared object library. Every scene is built from these
// painters, so a crate or a person looks the same in the market and at the
// harbour. A painter draws one object standing on its base point (o.x, o.y),
// sized by o.s. Animated details read the shared clock t, which is identical
// for both panels, so living details can never become false differences.
window.HH = window.HH || {};
HH.paint = {};

const SKIN = ['#f2c79b', '#e0a878', '#c98a5a', '#a96f42'];

function personFace(g, x, cy, s) {
  HH.circle(g, x - 4 * s, cy - 1 * s, 1.5 * s, '#2e2018');
  HH.circle(g, x + 4 * s, cy - 1 * s, 1.5 * s, '#2e2018');
  g.beginPath();
  g.arc(x, cy + 2 * s, 3.8 * s, Math.PI * 0.15, Math.PI * 0.85);
  g.strokeStyle = '#2e2018';
  g.lineWidth = 1.5 * s;
  g.stroke();
}

function personHeadTop(g, o, x, hy, s) {
  if (o.hat) {
    const style = o.hatStyle || ['sun', 'peci', 'cap'][Math.abs(Math.round(o.x || 0)) % 3];
    if (style === 'peci') {
      HH.box(g, x - 9 * s, hy - 14 * s, 18 * s, 10 * s, o.hat);
      HH.line(g, x - 9 * s, hy - 14 * s, x + 9 * s, hy - 14 * s, 'rgba(255,255,255,0.35)', 1.6 * s);
    } else if (style === 'cap') {
      g.beginPath();
      g.arc(x, hy - 3 * s, 10.5 * s, Math.PI, Math.PI * 2);
      g.closePath();
      g.fillStyle = o.hat;
      g.fill();
      g.strokeStyle = HH.INK;
      g.lineWidth = 1.8 * s;
      g.stroke();
      HH.ellipse(g, x + 11 * s, hy - 3 * s, 7 * s, 2.4 * s, o.hat, true);
    } else {
      HH.ellipse(g, x, hy - 6 * s, 16 * s, 5 * s, o.hat, true);
      HH.box(g, x - 9 * s, hy - 16 * s, 18 * s, 10 * s, o.hat);
    }
  } else if (!o.scarf) {
    g.beginPath();
    g.arc(x, hy - 1 * s, 11 * s, Math.PI * 1.02, Math.PI * 1.98);
    g.closePath();
    g.fillStyle = '#2e2018';
    g.fill();
    if (o.skirt) HH.circle(g, x + 10 * s, hy - 7 * s, 4 * s, '#2e2018', true);
  }
}

function personArm(g, x1, y1, x2, y2, skin, s) {
  HH.line(g, x1, y1, x2, y2, HH.INK, 8.6 * s);
  HH.line(g, x1, y1, x2, y2, skin, 5.6 * s);
}

HH.paint.person = function person(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const h = 72 * s;
  const skin = o.skin || SKIN[1];
  const shirt = o.c || '#3f7fbf';
  const pants = o.c2 || '#4a4238';
  HH.shadow(g, x, y + 2, 20 * s);
  if (o.pose === 'sit') {
    HH.box(g, x - 16 * s, y - 18 * s, 32 * s, 18 * s, pants);
    HH.box(g, x - 13 * s, y - 46 * s, 26 * s, 30 * s, shirt);
    personArm(g, x - 13 * s, y - 40 * s, x - 24 * s, y - 22 * s, skin, s);
    personArm(g, x + 13 * s, y - 40 * s, x + 24 * s, y - 22 * s, skin, s);
    HH.circle(g, x, y - 56 * s, 11 * s, skin, true);
    personHeadTop(g, o, x, y - 56 * s, s);
    personFace(g, x, y - 56 * s, s);
  } else if (o.pose === 'child') {
    const ch = 46 * s;
    HH.line(g, x - 5 * s, y - 16 * s, x - 6 * s, y, pants, 6 * s);
    HH.line(g, x + 5 * s, y - 16 * s, x + 6 * s, y, pants, 6 * s);
    HH.ellipse(g, x - 6 * s, y + 1 * s, 5 * s, 2.2 * s, '#2e2018');
    HH.ellipse(g, x + 6 * s, y + 1 * s, 5 * s, 2.2 * s, '#2e2018');
    HH.box(g, x - 10 * s, y - ch + 12 * s, 20 * s, 20 * s, shirt);
    personArm(g, x + 10 * s, y - ch + 16 * s, x + 20 * s, y - ch + 4 * s, skin, s);
    HH.circle(g, x, y - ch, 9 * s, skin, true);
    personHeadTop(g, o, x, y - ch, s * 0.85);
    personFace(g, x, y - ch, s * 0.85);
    if (o.balloon) {
      const sway = Math.sin(t * 1.7 + (o.phase || 0)) * 4 * s;
      HH.line(g, x + 20 * s, y - ch + 4 * s, x + 26 * s + sway, y - ch - 26 * s, HH.INK, 1.5);
      HH.ellipse(g, x + 27 * s + sway, y - ch - 38 * s, 11 * s, 14 * s, o.balloon, true);
      HH.circle(g, x + 23 * s + sway, y - ch - 43 * s, 3 * s, 'rgba(255,255,255,0.55)');
    }
  } else {
    if (o.skirt) {
      HH.tri(g, x - 14 * s, y, x + 14 * s, y, x, y - 34 * s, pants, true);
    } else {
      HH.line(g, x - 6 * s, y - 26 * s, x - 7 * s, y, pants, 8 * s);
      HH.line(g, x + 6 * s, y - 26 * s, x + 7 * s, y, pants, 8 * s);
      HH.ellipse(g, x - 7 * s, y + 1 * s, 5.5 * s, 2.4 * s, '#2e2018');
      HH.ellipse(g, x + 7 * s, y + 1 * s, 5.5 * s, 2.4 * s, '#2e2018');
    }
    HH.box(g, x - 13 * s, y - h + 14 * s, 26 * s, 34 * s, shirt);
    HH.tri(g, x - 6 * s, y - h + 14 * s, x + 6 * s, y - h + 14 * s, x, y - h + 23 * s, 'rgba(0,0,0,0.20)');
    HH.rect(g, x - 13 * s, y - h + 44 * s, 26 * s, 4 * s, '#2e2018');
    if (o.pose === 'carry') {
      personArm(g, x - 13 * s, y - h + 22 * s, x - 22 * s, y - 30 * s, skin, s);
      personArm(g, x + 13 * s, y - h + 22 * s, x + 22 * s, y - 30 * s, skin, s);
      HH.poly(g, [[x - 20 * s, y - 30 * s], [x + 20 * s, y - 30 * s], [x + 15 * s, y - 14 * s], [x - 15 * s, y - 14 * s]], '#b98a4e', true);
      HH.circle(g, x - 8 * s, y - 32 * s, 6 * s, o.c3 || '#e2543e', true);
      HH.circle(g, x + 2 * s, y - 34 * s, 6 * s, o.c3 || '#e2543e', true);
      HH.circle(g, x + 11 * s, y - 32 * s, 6 * s, o.c3 || '#e2543e', true);
    } else if (o.pose === 'flag') {
      personArm(g, x - 13 * s, y - h + 22 * s, x - 20 * s, y - 34 * s, skin, s);
      personArm(g, x + 13 * s, y - h + 22 * s, x + 24 * s, y - h + 6 * s, skin, s);
      HH.line(g, x + 24 * s, y - h - 16 * s, x + 24 * s, y - h + 10 * s, '#6b4a2a', 3 * s);
      const wave = Math.sin(t * 5 + (o.phase || 0)) * 2 * s;
      HH.poly(g, [[x + 24 * s, y - h - 16 * s], [x + 46 * s, y - h - 12 * s + wave], [x + 24 * s, y - h - 4 * s]], o.c3 || '#3fa34d', true);
    } else if (o.pose === 'read') {
      personArm(g, x - 13 * s, y - h + 24 * s, x - 8 * s, y - 34 * s, skin, s);
      personArm(g, x + 13 * s, y - h + 24 * s, x + 8 * s, y - 34 * s, skin, s);
      HH.box(g, x - 14 * s, y - 42 * s, 28 * s, 18 * s, o.c3 || '#8c3b2e');
      HH.line(g, x, y - 42 * s, x, y - 24 * s, '#f5ecd7', 2 * s);
    } else if (o.pose === 'tool') {
      personArm(g, x - 13 * s, y - h + 22 * s, x - 20 * s, y - 34 * s, skin, s);
      personArm(g, x + 13 * s, y - h + 22 * s, x + 22 * s, y - 40 * s, skin, s);
      HH.line(g, x + 22 * s, y - 40 * s, x + 30 * s, y - 50 * s, '#9aa3ab', 4 * s);
      HH.circle(g, x + 31 * s, y - 51 * s, 4 * s, '#9aa3ab', true);
    } else {
      personArm(g, x - 13 * s, y - h + 22 * s, x - 20 * s, y - 34 * s, skin, s);
      personArm(g, x + 13 * s, y - h + 22 * s, x + 20 * s, y - 34 * s, skin, s);
    }
    HH.circle(g, x, y - h, 11 * s, skin, true);
    personHeadTop(g, o, x, y - h, s);
    if (o.scarf) {
      HH.ellipse(g, x, y - h - 3 * s, 13 * s, 10 * s, o.scarf);
      HH.circle(g, x, y - h + 1 * s, 9 * s, skin);
    }
    personFace(g, x, y - h + (o.scarf ? 1 * s : 0), s);
    if (o.glasses) {
      HH.circle(g, x - 5 * s, y - h, 4 * s, 'rgba(255,255,255,0.25)', true);
      HH.circle(g, x + 5 * s, y - h, 4 * s, 'rgba(255,255,255,0.25)', true);
    }
  }
};

HH.paint.cat = function cat(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const fur = o.c || '#e8913a';
  HH.shadow(g, x, y + 2, 18 * s);
  HH.ellipse(g, x, y - 10 * s, 17 * s, 10 * s, fur, true);
  HH.circle(g, x + 15 * s, y - 18 * s, 8 * s, fur, true);
  HH.tri(g, x + 9 * s, y - 24 * s, x + 13 * s, y - 31 * s, x + 15 * s, y - 23 * s, fur, true);
  HH.tri(g, x + 17 * s, y - 24 * s, x + 21 * s, y - 31 * s, x + 23 * s, y - 23 * s, fur, true);
  g.beginPath();
  g.arc(x - 18 * s, y - 12 * s, 9 * s, Math.PI * 0.9, Math.PI * 1.9);
  g.strokeStyle = fur;
  g.lineWidth = 4 * s;
  g.stroke();
  HH.circle(g, x + 18 * s, y - 19 * s, 1.6 * s, '#263238');
};

HH.paint.stall = function stall(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const w = 150 * s;
  HH.shadow(g, x, y + 3, w * 0.52);
  HH.box(g, x - w / 2 + 6 * s, y - 108 * s, 8 * s, 108 * s, '#7a5230');
  HH.box(g, x + w / 2 - 14 * s, y - 108 * s, 8 * s, 108 * s, '#7a5230');
  HH.box(g, x - w / 2, y - 52 * s, w, 52 * s, '#9c6b3f');
  HH.box(g, x - w / 2 - 4 * s, y - 60 * s, w + 8 * s, 10 * s, '#7a5230');
  const goods = o.goods || ['#e2543e', '#f2b33d', '#7fb069'];
  for (let i = 0; i < 3; i += 1) {
    const gx = x - w / 2 + 26 * s + i * 48 * s;
    HH.circle(g, gx, y - 66 * s, 9 * s, goods[i % goods.length], true);
    HH.circle(g, gx + 13 * s, y - 66 * s, 9 * s, goods[(i + 1) % goods.length], true);
    HH.circle(g, gx + 6 * s, y - 76 * s, 9 * s, goods[(i + 2) % goods.length], true);
  }
  const stripes = o.n || 5;
  const aw = w + 24 * s;
  for (let i = 0; i < stripes; i += 1) {
    const sx = x - aw / 2 + (aw / stripes) * i;
    HH.poly(g, [[sx, y - 108 * s], [sx + aw / stripes, y - 108 * s], [sx + aw / stripes - 6 * s, y - 132 * s], [sx + 6 * s, y - 132 * s]], i % 2 ? (o.c2 || '#f5ecd7') : (o.c || '#c93b2e'), true);
  }
  HH.line(g, x - aw / 2, y - 108 * s, x + aw / 2, y - 108 * s, '#7a5230', 4 * s);
  if (o.flag) {
    HH.line(g, x + aw / 2 - 10 * s, y - 132 * s, x + aw / 2 - 10 * s, y - 152 * s, '#6b4a2a', 2.5 * s);
    HH.tri(g, x + aw / 2 - 10 * s, y - 152 * s, x + aw / 2 + 8 * s, y - 147 * s, x + aw / 2 - 10 * s, y - 141 * s, o.flag, true);
  }
};

HH.paint.crate = function crate(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 26 * s);
  HH.box(g, x - 24 * s, y - 26 * s, 48 * s, 26 * s, '#a9713f');
  HH.line(g, x - 24 * s, y - 17 * s, x + 24 * s, y - 17 * s, '#7a5230', 2 * s);
  HH.line(g, x - 24 * s, y - 8 * s, x + 24 * s, y - 8 * s, '#7a5230', 2 * s);
  const fill = o.c || '#7fb069';
  HH.circle(g, x - 13 * s, y - 28 * s, 7 * s, fill, true);
  HH.circle(g, x, y - 31 * s, 7 * s, fill, true);
  HH.circle(g, x + 13 * s, y - 28 * s, 7 * s, fill, true);
};

HH.paint.crateStack = function crateStack(g, o) {
  const s = o.s || 1;
  const n = o.n || 3;
  for (let i = 0; i < n; i += 1) {
    HH.paint.crate(g, { x: o.x + (i % 2) * 8 * s - 4 * s, y: o.y - i * 24 * s, s, c: o.c });
  }
};

HH.paint.basket = function basket(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 24 * s);
  HH.poly(g, [[x - 22 * s, y - 24 * s], [x + 22 * s, y - 24 * s], [x + 16 * s, y], [x - 16 * s, y]], '#b98a4e', true);
  HH.line(g, x - 20 * s, y - 16 * s, x + 20 * s, y - 16 * s, '#8a6238', 2 * s);
  HH.line(g, x - 18 * s, y - 8 * s, x + 18 * s, y - 8 * s, '#8a6238', 2 * s);
  const fruit = o.c || '#e2543e';
  HH.circle(g, x - 11 * s, y - 27 * s, 7 * s, fruit, true);
  HH.circle(g, x + 1 * s, y - 30 * s, 7 * s, fruit, true);
  HH.circle(g, x + 12 * s, y - 27 * s, 7 * s, fruit, true);
};

HH.paint.oilLamp = function oilLamp(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.line(g, x, y - 120 * s, x, y - 34 * s, HH.INK, 2 * s);
  HH.tri(g, x - 12 * s, y - 34 * s, x + 12 * s, y - 34 * s, x, y - 46 * s, '#5a4632', true);
  HH.box(g, x - 9 * s, y - 34 * s, 18 * s, 24 * s, 'rgba(255,214,120,0.92)');
  const flicker = 1 + Math.sin(t * 9 + (o.phase || 0)) * 0.15;
  HH.ellipse(g, x, y - 22 * s, 4 * s, 7 * s * flicker, '#ff9d2e');
  HH.ellipse(g, x, y - 22 * s, 2 * s, 4 * s * flicker, '#ffe08a');
  HH.box(g, x - 11 * s, y - 12 * s, 22 * s, 5 * s, '#5a4632');
  HH.circle(g, x, y - 22 * s, 20 * s, 'rgba(255,190,80,0.16)');
};

HH.paint.hangLamp = function hangLamp(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.line(g, x, y - 110 * s, x, y - 30 * s, HH.INK, 2 * s);
  HH.poly(g, [[x - 16 * s, y - 14 * s], [x + 16 * s, y - 14 * s], [x + 8 * s, y - 30 * s], [x - 8 * s, y - 30 * s]], o.c || '#2e7d6b', true);
  HH.circle(g, x, y - 12 * s, 6 * s, '#ffd76e', true);
  HH.circle(g, x, y - 12 * s, 16 * s, 'rgba(255,215,110,0.18)');
};

HH.paint.sign = function sign(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const w = (o.w || 110) * s;
  HH.shadow(g, x, y + 2, w * 0.4);
  HH.box(g, x - w / 2 + 8 * s, y - 56 * s, 7 * s, 56 * s, '#6b4a2a');
  HH.box(g, x + w / 2 - 15 * s, y - 56 * s, 7 * s, 56 * s, '#6b4a2a');
  HH.box(g, x - w / 2, y - 92 * s, w, 40 * s, o.c || '#8a6238');
  HH.box(g, x - w / 2 + 5 * s, y - 87 * s, w - 10 * s, 30 * s, o.c2 || '#f5ecd7');
  HH.text(g, o.text || '', x, y - 72 * s, (o.ts || 17) * s, '#4a3220', 'center', 800, HH.SERIF);
};

HH.paint.cart = function cart(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 3, 52 * s);
  HH.circle(g, x - 30 * s, y - 16 * s, 16 * s, '#5a4632', true);
  HH.circle(g, x + 30 * s, y - 16 * s, 16 * s, '#5a4632', true);
  HH.circle(g, x - 30 * s, y - 16 * s, 5 * s, '#c9a86a', true);
  HH.circle(g, x + 30 * s, y - 16 * s, 5 * s, '#c9a86a', true);
  HH.box(g, x - 52 * s, y - 46 * s, 104 * s, 22 * s, '#9c6b3f');
  HH.line(g, x - 52 * s, y - 38 * s, x + 52 * s, y - 38 * s, '#7a5230', 2 * s);
  HH.line(g, x + 52 * s, y - 42 * s, x + 78 * s, y - 30 * s, '#7a5230', 4 * s);
  HH.line(g, x + 52 * s, y - 32 * s, x + 78 * s, y - 22 * s, '#7a5230', 4 * s);
  HH.ellipse(g, x - 26 * s, y - 52 * s, 18 * s, 11 * s, o.c || '#d9c9a3', true);
  HH.ellipse(g, x + 8 * s, y - 54 * s, 20 * s, 12 * s, o.c2 || '#cbb98f', true);
  HH.ellipse(g, x + 36 * s, y - 50 * s, 14 * s, 9 * s, o.c || '#d9c9a3', true);
};

HH.paint.bicycle = function bicycle(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 44 * s);
  HH.circle(g, x - 30 * s, y - 17 * s, 17 * s, 'rgba(0,0,0,0)', true);
  HH.circle(g, x + 30 * s, y - 17 * s, 17 * s, 'rgba(0,0,0,0)', true);
  HH.circle(g, x - 30 * s, y - 17 * s, 3 * s, '#37474f');
  HH.circle(g, x + 30 * s, y - 17 * s, 3 * s, '#37474f');
  const frame = o.c || '#37474f';
  HH.line(g, x - 30 * s, y - 17 * s, x - 6 * s, y - 40 * s, frame, 3.5 * s);
  HH.line(g, x - 6 * s, y - 40 * s, x + 24 * s, y - 38 * s, frame, 3.5 * s);
  HH.line(g, x + 24 * s, y - 38 * s, x + 30 * s, y - 17 * s, frame, 3.5 * s);
  HH.line(g, x - 6 * s, y - 40 * s, x - 2 * s, y - 18 * s, frame, 3.5 * s);
  HH.line(g, x - 2 * s, y - 18 * s, x - 30 * s, y - 17 * s, frame, 3 * s);
  HH.line(g, x - 12 * s, y - 44 * s, x - 2 * s, y - 44 * s, '#5a4632', 4 * s);
  HH.line(g, x + 24 * s, y - 38 * s, x + 27 * s, y - 48 * s, frame, 3 * s);
  HH.line(g, x + 21 * s, y - 48 * s, x + 33 * s, y - 48 * s, '#5a4632', 3.5 * s);
};

HH.paint.jar = function jar(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 16 * s);
  HH.ellipse(g, x, y - 16 * s, 15 * s, 17 * s, o.c || '#b4653a', true);
  HH.box(g, x - 8 * s, y - 38 * s, 16 * s, 8 * s, o.c || '#b4653a');
  HH.ellipse(g, x - 5 * s, y - 22 * s, 4 * s, 7 * s, 'rgba(255,255,255,0.25)');
};

HH.paint.sack = function sack(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 18 * s);
  HH.ellipse(g, x, y - 14 * s, 17 * s, 15 * s, o.c || '#d9c9a3', true);
  HH.line(g, x - 15 * s, y - 16 * s, x + 15 * s, y - 16 * s, '#a98f5f', 3 * s);
  HH.tri(g, x - 6 * s, y - 26 * s, x + 6 * s, y - 26 * s, x, y - 34 * s, o.c2 || '#b8a67e', true);
};

HH.paint.scale = function scale(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.box(g, x - 3 * s, y - 66 * s, 6 * s, 66 * s, '#5a4632');
  HH.line(g, x - 26 * s, y - 66 * s, x + 26 * s, y - 66 * s, '#5a4632', 3 * s);
  HH.line(g, x - 22 * s, y - 66 * s, x - 28 * s, y - 50 * s, HH.INK, 1.5);
  HH.line(g, x - 22 * s, y - 66 * s, x - 16 * s, y - 50 * s, HH.INK, 1.5);
  HH.ellipse(g, x - 22 * s, y - 48 * s, 11 * s, 4 * s, '#c9a86a', true);
  HH.line(g, x + 22 * s, y - 66 * s, x + 16 * s, y - 50 * s, HH.INK, 1.5);
  HH.line(g, x + 22 * s, y - 66 * s, x + 28 * s, y - 50 * s, HH.INK, 1.5);
  HH.ellipse(g, x + 22 * s, y - 48 * s, 11 * s, 4 * s, '#c9a86a', true);
  HH.circle(g, x - 22 * s, y - 54 * s, 5 * s, o.c || '#e2543e', true);
};

HH.paint.boat = function boat(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const bob = Math.sin(t * 1.4 + (o.phase || 0)) * 2 * s;
  HH.poly(g, [[x - 52 * s, y - 18 * s + bob], [x + 52 * s, y - 18 * s + bob], [x + 38 * s, y + bob], [x - 38 * s, y + bob]], o.c || '#c93b2e', true);
  HH.box(g, x - 52 * s, y - 24 * s + bob, 104 * s, 7 * s, '#7a5230');
  HH.line(g, x, y - 24 * s + bob, x, y - 92 * s + bob, '#6b4a2a', 4 * s);
  HH.tri(g, x + 3 * s, y - 90 * s + bob, x + 3 * s, y - 34 * s + bob, x + 34 * s, y - 34 * s + bob, o.c2 || '#f5ecd7', true);
  const wave = Math.sin(t * 5 + (o.phase || 0)) * 2.5 * s;
  HH.poly(g, [[x, y - 92 * s + bob], [x + 27 * s, y - 87 * s + bob + wave], [x, y - 79 * s + bob]], o.flag || '#f2b33d', true);
  HH.ellipse(g, x, y + 4 * s, 48 * s, 5 * s, 'rgba(255,255,255,0.35)');
};

HH.paint.lighthouse = function lighthouse(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 22 * s);
  HH.poly(g, [[x - 16 * s, y], [x + 16 * s, y], [x + 11 * s, y - 86 * s], [x - 11 * s, y - 86 * s]], '#f5ecd7', true);
  HH.poly(g, [[x - 14.5 * s, y - 28 * s], [x + 14.5 * s, y - 28 * s], [x + 13.5 * s, y - 46 * s], [x - 13.5 * s, y - 46 * s]], '#c93b2e');
  HH.poly(g, [[x - 12.5 * s, y - 60 * s], [x + 12.5 * s, y - 60 * s], [x + 11.8 * s, y - 74 * s], [x - 11.8 * s, y - 74 * s]], '#c93b2e');
  HH.box(g, x - 10 * s, y - 100 * s, 20 * s, 15 * s, o.lit ? '#ffd76e' : '#5a6a72');
  HH.tri(g, x - 14 * s, y - 100 * s, x + 14 * s, y - 100 * s, x, y - 112 * s, '#37474f', true);
  HH.box(g, x - 5 * s, y - 18 * s, 10 * s, 18 * s, '#37474f');
};

HH.paint.barrel = function barrel(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 18 * s);
  HH.box(g, x - 15 * s, y - 34 * s, 30 * s, 34 * s, o.c || '#8a6238');
  HH.ellipse(g, x, y - 34 * s, 15 * s, 4 * s, '#a97c4c', true);
  HH.line(g, x - 15 * s, y - 24 * s, x + 15 * s, y - 24 * s, '#5a4632', 3 * s);
  HH.line(g, x - 15 * s, y - 9 * s, x + 15 * s, y - 9 * s, '#5a4632', 3 * s);
};

HH.paint.barrelStack = function barrelStack(g, o) {
  const n = o.n || 4;
  const s = o.s || 1;
  for (let i = 0; i < n; i += 1) {
    HH.paint.barrel(g, { x: o.x + (i - 1.5) * 32 * s, y: o.y, s, c: o.c });
  }
};

HH.paint.rope = function rope(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 20 * s);
  HH.ellipse(g, x, y - 6 * s, 19 * s, 7 * s, '#c9a86a', true);
  HH.ellipse(g, x, y - 11 * s, 14 * s, 5.5 * s, '#b8945a', true);
  HH.ellipse(g, x, y - 15 * s, 9 * s, 4 * s, '#c9a86a', true);
};

HH.paint.bucket = function bucket(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 14 * s);
  HH.poly(g, [[x - 12 * s, y - 20 * s], [x + 12 * s, y - 20 * s], [x + 9 * s, y], [x - 9 * s, y]], o.c || '#c93b2e', true);
  g.beginPath();
  g.arc(x, y - 20 * s, 11 * s, Math.PI, 0);
  g.strokeStyle = HH.INK;
  g.lineWidth = 2 * s;
  g.stroke();
};

HH.paint.netPile = function netPile(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 30 * s);
  HH.ellipse(g, x, y - 10 * s, 30 * s, 12 * s, o.c || '#5f7a5e', true);
  HH.line(g, x - 24 * s, y - 14 * s, x + 24 * s, y - 6 * s, 'rgba(240,240,220,0.5)', 1.5);
  HH.line(g, x - 20 * s, y - 6 * s, x + 20 * s, y - 16 * s, 'rgba(240,240,220,0.5)', 1.5);
  HH.circle(g, x - 14 * s, y - 16 * s, 3.5 * s, '#f2b33d', true);
  HH.circle(g, x + 12 * s, y - 18 * s, 3.5 * s, '#f2b33d', true);
};

HH.paint.gull = function gull(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  if (o.fly) {
    const fx = x + Math.sin(t * 0.7 + (o.phase || 0)) * 14 * s;
    const fy = y + Math.cos(t * 1.1 + (o.phase || 0)) * 5 * s;
    const flap = Math.sin(t * 7 + (o.phase || 0)) * 5 * s;
    HH.ellipse(g, fx, fy, 10 * s, 5 * s, '#f7f7f2', true);
    HH.line(g, fx - 2 * s, fy - 2 * s, fx - 14 * s, fy - 8 * s - flap, '#e8e8e0', 4 * s);
    HH.line(g, fx + 2 * s, fy - 2 * s, fx + 14 * s, fy - 8 * s - flap, '#e8e8e0', 4 * s);
    HH.circle(g, fx + 10 * s, fy - 3 * s, 3.5 * s, '#f7f7f2', true);
    HH.tri(g, fx + 13 * s, fy - 3 * s, fx + 18 * s, fy - 1.5 * s, fx + 13 * s, fy, '#f2b33d');
  } else {
    HH.ellipse(g, x, y - 8 * s, 11 * s, 7 * s, '#f7f7f2', true);
    HH.circle(g, x + 10 * s, y - 15 * s, 5 * s, '#f7f7f2', true);
    HH.tri(g, x + 14 * s, y - 15 * s, x + 20 * s, y - 13 * s, x + 14 * s, y - 12 * s, '#f2b33d');
    HH.line(g, x - 2 * s, y - 2 * s, x - 2 * s, y + 4 * s, '#f2b33d', 2 * s);
    HH.line(g, x + 4 * s, y - 2 * s, x + 4 * s, y + 4 * s, '#f2b33d', 2 * s);
  }
};

HH.paint.post = function post(g, o) {
  const s = o.s || 1;
  HH.box(g, o.x - 4 * s, o.y - 52 * s, 8 * s, 52 * s, o.c || '#7a5230');
  HH.box(g, o.x - 9 * s, o.y - 56 * s, 18 * s, 6 * s, o.c || '#7a5230');
};

HH.paint.tree = function tree(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 3, 34 * s);
  HH.poly(g, [[x - 6 * s, y], [x + 6 * s, y], [x + 3 * s, y - 58 * s], [x - 3 * s, y - 58 * s]], '#6b4a2a', true);
  const sway = Math.sin(t * 1.2 + (o.phase || 0)) * 2 * s;
  const leaf = o.c || '#4d8f4a';
  HH.circle(g, x - 24 * s + sway, y - 74 * s, 24 * s, leaf, true);
  HH.circle(g, x + 24 * s + sway, y - 74 * s, 24 * s, leaf, true);
  HH.circle(g, x + sway, y - 96 * s, 28 * s, leaf, true);
  HH.circle(g, x - 12 * s + sway, y - 88 * s, 5 * s, o.c2 || '#e2543e', true);
  HH.circle(g, x + 16 * s + sway, y - 80 * s, 5 * s, o.c2 || '#e2543e', true);
  HH.circle(g, x + 2 * s + sway, y - 104 * s, 5 * s, o.c2 || '#e2543e', true);
};

HH.paint.bananaTree = function bananaTree(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 3, 26 * s);
  HH.poly(g, [[x - 5 * s, y], [x + 5 * s, y], [x + 2 * s, y - 70 * s], [x - 2 * s, y - 70 * s]], '#7a9a4e', true);
  const sway = Math.sin(t * 1.5 + (o.phase || 0)) * 3 * s;
  const leaf = o.c || '#5da354';
  for (let i = 0; i < 5; i += 1) {
    const ang = -2.6 + i * 0.55;
    const ex = x + Math.cos(ang) * 46 * s + sway;
    const ey = y - 74 * s + Math.sin(ang) * 22 * s + 12 * s;
    g.beginPath();
    g.moveTo(x, y - 72 * s);
    g.quadraticCurveTo(x + Math.cos(ang) * 26 * s, y - 84 * s, ex, ey);
    g.strokeStyle = leaf;
    g.lineWidth = 7 * s;
    g.lineCap = 'round';
    g.stroke();
  }
  HH.ellipse(g, x + 8 * s, y - 58 * s, 6 * s, 10 * s, '#f2d13d', true);
};

HH.paint.fence = function fence(g, o) {
  const s = o.s || 1;
  const n = o.n || 6;
  const segW = 26 * s;
  const startX = o.x - 3 * segW;
  for (let i = 0; i < n; i += 1) {
    HH.box(g, startX + i * segW + 3 * s, o.y - 40 * s, 5 * s, 40 * s, '#c9a86a');
    HH.box(g, startX + i * segW + 15 * s, o.y - 40 * s, 5 * s, 40 * s, '#c9a86a');
  }
  HH.box(g, startX, o.y - 32 * s, 6 * segW, 5 * s, '#a97c4c');
  HH.box(g, startX, o.y - 16 * s, 6 * segW, 5 * s, '#a97c4c');
};

HH.paint.hut = function hut(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 3, 52 * s);
  HH.box(g, x - 44 * s, y - 62 * s, 88 * s, 62 * s, '#cbb98f');
  HH.poly(g, [[x - 56 * s, y - 60 * s], [x + 56 * s, y - 60 * s], [x + 34 * s, y - 92 * s], [x - 34 * s, y - 92 * s]], o.c || '#b8945a', true);
  HH.line(g, x - 48 * s, y - 68 * s, x + 48 * s, y - 68 * s, 'rgba(90,70,50,0.5)', 2 * s);
  HH.line(g, x - 42 * s, y - 78 * s, x + 42 * s, y - 78 * s, 'rgba(90,70,50,0.5)', 2 * s);
  HH.box(g, x - 11 * s, y - 40 * s, 22 * s, 40 * s, '#6b4a2a');
  HH.box(g, x + 18 * s, y - 48 * s, 18 * s, 18 * s, o.lit ? '#ffd76e' : '#7d8b93');
  HH.box(g, x - 36 * s, y - 48 * s, 18 * s, 18 * s, '#7d8b93');
};

HH.paint.well = function well(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 3, 30 * s);
  HH.box(g, x - 26 * s, y - 30 * s, 52 * s, 30 * s, '#9aa3ab');
  HH.line(g, x - 26 * s, y - 20 * s, x + 26 * s, y - 20 * s, '#6e7a82', 2 * s);
  HH.line(g, x - 26 * s, y - 10 * s, x + 26 * s, y - 10 * s, '#6e7a82', 2 * s);
  HH.box(g, x - 30 * s, y - 78 * s, 6 * s, 48 * s, '#6b4a2a');
  HH.box(g, x + 24 * s, y - 78 * s, 6 * s, 48 * s, '#6b4a2a');
  HH.tri(g, x - 36 * s, y - 76 * s, x + 36 * s, y - 76 * s, x, y - 94 * s, '#8a6238', true);
  HH.line(g, x - 24 * s, y - 70 * s, x + 24 * s, y - 70 * s, '#5a4632', 4 * s);
  if (o.bucket !== false) {
    HH.line(g, x, y - 70 * s, x, y - 52 * s, HH.INK, 1.5);
    HH.poly(g, [[x - 8 * s, y - 52 * s], [x + 8 * s, y - 52 * s], [x + 6 * s, y - 40 * s], [x - 6 * s, y - 40 * s]], '#c93b2e', true);
  }
};

HH.paint.chicken = function chicken(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const peck = Math.max(0, Math.sin(t * 2.2 + (o.phase || 0))) * 4 * s;
  HH.ellipse(g, x, y - 12 * s, 13 * s, 9 * s, o.c || '#f5ecd7', true);
  HH.tri(g, x - 12 * s, y - 16 * s, x - 20 * s, y - 26 * s, x - 6 * s, y - 20 * s, o.c || '#f5ecd7', true);
  HH.circle(g, x + 12 * s, y - 20 * s + peck, 6 * s, o.c || '#f5ecd7', true);
  HH.tri(g, x + 17 * s, y - 20 * s + peck, x + 23 * s, y - 18 * s + peck, x + 17 * s, y - 16 * s + peck, '#f2b33d');
  HH.circle(g, x + 11 * s, y - 26 * s + peck, 3 * s, '#c93b2e', true);
  HH.line(g, x - 3 * s, y - 4 * s, x - 3 * s, y, '#f2b33d', 2 * s);
  HH.line(g, x + 4 * s, y - 4 * s, x + 4 * s, y, '#f2b33d', 2 * s);
};

HH.paint.chickenGroup = function chickenGroup(g, o, t) {
  const n = o.n || 3;
  const s = o.s || 1;
  for (let i = 0; i < n; i += 1) {
    HH.paint.chicken(g, { x: o.x + (i - 1) * 34 * s, y: o.y + (i % 2) * 6 * s, s, c: o.c, phase: i * 1.7 }, t);
  }
};

HH.paint.butterfly = function butterfly(g, o, t) {
  const s = o.s || 1;
  const x = o.x + Math.sin(t * 0.9 + (o.phase || 0)) * 16 * s;
  const y = o.y + Math.cos(t * 1.3 + (o.phase || 0)) * 8 * s;
  const flap = Math.abs(Math.sin(t * 9 + (o.phase || 0))) * 6 * s;
  HH.ellipse(g, x - 7.5 * s - flap * 0.3, y, 9 * s, 6.5 * s, o.c || '#b07fd4', true);
  HH.ellipse(g, x + 7.5 * s + flap * 0.3, y, 9 * s, 6.5 * s, o.c || '#b07fd4', true);
  HH.ellipse(g, x, y, 2.5 * s, 6 * s, '#37474f');
};

HH.paint.potFlower = function potFlower(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 16 * s);
  HH.poly(g, [[x - 13 * s, y - 18 * s], [x + 13 * s, y - 18 * s], [x + 10 * s, y], [x - 10 * s, y]], '#b4653a', true);
  HH.circle(g, x, y - 26 * s, 11 * s, '#4d8f4a', true);
  const bloom = o.c || '#e2543e';
  HH.circle(g, x - 7 * s, y - 30 * s, 4.5 * s, bloom, true);
  HH.circle(g, x + 6 * s, y - 32 * s, 4.5 * s, bloom, true);
  HH.circle(g, x, y - 22 * s, 4.5 * s, bloom, true);
};

HH.paint.cropRow = function cropRow(g, o) {
  const s = o.s || 1;
  const n = o.n || 5;
  HH.ellipse(g, o.x, o.y + 2, n * 16 * s, 7 * s, 'rgba(90,64,36,0.55)');
  for (let i = 0; i < n; i += 1) {
    const px = o.x + (i - (n - 1) / 2) * 30 * s;
    HH.circle(g, px, o.y - 14 * s, 11 * s, o.c || '#5da354', true);
    HH.circle(g, px - 4 * s, o.y - 18 * s, 4 * s, o.c2 || '#e2543e', true);
    HH.circle(g, px + 5 * s, o.y - 12 * s, 4 * s, o.c2 || '#e2543e', true);
  }
};

HH.paint.clock = function clock(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const r = 26 * s;
  HH.circle(g, x, y, r + 4 * s, '#5a4632', true);
  HH.circle(g, x, y, r, '#f7f1de', true);
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    HH.line(g, x + Math.cos(a) * (r - 5 * s), y + Math.sin(a) * (r - 5 * s), x + Math.cos(a) * (r - 1.5 * s), y + Math.sin(a) * (r - 1.5 * s), '#4a3220', 2 * s);
  }
  const hourA = (((o.hour || 12) % 12) + (o.min || 0) / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  const minA = ((o.min || 0) / 60) * Math.PI * 2 - Math.PI / 2;
  HH.line(g, x - Math.cos(hourA) * r * 0.2, y - Math.sin(hourA) * r * 0.2, x + Math.cos(hourA) * r * 0.58, y + Math.sin(hourA) * r * 0.58, '#263238', 5.5 * s);
  HH.line(g, x - Math.cos(minA) * r * 0.2, y - Math.sin(minA) * r * 0.2, x + Math.cos(minA) * r * 0.82, y + Math.sin(minA) * r * 0.82, '#263238', 4.5 * s);
  HH.circle(g, x, y, 3 * s, '#c93b2e', true);
};

HH.paint.trainCar = function trainCar(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const w = 190 * s;
  HH.box(g, x - w / 2, y - 92 * s, w, 78 * s, o.c || '#b8433a');
  HH.box(g, x - w / 2, y - 92 * s, w, 12 * s, '#37474f');
  HH.box(g, x - w / 2, y - 30 * s, w, 8 * s, o.stripe || '#f2d13d');
  const lit = o.lit === undefined ? 4 : o.lit;
  for (let i = 0; i < 4; i += 1) {
    const wx = x - w / 2 + 18 * s + i * 34 * s;
    HH.box(g, wx, y - 72 * s, 24 * s, 24 * s, i >= 4 - lit ? '#ffe9a8' : '#7d8b93');
  }
  const dx = x + w / 2 - 34 * s;
  if (o.door === 'open') {
    HH.box(g, dx, y - 74 * s, 26 * s, 60 * s, '#263238');
    HH.box(g, dx + 24 * s, y - 74 * s, 7 * s, 60 * s, '#8c3b2e');
  } else {
    HH.box(g, dx, y - 74 * s, 26 * s, 60 * s, '#8c3b2e');
    HH.box(g, dx + 4 * s, y - 68 * s, 18 * s, 20 * s, '#ffe9a8');
  }
  HH.circle(g, x - w / 2 + 30 * s, y - 6 * s, 11 * s, '#263238', true);
  HH.circle(g, x + w / 2 - 30 * s, y - 6 * s, 11 * s, '#263238', true);
  HH.text(g, o.text || '2', x, y - 86 * s, 17 * s, '#f7f1de', 'center', 800);
};

HH.paint.bench = function bench(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 44 * s);
  HH.box(g, x - 42 * s, y - 40 * s, 84 * s, 8 * s, '#8a6238');
  HH.box(g, x - 42 * s, y - 56 * s, 84 * s, 7 * s, '#8a6238');
  HH.box(g, x - 38 * s, y - 32 * s, 7 * s, 32 * s, '#37474f');
  HH.box(g, x + 31 * s, y - 32 * s, 7 * s, 32 * s, '#37474f');
  HH.box(g, x - 38 * s, y - 56 * s, 6 * s, 24 * s, '#37474f');
  HH.box(g, x + 32 * s, y - 56 * s, 6 * s, 24 * s, '#37474f');
};

HH.paint.suitcase = function suitcase(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 20 * s);
  HH.box(g, x - 19 * s, y - 30 * s, 38 * s, 30 * s, o.c || '#c93b2e');
  HH.line(g, x - 19 * s, y - 15 * s, x + 19 * s, y - 15 * s, 'rgba(0,0,0,0.25)', 3 * s);
  g.beginPath();
  g.arc(x, y - 30 * s, 8 * s, Math.PI, 0);
  g.strokeStyle = HH.INK;
  g.lineWidth = 2.5 * s;
  g.stroke();
  HH.box(g, x - 19 * s, y - 30 * s, 7 * s, 30 * s, 'rgba(255,255,255,0.18)');
};

HH.paint.lampPost = function lampPost(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.box(g, x - 3 * s, y - 96 * s, 6 * s, 96 * s, '#37474f');
  HH.tri(g, x - 13 * s, y - 96 * s, x + 13 * s, y - 96 * s, x, y - 108 * s, '#37474f', true);
  HH.box(g, x - 9 * s, y - 96 * s, 18 * s, 16 * s, o.lit === false ? '#7d8b93' : '#ffd76e');
  if (o.lit !== false) HH.circle(g, x, y - 88 * s, 18 * s, 'rgba(255,215,110,0.20)');
};

HH.paint.board = function board(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const w = (o.w || 120) * s;
  HH.box(g, x - 4 * s, y - 70 * s, 8 * s, 70 * s, '#37474f');
  HH.box(g, x - w / 2, y - 128 * s, w, 62 * s, '#263238');
  HH.box(g, x - w / 2 + 5 * s, y - 123 * s, w - 10 * s, 52 * s, '#f7f1de');
  HH.text(g, o.title || 'DEPARTURES', x, y - 112 * s, 11 * s, '#8c3b2e', 'center', 800);
  HH.text(g, o.text || '09.15', x, y - 90 * s, 24 * s, '#263238', 'center', 800);
};

HH.paint.table = function table(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const w = (o.w || 170) * s;
  HH.shadow(g, x, y + 3, w * 0.5);
  HH.box(g, x - w / 2, y - 54 * s, w, 10 * s, '#8a6238');
  HH.box(g, x - w / 2 + 8 * s, y - 44 * s, 9 * s, 44 * s, '#6b4a2a');
  HH.box(g, x + w / 2 - 17 * s, y - 44 * s, 9 * s, 44 * s, '#6b4a2a');
};

HH.paint.pot = function pot(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.box(g, x - 18 * s, y - 24 * s, 36 * s, 24 * s, o.c || '#9aa3ab');
  HH.ellipse(g, x, y - 24 * s, 18 * s, 5 * s, '#6e7a82', true);
  HH.ellipse(g, x, y - 25 * s, 13 * s, 3.5 * s, '#e8a33d');
  for (let i = 0; i < 3; i += 1) {
    const rise = ((t * 14 + i * 12 + (o.phase || 0)) % 30) * s;
    HH.circle(g, x - 8 * s + i * 8 * s + Math.sin(t * 2 + i) * 2 * s, y - 30 * s - rise, (3 + rise * 0.08) * s, 'rgba(240,240,240,0.55)');
  }
};

HH.paint.stove = function stove(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.box(g, x - 34 * s, y - 46 * s, 68 * s, 46 * s, '#546e7a');
  HH.box(g, x - 34 * s, y - 52 * s, 68 * s, 8 * s, '#37474f');
  HH.box(g, x - 24 * s, y - 36 * s, 48 * s, 24 * s, '#263238');
  const burners = o.lit === undefined ? 2 : o.lit;
  for (let i = 0; i < 2; i += 1) {
    const bx = x - 16 * s + i * 32 * s;
    HH.circle(g, bx, y - 54 * s, 9 * s, '#263238', true);
    if (i < burners) {
      const flicker = 1 + Math.sin(t * 11 + i * 2) * 0.2;
      HH.circle(g, bx, y - 54 * s, 12 * s, 'rgba(255,150,50,0.30)');
      HH.ellipse(g, bx, y - 59 * s, 9.5 * s, 5.5 * s * flicker, '#4db2ff');
      HH.ellipse(g, bx, y - 59 * s, 5 * s, 3 * s * flicker, '#bfe6ff');
    }
  }
};

HH.paint.fridge = function fridge(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 26 * s);
  HH.box(g, x - 24 * s, y - 96 * s, 48 * s, 96 * s, o.c || '#cfd8dc');
  HH.line(g, x - 24 * s, y - 64 * s, x + 24 * s, y - 64 * s, '#90a4ae', 3 * s);
  HH.line(g, x + 16 * s, y - 56 * s, x + 16 * s, y - 40 * s, '#90a4ae', 3.5 * s);
  HH.line(g, x + 16 * s, y - 88 * s, x + 16 * s, y - 74 * s, '#90a4ae', 3.5 * s);
  HH.circle(g, x - 10 * s, y - 80 * s, 4 * s, '#e2543e', true);
  HH.circle(g, x + 2 * s, y - 72 * s, 4 * s, '#3f7fbf', true);
  if (o.star !== false) {
    HH.poly(g, [[x - 6 * s, y - 46 * s], [x - 3 * s, y - 38 * s], [x + 5 * s, y - 38 * s], [x - 1 * s, y - 32 * s], [x + 2 * s, y - 24 * s], [x - 6 * s, y - 29 * s], [x - 13 * s, y - 24 * s], [x - 10 * s, y - 32 * s], [x - 17 * s, y - 38 * s], [x - 9 * s, y - 38 * s]], '#f2b33d', true);
  }
};

HH.paint.shelfRow = function shelfRow(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const w = (o.w || 150) * s;
  const n = o.n || 5;
  HH.box(g, x - w / 2, y - 6 * s, w, 6 * s, '#8a6238');
  if (o.kind2 === 'plates') {
    for (let i = 0; i < n; i += 1) {
      const px = x - w / 2 + 18 * s + i * ((w - 36 * s) / 4);
      HH.ellipse(g, px, y - 16 * s, 11 * s, 12 * s, '#f7f1de', true);
      HH.ellipse(g, px, y - 16 * s, 6 * s, 7 * s, '#dfe9ec');
    }
  } else {
    const colors = ['#c93b2e', '#e8913a', '#3fa34d', '#3f7fbf', '#b07fd4'];
    for (let i = 0; i < n; i += 1) {
      const px = x - w / 2 + 16 * s + i * ((w - 32 * s) / 4);
      HH.box(g, px - 6 * s, y - 26 * s, 12 * s, 20 * s, colors[i % colors.length]);
      HH.box(g, px - 3 * s, y - 31 * s, 6 * s, 6 * s, '#5a4632');
    }
  }
};

HH.paint.kettle = function kettle(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.ellipse(g, x, y - 12 * s, 15 * s, 12 * s, o.c || '#90a4ae', true);
  HH.tri(g, x + 12 * s, y - 16 * s, x + 24 * s, y - 24 * s, x + 14 * s, y - 8 * s, o.c || '#90a4ae', true);
  g.beginPath();
  g.arc(x, y - 22 * s, 10 * s, Math.PI, 0);
  g.strokeStyle = HH.INK;
  g.lineWidth = 2.5 * s;
  g.stroke();
  HH.circle(g, x, y - 25 * s, 3 * s, '#37474f', true);
};

HH.paint.glasses = function glasses(g, o) {
  const s = o.s || 1;
  const n = o.n || 3;
  for (let i = 0; i < n; i += 1) {
    const px = o.x + (i - 1) * 22 * s;
    HH.poly(g, [[px - 7 * s, o.y - 20 * s], [px + 7 * s, o.y - 20 * s], [px + 5 * s, o.y], [px - 5 * s, o.y]], 'rgba(190,230,240,0.85)', true);
    HH.box(g, px - 6 * s, o.y - 13 * s, 12 * s, 6 * s, '#7fd4e8');
  }
};

HH.paint.calendar = function calendar(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.box(g, x - 17 * s, y - 44 * s, 34 * s, 44 * s, '#f7f1de');
  HH.box(g, x - 17 * s, y - 44 * s, 34 * s, 11 * s, '#c93b2e');
  HH.text(g, o.text || '14', x, y - 18 * s, 22 * s, '#263238', 'center', 800);
};

HH.paint.windowCurtain = function windowCurtain(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const sway = Math.sin(t * 1.3 + (o.phase || 0)) * 2 * s;
  HH.box(g, x - 44 * s, y - 104 * s, 88 * s, 104 * s, '#bfe6f2');
  HH.circle(g, x + 22 * s, y - 82 * s, 11 * s, '#ffd76e');
  HH.cloud(g, x - 16 * s, y - 78 * s, 0.55 * s, 'rgba(255,255,255,0.9)');
  HH.poly(g, [[x - 44 * s, y - 104 * s], [x - 18 * s, y - 104 * s], [x - 24 * s + sway, y - 40 * s], [x - 44 * s, y - 46 * s]], o.c || '#c93b2e', true);
  HH.poly(g, [[x + 44 * s, y - 104 * s], [x + 18 * s, y - 104 * s], [x + 24 * s - sway, y - 40 * s], [x + 44 * s, y - 46 * s]], o.c || '#c93b2e', true);
  HH.line(g, x, y - 104 * s, x, y, '#8a6238', 4 * s);
  HH.box(g, x - 48 * s, y - 108 * s, 96 * s, 7 * s, '#8a6238');
};

HH.paint.umbrella = function umbrella(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const sway = Math.sin(t * 1.6 + (o.phase || 0)) * 2 * s;
  HH.shadow(g, x, y + 3, 44 * s);
  HH.line(g, x, y, x + sway, y - 84 * s, '#8a6238', 4 * s);
  const stripes = o.n || 6;
  for (let i = 0; i < stripes; i += 1) {
    const a1 = Math.PI + (i / stripes) * Math.PI;
    const a2 = Math.PI + ((i + 1) / stripes) * Math.PI;
    g.beginPath();
    g.moveTo(x + sway, y - 84 * s);
    g.arc(x + sway, y - 84 * s, 52 * s, a1, a2);
    g.closePath();
    g.fillStyle = i % 2 ? (o.c2 || '#f5ecd7') : (o.c || '#c93b2e');
    g.fill();
    g.strokeStyle = HH.INK;
    g.lineWidth = 1.5;
    g.stroke();
  }
};

HH.paint.crab = function crab(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.ellipse(g, x, y - 8 * s, 14 * s, 9 * s, '#e2543e', true);
  HH.circle(g, x - 17 * s, y - 14 * s, 6 * s, '#e2543e', true);
  HH.circle(g, x + 17 * s, y - 14 * s, 6 * s, '#e2543e', true);
  HH.circle(g, x - 5 * s, y - 16 * s, 2.5 * s, '#263238');
  HH.circle(g, x + 5 * s, y - 16 * s, 2.5 * s, '#263238');
  HH.line(g, x - 12 * s, y - 4 * s, x - 20 * s, y + 1 * s, '#c93b2e', 2.5 * s);
  HH.line(g, x + 12 * s, y - 4 * s, x + 20 * s, y + 1 * s, '#c93b2e', 2.5 * s);
};

HH.paint.crabGroup = function crabGroup(g, o) {
  const n = o.n || 2;
  const s = o.s || 1;
  for (let i = 0; i < n; i += 1) {
    HH.paint.crab(g, { x: o.x + (i - 0.5) * 48 * s, y: o.y + (i % 2) * 8 * s, s });
  }
};

HH.paint.ball = function ball(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 15 * s);
  HH.circle(g, x, y - 14 * s, 14 * s, '#f7f1de', true);
  HH.poly(g, [[x - 14 * s, y - 20 * s], [x - 2 * s, y - 26 * s], [x + 4 * s, y - 14 * s], [x - 8 * s, y - 8 * s]], '#e2543e');
  HH.poly(g, [[x + 14 * s, y - 18 * s], [x + 4 * s, y - 14 * s], [x + 8 * s, y - 4 * s]], '#3f7fbf');
  HH.poly(g, [[x - 8 * s, y - 8 * s], [x + 4 * s, y - 14 * s], [x + 8 * s, y - 4 * s], [x - 2 * s, y - 1 * s]], '#f2b33d');
};

HH.paint.surfboard = function surfboard(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 12 * s);
  HH.ellipse(g, x, y - 42 * s, 11 * s, 44 * s, o.c || '#f2b33d', true);
  HH.line(g, x, y - 80 * s, x, y - 6 * s, o.c2 || '#c93b2e', 4 * s);
};

HH.paint.coconutTree = function coconutTree(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 3, 30 * s);
  g.beginPath();
  g.moveTo(x, y);
  g.quadraticCurveTo(x + 10 * s, y - 60 * s, x + 22 * s, y - 104 * s);
  g.strokeStyle = '#8a6238';
  g.lineWidth = 8 * s;
  g.lineCap = 'round';
  g.stroke();
  const sway = Math.sin(t * 1.4 + (o.phase || 0)) * 3 * s;
  const tx = x + 22 * s;
  const ty = y - 106 * s;
  for (let i = 0; i < 6; i += 1) {
    const ang = -2.9 + i * 0.5;
    g.beginPath();
    g.moveTo(tx, ty);
    g.quadraticCurveTo(tx + Math.cos(ang) * 28 * s, ty - 14 * s, tx + Math.cos(ang) * 50 * s + sway, ty + 10 * s + Math.sin(ang) * 10 * s);
    g.strokeStyle = '#4d8f4a';
    g.lineWidth = 6 * s;
    g.stroke();
  }
  const nuts = o.n === undefined ? 3 : o.n;
  for (let i = 0; i < nuts; i += 1) {
    HH.circle(g, tx - 8 * s + i * 9 * s, ty + 8 * s, 5.5 * s, '#6b8e4e', true);
  }
};

HH.paint.tower = function tower(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 3, 40 * s);
  HH.line(g, x - 30 * s, y, x - 18 * s, y - 78 * s, '#8a6238', 6 * s);
  HH.line(g, x + 30 * s, y, x + 18 * s, y - 78 * s, '#8a6238', 6 * s);
  HH.line(g, x - 26 * s, y - 26 * s, x + 26 * s, y - 52 * s, '#8a6238', 4 * s);
  HH.line(g, x + 26 * s, y - 26 * s, x - 26 * s, y - 52 * s, '#8a6238', 4 * s);
  HH.box(g, x - 30 * s, y - 118 * s, 60 * s, 42 * s, '#f5ecd7');
  HH.box(g, x - 20 * s, y - 110 * s, 40 * s, 22 * s, o.lit === false ? '#7d8b93' : '#bfe6f2');
  HH.tri(g, x - 38 * s, y - 116 * s, x + 38 * s, y - 116 * s, x, y - 136 * s, '#c93b2e', true);
  HH.line(g, x, y - 136 * s, x, y - 152 * s, '#6b4a2a', 3 * s);
  const wave = Math.sin(t * 5 + (o.phase || 0)) * 2 * s;
  HH.poly(g, [[x, y - 152 * s], [x + 31 * s, y - 147 * s + wave], [x, y - 139 * s]], o.flag || '#c93b2e', true);
};

HH.paint.starfish = function starfish(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? 6 * s : 13 * s;
    pts.push([x + Math.cos(a) * r, y - 6 * s + Math.sin(a) * r * 0.7]);
  }
  HH.poly(g, pts, o.c || '#e8913a', true);
};

HH.paint.sandals = function sandals(g, o) {
  const s = o.s || 1;
  const n = o.n || 2;
  for (let i = 0; i < n; i += 1) {
    const px = o.x + (i - 0.5) * 20 * s;
    HH.ellipse(g, px, o.y - 4 * s, 7 * s, 12 * s, o.c || '#3f7fbf', true);
    HH.line(g, px - 4 * s, o.y - 10 * s, px, o.y - 4 * s, '#f5ecd7', 2 * s);
    HH.line(g, px + 4 * s, o.y - 10 * s, px, o.y - 4 * s, '#f5ecd7', 2 * s);
  }
};

HH.paint.bookshelf = function bookshelf(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const w = (o.w || 150) * s;
  const rows = o.rows || 3;
  HH.box(g, x - w / 2, y - rows * 44 * s - 8 * s, w, rows * 44 * s + 8 * s, '#5a3d24');
  const rng = HH.makeRng(o.seed || 7);
  const palette = ['#a63d2f', '#2e6f8e', '#3f7f4f', '#c9a13d', '#6b4a8e', '#8c5a2e', '#476b6b'];
  for (let r = 0; r < rows; r += 1) {
    const shelfY = y - r * 44 * s;
    HH.box(g, x - w / 2 + 4 * s, shelfY - 6 * s, w - 8 * s, 6 * s, '#7a5230');
    let bx = x - w / 2 + 10 * s;
    let idx = 0;
    while (bx < x + w / 2 - 16 * s) {
      const bw = (9 + rng() * 6) * s;
      const bh = (26 + rng() * 8) * s;
      let color = palette[Math.floor(rng() * palette.length)];
      if (o.specialRow === r && idx === (o.specialIdx || 3)) color = o.bookC || '#c93b2e';
      HH.box(g, bx, shelfY - 6 * s - bh, bw, bh, color);
      HH.line(g, bx + 2 * s, shelfY - 12 * s - bh + 8 * s, bx + bw - 2 * s, shelfY - 12 * s - bh + 8 * s, 'rgba(245,236,215,0.6)', 1.5);
      bx += bw + 2.5 * s;
      idx += 1;
    }
  }
};

HH.paint.readLamp = function readLamp(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.ellipse(g, x, y - 2 * s, 12 * s, 4 * s, '#37474f', true);
  HH.line(g, x, y - 4 * s, x, y - 26 * s, '#37474f', 3.5 * s);
  HH.poly(g, [[x - 14 * s, y - 26 * s], [x + 14 * s, y - 26 * s], [x + 8 * s, y - 42 * s], [x - 8 * s, y - 42 * s]], o.lit === false ? '#5a6a72' : '#2e7d5b', true);
  if (o.lit !== false) {
    HH.circle(g, x, y - 28 * s, 17 * s, 'rgba(255,225,140,0.28)');
    HH.circle(g, x, y - 27 * s, 4 * s, '#ffe9a8');
  }
};

HH.paint.globe = function globe(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.ellipse(g, x, y - 2 * s, 13 * s, 4 * s, '#5a4632', true);
  HH.line(g, x, y - 4 * s, x, y - 12 * s, '#5a4632', 3.5 * s);
  HH.circle(g, x, y - 30 * s, 18 * s, '#7fb8d8', true);
  HH.ellipse(g, x - 7 * s, y - 36 * s, 7 * s, 5 * s, '#7fb069');
  HH.ellipse(g, x + 8 * s, y - 24 * s, 6 * s, 4 * s, '#7fb069');
  HH.ellipse(g, x + 2 * s, y - 42 * s, 5 * s, 3.5 * s, '#a8c686');
};

HH.paint.bookStack = function bookStack(g, o) {
  const s = o.s || 1;
  const n = o.n || 3;
  const colors = ['#a63d2f', '#2e6f8e', '#3f7f4f'];
  for (let i = 0; i < n; i += 1) {
    HH.box(g, o.x - 20 * s + (i % 2) * 3 * s, o.y - (i + 1) * 11 * s, 40 * s, 10 * s, colors[i % colors.length]);
    HH.line(g, o.x - 16 * s + (i % 2) * 3 * s, o.y - (i + 1) * 11 * s + 5 * s, o.x + 16 * s, o.y - (i + 1) * 11 * s + 5 * s, 'rgba(245,236,215,0.55)', 1.5);
  }
};

HH.paint.hourglass = function hourglass(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.box(g, x - 10 * s, y - 30 * s, 20 * s, 4 * s, '#5a4632');
  HH.box(g, x - 10 * s, y - 4 * s, 20 * s, 4 * s, '#5a4632');
  HH.poly(g, [[x - 8 * s, y - 26 * s], [x + 8 * s, y - 26 * s], [x + 2 * s, y - 15 * s], [x - 2 * s, y - 15 * s]], 'rgba(190,230,240,0.8)', true);
  HH.poly(g, [[x - 2 * s, y - 15 * s], [x + 2 * s, y - 15 * s], [x + 8 * s, y - 4 * s], [x - 8 * s, y - 4 * s]], 'rgba(190,230,240,0.8)', true);
  HH.tri(g, x - 6 * s, y - 24 * s, x + 6 * s, y - 24 * s, x, y - 16 * s, '#e8c33d');
  HH.tri(g, x - 5 * s, y - 5 * s, x + 5 * s, y - 5 * s, x, y - 11 * s, '#e8c33d');
};

HH.paint.ladder = function ladder(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.line(g, x - 12 * s, y, x - 4 * s, y - 110 * s, '#8a6238', 4.5 * s);
  HH.line(g, x + 12 * s, y, x + 20 * s, y - 110 * s, '#8a6238', 4.5 * s);
  for (let i = 0; i < 5; i += 1) {
    const yy = y - 16 * s - i * 22 * s;
    const off = (16 + i * 22) * 0.073 * s;
    HH.line(g, x - 12 * s + off, yy, x + 12 * s + off, yy, '#a97c4c', 3.5 * s);
  }
};

HH.paint.archWindow = function archWindow(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const lit = o.lit === undefined ? 2 : o.lit;
  g.beginPath();
  g.moveTo(x - 30 * s, y);
  g.lineTo(x - 30 * s, y - 70 * s);
  g.arc(x, y - 70 * s, 30 * s, Math.PI, 0);
  g.lineTo(x + 30 * s, y);
  g.closePath();
  g.fillStyle = lit > 0 ? '#ffe9a8' : '#7d8b93';
  g.fill();
  g.strokeStyle = '#5a4632';
  g.lineWidth = 4 * s;
  g.stroke();
  HH.line(g, x, y - 98 * s, x, y, '#5a4632', 3.5 * s);
  HH.line(g, x - 30 * s, y - 48 * s, x + 30 * s, y - 48 * s, '#5a4632', 3.5 * s);
  if (lit < 2) {
    HH.box(g, x + 2 * s, y - 96 * s, 26 * s, 46 * s, '#7d8b93');
  }
};

HH.paint.motorcycle = function motorcycle(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 3, 52 * s);
  HH.circle(g, x - 38 * s, y - 18 * s, 18 * s, '#263238', true);
  HH.circle(g, x + 38 * s, y - 18 * s, 18 * s, '#263238', true);
  HH.circle(g, x - 38 * s, y - 18 * s, 7 * s, '#9aa3ab', true);
  HH.circle(g, x + 38 * s, y - 18 * s, 7 * s, '#9aa3ab', true);
  HH.poly(g, [[x - 38 * s, y - 18 * s], [x - 8 * s, y - 44 * s], [x + 16 * s, y - 44 * s], [x + 38 * s, y - 18 * s], [x + 10 * s, y - 14 * s], [x - 12 * s, y - 14 * s]], o.c || '#b8433a', true);
  HH.box(g, x - 26 * s, y - 52 * s, 34 * s, 9 * s, '#37474f');
  HH.ellipse(g, x + 6 * s, y - 46 * s, 14 * s, 8 * s, o.c2 || '#8c3b2e', true);
  HH.line(g, x + 34 * s, y - 40 * s, x + 42 * s, y - 58 * s, '#37474f', 4 * s);
  HH.line(g, x + 36 * s, y - 58 * s, x + 50 * s, y - 58 * s, '#37474f', 3.5 * s);
  if (o.mirror !== false) {
    HH.line(g, x + 44 * s, y - 58 * s, x + 48 * s, y - 68 * s, '#37474f', 2.5 * s);
    HH.ellipse(g, x + 50 * s, y - 71 * s, 5 * s, 7 * s, '#bfe6f2', true);
  }
  HH.line(g, x - 30 * s, y - 26 * s, x - 52 * s, y - 20 * s, '#9aa3ab', 5 * s);
  HH.box(g, x - 8 * s, y - 24 * s, 22 * s, 14 * s, '#546e7a');
};

HH.paint.toolbox = function toolbox(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 24 * s);
  HH.box(g, x - 23 * s, y - 22 * s, 46 * s, 22 * s, o.c || '#c93b2e');
  HH.box(g, x - 23 * s, y - 27 * s, 46 * s, 7 * s, o.c2 || '#8c3b2e');
  g.beginPath();
  g.arc(x, y - 27 * s, 10 * s, Math.PI, 0);
  g.strokeStyle = HH.INK;
  g.lineWidth = 3 * s;
  g.stroke();
  HH.box(g, x - 4 * s, y - 16 * s, 8 * s, 7 * s, '#f2d13d');
};

HH.paint.tireStack = function tireStack(g, o) {
  const s = o.s || 1;
  const n = o.n || 2;
  HH.shadow(g, o.x, o.y + 3, 26 * s);
  for (let i = 0; i < n; i += 1) {
    const yy = o.y - i * 15 * s;
    HH.ellipse(g, o.x, yy - 8 * s, 24 * s, 9 * s, '#263238', true);
    HH.ellipse(g, o.x, yy - 9 * s, 11 * s, 4.5 * s, '#546e7a', true);
  }
};

HH.paint.oilCans = function oilCans(g, o) {
  const s = o.s || 1;
  const n = o.n || 3;
  for (let i = 0; i < n; i += 1) {
    const px = o.x + (i - 1) * 20 * s;
    HH.box(g, px - 7 * s, o.y - 24 * s, 14 * s, 24 * s, i % 2 ? '#3f7fbf' : '#e8913a');
    HH.box(g, px - 3 * s, o.y - 29 * s, 6 * s, 6 * s, '#37474f');
    HH.box(g, px - 7 * s, o.y - 16 * s, 14 * s, 5 * s, 'rgba(255,255,255,0.35)');
  }
};

HH.paint.fan = function fan(g, o, t) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.circle(g, x, y, 22 * s, 'rgba(220,230,235,0.5)', true);
  const rot = t * 9 + (o.phase || 0);
  for (let i = 0; i < 3; i += 1) {
    const a = rot + (i / 3) * Math.PI * 2;
    HH.ellipse(g, x + Math.cos(a) * 11 * s, y + Math.sin(a) * 11 * s, 9 * s, 5 * s, '#90a4ae');
  }
  HH.circle(g, x, y, 4 * s, '#37474f', true);
};

HH.paint.toolRack = function toolRack(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  const n = o.n || 4;
  HH.box(g, x - 52 * s, y - 58 * s, 104 * s, 58 * s, '#8a6238');
  HH.box(g, x - 48 * s, y - 54 * s, 96 * s, 50 * s, '#a97c4c');
  for (let i = 0; i < n; i += 1) {
    const px = x - 36 * s + i * 24 * s;
    HH.line(g, px, y - 48 * s, px, y - 22 * s, '#37474f', 4 * s);
    HH.circle(g, px, y - 50 * s, 4.5 * s, '#9aa3ab', true);
    HH.box(g, px - 4 * s, y - 20 * s, 8 * s, 10 * s, '#c93b2e');
  }
};

HH.paint.rag = function rag(g, o) {
  const s = o.s || 1;
  HH.poly(g, [[o.x - 16 * s, o.y - 3 * s], [o.x - 4 * s, o.y - 9 * s], [o.x + 10 * s, o.y - 7 * s], [o.x + 16 * s, o.y - 2 * s], [o.x + 4 * s, o.y + 2 * s], [o.x - 10 * s, o.y + 1 * s]], o.c || '#7fb8d8', true);
};

HH.paint.mat = function mat(g, o) {
  const s = o.s || 1;
  const w = (o.w || 120) * s;
  HH.poly(g, [[o.x - w / 2, o.y], [o.x + w / 2, o.y], [o.x + w / 2 - 10 * s, o.y - 26 * s], [o.x - w / 2 + 10 * s, o.y - 26 * s]], o.c || '#b07fd4', true);
  HH.line(g, o.x - w / 2 + 8 * s, o.y - 9 * s, o.x + w / 2 - 8 * s, o.y - 9 * s, o.c2 || '#f5ecd7', 3 * s);
  HH.line(g, o.x - w / 2 + 14 * s, o.y - 18 * s, o.x + w / 2 - 14 * s, o.y - 18 * s, o.c2 || '#f5ecd7', 3 * s);
};

HH.paint.chair = function chair(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 20 * s);
  HH.box(g, x - 17 * s, y - 30 * s, 34 * s, 7 * s, o.c || '#8a6238');
  HH.box(g, x - 17 * s, y - 62 * s, 7 * s, 34 * s, o.c || '#8a6238');
  HH.box(g, x + 10 * s, y - 62 * s, 7 * s, 34 * s, o.c || '#8a6238');
  HH.box(g, x - 17 * s, y - 56 * s, 34 * s, 6 * s, o.c2 || '#a97c4c');
  HH.box(g, x - 15 * s, y - 23 * s, 6 * s, 23 * s, '#6b4a2a');
  HH.box(g, x + 9 * s, y - 23 * s, 6 * s, 23 * s, '#6b4a2a');
};

HH.paint.chairRow = function chairRow(g, o) {
  const n = o.n || 4;
  const s = o.s || 1;
  for (let i = 0; i < n; i += 1) {
    HH.paint.chair(g, { x: o.x + (i - 1.5) * 52 * s, y: o.y, s, c: o.c, c2: o.c2 });
  }
};

HH.paint.plantBig = function plantBig(g, o) {
  const s = o.s || 1;
  const x = o.x;
  const y = o.y;
  HH.shadow(g, x, y + 2, 20 * s);
  HH.poly(g, [[x - 16 * s, y - 26 * s], [x + 16 * s, y - 26 * s], [x + 12 * s, y], [x - 12 * s, y]], '#b4653a', true);
  for (let i = 0; i < 5; i += 1) {
    const ang = -2.4 + i * 0.45;
    g.beginPath();
    g.moveTo(x, y - 26 * s);
    g.quadraticCurveTo(x + Math.cos(ang) * 18 * s, y - 48 * s, x + Math.cos(ang) * 34 * s, y - 40 * s + Math.sin(ang) * 8 * s);
    g.strokeStyle = '#4d8f4a';
    g.lineWidth = 5 * s;
    g.lineCap = 'round';
    g.stroke();
  }
};

HH.paint.windowRow = function windowRow(g, o) {
  const s = o.s || 1;
  const lit = o.lit === undefined ? 3 : o.lit;
  for (let i = 0; i < 3; i += 1) {
    const px = o.x + (i - 1) * 34 * s;
    HH.box(g, px - 12 * s, o.y - 30 * s, 24 * s, 30 * s, i < lit ? '#ffd76e' : '#7d8b93');
    HH.line(g, px, o.y - 30 * s, px, o.y, '#5a4632', 2.5 * s);
    HH.line(g, px - 12 * s, o.y - 15 * s, px + 12 * s, o.y - 15 * s, '#5a4632', 2.5 * s);
  }
};
