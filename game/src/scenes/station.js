// scenes/station.js — the old railway station at dusk: a red train at the
// platform, an antique station clock, a departures board and a flagman.
window.HH = window.HH || {};

HH.scenes.push({
  id: 'station',
  name: 'Station',
  tier: 2,
  time: 75,
  diffCount: 10,
  seed: 41,
  backdrop(g, t) {
    HH.sky(g, 616, 524, '#f2a65a', '#ffe3b3');
    HH.circle(g, 70, 84, 22, '#ffdf8a', true);
    HH.cloud(g, HH.driftX(240, t, 6, 700) - 40, 52, 0.8, 'rgba(255,246,230,0.9)');
    HH.cloud(g, HH.driftX(500, t, 9, 700) - 40, 100, 0.6, 'rgba(255,246,230,0.8)');
    HH.cloud(g, 120, 132, 1.15, 'rgba(255,240,214,0.75)');
    HH.cloud(g, 548, 152, 0.45, 'rgba(255,246,230,0.85)');
    // Bunting strung over the platform.
    g.beginPath();
    g.moveTo(8, 24);
    g.quadraticCurveTo(308, 58, 608, 24);
    g.strokeStyle = 'rgba(74,50,32,0.8)';
    g.lineWidth = 2;
    g.stroke();
    const bunt = ['#c93b2e', '#f2b33d', '#3fa34d', '#3f7fbf'];
    for (let i = 0; i < 20; i += 1) {
      const u = (i + 0.5) / 20;
      const bx = 8 + u * 600;
      const by = 24 + Math.sin(u * Math.PI) * 22 + Math.sin(t * 2 + i * 1.3) * 1.6;
      HH.tri(g, bx - 8, by, bx + 8, by, bx, by + 16, bunt[i % 4], true);
    }
    // A small flock crossing the dusk sky.
    const flockX = 478 + Math.sin(t * 0.3) * 16;
    const flock = [[0, 0], [27, -11], [54, 2], [19, 13], [45, 15]];
    for (let i = 0; i < flock.length; i += 1) {
      const bx = flockX + flock[i][0];
      const by = 82 + flock[i][1] + Math.sin(t * 1.8 + i * 2.1) * 2.5;
      const wing = Math.sin(t * 6 + i * 1.7) * 3.5;
      HH.line(g, bx - 8, by + wing, bx, by, '#4a3220', 2.4);
      HH.line(g, bx, by, bx + 8, by + wing, '#4a3220', 2.4);
    }
    // Telegraph pole and wires beside the station house.
    HH.line(g, 150, 210, 150, 402, '#6b4a2a', 6);
    HH.line(g, 132, 222, 168, 222, '#6b4a2a', 4);
    HH.line(g, 136, 236, 164, 236, '#6b4a2a', 4);
    g.beginPath();
    g.moveTo(132, 222);
    g.quadraticCurveTo(64, 240, 0, 232);
    g.moveTo(168, 222);
    g.quadraticCurveTo(196, 228, 210, 218);
    g.moveTo(136, 236);
    g.quadraticCurveTo(70, 254, 0, 246);
    g.strokeStyle = 'rgba(50,40,30,0.75)';
    g.lineWidth = 1.8;
    g.stroke();
    HH.box(g, 180, 190, 256, 212, '#e8dcc0');
    HH.poly(g, [[168, 192], [448, 192], [420, 158], [196, 158]], '#8c4a34', true);
    // Chimney with drifting smoke puffs.
    HH.box(g, 398, 128, 18, 32, '#8c4a34');
    HH.box(g, 395, 124, 24, 7, '#6e3826');
    for (let k = 0; k < 3; k += 1) {
      const ph = (t * 0.32 + k / 3) % 1;
      g.beginPath();
      g.arc(407 + ph * 18 + Math.sin(t * 2 + k * 2) * 2, 120 - ph * 46, 6 + ph * 10, 0, Math.PI * 2);
      g.fillStyle = `rgba(250,244,230,${(0.5 * (1 - ph)).toFixed(3)})`;
      g.fill();
    }
    HH.box(g, 258, 158, 100, 30, '#8a6238');
    HH.box(g, 263, 162, 90, 22, '#f5ecd7');
    HH.text(g, 'STATION', 308, 173, 15, '#4a3220', 'center', 800, HH.SERIF);
    HH.box(g, 200, 280, 34, 44, '#ffd76e');
    HH.box(g, 382, 280, 34, 44, '#7d8b93');
    HH.box(g, 288, 330, 40, 72, '#6b4a2a');
    HH.box(g, 180, 402, 256, 8, '#c9a86a');
    HH.box(g, 20, 240, 120, 162, '#dfc4a0');
    HH.poly(g, [[14, 242], [146, 242], [128, 218], [32, 218]], '#a65a3a', true);
    HH.box(g, 44, 282, 28, 36, '#ffd76e');
    HH.box(g, 88, 282, 28, 36, '#7d8b93');
    HH.box(g, 470, 250, 126, 152, '#dcc7a4');
    HH.poly(g, [[464, 252], [602, 252], [584, 228], [482, 228]], '#8c4a34', true);
    HH.box(g, 500, 292, 28, 36, '#7d8b93');
    HH.box(g, 544, 292, 28, 36, '#ffd76e');
    HH.rect(g, 0, 402, 616, 88, '#b8ab90');
    for (let i = 0; i < 8; i += 1) HH.line(g, i * 80, 402, i * 80, 490, 'rgba(90,80,60,0.4)', 2);
    HH.line(g, 0, 446, 616, 446, 'rgba(90,80,60,0.4)', 2);
    HH.rect(g, 0, 490, 616, 34, '#5a5044');
    HH.line(g, 0, 498, 616, 498, '#c8ccd0', 3.5);
    HH.line(g, 0, 514, 616, 514, '#c8ccd0', 3.5);
    for (let i = 0; i < 16; i += 1) HH.box(g, 12 + i * 40, 494, 22, 22, '#4a4238');
  },
  objects: [
    { id: 'clockStation', kind: 'clock', x: 308, y: 245, hour: 7, min: 10, s: 1.15, layer: 2 },
    { id: 'train1', kind: 'trainCar', x: 330, y: 435, c: '#b8433a', lit: 4, door: 'open', text: '2', layer: 3 },
    { id: 'train2', kind: 'trainCar', x: 560, y: 435, s: 0.92, c: '#8c5a2e', lit: 2, door: 'closed', text: '1', layer: 3 },
    { id: 'lampPost', kind: 'lampPost', x: 60, y: 460, layer: 4 },
    { id: 'bench1', kind: 'bench', x: 110, y: 465, layer: 4 },
    { id: 'bench2', kind: 'bench', x: 520, y: 470, layer: 4, deco: true },
    { id: 'board1', kind: 'board', x: 470, y: 435, text: '09.15', title: 'DEPARTURES', layer: 4 },
    { id: 'gullA', kind: 'gull', x: 180, y: 150, fly: true, phase: 0.6, layer: 2 },
    { id: 'gullB', kind: 'gull', x: 245, y: 118, fly: true, phase: 2.9, layer: 2, deco: true },
    { id: 'suitcase1', kind: 'suitcase', x: 165, y: 505, c: '#c93b2e', layer: 6 },
    { id: 'passenger', kind: 'person', x: 200, y: 500, pose: 'stand', c: '#3f7fbf', c2: '#37474f', hat: '#37474f', skin: '#e0a878', layer: 6 },
    { id: 'ibuStation', kind: 'person', x: 295, y: 505, pose: 'stand', c: '#b07fd4', c2: '#5a4a7a', skirt: true, scarf: '#e8a33d', skin: '#f2c79b', layer: 6 },
    { id: 'childStation', kind: 'person', x: 328, y: 510, pose: 'child', c: '#f2b33d', c2: '#c93b2e', skin: '#f2c79b', layer: 6 },
    { id: 'asongan', kind: 'person', x: 385, y: 500, pose: 'carry', c: '#3fa34d', c2: '#4a4238', c3: '#e8913a', skin: '#a96f42', layer: 6 },
    { id: 'cartBaggage', kind: 'cart', x: 430, y: 505, c: '#d9c9a3', c2: '#b8a67e', layer: 6 },
    { id: 'masinis', kind: 'person', x: 480, y: 492, pose: 'stand', c: '#37474f', c2: '#263238', hat: '#263238', skin: '#c98a5a', layer: 6 },
    { id: 'flagman', kind: 'person', x: 545, y: 492, pose: 'flag', c: '#e8a33d', c2: '#37474f', c3: '#3fa34d', skin: '#e0a878', phase: 0.8, layer: 6 },
    { id: 'suitcaseDeco', kind: 'suitcase', x: 240, y: 515, s: 0.85, c: '#3f7fbf', layer: 6, deco: true },
    { id: 'crateStation', kind: 'crate', x: 90, y: 515, c: '#7fb069', layer: 6, deco: true },
  ],
  candidates: [
    { id: 'clock', target: 'clockStation', set: { hour: 10 }, zone: { x: 308, y: 245 }, label: 'The station clock jumped three hours' },
    { id: 'suitcase', target: 'suitcase1', set: { hide: true }, zone: { x: 165, y: 488 }, label: 'The red suitcase is gone' },
    { id: 'windows', target: 'train1', set: { lit: 3 }, zone: { x: 265, y: 375 }, label: 'A carriage window went dark' },
    { id: 'bench', target: 'bench1', set: { hide: true }, zone: { x: 110, y: 435 }, label: 'A platform bench is missing' },
    { id: 'board', target: 'board1', set: { text: '09.45' }, zone: { x: 470, y: 338 }, label: 'The departure time changed' },
    { id: 'flag', target: 'flagman', set: { c3: '#c93b2e' }, zone: { x: 578, y: 412 }, label: "The flagman's flag turned red" },
    { id: 'cart', target: 'cartBaggage', set: { x: 385 }, zone: { x: 407, y: 473, r: 34 }, label: 'The baggage cart moved' },
    { id: 'birds', target: 'gullA', set: { hide: true }, zone: { x: 180, y: 150, r: 34 }, label: 'A bird flew off' },
    { id: 'door', target: 'train1', set: { door: 'closed' }, zone: { x: 404, y: 391 }, label: 'The carriage door closed' },
    { id: 'lampPost', target: 'lampPost', set: { hide: true }, zone: { x: 60, y: 372 }, label: 'The platform lamp is missing' },
    { id: 'hat', target: 'masinis', set: { hat: null }, zone: { x: 480, y: 410 }, label: "The driver's cap is gone" },
    { id: 'stripe', target: 'train1', set: { stripe: '#f7f1de' }, zone: { x: 330, y: 409 }, hit: { x: 235, y: 400, w: 190, h: 20 }, label: 'The carriage stripe turned white' },
  ],
});
