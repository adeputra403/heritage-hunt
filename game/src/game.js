// game.js — the hunt loop: state, timer, scoring, mouse and keyboard input,
// sound blips, and the frame render that ties panels, markers and HUD
// together. Exposes advanceTime and render_game_to_text so tests can step
// and read the game deterministically.
window.HH = window.HH || {};

HH.newState = function newState() {
  return {
    screen: 'hunt',
    sceneIdx: 0,
    huntIdx: 0,
    hunt: null,
    found: new Set(),
    timeLeft: 90,
    totalScore: 0,
    huntScore: 0,
    run: 0,
    wrong: 0,
    hints: 3,
    hintId: null,
    hintUntil: 0,
    aim: { panel: 1, x: 308, y: 262 },
    penalty: null,
    floaters: [],
    toast: null,
    progress: Array.from({ length: 8 }, () => [0, 0, 0]),
    lastStars: 0,
    lastBonus: 0,
    lastHuntScore: 0,
    allDone: false,
    t: 0,
    frozen: false,
    audio: null,
  };
};

HH.startHunt = function startHunt(st, sceneIdx, huntIdx) {
  st.sceneIdx = sceneIdx;
  st.huntIdx = huntIdx;
  st.hunt = HH.buildHunt(HH.scenes[sceneIdx], huntIdx);
  st.found = new Set();
  st.timeLeft = HH.scenes[sceneIdx].time;
  st.huntScore = 0;
  st.run = 0;
  st.wrong = 0;
  st.hints = 3;
  st.hintId = null;
  st.penalty = null;
  st.floaters = [];
  st.toast = null;
  st.screen = 'hunt';
};

HH.nextHunt = function nextHunt(st) {
  for (let s = 0; s < 8; s += 1) {
    for (let h = 0; h < 3; h += 1) {
      if (st.progress[s][h] === 0) return { sceneIdx: s, huntIdx: h };
    }
  }
  return null;
};

HH.beep = function beep(st, freq, dur, type) {
  try {
    if (!st.audio) st.audio = new (window.AudioContext || window.webkitAudioContext)();
    const ctx = st.audio;
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch (err) {
    // Sound is a garnish; a silent game is still a complete game.
  }
};

HH.markAt = function markAt(st, panel, px, py) {
  if (st.screen !== 'hunt') return;
  for (const d of st.hunt.diffs) {
    if (st.found.has(d.id)) continue;
    const dist = Math.hypot(px - d.zone.x, py - d.zone.y);
    const inHit = d.hit && px >= d.hit.x && px <= d.hit.x + d.hit.w && py >= d.hit.y && py <= d.hit.y + d.hit.h;
    if (dist <= d.zone.r + 8 || inHit) {
      st.found.add(d.id);
      st.run += 1;
      const points = 100 * HH.streakMult(st.run);
      st.huntScore += points;
      st.floaters.push({ panel, x: d.zone.x, y: d.zone.y - d.zone.r - 16, text: `+${points}`, until: st.t + 1.4 });
      st.toast = { panel, text: d.label, points, until: st.t + 2.2 };
      if (st.hintId === d.id) st.hintId = null;
      HH.beep(st, 660 + st.run * 40, 0.12, 'triangle');
      if (st.found.size === st.hunt.diffs.length) HH.completeHunt(st);
      return;
    }
  }
  st.wrong += 1;
  st.run = Math.floor(st.run / 2);
  st.timeLeft = Math.max(0, st.timeLeft - 3);
  st.penalty = { panel, x: px, y: py, until: st.t + 1.1 };
  HH.beep(st, 160, 0.18, 'sawtooth');
  if (st.timeLeft <= 0) st.screen = 'failed';
};

HH.completeHunt = function completeHunt(st) {
  st.lastBonus = Math.ceil(st.timeLeft) * 10;
  st.huntScore += st.lastBonus;
  st.lastHuntScore = st.huntScore;
  st.lastStars = st.wrong === 0 ? 3 : st.wrong <= 2 ? 2 : 1;
  st.progress[st.sceneIdx][st.huntIdx] = st.lastStars;
  st.totalScore += st.huntScore;
  st.huntScore = 0;
  st.allDone = HH.nextHunt(st) === null;
  st.screen = 'done';
  HH.beep(st, 880, 0.25, 'triangle');
};

HH.useHint = function useHint(st) {
  if (st.screen !== 'hunt' || st.hints <= 0) return;
  const unfound = st.hunt.diffs.filter((d) => !st.found.has(d.id));
  if (!unfound.length) return;
  st.hints -= 1;
  st.hintId = unfound[0].id;
  st.hintUntil = st.t + 3;
  HH.beep(st, 990, 0.1, 'sine');
};

HH.stepGame = function stepGame(st, dt) {
  st.t += dt;
  if (st.screen === 'hunt' && !st.frozen) {
    st.timeLeft -= dt;
    if (st.timeLeft <= 0) {
      st.timeLeft = 0;
      st.screen = 'failed';
    }
  }
  st.floaters = st.floaters.filter((f) => f.until > st.t);
  if (st.toast && st.toast.until <= st.t) st.toast = null;
  if (st.penalty && st.penalty.until <= st.t) st.penalty = null;
  if (st.hintId && st.hintUntil <= st.t) st.hintId = null;
};

HH.thumbCache = {};
HH.thumb = function thumb(sceneIdx) {
  if (HH.thumbCache[sceneIdx]) return HH.thumbCache[sceneIdx];
  const c = document.createElement('canvas');
  c.width = HH.GEO.panelW;
  c.height = HH.GEO.panelH;
  const g = c.getContext('2d');
  const scene = HH.scenes[sceneIdx];
  HH.renderScene(g, scene, scene.objects, 1.7);
  HH.thumbCache[sceneIdx] = c;
  return c;
};

HH.drawPanel = function drawPanel(g, st, panel) {
  const geo = HH.GEO;
  const ox = panel === 0 ? geo.leftX : geo.rightX;
  const oy = geo.panelY;
  g.save();
  g.beginPath();
  g.roundRect(ox, oy, geo.panelW, geo.panelH, 10);
  g.clip();
  g.translate(ox, oy);
  const scene = HH.scenes[st.sceneIdx];
  HH.renderScene(g, scene, panel === 0 ? st.hunt.left : st.hunt.right, st.t);
  if (st.penalty && st.penalty.panel === panel) {
    const fade = Math.max(0, Math.min(1, (st.penalty.until - st.t) / 1.1));
    HH.rect(g, 0, 0, geo.panelW, geo.panelH, `rgba(255,56,32,${(0.26 * fade).toFixed(3)})`);
  }
  let findNum = 0;
  for (const id of st.found) {
    const d = st.hunt.diffs.find((v) => v.id === id);
    if (d) {
      findNum += 1;
      HH.drawFoundRing(g, d.zone.x, d.zone.y, d.zone.r, findNum);
    }
  }
  if (st.hintId) {
    const d = st.hunt.diffs.find((v) => v.id === st.hintId);
    if (d) HH.drawHintRing(g, d.zone.x, d.zone.y, d.zone.r, st.t);
  }
  if (st.penalty && st.penalty.panel === panel) HH.drawPenalty(g, st.penalty.x, st.penalty.y, st.t);
  for (const f of st.floaters) {
    if (f.panel === panel) HH.drawFloater(g, f.x, f.y - (f.until - st.t) * 6, f.text);
  }
  if (st.toast && st.toast.panel === panel) HH.drawToast(g, st.toast);
  if (st.aim.panel === panel && st.screen === 'hunt') HH.drawAim(g, st.aim.x, st.aim.y);
  g.restore();
  const urgent = st.screen === 'hunt' && st.timeLeft < 20;
  if (urgent) {
    const pulse = 0.55 + 0.45 * Math.sin(st.t * 6);
    g.strokeStyle = `rgba(255,64,40,${pulse.toFixed(3)})`;
    g.lineWidth = 5;
  } else {
    g.strokeStyle = st.aim.panel === panel && st.screen === 'hunt' ? '#ffd83d' : '#c9a86a';
    g.lineWidth = st.aim.panel === panel && st.screen === 'hunt' ? 3.5 : 2;
  }
  g.beginPath();
  g.roundRect(ox, oy, geo.panelW, geo.panelH, 10);
  g.stroke();
  HH.rrect(g, ox + 10, oy + 10, 74, 24, 6, 'rgba(36,26,16,0.85)');
  HH.text(g, panel === 0 ? 'LEFT' : 'RIGHT', ox + 47, oy + 22, 14, '#f7f1de', 'center', 800);
};

HH.render = function render(g, st) {
  if (st.screen === 'map') {
    HH.drawMap(g, st, HH.scenes.map((_, i) => HH.thumb(i)));
    return;
  }
  HH.rect(g, 0, 0, HH.GEO.W, HH.GEO.H, '#241a10');
  HH.drawBatikFrame(g);
  HH.drawHud(g, st);
  HH.drawPanel(g, st, 0);
  HH.drawPanel(g, st, 1);
  HH.text(g, '◀', 640, HH.GEO.panelY + HH.GEO.panelH / 2 - 16, 17, '#c9a86a', 'center', 800);
  HH.text(g, '▶', 640, HH.GEO.panelY + HH.GEO.panelH / 2 + 14, 17, '#c9a86a', 'center', 800);
  HH.drawStrip(g, st, HH.scenes.map((_, i) => HH.thumb(i)));
  HH.drawOverlay(g, st);
};

HH.panelAt = function panelAt(x, y) {
  const geo = HH.GEO;
  if (y < geo.panelY || y > geo.panelY + geo.panelH) return null;
  if (x >= geo.leftX && x <= geo.leftX + geo.panelW) return { panel: 0, px: x - geo.leftX, py: y - geo.panelY };
  if (x >= geo.rightX && x <= geo.rightX + geo.panelW) return { panel: 1, px: x - geo.rightX, py: y - geo.panelY };
  return null;
};

HH.stripSceneAt = function stripSceneAt(x, y) {
  const tw = 122;
  const gap = 10;
  if (y < HH.GEO.stripY + 8 || y > HH.GEO.stripY + 72) return -1;
  for (let i = 0; i < 8; i += 1) {
    const tx = 16 + i * (tw + gap);
    if (x >= tx && x <= tx + tw) return i;
  }
  return -1;
};

HH.mapSceneAt = function mapSceneAt(x, y) {
  const cardW = 290;
  const cardH = 218;
  const gapX = 18;
  const gapY = 16;
  const startX = 640 - (cardW * 4 + gapX * 3) / 2;
  const startY = 128;
  for (let i = 0; i < 8; i += 1) {
    const cx = startX + (i % 4) * (cardW + gapX);
    const cy = startY + Math.floor(i / 4) * (cardH + gapY);
    if (x >= cx && x <= cx + cardW && y >= cy && y <= cy + cardH) return i;
  }
  return -1;
};

HH.goScene = function goScene(st, sceneIdx) {
  const huntIdx = st.progress[sceneIdx].findIndex((v) => v === 0);
  HH.startHunt(st, sceneIdx, huntIdx === -1 ? 0 : huntIdx);
};

HH.boot = function boot() {
  const canvas = document.getElementById('game');
  const g = canvas.getContext('2d');
  const st = HH.newState();
  HH.state = st;
  HH.startHunt(st, 0, 0);
  if (HH.applyShot) HH.applyShot(st);

  canvas.addEventListener('pointerdown', (ev) => {
    const rect = canvas.getBoundingClientRect();
    const x = (ev.clientX - rect.left) * (HH.GEO.W / rect.width);
    const y = (ev.clientY - rect.top) * (HH.GEO.H / rect.height);
    if (st.screen === 'map') {
      const idx = HH.mapSceneAt(x, y);
      if (idx >= 0) HH.goScene(st, idx);
      return;
    }
    if (st.screen === 'done') {
      const next = HH.nextHunt(st);
      if (next) HH.startHunt(st, next.sceneIdx, next.huntIdx);
      else st.screen = 'map';
      return;
    }
    if (st.screen === 'failed') {
      HH.startHunt(st, st.sceneIdx, st.huntIdx);
      return;
    }
    if (x >= 1118 && x <= 1266 && y >= 12 && y <= 54) {
      HH.useHint(st);
      return;
    }
    const sceneIdx = HH.stripSceneAt(x, y);
    if (sceneIdx >= 0) {
      HH.goScene(st, sceneIdx);
      return;
    }
    const hit = HH.panelAt(x, y);
    if (hit) {
      st.aim.panel = hit.panel;
      st.aim.x = hit.px;
      st.aim.y = hit.py;
      HH.markAt(st, hit.panel, hit.px, hit.py);
    }
  });

  window.addEventListener('keydown', (ev) => {
    const key = ev.code;
    if (key === 'Tab') {
      ev.preventDefault();
      st.aim.panel = st.aim.panel === 0 ? 1 : 0;
      return;
    }
    if (key.startsWith('Arrow')) ev.preventDefault();
    if (st.screen === 'map') {
      if (key === 'KeyM') st.screen = 'hunt';
      const n = Number(key.replace('Digit', ''));
      if (n >= 1 && n <= 8) HH.goScene(st, n - 1);
      return;
    }
    if (st.screen === 'done' && (key === 'Enter' || key === 'Space' || key === 'KeyN')) {
      const next = HH.nextHunt(st);
      if (next) HH.startHunt(st, next.sceneIdx, next.huntIdx);
      else st.screen = 'map';
      return;
    }
    if (st.screen === 'failed' && key === 'KeyR') {
      HH.startHunt(st, st.sceneIdx, st.huntIdx);
      return;
    }
    if (key === 'KeyM') {
      st.screen = 'map';
      return;
    }
    if (key === 'KeyR') {
      HH.startHunt(st, st.sceneIdx, st.huntIdx);
      return;
    }
    const n = Number(key.replace('Digit', ''));
    if (n >= 1 && n <= 8) {
      HH.goScene(st, n - 1);
      return;
    }
    if (st.screen !== 'hunt') return;
    const step = 24;
    if (key === 'ArrowLeft') {
      if (st.aim.x - step < 12 && st.aim.panel === 1) {
        st.aim.panel = 0;
        st.aim.x = HH.GEO.panelW - 24;
      } else st.aim.x = Math.max(12, st.aim.x - step);
    } else if (key === 'ArrowRight') {
      if (st.aim.x + step > HH.GEO.panelW - 12 && st.aim.panel === 0) {
        st.aim.panel = 1;
        st.aim.x = 24;
      } else st.aim.x = Math.min(HH.GEO.panelW - 12, st.aim.x + step);
    } else if (key === 'ArrowUp') st.aim.y = Math.max(12, st.aim.y - step);
    else if (key === 'ArrowDown') st.aim.y = Math.min(HH.GEO.panelH - 12, st.aim.y + step);
    else if (key === 'Enter' || key === 'Space') HH.markAt(st, st.aim.panel, st.aim.x, st.aim.y);
    else if (key === 'KeyH') HH.useHint(st);
  });

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    HH.stepGame(st, st.frozen ? 0 : dt);
    HH.render(g, st);
    window.__ready = true;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  window.advanceTime = function advanceTime(ms) {
    const steps = Math.max(1, Math.round(ms / 16.7));
    for (let i = 0; i < steps; i += 1) HH.stepGame(st, 16.7 / 1000);
    HH.render(g, st);
  };
  window.render_game_to_text = function renderGameToText() {
    return JSON.stringify({
      screen: st.screen,
      scene: HH.scenes[st.sceneIdx].name,
      sceneIdx: st.sceneIdx,
      huntIdx: st.huntIdx,
      found: st.found.size,
      left: st.hunt.diffs.length - st.found.size,
      diffs: st.hunt.diffs.map((d) => ({ id: d.id, x: d.zone.x, y: d.zone.y, r: d.zone.r, found: st.found.has(d.id) })),
      timeLeft: Math.round(st.timeLeft * 10) / 10,
      score: st.totalScore + st.huntScore,
      streakMult: HH.streakMult(st.run),
      hints: st.hints,
      aim: st.aim,
      progress: st.progress,
    });
  };
};

window.addEventListener('load', HH.boot);
