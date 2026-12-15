// draw.js — frame geometry and the small canvas primitives every painter
// shares: shapes with a consistent ink outline, bold readable text, and
// soft ground shadows so objects sit in the scene instead of floating.
window.HH = window.HH || {};
HH.scenes = HH.scenes || [];

HH.GEO = {
  W: 1280,
  H: 720,
  hudH: 66,
  panelY: 76,
  panelH: 524,
  panelW: 616,
  leftX: 14,
  rightX: 650,
  stripY: 610,
  stripH: 104,
};

HH.INK = 'rgba(32,38,44,0.88)';
HH.FONT = '"Trebuchet MS", Verdana, "DejaVu Sans", sans-serif';
HH.SERIF = 'Georgia, "DejaVu Serif", serif';

HH.rect = function rect(g, x, y, w, h, fill) {
  g.fillStyle = fill;
  g.fillRect(x, y, w, h);
};

HH.rrect = function rrect(g, x, y, w, h, r, fill) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fillStyle = fill;
  g.fill();
};

HH.box = function box(g, x, y, w, h, fill, lineWidth) {
  g.fillStyle = fill;
  g.fillRect(x, y, w, h);
  g.strokeStyle = HH.INK;
  g.lineWidth = lineWidth || 2;
  g.strokeRect(x, y, w, h);
};

HH.circle = function circle(g, x, y, r, fill, stroke) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
  if (stroke) {
    g.strokeStyle = HH.INK;
    g.lineWidth = 2;
    g.stroke();
  }
};

HH.ellipse = function ellipse(g, x, y, rx, ry, fill, stroke) {
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
  if (stroke) {
    g.strokeStyle = HH.INK;
    g.lineWidth = 2;
    g.stroke();
  }
};

HH.tri = function tri(g, x1, y1, x2, y2, x3, y3, fill, stroke) {
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.lineTo(x3, y3);
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  if (stroke) {
    g.strokeStyle = HH.INK;
    g.lineWidth = 2;
    g.stroke();
  }
};

HH.poly = function poly(g, points, fill, stroke) {
  g.beginPath();
  g.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) g.lineTo(points[i][0], points[i][1]);
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  if (stroke) {
    g.strokeStyle = HH.INK;
    g.lineWidth = 2;
    g.stroke();
  }
};

HH.line = function line(g, x1, y1, x2, y2, color, width) {
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.strokeStyle = color;
  g.lineWidth = width || 2;
  g.lineCap = 'round';
  g.stroke();
};

HH.text = function text(g, str, x, y, size, color, align, weight, font) {
  g.font = `${weight || 700} ${size}px ${font || HH.FONT}`;
  g.textAlign = align || 'center';
  g.textBaseline = 'middle';
  g.fillStyle = color;
  g.fillText(str, x, y);
};

HH.textInk = function textInk(g, str, x, y, size, color, align) {
  g.font = `800 ${size}px ${HH.FONT}`;
  g.textAlign = align || 'center';
  g.textBaseline = 'middle';
  g.lineWidth = 4;
  g.strokeStyle = 'rgba(20,16,10,0.85)';
  g.strokeText(str, x, y);
  g.fillStyle = color;
  g.fillText(str, x, y);
};

HH.shadow = function shadow(g, x, y, rx) {
  g.beginPath();
  g.ellipse(x, y, rx, rx * 0.22, 0, 0, Math.PI * 2);
  g.fillStyle = 'rgba(30,22,12,0.20)';
  g.fill();
};

HH.sky = function sky(g, w, h, top, bottom) {
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
};

HH.cloud = function cloud(g, x, y, s, color) {
  g.fillStyle = color;
  g.beginPath();
  g.ellipse(x, y, 34 * s, 13 * s, 0, 0, Math.PI * 2);
  g.ellipse(x - 22 * s, y + 4 * s, 22 * s, 10 * s, 0, 0, Math.PI * 2);
  g.ellipse(x + 24 * s, y + 4 * s, 24 * s, 11 * s, 0, 0, Math.PI * 2);
  g.fill();
};

HH.driftX = function driftX(base, t, speed, span) {
  const moved = (base + t * speed) % span;
  return moved < 0 ? moved + span : moved;
};

// A batik kawung band: gold rings and dots on dark brown, drawn along a
// horizontal or vertical strip. The frame's margins carry it, so the
// Indonesian theme reads before a single scene object does.
HH.batikBand = function batikBand(g, x, y, w, h) {
  HH.rect(g, x, y, w, h, '#3a2413');
  const vertical = h > w;
  const len = vertical ? h : w;
  const mid = vertical ? x + w / 2 : y + h / 2;
  const r = Math.min(w, h) * 0.34;
  g.strokeStyle = 'rgba(232,201,138,0.9)';
  g.lineWidth = 1.4;
  for (let d = 9; d < len - 4; d += 17) {
    const cx = vertical ? mid : x + d;
    const cy = vertical ? y + d : mid;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.arc(cx, cy, 1.3, 0, Math.PI * 2);
    g.fillStyle = '#e8c98a';
    g.fill();
    const dx = vertical ? mid : x + d + 8.5;
    const dy = vertical ? y + d + 8.5 : mid;
    if (d + 8.5 < len - 4) {
      g.beginPath();
      g.arc(dx, dy, 1.1, 0, Math.PI * 2);
      g.fillStyle = 'rgba(201,168,106,0.75)';
      g.fill();
    }
  }
};

HH.drawBatikFrame = function drawBatikFrame(g) {
  const geo = HH.GEO;
  HH.batikBand(g, 0, geo.hudH, geo.W, 10);
  HH.batikBand(g, 0, geo.panelY + geo.panelH, geo.W, 10);
  HH.batikBand(g, 2, geo.panelY, 10, geo.panelH);
  HH.batikBand(g, 635, geo.panelY, 10, geo.panelH);
  HH.batikBand(g, geo.W - 12, geo.panelY, 10, geo.panelH);
};
