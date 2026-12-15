// scenes/market.js — Morning Market, the hero scene. Dawn over a row of old
// shophouses, three striped stalls, oil lamps on a wire, a wooden handcart
// and an ontel bicycle: the heritage markers the title promises.
window.HH = window.HH || {};

HH.scenes.push({
  id: 'market',
  name: 'Morning Market',
  tier: 1,
  time: 90,
  diffCount: 8,
  seed: 11,
  backdrop(g, t) {
    HH.sky(g, 616, 524, '#f7b267', '#ffe8c2');
    HH.circle(g, 528, 118, 27, '#ffdf8a', true);
    HH.circle(g, 528, 118, 40, 'rgba(255,223,138,0.25)');
    HH.cloud(g, HH.driftX(90, t, 7, 700) - 40, 62, 1, 'rgba(255,250,238,0.9)');
    HH.cloud(g, HH.driftX(330, t, 5, 700) - 40, 44, 0.75, 'rgba(255,250,238,0.85)');
    HH.cloud(g, HH.driftX(540, t, 9, 700) - 40, 84, 0.6, 'rgba(255,250,238,0.8)');
    const houses = [
      { x: 8, w: 96, c: '#e8d3ac', roof: '#a65a3a', sign: 'TEA' },
      { x: 108, w: 100, c: '#dfc4a0', roof: '#8c4a34', sign: 'RICE' },
      { x: 212, w: 96, c: '#d8cfae', roof: '#a65a3a', sign: 'CLOTH' },
      { x: 312, w: 100, c: '#e3cdb2', roof: '#8c4a34', sign: 'SPICE' },
      { x: 416, w: 96, c: '#dcc7a4', roof: '#a65a3a', sign: 'OIL' },
      { x: 516, w: 94, c: '#e8d3ac', roof: '#8c4a34', sign: 'CAKE' },
    ];
    for (const h of houses) {
      HH.box(g, h.x, 196, h.w, 148, h.c);
      HH.poly(g, [[h.x - 4, 198], [h.x + h.w + 4, 198], [h.x + h.w - 14, 172], [h.x + 14, 172]], h.roof, true);
      HH.box(g, h.x + 10, 252, 22, 26, '#7d8b93');
      HH.box(g, h.x + h.w - 32, 252, 22, 26, '#ffd76e');
      HH.box(g, h.x + h.w / 2 - 11, 252, 22, 26, '#7d8b93');
      HH.box(g, h.x + h.w / 2 - 16, 300, 32, 44, '#6b4a2a');
      HH.box(g, h.x + 12, 288, h.w - 24, 9, '#b4653a');
      HH.text(g, h.sign, h.x + h.w / 2, 238, 12, '#6b4a2a', 'center', 800, HH.SERIF);
    }
    HH.box(g, 178, 128, 260, 40, '#8a6238');
    HH.box(g, 184, 133, 248, 30, '#f5ecd7');
    HH.text(g, 'MORNING MARKET', 308, 148, 21, '#4a3220', 'center', 800, HH.SERIF);
    HH.text(g, 'EST. 1932', 308, 162, 9, '#8c5a2e', 'center', 700, HH.SERIF);
    HH.line(g, 0, 104, 616, 96, 'rgba(90,70,50,0.65)', 2);
    const flagColors = ['#c93b2e', '#f2b33d', '#3fa34d', '#3f7fbf'];
    for (let i = 0; i < 16; i += 1) {
      const fx = 18 + i * 38;
      const fy = 104 - (fx / 616) * 8 + Math.sin(t * 3 + i * 0.8) * 2;
      HH.tri(g, fx, fy, fx + 16, fy - 1, fx + 8, fy + 15, flagColors[i % 4], true);
    }
    HH.rect(g, 0, 344, 616, 180, '#c98d5a');
    HH.rect(g, 0, 344, 616, 8, '#b57a48');
    for (let r = 0; r < 4; r += 1) {
      for (let i = 0; i < 12; i += 1) {
        HH.ellipse(g, 30 + i * 52 + (r % 2) * 22, 378 + r * 36, 17, 6, 'rgba(140,95,55,0.35)');
      }
    }
    HH.ellipse(g, 470, 505, 44, 8, 'rgba(255,240,200,0.35)');
  },
  objects: [
    { id: 'winRow', kind: 'windowRow', x: 158, y: 232, lit: 3, layer: 1 },
    { id: 'lampA', kind: 'oilLamp', x: 110, y: 218, phase: 0, layer: 2 },
    { id: 'lampMid', kind: 'oilLamp', x: 250, y: 222, phase: 2.1, layer: 2 },
    { id: 'lampC', kind: 'oilLamp', x: 390, y: 218, phase: 4.2, layer: 2 },
    { id: 'lampD', kind: 'oilLamp', x: 520, y: 222, phase: 1.3, layer: 2 },
    { id: 'signGreens', kind: 'sign', x: 390, y: 377, text: 'GREENS', w: 124, ts: 19, layer: 2 },
    { id: 'stallA', kind: 'stall', x: 100, y: 440, c: '#c93b2e', c2: '#f5ecd7', n: 5, flag: '#f2b33d', goods: ['#e2543e', '#f2b33d', '#7fb069'], layer: 3 },
    { id: 'stallB', kind: 'stall', x: 262, y: 455, c: '#c93b2e', c2: '#f5ecd7', n: 5, goods: ['#7fb069', '#e2543e', '#f2b33d'], layer: 3 },
    { id: 'stallC', kind: 'stall', x: 515, y: 440, c: '#3fa34d', c2: '#f5ecd7', n: 5, goods: ['#f2b33d', '#b07fd4', '#e2543e'], layer: 3 },
    { id: 'scale1', kind: 'scale', x: 335, y: 462, c: '#e2543e', layer: 4 },
    { id: 'vendorA', kind: 'person', x: 190, y: 485, pose: 'stand', c: '#2e7d6b', c2: '#4a4238', skin: '#c98a5a', layer: 5 },
    { id: 'vendorB', kind: 'person', x: 60, y: 475, pose: 'stand', c: '#b4653a', c2: '#4a4238', skin: '#a96f42', layer: 5 },
    { id: 'basket1', kind: 'basket', x: 120, y: 483, c: '#e2543e', layer: 6 },
    { id: 'ibu1', kind: 'person', x: 185, y: 498, pose: 'carry', skirt: true, c: '#b07fd4', c2: '#5a4a7a', c3: '#f2b33d', scarf: '#e8a33d', skin: '#e0a878', layer: 6 },
    { id: 'crateStack', kind: 'crateStack', x: 205, y: 482, n: 3, c: '#7fb069', layer: 6 },
    { id: 'child1', kind: 'person', x: 273, y: 490, pose: 'child', c: '#f2b33d', c2: '#3f7fbf', balloon: '#e2543e', skin: '#f2c79b', phase: 0.7, layer: 6 },
    { id: 'pembeli', kind: 'person', x: 355, y: 485, pose: 'stand', c: '#3f7fbf', c2: '#37474f', skin: '#e0a878', layer: 6 },
    { id: 'cat1', kind: 'cat', x: 360, y: 502, c: '#e8913a', layer: 7 },
    { id: 'cart1', kind: 'cart', x: 435, y: 472, c: '#d9c9a3', c2: '#cbb98f', layer: 6 },
    { id: 'bapak', kind: 'person', x: 505, y: 492, pose: 'stand', c: '#8c5a2e', c2: '#4a4238', hat: '#f2b33d', skin: '#c98a5a', layer: 6 },
    { id: 'bike1', kind: 'bicycle', x: 580, y: 482, s: 0.85, c: '#37474f', layer: 6 },
    { id: 'jarA', kind: 'jar', x: 42, y: 505, c: '#b4653a', layer: 7, deco: true },
    { id: 'jarB', kind: 'jar', x: 72, y: 508, s: 0.8, c: '#a65a3a', layer: 7, deco: true },
    { id: 'sackA', kind: 'sack', x: 255, y: 508, layer: 7, deco: true },
    { id: 'sackB', kind: 'sack', x: 485, y: 508, s: 0.9, layer: 7, deco: true },
    { id: 'crateDeco', kind: 'crate', x: 30, y: 468, c: '#f2b33d', layer: 6, deco: true },
    { id: 'potA', kind: 'potFlower', x: 600, y: 510, c: '#e2543e', layer: 7, deco: true },
    { id: 'potB', kind: 'potFlower', x: 405, y: 512, s: 0.9, c: '#b07fd4', layer: 7, deco: true },
  ],
  candidates: [
    { id: 'balloon', target: 'child1', set: { balloon: null }, zone: { x: 300, y: 406 }, label: "The child's balloon is gone" },
    { id: 'awning', target: 'stallB', set: { c: '#3f7fbf' }, zone: { x: 262, y: 335 }, hit: { x: 175, y: 318, w: 174, h: 40 }, label: 'The middle stall awning turned blue' },
    { id: 'crates', target: 'crateStack', set: { n: 2 }, zone: { x: 205, y: 421 }, label: 'One crate of greens is missing' },
    { id: 'cat', target: 'cat1', set: { hide: true }, zone: { x: 360, y: 490 }, label: 'The market cat wandered off' },
    { id: 'lamp', target: 'lampMid', set: { hide: true }, zone: { x: 250, y: 200 }, label: 'An oil lamp is missing' },
    { id: 'sign', target: 'signGreens', set: { text: 'FRUIT' }, zone: { x: 390, y: 305 }, label: 'The sign now says FRUIT' },
    { id: 'basket', target: 'basket1', set: { c: '#f28c28' }, zone: { x: 120, y: 457 }, label: 'Apples became oranges' },
    { id: 'bicycle', target: 'bike1', set: { x: 525 }, zone: { x: 552, y: 462, r: 34 }, label: 'The ontel bicycle moved' },
    { id: 'windows', target: 'winRow', set: { lit: 2 }, zone: { x: 158, y: 217 }, label: 'A shop window went dark' },
    { id: 'cart', target: 'cart1', set: { hide: true }, zone: { x: 435, y: 440 }, label: 'The wooden handcart is gone' },
    { id: 'stripes', target: 'stallC', set: { n: 4 }, zone: { x: 515, y: 320 }, hit: { x: 428, y: 303, w: 174, h: 40 }, label: 'The green awning lost a stripe' },
    { id: 'hat', target: 'bapak', set: { hat: '#7a4fa3' }, zone: { x: 505, y: 410 }, label: "The man's hat turned purple" },
  ],
});
