// scenes/garden.js — the village garden: crop rows, a bamboo fence, a
// thatched hut, a well, chickens and butterflies over layered greens.
window.HH = window.HH || {};

HH.scenes.push({
  id: 'garden',
  name: 'Garden',
  tier: 1,
  time: 90,
  diffCount: 8,
  seed: 37,
  backdrop(g, t) {
    HH.sky(g, 616, 524, '#a8dcf0', '#eafbe7');
    HH.circle(g, 540, 66, 23, '#fff3b0', true);
    HH.cloud(g, HH.driftX(140, t, 6, 700) - 40, 54, 0.85, 'rgba(255,255,255,0.9)');
    HH.cloud(g, HH.driftX(380, t, 8, 700) - 40, 88, 0.65, 'rgba(255,255,255,0.85)');
    HH.ellipse(g, 90, 270, 190, 62, '#8fc97f');
    HH.ellipse(g, 520, 262, 200, 68, '#7fb069');
    HH.ellipse(g, 310, 286, 230, 58, '#a3d18f');
    HH.rect(g, 0, 300, 616, 224, '#79b264');
    for (let r = 0; r < 4; r += 1) {
      HH.rect(g, 0, 340 + r * 46, 616, 20, r % 2 ? 'rgba(90,64,36,0.28)' : 'rgba(255,255,255,0.08)');
    }
    for (let i = 0; i < 26; i += 1) {
      const fx = (i * 67) % 600 + 8;
      const fy = 330 + ((i * 43) % 170);
      HH.circle(g, fx, fy, 3, ['#f2b33d', '#e8913a', '#f7f1de'][i % 3]);
    }
    HH.ellipse(g, 308, 508, 90, 10, 'rgba(90,64,36,0.3)');
  },
  objects: [
    { id: 'treeA', kind: 'tree', x: 70, y: 405, c: '#4d8f4a', c2: '#e2543e', phase: 0.4, layer: 2 },
    { id: 'treeB', kind: 'tree', x: 580, y: 395, s: 0.9, c: '#5da354', c2: '#f2b33d', phase: 2.0, layer: 2 },
    { id: 'hut1', kind: 'hut', x: 500, y: 400, c: '#b8945a', lit: true, layer: 2 },
    { id: 'well1', kind: 'well', x: 110, y: 435, bucket: true, layer: 3 },
    { id: 'banana1', kind: 'bananaTree', x: 210, y: 435, phase: 1.2, layer: 3 },
    { id: 'fence1', kind: 'fence', x: 360, y: 395, n: 6, layer: 3 },
    { id: 'cropCarrot', kind: 'cropRow', x: 120, y: 455, c: '#5da354', c2: '#f28c28', n: 5, layer: 4 },
    { id: 'cropChili', kind: 'cropRow', x: 445, y: 445, c: '#4d8f4a', c2: '#e2543e', n: 5, layer: 4 },
    { id: 'cropDeco', kind: 'cropRow', x: 525, y: 460, c: '#7fb069', c2: '#f7f1de', n: 4, layer: 4, deco: true },
    { id: 'potMid', kind: 'potFlower', x: 340, y: 475, c: '#e2543e', layer: 5 },
    { id: 'crateSacks', kind: 'crateStack', x: 250, y: 500, n: 3, c: '#c9a86a', layer: 5 },
    { id: 'butterfly1', kind: 'butterfly', x: 555, y: 285, c: '#b07fd4', phase: 0.3, layer: 5 },
    { id: 'butterfly2', kind: 'butterfly', x: 160, y: 330, c: '#f2b33d', phase: 2.4, layer: 5, deco: true },
    { id: 'chickens', kind: 'chickenGroup', x: 140, y: 495, n: 3, layer: 6 },
    { id: 'petani', kind: 'person', x: 195, y: 495, pose: 'tool', c: '#3fa34d', c2: '#4a4238', hat: '#c9a86a', skin: '#a96f42', layer: 6 },
    { id: 'ibuGarden', kind: 'person', x: 320, y: 505, pose: 'stand', c: '#2e7d6b', c2: '#5a4a7a', skirt: true, scarf: '#f2b33d', skin: '#e0a878', layer: 6 },
    { id: 'bucketGarden', kind: 'bucket', x: 348, y: 510, c: '#3f7fbf', layer: 6, deco: true },
    { id: 'childGarden', kind: 'person', x: 465, y: 512, pose: 'child', c: '#e2543e', c2: '#37474f', skin: '#f2c79b', layer: 6 },
    { id: 'basketGarden', kind: 'basket', x: 490, y: 515, c: '#f28c28', layer: 6 },
    { id: 'potYellow', kind: 'potFlower', x: 565, y: 505, c: '#f2d13d', layer: 6 },
    { id: 'potDeco', kind: 'potFlower', x: 60, y: 515, s: 0.9, c: '#b07fd4', layer: 6, deco: true },
    { id: 'sackDeco', kind: 'sack', x: 410, y: 515, layer: 6, deco: true },
  ],
  candidates: [
    { id: 'chickens', target: 'chickens', set: { n: 2 }, zone: { x: 174, y: 478 }, label: 'A chicken wandered off' },
    { id: 'potMid', target: 'potMid', set: { hide: true }, zone: { x: 340, y: 453 }, label: 'The middle flower pot is gone' },
    { id: 'chili', target: 'cropChili', set: { c2: '#7fb069' }, zone: { x: 445, y: 428 }, label: 'The chillies turned green' },
    { id: 'butterfly', target: 'butterfly1', set: { hide: true }, zone: { x: 555, y: 285, r: 34 }, label: 'A butterfly flew away' },
    { id: 'well', target: 'well1', set: { bucket: false }, zone: { x: 110, y: 385 }, label: 'The well bucket is missing' },
    { id: 'hutRoof', target: 'hut1', set: { c: '#9aa3ab' }, zone: { x: 465, y: 315 }, label: 'The hut roof turned to tin' },
    { id: 'crates', target: 'crateSacks', set: { n: 2 }, zone: { x: 250, y: 439 }, label: 'A crate of fertiliser is gone' },
    { id: 'banana', target: 'banana1', set: { x: 262 }, zone: { x: 236, y: 360, r: 34 }, label: 'The banana tree moved' },
    { id: 'potColor', target: 'potYellow', set: { c: '#7a4fa3' }, zone: { x: 565, y: 483 }, label: 'The flowers turned purple' },
    { id: 'fence', target: 'fence1', set: { n: 5 }, zone: { x: 405, y: 368 }, hit: { x: 402, y: 350, w: 44, h: 50 }, label: 'A fence section is missing' },
    { id: 'basket', target: 'basketGarden', set: { hide: true }, zone: { x: 490, y: 490 }, label: "The child's basket is gone" },
    { id: 'hutWindow', target: 'hut1', set: { lit: false }, zone: { x: 527, y: 361 }, label: 'The hut window went dark' },
  ],
});
