// scenes/library.js — the old library: tall wooden shelves, green reading
// lamps, a globe, an hourglass and dust drifting in the window light.
window.HH = window.HH || {};

HH.scenes.push({
  id: 'library',
  name: 'Library',
  tier: 3,
  time: 60,
  diffCount: 12,
  seed: 71,
  backdrop(g, t) {
    HH.rect(g, 0, 0, 616, 524, '#e8dcc0');
    HH.rect(g, 0, 0, 616, 60, '#d8c9a8');
    for (let i = 0; i < 8; i += 1) HH.line(g, i * 80, 60, i * 80, 460, 'rgba(150,125,90,0.35)', 2);
    HH.rect(g, 0, 460, 616, 64, '#8a6238');
    for (let i = 0; i < 10; i += 1) HH.line(g, i * 64, 460, i * 64, 524, 'rgba(90,64,36,0.5)', 2);
    HH.ellipse(g, 308, 500, 170, 16, 'rgba(140,59,46,0.4)');
    for (let i = 0; i < 14; i += 1) {
      const dx = 360 + ((i * 37 + t * 6) % 120);
      const dy = 120 + ((i * 53 + t * 4) % 180);
      HH.circle(g, dx, dy, 1.8, 'rgba(255,240,200,0.55)');
    }
  },
  objects: [
    { id: 'signLibrary', kind: 'sign', x: 120, y: 205, text: 'READING ROOM', w: 150, ts: 14, layer: 2 },
    { id: 'clockLibrary', kind: 'clock', x: 225, y: 140, hour: 15, min: 0, s: 0.95, layer: 2 },
    { id: 'windowLibrary', kind: 'archWindow', x: 405, y: 255, lit: 2, layer: 2 },
    { id: 'shelfL', kind: 'bookshelf', x: 110, y: 345, w: 150, rows: 3, seed: 3, layer: 2 },
    { id: 'shelfMid', kind: 'bookshelf', x: 308, y: 345, w: 150, rows: 3, seed: 7, specialRow: 1, specialIdx: 3, bookC: '#c93b2e', layer: 2 },
    { id: 'shelfR', kind: 'bookshelf', x: 505, y: 345, w: 150, rows: 3, seed: 9, layer: 2 },
    { id: 'ladder1', kind: 'ladder', x: 95, y: 445, layer: 3 },
    { id: 'tableLibrary', kind: 'table', x: 308, y: 445, w: 350, layer: 3 },
    { id: 'bookStack1', kind: 'bookStack', x: 215, y: 392, n: 3, layer: 4 },
    { id: 'lampMid', kind: 'readLamp', x: 300, y: 392, lit: true, layer: 4 },
    { id: 'lampDeco', kind: 'readLamp', x: 185, y: 392, lit: true, layer: 4, deco: true },
    { id: 'globe1', kind: 'globe', x: 430, y: 392, layer: 4 },
    { id: 'hourglass1', kind: 'hourglass', x: 490, y: 392, layer: 4 },
    { id: 'chairs1', kind: 'chairRow', x: 308, y: 505, n: 4, layer: 5 },
    { id: 'librarian', kind: 'person', x: 150, y: 505, pose: 'carry', c: '#5a4a7a', c2: '#37474f', c3: '#a63d2f', scarf: '#c9a86a', skin: '#e0a878', layer: 6 },
    { id: 'childLibrary', kind: 'person', x: 260, y: 510, pose: 'read', c: '#3fa34d', c2: '#37474f', c3: '#2e6f8e', skin: '#f2c79b', layer: 6 },
    { id: 'bapakLibrary', kind: 'person', x: 420, y: 505, pose: 'stand', c: '#8c5a2e', c2: '#4a4238', glasses: true, skin: '#c98a5a', layer: 6 },
    { id: 'catLibrary', kind: 'cat', x: 480, y: 510, c: '#37474f', layer: 6 },
    { id: 'plantLibrary', kind: 'plantBig', x: 565, y: 505, layer: 6 },
    { id: 'ibuLibrary', kind: 'person', x: 540, y: 500, pose: 'stand', c: '#b4653a', c2: '#5a4a7a', skirt: true, skin: '#a96f42', layer: 6 },
  ],
  candidates: [
    { id: 'clock', target: 'clockLibrary', set: { hour: 18 }, zone: { x: 225, y: 140 }, label: 'The library clock jumped three hours' },
    { id: 'lamp', target: 'lampMid', set: { lit: false }, zone: { x: 300, y: 362 }, label: 'The middle reading lamp went out' },
    { id: 'books', target: 'bookStack1', set: { n: 2 }, zone: { x: 215, y: 365 }, label: 'A book is missing from the stack' },
    { id: 'globe', target: 'globe1', set: { x: 382 }, zone: { x: 406, y: 364, r: 34 }, label: 'The globe moved' },
    { id: 'bookColor', target: 'shelfMid', set: { bookC: '#3f7fbf' }, zone: { x: 288, y: 283 }, label: 'A red book turned blue' },
    { id: 'cat', target: 'catLibrary', set: { hide: true }, zone: { x: 480, y: 488 }, label: 'The library cat slipped away' },
    { id: 'chairs', target: 'chairs1', set: { n: 3 }, zone: { x: 386, y: 473 }, label: 'A reading chair is missing' },
    { id: 'sign', target: 'signLibrary', set: { text: 'CHILDREN' }, zone: { x: 120, y: 133 }, label: 'The sign now says CHILDREN' },
    { id: 'hourglass', target: 'hourglass1', set: { hide: true }, zone: { x: 490, y: 376 }, label: 'The hourglass is gone' },
    { id: 'plant', target: 'plantLibrary', set: { hide: true }, zone: { x: 565, y: 475 }, label: 'The big plant is missing' },
    { id: 'ladder', target: 'ladder1', set: { x: 150 }, zone: { x: 122, y: 390, r: 34 }, label: 'The shelf ladder moved' },
    { id: 'window', target: 'windowLibrary', set: { lit: 1 }, zone: { x: 405, y: 205 }, label: 'Half the arch window went dark' },
  ],
});
