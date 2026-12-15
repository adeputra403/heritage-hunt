// scenes/harbour.js — the old harbour: wooden fishing boats, a striped
// lighthouse, gulls, barrels of fish and a plank dock over teal water.
window.HH = window.HH || {};

HH.scenes.push({
  id: 'harbour',
  name: 'Harbour',
  tier: 1,
  time: 90,
  diffCount: 8,
  seed: 23,
  backdrop(g, t) {
    HH.sky(g, 616, 524, '#8fd0ee', '#e8f7ff');
    HH.circle(g, 90, 70, 24, '#fff3b0', true);
    HH.cloud(g, HH.driftX(180, t, 8, 700) - 40, 58, 0.9, 'rgba(255,255,255,0.92)');
    HH.cloud(g, HH.driftX(460, t, 6, 700) - 40, 92, 0.7, 'rgba(255,255,255,0.85)');
    HH.poly(g, [[0, 238], [90, 205], [190, 238]], '#7fae8e', true);
    HH.poly(g, [[470, 238], [560, 212], [616, 238]], '#7fae8e', true);
    HH.rect(g, 0, 238, 616, 170, '#2e8b9a');
    HH.rect(g, 0, 238, 616, 6, '#5fb8c4');
    for (let r = 0; r < 5; r += 1) {
      for (let i = 0; i < 9; i += 1) {
        const wx = 36 + i * 68 + ((t * 18 + r * 20) % 34);
        const wy = 262 + r * 28;
        g.beginPath();
        g.arc(wx, wy, 13, Math.PI * 1.05, Math.PI * 1.95);
        g.strokeStyle = 'rgba(255,255,255,0.5)';
        g.lineWidth = 2.5;
        g.stroke();
      }
    }
    HH.rect(g, 0, 402, 616, 122, '#9c6b3f');
    for (let i = 0; i < 6; i += 1) HH.line(g, 0, 420 + i * 18, 616, 420 + i * 18, '#7a5230', 2.5);
    for (let i = 0; i < 10; i += 1) HH.line(g, 30 + i * 64, 402, 30 + i * 64, 524, 'rgba(122,82,48,0.6)', 2);
    HH.box(g, 24, 392, 10, 26, '#6b4a2a');
    HH.box(g, 300, 392, 10, 26, '#6b4a2a');
    HH.box(g, 580, 392, 10, 26, '#6b4a2a');
  },
  objects: [
    { id: 'boatFar', kind: 'boat', x: 470, y: 272, s: 0.55, c: '#8c5a2e', c2: '#f5ecd7', flag: '#3f7fbf', phase: 1.1, layer: 1 },
    { id: 'boatFarB', kind: 'boat', x: 120, y: 282, s: 0.45, c: '#5a7a8c', c2: '#f5ecd7', flag: '#c93b2e', phase: 3.4, layer: 1, deco: true },
    { id: 'lighthouse', kind: 'lighthouse', x: 565, y: 345, lit: true, layer: 2 },
    { id: 'boat1', kind: 'boat', x: 150, y: 372, c: '#c93b2e', c2: '#f5ecd7', flag: '#3fa34d', phase: 0.4, layer: 3 },
    { id: 'boat2', kind: 'boat', x: 330, y: 378, c: '#3f7fbf', c2: '#f5ecd7', flag: '#c93b2e', phase: 2.2, layer: 3 },
    { id: 'boat3', kind: 'boat', x: 500, y: 372, c: '#3f7fbf', c2: '#ffe9a8', flag: '#f2b33d', phase: 4.0, layer: 3 },
    { id: 'lampPost', kind: 'lampPost', x: 60, y: 460, layer: 4 },
    { id: 'signFish', kind: 'sign', x: 380, y: 430, text: 'FRESH FISH', w: 132, ts: 16, layer: 4 },
    { id: 'post1', kind: 'post', x: 250, y: 438, layer: 4 },
    { id: 'gullPost', kind: 'gull', x: 250, y: 380, layer: 5 },
    { id: 'gullFlyA', kind: 'gull', x: 180, y: 150, fly: true, phase: 0.5, layer: 2, deco: true },
    { id: 'gullFlyB', kind: 'gull', x: 420, y: 120, fly: true, phase: 2.8, layer: 2, deco: true },
    { id: 'barrels', kind: 'barrelStack', x: 80, y: 470, n: 4, layer: 5 },
    { id: 'nelayan', kind: 'person', x: 185, y: 490, pose: 'carry', c: '#2e7d6b', c2: '#37474f', c3: '#9fd8e8', skin: '#a96f42', layer: 6 },
    { id: 'catHarbour', kind: 'cat', x: 165, y: 505, c: '#5a6a72', layer: 7 },
    { id: 'crateFish', kind: 'crate', x: 232, y: 500, c: '#9fd8e8', layer: 6, deco: true },
    { id: 'bucket1', kind: 'bucket', x: 275, y: 500, c: '#c93b2e', layer: 6 },
    { id: 'bapakJala', kind: 'person', x: 310, y: 488, pose: 'stand', c: '#8c5a2e', c2: '#4a4238', hat: '#c9a86a', skin: '#c98a5a', layer: 6 },
    { id: 'rope1', kind: 'rope', x: 360, y: 500, layer: 6 },
    { id: 'anakDock', kind: 'person', x: 415, y: 482, pose: 'sit', c: '#f2b33d', c2: '#3f7fbf', skin: '#f2c79b', layer: 6 },
    { id: 'net1', kind: 'netPile', x: 470, y: 495, layer: 6 },
    { id: 'penjual', kind: 'person', x: 525, y: 492, pose: 'stand', c: '#b07fd4', c2: '#5a4a7a', skirt: true, scarf: '#e8a33d', skin: '#e0a878', layer: 6 },
    { id: 'crateDeco', kind: 'crate', x: 585, y: 505, c: '#f2b33d', layer: 6, deco: true },
    { id: 'barrelDeco', kind: 'barrel', x: 40, y: 510, layer: 6, deco: true },
  ],
  candidates: [
    { id: 'flag', target: 'boat2', set: { flag: '#f2b33d' }, zone: { x: 340, y: 290 }, label: 'The middle boat flag turned yellow' },
    { id: 'barrels', target: 'barrels', set: { n: 3 }, zone: { x: 128, y: 448 }, label: 'A fish barrel is missing' },
    { id: 'gull', target: 'gullPost', set: { hide: true }, zone: { x: 250, y: 366 }, label: 'The gull left its post' },
    { id: 'hull', target: 'boat3', set: { c: '#3fa34d' }, zone: { x: 500, y: 360 }, label: 'The right boat hull turned green' },
    { id: 'rope', target: 'rope1', set: { hide: true }, zone: { x: 360, y: 488 }, label: 'The rope coil is gone' },
    { id: 'boatFar', target: 'boatFar', set: { hide: true }, zone: { x: 470, y: 240 }, label: 'A distant boat sailed away' },
    { id: 'lampPost', target: 'lampPost', set: { hide: true }, zone: { x: 60, y: 372 }, label: 'The dock lamp is missing' },
    { id: 'bucket', target: 'bucket1', set: { c: '#3f7fbf' }, zone: { x: 278, y: 490 }, label: 'The bucket turned blue' },
    { id: 'net', target: 'net1', set: { x: 415 }, zone: { x: 442, y: 485, r: 34 }, label: 'The fishing net moved' },
    { id: 'sign', target: 'signFish', set: { text: 'SALT FISH' }, zone: { x: 380, y: 358 }, label: 'The sign now says SALT FISH' },
    { id: 'lighthouse', target: 'lighthouse', set: { lit: false }, zone: { x: 565, y: 252 }, label: 'The lighthouse went dark' },
    { id: 'cat', target: 'catHarbour', set: { x: 215, y: 482 }, zone: { x: 190, y: 488, r: 36 }, label: 'The dock cat climbed the crate' },
  ],
});
