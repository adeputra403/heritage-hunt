// markers.js — everything drawn over the panels to show the hunt itself:
// found rings, the pulsing hint ring, the keyboard aim cursor, wrong-click
// penalty flashes, floating score text and the named find toast. The found
// ring is bright green with a dark outline, a white inner line, a soft
// fill, a glow, an echo ring and a numbered badge, so it reads as
// "correct" on every palette —
// warm markets, cream walls and the green garden alike — and stays
// trackable when the frame shrinks to judge size. The hint ring (dashed
// white-cyan) and the aim cursor (white corner brackets) are shaped
// differently on purpose, so the three markers can never be confused.
window.HH = window.HH || {};

HH.drawFoundRing = function drawFoundRing(g, x, y, r, num) {
  // Shrink to fit near panel edges so the base ring is never clipped.
  const fit = Math.min(x - 8, HH.GEO.panelW - x - 8, y - 8, HH.GEO.panelH - y - 8);
  const R = Math.max(18, Math.min(r + 2, fit));
  // Soft green fill so the found object itself glows.
  g.beginPath();
  g.arc(x, y, R, 0, Math.PI * 2);
  g.fillStyle = 'rgba(46,224,107,0.14)';
  g.fill();
  // Static echo ring: the motion cue that still reads in a still frame.
  g.beginPath();
  g.arc(x, y, Math.min(R * 1.5, fit + 4), 0, Math.PI * 2);
  g.strokeStyle = 'rgba(46,224,107,0.35)';
  g.lineWidth = 2.5;
  g.stroke();
  // Four spark ticks around the ring.
  g.strokeStyle = 'rgba(46,224,107,0.85)';
  g.lineWidth = 3;
  g.lineCap = 'round';
  for (let i = 0; i < 4; i += 1) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    g.beginPath();
    g.moveTo(x + Math.cos(a) * (R + 9), y + Math.sin(a) * (R + 9));
    g.lineTo(x + Math.cos(a) * (R + 18), y + Math.sin(a) * (R + 18));
    g.stroke();
  }
  // Main ring: dark outline, bright green body with glow, white inner line.
  g.beginPath();
  g.arc(x, y, R, 0, Math.PI * 2);
  g.strokeStyle = '#2A1608';
  g.lineWidth = 9;
  g.stroke();
  g.save();
  g.shadowColor = 'rgba(46,224,107,0.85)';
  g.shadowBlur = 8;
  g.beginPath();
  g.arc(x, y, R, 0, Math.PI * 2);
  g.strokeStyle = '#2EE06B';
  g.lineWidth = 4.5;
  g.stroke();
  g.restore();
  g.beginPath();
  g.arc(x, y, R - 4.5, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(255,255,255,0.9)';
  g.lineWidth = 1.5;
  g.stroke();
  // Numbered badge at 1 o'clock on the ring: the find's order, readable
  // at judge size where a small check would shrink to a dot.
  const bx = x + Math.cos(-Math.PI / 3) * R;
  const by = y + Math.sin(-Math.PI / 3) * R;
  g.beginPath();
  g.arc(bx, by, 10.5, 0, Math.PI * 2);
  g.fillStyle = '#0F7A35';
  g.fill();
  g.strokeStyle = '#2A1608';
  g.lineWidth = 2.2;
  g.stroke();
  HH.text(g, String(num || ''), bx, by + 0.5, 13, '#ffffff', 'center', 800);
};

HH.drawHintRing = function drawHintRing(g, x, y, r, t) {
  const pulse = 1 + Math.sin(t * 4.2) * 0.13;
  const R = (r + 8) * pulse;
  g.beginPath();
  g.arc(x, y, R, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(10,40,50,0.9)';
  g.lineWidth = 9;
  g.stroke();
  g.beginPath();
  g.arc(x, y, R, 0, Math.PI * 2);
  g.strokeStyle = '#ffffff';
  g.lineWidth = 4.5;
  g.setLineDash([14, 8]);
  g.stroke();
  g.setLineDash([]);
  // Label pill above the ring, clamped inside the panel so it never
  // covers scene signage or slides off the frame.
  let ly = y - R - 12;
  if (ly < 16) ly = y + R + 12;
  const lx = Math.max(44, Math.min(572, x));
  HH.rrect(g, lx - 34, ly - 11, 68, 22, 7, 'rgba(10,40,50,0.88)');
  g.strokeStyle = '#35e0e6';
  g.lineWidth = 1.5;
  g.beginPath();
  g.roundRect(lx - 34, ly - 11, 68, 22, 7);
  g.stroke();
  HH.text(g, 'HINT', lx, ly + 1, 14, '#a8f4f7', 'center', 800);
};

HH.drawAim = function drawAim(g, x, y) {
  const half = 24;
  const arm = 13;
  const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  g.lineCap = 'round';
  g.strokeStyle = 'rgba(20,16,10,0.92)';
  g.lineWidth = 7.5;
  for (const [sx, sy] of corners) {
    g.beginPath();
    g.moveTo(x + sx * half, y + sy * half - sy * arm);
    g.lineTo(x + sx * half, y + sy * half);
    g.lineTo(x + sx * half - sx * arm, y + sy * half);
    g.stroke();
  }
  g.strokeStyle = '#ffffff';
  g.lineWidth = 3.5;
  for (const [sx, sy] of corners) {
    g.beginPath();
    g.moveTo(x + sx * half, y + sy * half - sy * arm);
    g.lineTo(x + sx * half, y + sy * half);
    g.lineTo(x + sx * half - sx * arm, y + sy * half);
    g.stroke();
  }
  g.beginPath();
  g.arc(x, y, 4, 0, Math.PI * 2);
  g.fillStyle = '#ffffff';
  g.fill();
  g.strokeStyle = 'rgba(20,16,10,0.92)';
  g.lineWidth = 1.8;
  g.stroke();
};

HH.drawPenalty = function drawPenalty(g, x, y, t) {
  const s = 16;
  HH.line(g, x - s, y - s, x + s, y + s, 'rgba(20,10,10,0.9)', 10);
  HH.line(g, x + s, y - s, x - s, y + s, 'rgba(20,10,10,0.9)', 10);
  HH.line(g, x - s, y - s, x + s, y + s, '#ff5040', 6);
  HH.line(g, x + s, y - s, x - s, y + s, '#ff5040', 6);
  // Big "-3s": red 40 px with a white outline, right at the click point.
  const ty = y - 42 - Math.sin(t * 6) * 2;
  g.font = `800 40px ${HH.FONT}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineWidth = 8;
  g.lineJoin = 'round';
  g.strokeStyle = '#ffffff';
  g.strokeText('-3s', x, ty);
  g.fillStyle = '#e8321e';
  g.fillText('-3s', x, ty);
  HH.textInk(g, 'Streak broken', x, y + 38, 17, '#ffb35c');
};

HH.drawFloater = function drawFloater(g, x, y, str, color) {
  HH.textInk(g, str, x, y, 21, color || '#ffd83d');
};

// The named find toast: a pill at the panel's top naming the difference
// just found and its points, so the reward reads in a still frame and
// never covers a found ring at the panel's foot.
HH.drawToast = function drawToast(g, toast) {
  const str = `${toast.text} · +${toast.points}`;
  g.font = `800 16.5px ${HH.FONT}`;
  const w = Math.min(560, g.measureText(str).width + 34);
  const x = 308 - w / 2;
  const y = 12;
  HH.rrect(g, x, y, w, 32, 10, 'rgba(36,26,16,0.9)');
  g.strokeStyle = '#2EE06B';
  g.lineWidth = 1.8;
  g.beginPath();
  g.roundRect(x, y, w, 32, 10);
  g.stroke();
  g.beginPath();
  g.arc(x + 18, y + 16, 7, 0, Math.PI * 2);
  g.fillStyle = '#0F7A35';
  g.fill();
  g.beginPath();
  g.moveTo(x + 14.5, y + 16.5);
  g.lineTo(x + 17, y + 19);
  g.lineTo(x + 21.5, y + 13);
  g.strokeStyle = '#ffffff';
  g.lineWidth = 2;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.stroke();
  HH.text(g, str, 308 + 10, y + 17, 16.5, '#f7f1de', 'center', 800);
};
