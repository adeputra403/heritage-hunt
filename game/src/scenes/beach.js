// scenes/beach.js — the beach at midday: striped umbrellas, a lifeguard
// tower, crabs, a surfboard and a coconut-ice stall.
window.HH = window.HH || {};

HH.scenes.push({
  id: 'beach',
  name: 'Beach',
  tier: 2,
  time: 75,
  diffCount: 10,
  seed: 67,
  backdrop(g, t) {
    HH.sky(g, 616, 524, '#7ec8f2', '#e3f6ff');
    HH.circle(g, 320, 66, 26, '#fff3b0', true);
    HH.cloud(g, HH.driftX(120, t, 7, 700) - 40, 60, 0.85, 'rgba(255,255,255,0.92)');
    HH.cloud(g, HH.driftX(480, t, 5, 700) - 40, 110, 0.65, 'rgba(255,255,255,0.85)');
    HH.rect(g, 0, 190, 616, 150, '#2e9ec4');
    HH.rect(g, 0, 190, 616, 6, '#6fd3e8');
    for (let r = 0; r < 4; r += 1) {
      for (let i = 0; i < 8; i += 1) {
        const wx = 40 + i * 76 + ((t * 22 + r * 26) % 38);
        const wy = 216 + r * 30;
        g.beginPath();
        g.arc(wx, wy, 14, Math.PI * 1.05, Math.PI * 1.95);
        g.strokeStyle = 'rgba(255,255,255,0.55)';
        g.lineWidth = 2.5;
        g.stroke();
      }
    }
    HH.poly(g, [[540, 340], [616, 250], [616, 340]], '#8a9a8e', true);
    HH.poly(g, [[570, 340], [616, 285], [616, 340]], '#77877c', true);
    HH.rect(g, 0, 340, 616, 184, '#f2dfae');
    HH.ellipse(g, 308, 344, 320, 12, 'rgba(255,255,255,0.65)');
    for (let i = 0; i < 30; i += 1) {
      HH.circle(g, (i * 83) % 600 + 8, 360 + ((i * 47) % 150), 2.2, 'rgba(190,160,100,0.5)');
    }
  },
  objects: [
    { id: 'boatBeach', kind: 'boat', x: 200, y: 262, s: 0.6, c: '#c93b2e', c2: '#f5ecd7', flag: '#3fa34d', phase: 1.6, layer: 1 },
    { id: 'boatBeachB', kind: 'boat', x: 420, y: 252, s: 0.5, c: '#3f7fbf', c2: '#f5ecd7', flag: '#f2b33d', phase: 3.1, layer: 1, deco: true },
    { id: 'coconut1', kind: 'coconutTree', x: 60, y: 425, n: 3, phase: 0.6, layer: 2 },
    { id: 'coconut2', kind: 'coconutTree', x: 585, y: 435, s: 0.9, n: 3, phase: 2.2, layer: 2, deco: true },
    { id: 'tower1', kind: 'tower', x: 560, y: 440, flag: '#c93b2e', lit: true, phase: 1.0, layer: 3 },
    { id: 'stallBeach', kind: 'stall', x: 105, y: 475, s: 0.82, c: '#2e7d6b', c2: '#f5ecd7', n: 5, goods: ['#7fb069', '#f7f1de', '#f2b33d'], layer: 3 },
    { id: 'signIce', kind: 'sign', x: 105, y: 470, text: 'COCONUT ICE', w: 138, ts: 15, layer: 4 },
    { id: 'umbrellaA', kind: 'umbrella', x: 215, y: 475, c: '#3f7fbf', c2: '#f5ecd7', n: 6, phase: 0.4, layer: 4 },
    { id: 'umbrellaMid', kind: 'umbrella', x: 310, y: 475, c: '#c93b2e', c2: '#f5ecd7', n: 6, phase: 1.8, layer: 4 },
    { id: 'umbrellaC', kind: 'umbrella', x: 455, y: 470, c: '#2e7d6b', c2: '#f5ecd7', n: 6, phase: 3.0, layer: 4, deco: true },
    { id: 'mat1', kind: 'mat', x: 262, y: 508, w: 130, c: '#b07fd4', c2: '#f5ecd7', layer: 5 },
    { id: 'ibuBeach', kind: 'person', x: 262, y: 500, pose: 'sit', c: '#e8913a', c2: '#5a4a7a', scarf: '#f2b33d', skin: '#e0a878', layer: 6 },
    { id: 'crabs', kind: 'crabGroup', x: 135, y: 500, n: 2, layer: 6 },
    { id: 'sandals1', kind: 'sandals', x: 240, y: 518, n: 2, layer: 6 },
    { id: 'childBeach', kind: 'person', x: 330, y: 512, pose: 'child', c: '#3fa34d', c2: '#c93b2e', skin: '#f2c79b', layer: 6 },
    { id: 'bucketBeach', kind: 'bucket', x: 345, y: 512, c: '#f2b33d', layer: 6 },
    { id: 'ball1', kind: 'ball', x: 415, y: 498, layer: 6 },
    { id: 'bapakBeach', kind: 'person', x: 478, y: 500, pose: 'stand', c: '#3f7fbf', c2: '#37474f', skin: '#c98a5a', layer: 6 },
    { id: 'surfboard1', kind: 'surfboard', x: 522, y: 485, c: '#f2b33d', c2: '#c93b2e', layer: 6 },
    { id: 'starfish1', kind: 'starfish', x: 505, y: 518, layer: 6 },
    { id: 'penjualBeach', kind: 'person', x: 150, y: 500, pose: 'stand', c: '#2e7d6b', c2: '#4a4238', skin: '#a96f42', layer: 6 },
    { id: 'gullBeach', kind: 'gull', x: 300, y: 150, fly: true, phase: 1.2, layer: 2, deco: true },
  ],
  candidates: [
    { id: 'umbrellaMid', target: 'umbrellaMid', set: { c: '#3f7fbf' }, zone: { x: 310, y: 393 }, hit: { x: 258, y: 339, w: 104, h: 60 }, label: 'The middle umbrella turned blue' },
    { id: 'crabs', target: 'crabs', set: { n: 1 }, zone: { x: 159, y: 490 }, label: 'A crab scuttled away' },
    { id: 'ball', target: 'ball1', set: { hide: true }, zone: { x: 415, y: 483 }, label: 'The beach ball is gone' },
    { id: 'coconuts', target: 'coconut1', set: { n: 2 }, zone: { x: 82, y: 322 }, label: 'A coconut fell from the tree' },
    { id: 'surfboard', target: 'surfboard1', set: { c: '#7a4fa3' }, zone: { x: 522, y: 430 }, label: 'The surfboard turned purple' },
    { id: 'boat', target: 'boatBeach', set: { hide: true }, zone: { x: 200, y: 222 }, label: 'A boat sailed away' },
    { id: 'bucket', target: 'bucketBeach', set: { hide: true }, zone: { x: 345, y: 490 }, label: "The child's bucket is gone" },
    { id: 'towerFlag', target: 'tower1', set: { flag: '#f2b33d' }, zone: { x: 572, y: 293 }, label: 'The tower flag turned yellow' },
    { id: 'sandals', target: 'sandals1', set: { n: 1 }, zone: { x: 250, y: 492 }, label: 'A sandal is missing' },
    { id: 'starfish', target: 'starfish1', set: { x: 460 }, zone: { x: 485, y: 493, r: 34 }, label: 'The starfish moved' },
    { id: 'sign', target: 'signIce', set: { text: 'CANE ICE' }, zone: { x: 105, y: 398 }, label: 'The stall now sells cane ice' },
    { id: 'umbrellaA', target: 'umbrellaA', set: { n: 5 }, zone: { x: 215, y: 393 }, hit: { x: 163, y: 339, w: 104, h: 60 }, label: 'The blue umbrella lost a stripe' },
  ],
});
