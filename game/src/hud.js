// hud.js — the frame around the panels: top HUD with the remaining counter,
// timer bar, streak and hints; the bottom strip of scene thumbnails that
// proves the game's volume; the scene map; and the hunt-end overlays.
// Every zone carries live state — no part of the frame sits empty.
window.HH = window.HH || {};

HH.streakMult = function streakMult(run) {
  return Math.min(5, 1 + Math.floor(Math.max(0, run - 1) / 3));
};

HH.drawPips = function drawPips(g, x, y, total, filled, r) {
  for (let i = 0; i < total; i += 1) {
    const px = x + i * (r * 2 + 5);
    g.beginPath();
    g.arc(px, y, r, 0, Math.PI * 2);
    if (i < filled) {
      g.fillStyle = '#ffd83d';
      g.fill();
      g.strokeStyle = 'rgba(24,20,12,0.9)';
      g.lineWidth = 2;
      g.stroke();
    } else {
      g.strokeStyle = 'rgba(245,236,215,0.75)';
      g.lineWidth = 2;
      g.stroke();
    }
  }
};

HH.drawHud = function drawHud(g, st) {
  const scene = HH.scenes[st.sceneIdx];
  const total = st.hunt.diffs.length;
  const left = total - st.found.size;
  HH.rect(g, 0, 0, HH.GEO.W, HH.GEO.hudH, '#241a10');
  HH.batikBand(g, 0, HH.GEO.hudH - 8, HH.GEO.W, 8);
  HH.text(g, 'HERITAGE HUNT', 18, 14, 15, '#c9a86a', 'left', 800);
  HH.text(g, scene.name, 18, 42, 25, '#f7f1de', 'left', 800);
  HH.text(g, `Scene ${st.sceneIdx + 1} of 8 · Hunt ${st.huntIdx + 1} of 3`, 300, 32, 16, '#e8dcc0', 'left', 700);

  HH.text(g, `Left: ${left} of ${total}`, 640, 14, 24, '#ffd83d', 'center', 800);
  HH.drawPips(g, 640 - (total * 15) / 2 + 5, 31, total, st.found.size, 5);
  const frac = Math.max(0, Math.min(1, st.timeLeft / scene.time));
  const urgent = st.timeLeft < 20;
  const barW = 430;
  const barX = 640 - barW / 2;
  HH.rrect(g, barX, 42, barW, 10, 5, 'rgba(245,236,215,0.22)');
  HH.rrect(g, barX, 42, barW * frac, 10, 5, urgent ? '#ff5040' : frac > 0.5 ? '#7fb069' : '#f2b33d');
  const blinkOff = urgent && Math.floor(st.t * 2.4 + 0.5) % 2 === 1;
  HH.text(g, `${Math.ceil(st.timeLeft)}s`, 640 + barW / 2 + 40, 43, 28, urgent ? (blinkOff ? '#7a2a20' : '#ff5040') : '#f7f1de', 'center', 800);

  HH.text(g, `Score ${st.totalScore + st.huntScore}`, 1006, 20, 21, '#f7f1de', 'center', 800);
  HH.text(g, `Streak ×${HH.streakMult(st.run)}`, 1006, 46, 18, '#ffb35c', 'center', 800);
  HH.rrect(g, 1118, 12, 148, 42, 9, st.hints > 0 ? '#2e7d6b' : '#4a4238');
  g.strokeStyle = '#c9a86a';
  g.lineWidth = 2;
  g.beginPath();
  g.roundRect(1118, 12, 148, 42, 9);
  g.stroke();
  HH.text(g, `Hint: ${st.hints} left`, 1192, 27, 17, '#f7f1de', 'center', 800);
  HH.text(g, 'press H', 1192, 45, 12, '#cfe8df', 'center', 700);
};

HH.drawStrip = function drawStrip(g, st, thumbs) {
  const y = HH.GEO.stripY;
  HH.rect(g, 0, y, HH.GEO.W, HH.GEO.stripH, '#241a10');
  HH.rect(g, 0, y, HH.GEO.W, 3, '#c9a86a');
  const tw = 122;
  const th = 64;
  const gap = 10;
  const startX = 16;
  for (let i = 0; i < 8; i += 1) {
    const tx = startX + i * (tw + gap);
    const ty = y + 8;
    g.drawImage(thumbs[i], tx, ty, tw, th);
    const done = st.progress[i].filter((v) => v > 0).length;
    const active = i === st.sceneIdx;
    g.strokeStyle = active ? '#ffd83d' : 'rgba(201,168,106,0.55)';
    g.lineWidth = active ? 3.5 : 1.5;
    g.strokeRect(tx, ty, tw, th);
    // Hunt progress dots live inside the thumbnail's top-left corner.
    HH.rrect(g, tx + 4, ty + 4, 46, 15, 6, 'rgba(36,26,16,0.78)');
    for (let h = 0; h < 3; h += 1) {
      const px = tx + 13 + h * 14;
      g.beginPath();
      g.arc(px, ty + 11.5, 4.2, 0, Math.PI * 2);
      if (st.progress[i][h] > 0) {
        g.fillStyle = '#ffd83d';
        g.fill();
      } else if (active && h === st.huntIdx) {
        g.strokeStyle = '#ffd83d';
        g.lineWidth = 1.8;
        g.stroke();
      } else {
        g.strokeStyle = 'rgba(245,236,215,0.65)';
        g.lineWidth = 1.4;
        g.stroke();
      }
    }
    if (done === 3) {
      HH.circle(g, tx + tw - 13, ty + 13, 10, '#0F7A35', true);
      HH.text(g, '✓', tx + tw - 13, ty + 13, 13, '#ffffff', 'center', 800);
    }
    // Scene name on a dark band so it reads over any thumbnail.
    HH.rect(g, tx, ty + th - 19, tw, 19, 'rgba(36,26,16,0.84)');
    HH.text(g, HH.scenes[i].name, tx + tw / 2, ty + th - 9.5, 12, '#f7f1de', 'center', 800);
  }
  // Gold volume pill: the entry's scale in one glance.
  HH.rrect(g, 1068, y + 10, 196, 50, 11, '#c9a86a');
  g.strokeStyle = '#8a6a34';
  g.lineWidth = 2;
  g.beginPath();
  g.roundRect(1068, y + 10, 196, 50, 11);
  g.stroke();
  HH.text(g, '8 SCENES · 24 HUNTS', 1166, y + 26, 15, '#3a2413', 'center', 800);
  HH.text(g, '234 FINDS', 1166, y + 46, 15, '#3a2413', 'center', 800);
  HH.text(g, 'Click or Arrows + Enter to mark · H hint · Tab switch panel · M map', 640, y + 86, 14.5, '#cbb98f', 'center', 700);
  HH.batikBand(g, 0, y + HH.GEO.stripH - 8, HH.GEO.W, 8);
};

HH.drawStars = function drawStars(g, x, y, stars, s) {
  for (let i = 0; i < 3; i += 1) {
    const px = x + (i - 1) * 22 * s;
    const pts = [];
    for (let k = 0; k < 10; k += 1) {
      const a = (k / 10) * Math.PI * 2 - Math.PI / 2;
      const r = (k % 2 ? 5 : 11) * s;
      pts.push([px + Math.cos(a) * r, y + Math.sin(a) * r]);
    }
    HH.poly(g, pts, i < stars ? '#ffd83d' : 'rgba(245,236,215,0.25)', true);
  }
};

HH.drawMap = function drawMap(g, st, thumbs) {
  HH.rect(g, 0, 0, HH.GEO.W, HH.GEO.H, '#241a10');
  HH.batikBand(g, 0, 0, HH.GEO.W, 10);
  HH.batikBand(g, 0, HH.GEO.H - 10, HH.GEO.W, 10);
  HH.batikBand(g, 0, 0, 10, HH.GEO.H);
  HH.batikBand(g, HH.GEO.W - 10, 0, 10, HH.GEO.H);
  HH.batikBand(g, 60, 116, HH.GEO.W - 120, 8);
  HH.text(g, 'HERITAGE HUNT', 640, 44, 34, '#ffd83d', 'center', 800, HH.SERIF);
  HH.text(g, 'Eight old-Indonesia scenes · 24 hunts · 234 differences to find', 640, 78, 18, '#e8dcc0', 'center', 700);
  HH.text(g, `Total score ${st.totalScore}`, 640, 106, 20, '#f7f1de', 'center', 800);
  const cardW = 290;
  const cardH = 218;
  const gapX = 18;
  const gapY = 16;
  const startX = 640 - (cardW * 4 + gapX * 3) / 2;
  const startY = 128;
  for (let i = 0; i < 8; i += 1) {
    const cx = startX + (i % 4) * (cardW + gapX);
    const cy = startY + Math.floor(i / 4) * (cardH + gapY);
    HH.rrect(g, cx, cy, cardW, cardH, 12, '#32241a');
    g.strokeStyle = i === st.sceneIdx ? '#ffd83d' : 'rgba(201,168,106,0.5)';
    g.lineWidth = i === st.sceneIdx ? 3.5 : 1.5;
    g.beginPath();
    g.roundRect(cx, cy, cardW, cardH, 12);
    g.stroke();
    g.drawImage(thumbs[i], cx + 10, cy + 10, cardW - 20, 118);
    HH.text(g, `${i + 1}. ${HH.scenes[i].name}`, cx + cardW / 2, cy + 146, 19, '#f7f1de', 'center', 800);
    const stars = st.progress[i].reduce((a, b) => a + b, 0);
    const doneHunts = st.progress[i].filter((v) => v > 0).length;
    if (doneHunts === 3) {
      HH.drawStars(g, cx + cardW / 2, cy + 172, Math.round(stars / 3), 1);
      HH.text(g, 'Scene complete', cx + cardW / 2, cy + 198, 14, '#7fb069', 'center', 700);
    } else if (i === st.sceneIdx) {
      HH.text(g, `Now hunting · hunt ${st.huntIdx + 1} of 3`, cx + cardW / 2, cy + 176, 15, '#ffd83d', 'center', 800);
      HH.text(g, `${HH.scenes[i].diffCount} differences · ${HH.scenes[i].time}s`, cx + cardW / 2, cy + 198, 13.5, '#cbb98f', 'center', 700);
    } else {
      HH.text(g, `${doneHunts} of 3 hunts done`, cx + cardW / 2, cy + 176, 15, '#e8dcc0', 'center', 700);
      HH.text(g, `${HH.scenes[i].diffCount} differences · ${HH.scenes[i].time}s`, cx + cardW / 2, cy + 198, 13.5, '#cbb98f', 'center', 700);
    }
  }
  HH.text(g, 'Click a scene or press 1–8 to hunt · M returns to the hunt', 640, 688, 16, '#cbb98f', 'center', 700);
};

HH.drawOverlay = function drawOverlay(g, st) {
  if (st.screen !== 'done' && st.screen !== 'failed') return;
  g.fillStyle = 'rgba(20,14,8,0.62)';
  g.fillRect(0, HH.GEO.panelY, HH.GEO.W, HH.GEO.panelH);
  const cx = 640;
  const cy = HH.GEO.panelY + HH.GEO.panelH / 2;
  HH.rrect(g, cx - 300, cy - 118, 600, 236, 16, '#32241a');
  g.strokeStyle = '#c9a86a';
  g.lineWidth = 2.5;
  g.beginPath();
  g.roundRect(cx - 300, cy - 118, 600, 236, 16);
  g.stroke();
  if (st.screen === 'done') {
    HH.text(g, 'Hunt complete!', cx, cy - 76, 34, '#ffd83d', 'center', 800, HH.SERIF);
    HH.drawStars(g, cx, cy - 36, st.lastStars, 1.5);
    HH.text(g, `Time bonus +${st.lastBonus} · Hunt score ${st.lastHuntScore}`, cx, cy + 2, 19, '#f7f1de', 'center', 700);
    HH.text(g, st.allDone ? 'Every hunt complete — press M for the map' : 'Press Enter for the next hunt · M for the map', cx, cy + 38, 17, '#e8dcc0', 'center', 700);
    HH.text(g, `Total score ${st.totalScore}`, cx, cy + 72, 20, '#ffd83d', 'center', 800);
  } else {
    HH.text(g, 'Time up!', cx, cy - 76, 34, '#ff8a7a', 'center', 800, HH.SERIF);
    HH.text(g, `${st.hunt.diffs.length - st.found.size} differences were still hiding`, cx, cy - 30, 20, '#f7f1de', 'center', 700);
    HH.text(g, 'Press R to retry this hunt · M for the map', cx, cy + 12, 17, '#e8dcc0', 'center', 700);
    HH.text(g, `Total score ${st.totalScore}`, cx, cy + 56, 20, '#ffd83d', 'center', 800);
  }
};
