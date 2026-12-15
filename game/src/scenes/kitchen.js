// scenes/kitchen.js — the family kitchen: a steaming pot, a blue-flame
// stove, spice bottles, a calendar and a cat asleep on a chair.
window.HH = window.HH || {};

HH.scenes.push({
  id: 'kitchen',
  name: 'Kitchen',
  tier: 2,
  time: 75,
  diffCount: 10,
  seed: 53,
  backdrop(g, t) {
    HH.rect(g, 0, 0, 616, 524, '#f3e5cf');
    HH.rect(g, 0, 300, 616, 70, '#cfe4dd');
    for (let i = 0; i < 16; i += 1) HH.line(g, i * 40, 300, i * 40, 370, 'rgba(120,160,150,0.5)', 2);
    HH.line(g, 0, 335, 616, 335, 'rgba(120,160,150,0.5)', 2);
    HH.rect(g, 0, 370, 616, 6, '#d8c9a8');
    HH.rect(g, 0, 460, 616, 64, '#b98a5e');
    for (let i = 0; i < 7; i += 1) HH.line(g, 0, 470 + i * 8, 616, 470 + i * 8, 'rgba(122,82,48,0.45)', 2);
    HH.ellipse(g, 300, 500, 130, 14, 'rgba(180,90,60,0.35)');
    HH.circle(g, 520, 90, 13, '#9aa3ab', true);
    HH.circle(g, 552, 96, 10, '#b0bec5', true);
    HH.line(g, 520, 77, 520, 60, HH.INK, 2);
    HH.line(g, 552, 86, 552, 68, HH.INK, 2);
    HH.box(g, 330, 60, 90, 6, '#8a6238');
    HH.box(g, 340, 42, 14, 18, '#c93b2e');
    HH.box(g, 362, 42, 14, 18, '#3f7fbf');
    HH.box(g, 384, 42, 14, 18, '#3fa34d');
    HH.box(g, 30, 60, 70, 50, '#e8dcc0');
    HH.text(g, 'HOME', 65, 85, 13, '#8c5a2e', 'center', 800, HH.SERIF);
    HH.box(g, 190, 150, 190, 7, '#8a6238');
    HH.box(g, 205, 122, 18, 28, '#c93b2e');
    HH.box(g, 232, 122, 18, 28, '#e8913a');
    HH.box(g, 259, 122, 18, 28, '#3fa34d');
    HH.box(g, 286, 122, 18, 28, '#3f7fbf');
    HH.box(g, 313, 122, 18, 28, '#b07fd4');
    HH.box(g, 340, 122, 18, 28, '#e8c33d');
    HH.line(g, 120, 185, 300, 185, '#8a6238', 4);
    HH.line(g, 150, 185, 150, 215, '#37474f', 3.5);
    HH.ellipse(g, 150, 222, 9, 7, '#9aa3ab', true);
    HH.line(g, 195, 185, 195, 212, '#37474f', 3.5);
    HH.circle(g, 195, 220, 8, '#b0bec5', true);
    HH.line(g, 240, 185, 240, 214, '#37474f', 3.5);
    HH.box(g, 232, 214, 16, 12, '#9aa3ab');
    HH.line(g, 282, 185, 282, 210, '#37474f', 3.5);
    HH.tri(g, 282, 210, 292, 226, 272, 226, '#b0bec5', true);
    HH.box(g, 520, 55, 74, 56, '#8a6238');
    HH.box(g, 526, 61, 62, 44, '#fdf8ea');
    HH.circle(g, 545, 84, 9, '#e2543e', true);
    HH.circle(g, 564, 88, 8, '#f28c28', true);
    HH.circle(g, 554, 76, 7, '#7fb069', true);
    HH.box(g, 415, 205, 130, 7, '#8a6238');
    HH.box(g, 428, 178, 16, 27, '#2e7d6b');
    HH.box(g, 452, 178, 16, 27, '#c93b2e');
    HH.box(g, 476, 178, 16, 27, '#e8c33d');
    HH.box(g, 500, 178, 16, 27, '#3f7fbf');
  },
  objects: [
    { id: 'windowKitchen', kind: 'windowCurtain', x: 120, y: 340, c: '#c93b2e', phase: 0.5, layer: 2 },
    { id: 'clockKitchen', kind: 'clock', x: 470, y: 180, hour: 12, min: 0, s: 0.95, layer: 2 },
    { id: 'calendar1', kind: 'calendar', x: 540, y: 320, text: '14', layer: 2 },
    { id: 'plates', kind: 'shelfRow', x: 300, y: 255, kind2: 'plates', n: 5, w: 170, layer: 2 },
    { id: 'bottles', kind: 'shelfRow', x: 165, y: 315, kind2: 'bottles', n: 5, w: 150, layer: 2 },
    { id: 'potPlant', kind: 'potFlower', x: 255, y: 378, c: '#e2543e', layer: 3 },
    { id: 'tableKitchen', kind: 'table', x: 300, y: 445, w: 230, layer: 3 },
    { id: 'pot1', kind: 'pot', x: 280, y: 392, phase: 1.0, layer: 4 },
    { id: 'glasses1', kind: 'glasses', x: 315, y: 392, n: 3, layer: 4 },
    { id: 'counter', kind: 'table', x: 435, y: 440, w: 130, layer: 3 },
    { id: 'kettle1', kind: 'kettle', x: 440, y: 388, layer: 4 },
    { id: 'stove1', kind: 'stove', x: 505, y: 470, lit: 2, layer: 4 },
    { id: 'fridge1', kind: 'fridge', x: 575, y: 475, star: true, layer: 4 },
    { id: 'chairCat', kind: 'chair', x: 90, y: 490, layer: 5 },
    { id: 'catKitchen', kind: 'cat', x: 90, y: 462, c: '#8c5a2e', layer: 6 },
    { id: 'basketKitchen', kind: 'basket', x: 170, y: 500, c: '#e2543e', layer: 6 },
    { id: 'ibuKitchen', kind: 'person', x: 250, y: 490, pose: 'stand', c: '#c93b2e', c2: '#5a4a7a', skirt: true, scarf: '#2e7d6b', skin: '#e0a878', layer: 6 },
    { id: 'chairChild', kind: 'chair', x: 375, y: 485, layer: 5 },
    { id: 'childKitchen', kind: 'person', x: 375, y: 478, pose: 'sit', c: '#f2b33d', c2: '#3f7fbf', skin: '#f2c79b', layer: 6 },
    { id: 'sackKitchen', kind: 'sack', x: 455, y: 512, layer: 6, deco: true },
    { id: 'jarKitchen', kind: 'jar', x: 530, y: 512, s: 0.85, layer: 6, deco: true },
  ],
  candidates: [
    { id: 'bottles', target: 'bottles', set: { n: 4 }, zone: { x: 224, y: 295 }, label: 'A spice bottle is missing' },
    { id: 'clock', target: 'clockKitchen', set: { hour: 15 }, zone: { x: 470, y: 180 }, label: 'The kitchen clock jumped three hours' },
    { id: 'glasses', target: 'glasses1', set: { n: 2 }, zone: { x: 337, y: 380 }, label: 'A glass is missing from the table' },
    { id: 'cat', target: 'catKitchen', set: { hide: true }, zone: { x: 90, y: 450 }, label: 'The cat left its chair' },
    { id: 'curtain', target: 'windowKitchen', set: { c: '#2e7d6b' }, zone: { x: 95, y: 275 }, label: 'The curtains turned teal' },
    { id: 'kettle', target: 'kettle1', set: { x: 390 }, zone: { x: 415, y: 376, r: 34 }, label: 'The kettle moved' },
    { id: 'plates', target: 'plates', set: { n: 4 }, zone: { x: 367, y: 238 }, label: 'A plate is missing from the shelf' },
    { id: 'calendar', target: 'calendar1', set: { text: '15' }, zone: { x: 540, y: 300 }, label: 'The calendar flipped a day' },
    { id: 'plant', target: 'potPlant', set: { hide: true }, zone: { x: 255, y: 358 }, label: 'The window plant is gone' },
    { id: 'stove', target: 'stove1', set: { lit: 1 }, zone: { x: 505, y: 415 }, label: 'A stove burner went out' },
    { id: 'basket', target: 'basketKitchen', set: { c: '#7a4fa3' }, zone: { x: 170, y: 475 }, label: 'Tomatoes became aubergines' },
    { id: 'fridge', target: 'fridge1', set: { star: false }, zone: { x: 575, y: 438 }, label: 'The fridge star magnet is gone' },
  ],
});
