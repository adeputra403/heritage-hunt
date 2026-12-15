// scenes/workshop.js — the repair workshop: a motorcycle on its stand,
// a red toolbox, oil cans, a wall fan and classic hand tools on a rack.
window.HH = window.HH || {};

HH.scenes.push({
  id: 'workshop',
  name: 'Workshop',
  tier: 3,
  time: 60,
  diffCount: 12,
  seed: 83,
  backdrop(g, t) {
    HH.rect(g, 0, 0, 616, 524, '#e3d5bd');
    for (let r = 0; r < 9; r += 1) {
      HH.line(g, 0, 40 + r * 42, 616, 40 + r * 42, 'rgba(170,140,105,0.4)', 2);
      for (let i = 0; i < 8; i += 1) HH.line(g, ((i + (r % 2) * 0.5) * 80) % 616, 40 + r * 42, ((i + (r % 2) * 0.5) * 80) % 616, 82 + r * 42, 'rgba(170,140,105,0.3)', 2);
    }
    HH.box(g, 250, 60, 150, 90, '#bfe6f2');
    HH.line(g, 325, 60, 325, 150, '#8a6238', 4);
    HH.line(g, 250, 105, 400, 105, '#8a6238', 4);
    HH.box(g, 246, 56, 158, 8, '#8a6238');
    HH.rect(g, 0, 430, 616, 94, '#a89a84');
    HH.line(g, 0, 430, 616, 430, '#8a7a62', 3);
    for (let i = 0; i < 8; i += 1) HH.line(g, i * 84, 430, i * 84 - 20, 524, 'rgba(120,105,85,0.5)', 2);
    HH.box(g, 40, 330, 120, 8, '#8a6238');
    HH.box(g, 52, 306, 16, 24, '#c93b2e');
    HH.box(g, 76, 306, 16, 24, '#3f7fbf');
    HH.box(g, 100, 306, 16, 24, '#e8913a');
    HH.box(g, 124, 306, 16, 24, '#3fa34d');
    HH.box(g, 250, 290, 150, 8, '#8a6238');
    HH.box(g, 262, 262, 20, 28, '#9aa3ab');
    HH.box(g, 292, 262, 20, 28, '#c93b2e');
    HH.box(g, 322, 262, 20, 28, '#3f7fbf');
    HH.box(g, 352, 262, 20, 28, '#e8913a');
    HH.box(g, 445, 275, 86, 64, '#f5ecd7');
    HH.box(g, 450, 280, 76, 54, '#fdf8ea');
    HH.text(g, 'SAFETY', 488, 298, 13, '#8c3b2e', 'center', 800, HH.SERIF);
    HH.text(g, 'FIRST', 488, 316, 13, '#8c3b2e', 'center', 800, HH.SERIF);
    HH.circle(g, 488, 330, 6, '#f2b33d', true);
    HH.line(g, 180, 300, 180, 340, '#37474f', 5);
    HH.circle(g, 180, 298, 7, '#9aa3ab', true);
    HH.line(g, 205, 300, 205, 336, '#37474f', 5);
    HH.box(g, 199, 336, 12, 14, '#c93b2e');
    // Pegboard of hand tools on the middle wall.
    HH.box(g, 186, 176, 150, 104, '#b98a4e');
    HH.box(g, 192, 182, 138, 92, '#cfa96a');
    for (let gx = 202; gx < 324; gx += 14) {
      for (let gy = 192; gy < 268; gy += 14) HH.circle(g, gx, gy, 1.3, 'rgba(90,60,30,0.55)');
    }
    HH.line(g, 212, 198, 212, 228, '#37474f', 4);
    HH.circle(g, 212, 194, 5, '#37474f', true);
    HH.box(g, 234, 194, 20, 9, '#6b4a2a');
    HH.line(g, 244, 203, 244, 232, '#8a6238', 4);
    HH.poly(g, [[266, 196], [292, 206], [292, 214], [266, 208]], '#9aa3ab', true);
    HH.line(g, 306, 196, 306, 224, '#37474f', 3.5);
    HH.box(g, 302, 224, 8, 14, '#c93b2e');
    HH.line(g, 322, 198, 316, 224, '#37474f', 3.5);
    HH.line(g, 322, 198, 328, 224, '#37474f', 3.5);
    // Wall calendar beside the oil shelf.
    HH.box(g, 24, 248, 42, 54, '#fdf8ea');
    HH.rect(g, 24, 248, 42, 12, '#c93b2e');
    HH.text(g, '2026', 45, 254, 9, '#ffffff', 'center', 800);
    for (let cx = 0; cx < 4; cx += 1) {
      for (let cy = 0; cy < 3; cy += 1) HH.circle(g, 32 + cx * 9, 270 + cy * 10, 1.6, 'rgba(74,50,32,0.6)');
    }
    // "Ride safe" poster and a spare tyre hung by the window.
    HH.box(g, 526, 94, 74, 94, '#37474f');
    HH.box(g, 531, 99, 64, 84, '#fdf8ea');
    HH.text(g, 'RIDE', 563, 118, 13, '#8c3b2e', 'center', 800, HH.SERIF);
    HH.text(g, 'SAFE', 563, 134, 13, '#8c3b2e', 'center', 800, HH.SERIF);
    HH.circle(g, 548, 163, 9, 'rgba(0,0,0,0)', true);
    HH.circle(g, 578, 163, 9, 'rgba(0,0,0,0)', true);
    HH.line(g, 548, 163, 561, 148, '#37474f', 3);
    HH.line(g, 578, 163, 566, 148, '#37474f', 3);
    HH.line(g, 561, 148, 570, 148, '#37474f', 3);
    HH.line(g, 424, 64, 424, 80, '#6b4a2a', 3);
    HH.circle(g, 424, 104, 24, '#37474f', true);
    HH.circle(g, 424, 104, 13, '#e3d5bd', true);
  },
  objects: [
    { id: 'signWorkshop', kind: 'sign', x: 150, y: 225, text: 'REPAIR', w: 142, ts: 15, layer: 2 },
    { id: 'clockWorkshop', kind: 'clock', x: 480, y: 165, hour: 9, min: 0, s: 0.95, layer: 2 },
    { id: 'windowWorkshop', kind: 'windowRow', x: 330, y: 205, lit: 3, layer: 2 },
    { id: 'fan1', kind: 'fan', x: 90, y: 180, phase: 0.5, layer: 2 },
    { id: 'lampWorkshop', kind: 'hangLamp', x: 250, y: 210, c: '#b8433a', layer: 2 },
    { id: 'lampWorkshopB', kind: 'hangLamp', x: 460, y: 205, c: '#2e7d6b', layer: 2, deco: true },
    { id: 'toolRack1', kind: 'toolRack', x: 545, y: 310, n: 4, layer: 2 },
    { id: 'motorcycle1', kind: 'motorcycle', x: 250, y: 475, c: '#b8433a', c2: '#8c3b2e', mirror: true, layer: 4 },
    { id: 'benchWorkshop', kind: 'table', x: 435, y: 445, w: 210, layer: 3 },
    { id: 'toolbox1', kind: 'toolbox', x: 435, y: 392, c: '#c93b2e', c2: '#8c3b2e', layer: 4 },
    { id: 'tires1', kind: 'tireStack', x: 120, y: 505, n: 2, layer: 5 },
    { id: 'childWorkshop', kind: 'person', x: 170, y: 512, pose: 'sit', c: '#f2b33d', c2: '#3f7fbf', skin: '#f2c79b', layer: 6 },
    { id: 'rag1', kind: 'rag', x: 205, y: 518, layer: 6 },
    { id: 'mechanic', kind: 'person', x: 325, y: 505, pose: 'tool', c: '#37474f', c2: '#263238', skin: '#a96f42', layer: 6 },
    { id: 'oilCans1', kind: 'oilCans', x: 410, y: 505, n: 3, layer: 6 },
    { id: 'bapakWorkshop', kind: 'person', x: 485, y: 508, pose: 'tool', c: '#8c5a2e', c2: '#4a4238', skin: '#c98a5a', layer: 6 },
    { id: 'catWorkshop', kind: 'cat', x: 545, y: 512, c: '#e8913a', layer: 6 },
    { id: 'compressor', kind: 'barrel', x: 595, y: 490, c: '#2e7d6b', layer: 5 },
    { id: 'floorStripe', kind: 'mat', x: 308, y: 522, w: 520, c: '#f2d13d', c2: '#f2d13d', layer: 1 },
  ],
  candidates: [
    { id: 'tires', target: 'tires1', set: { n: 1 }, zone: { x: 120, y: 487 }, label: 'A spare tyre is missing' },
    { id: 'toolbox', target: 'toolbox1', set: { c: '#3f7fbf', c2: '#2e5a8e' }, zone: { x: 435, y: 376 }, label: 'The toolbox turned blue' },
    { id: 'clock', target: 'clockWorkshop', set: { hour: 12 }, zone: { x: 480, y: 165 }, label: 'The workshop clock jumped three hours' },
    { id: 'oil', target: 'oilCans1', set: { n: 2 }, zone: { x: 430, y: 490 }, label: 'An oil can is missing' },
    { id: 'mirror', target: 'motorcycle1', set: { mirror: false }, zone: { x: 300, y: 404 }, label: 'The motorcycle mirror is gone' },
    { id: 'sign', target: 'signWorkshop', set: { text: 'OIL CHANGE' }, zone: { x: 150, y: 153 }, label: 'The sign now says OIL CHANGE' },
    { id: 'lamp', target: 'lampWorkshop', set: { hide: true }, zone: { x: 250, y: 195 }, label: 'A hanging lamp is missing' },
    { id: 'cat', target: 'catWorkshop', set: { x: 495 }, zone: { x: 515, y: 492, r: 34 }, label: 'The cat walked across the floor' },
    { id: 'wrench', target: 'toolRack1', set: { n: 3 }, zone: { x: 581, y: 282 }, label: 'A wrench is missing from the rack' },
    { id: 'compressor', target: 'compressor', set: { c: '#c93b2e' }, zone: { x: 583, y: 472 }, label: 'The compressor turned red' },
    { id: 'windows', target: 'windowWorkshop', set: { lit: 2 }, zone: { x: 330, y: 190 }, label: 'A workshop window went dark' },
    { id: 'rag', target: 'rag1', set: { hide: true }, zone: { x: 205, y: 490 }, label: 'The floor rag is gone' },
  ],
});
