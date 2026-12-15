// markers.js — everything drawn over the panels to show the hunt itself:
// found rings, the pulsing hint ring, the keyboard aim cursor, wrong-click
// penalty flashes and floating score text. Rings are thick and double-
// outlined so they stay trackable when the frame shrinks to judge size.
window.HH = window.HH || {};

HH.drawFoundRing = function drawFoundRing(g, x, y, r) {
  g.beginPath();
  g.arc(x, y, r + 5, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(24,20,12,0.9)';
  g.lineWidth = 9;
  g.stroke();
  g.beginPath();
  g.arc(x, y, r + 5, 0, Math.PI * 2);
  g.strokeStyle = '#ffd83d';
  g.lineWidth = 5;
  g.stroke();
  g.beginPath();
  g.arc(x, y, r - 3, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(255,216,61,0.35)';
  g.lineWidth = 2;
  g.stroke();
};

HH.drawHintRing = function drawHintRing(g, x, y, r, t) {
  const pulse = 1 + Math.sin(t * 4.2) * 0.13;
  g.beginPath();
  g.arc(x, y, (r + 8) * pulse, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(10,40,50,0.9)';
  g.lineWidth = 9;
  g.stroke();
  g.beginPath();
  g.arc(x, y, (r + 8) * pulse, 0, Math.PI * 2);
  g.strokeStyle = '#35e0e6';
  g.lineWidth = 5;
  g.setLineDash([12, 7]);
  g.stroke();
  g.setLineDash([]);
  HH.textInk(g, 'HINT', x, y - (r + 20) * pulse, 15, '#a8f4f7');
};

HH.drawAim = function drawAim(g, x, y) {
  const half = 21;
  const arm = 11;
  g.strokeStyle = 'rgba(20,16,10,0.9)';
  g.lineWidth = 6;
  g.lineCap = 'round';
  const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  for (const [sx, sy] of corners) {
    g.beginPath();
    g.moveTo(x + sx * half, y + sy * half - sy * arm);
    g.lineTo(x + sx * half, y + sy * half);
    g.lineTo(x + sx * half - sx * arm, y + sy * half);
    g.stroke();
  }
  g.strokeStyle = '#ffffff';
  g.lineWidth = 3;
  for (const [sx, sy] of corners) {
    g.beginPath();
    g.moveTo(x + sx * half, y + sy * half - sy * arm);
    g.lineTo(x + sx * half, y + sy * half);
    g.lineTo(x + sx * half - sx * arm, y + sy * half);
    g.stroke();
  }
  HH.circle(g, x, y, 3, '#ffffff', true);
};

HH.drawPenalty = function drawPenalty(g, x, y, t) {
  const s = 13;
  HH.line(g, x - s, y - s, x + s, y + s, 'rgba(20,10,10,0.9)', 8);
  HH.line(g, x + s, y - s, x - s, y + s, 'rgba(20,10,10,0.9)', 8);
  HH.line(g, x - s, y - s, x + s, y + s, '#ff5040', 5);
  HH.line(g, x + s, y - s, x - s, y + s, '#ff5040', 5);
  HH.textInk(g, '-3s', x, y - 30 - Math.sin(t * 6) * 2, 22, '#ff8a7a');
};

HH.drawFloater = function drawFloater(g, x, y, str, color) {
  HH.textInk(g, str, x, y, 21, color || '#ffd83d');
};
