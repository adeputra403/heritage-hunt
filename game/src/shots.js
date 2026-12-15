// shots.js — deterministic staging for the four submission screenshots.
// Each shot is a real game state (found rings, timer, streak, hint) frozen
// at a fixed animation time, so the render is honest and repeatable.
// Also carries the pixel-difference QA helper used before submission.
window.HH = window.HH || {};

HH.stageFinds = function stageFinds(st, ids, run, huntScore) {
  for (const id of ids) st.found.add(id);
  st.run = run;
  st.huntScore = huntScore;
};

HH.applyShot = function applyShot(st) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return;
  st.frozen = true;
  st.t = 2.3;
  if (shot === 'hero') {
    HH.startHunt(st, 0, 0);
    HH.stageFinds(st, ['balloon', 'awning', 'crates', 'cat', 'lamp'], 5, 1250);
    st.timeLeft = 49;
    st.hints = 2;
    st.floaters = [{ panel: 1, x: 262, y: 292, text: '+200', until: 999 }];
    st.toast = { panel: 1, text: st.hunt.diffs.find((d) => d.id === 'lamp').label, points: 200, until: 999 };
    st.aim = { panel: 1, x: 120, y: 457 };
  } else if (shot === 'station') {
    st.progress[0] = [3, 3, 2];
    st.progress[1] = [2, 3, 3];
    st.progress[2] = [3, 2, 3];
    st.totalScore = 4200;
    HH.startHunt(st, 3, 0);
    HH.stageFinds(st, ['suitcase', 'windows', 'bench', 'flag', 'birds', 'lampPost'], 7, 2100);
    st.timeLeft = 38;
    st.hints = 1;
    st.hintId = 'clock';
    st.hintUntil = 999;
    st.toast = { panel: 1, text: st.hunt.diffs.find((d) => d.id === 'lampPost').label, points: 300, until: 999 };
    st.aim = { panel: 1, x: 308, y: 116 };
  } else if (shot === 'workshop') {
    st.progress[0] = [3, 3, 2];
    st.progress[1] = [2, 3, 3];
    st.progress[2] = [3, 2, 3];
    st.progress[3] = [2, 3, 2];
    st.progress[4] = [3, 3, 2];
    st.progress[5] = [2, 3, 3];
    st.progress[6] = [1, 2, 2];
    st.totalScore = 7650;
    HH.startHunt(st, 7, 0);
    HH.stageFinds(st, ['tires', 'toolbox', 'clock', 'oil', 'mirror', 'sign', 'lamp', 'cat', 'wrench'], 4, 2900);
    st.timeLeft = 17;
    st.hints = 1;
    st.wrong = 2;
    st.penalty = { panel: 1, x: 200, y: 300, until: 999 };
    st.aim = { panel: 0, x: 200, y: 300 };
  } else if (shot === 'map') {
    st.progress[0] = [3, 3, 2];
    st.progress[1] = [2, 3, 3];
    st.progress[2] = [3, 2, 3];
    st.progress[3] = [2, 3, 2];
    st.progress[4] = [3, 3, 2];
    st.progress[5] = [2, 3, 3];
    st.progress[6] = [1, 2, 2];
    st.totalScore = 8450;
    HH.startHunt(st, 7, 0);
    st.screen = 'map';
  }
};

HH.qaPixelDiff = function qaPixelDiff(sceneIdx, huntIdx) {
  const scene = HH.scenes[sceneIdx];
  const hunt = HH.buildHunt(scene, huntIdx);
  const mk = () => {
    const c = document.createElement('canvas');
    c.width = HH.GEO.panelW;
    c.height = HH.GEO.panelH;
    return c;
  };
  const cl = mk();
  const cr = mk();
  HH.renderScene(cl.getContext('2d'), scene, hunt.left, 2.3);
  HH.renderScene(cr.getContext('2d'), scene, hunt.right, 2.3);
  const dl = cl.getContext('2d').getImageData(0, 0, HH.GEO.panelW, HH.GEO.panelH).data;
  const dr = cr.getContext('2d').getImageData(0, 0, HH.GEO.panelW, HH.GEO.panelH).data;
  const W = HH.GEO.panelW;
  const zoneHits = hunt.diffs.map(() => 0);
  let outside = 0;
  let farOutside = 0;
  let total = 0;
  const inHit = (d, x, y, pad) => d.hit && x >= d.hit.x - pad && x <= d.hit.x + d.hit.w + pad && y >= d.hit.y - pad && y <= d.hit.y + d.hit.h + pad;
  for (let y = 0; y < HH.GEO.panelH; y += 1) {
    for (let x = 0; x < W; x += 1) {
      const i = (y * W + x) * 4;
      const diff = Math.abs(dl[i] - dr[i]) + Math.abs(dl[i + 1] - dr[i + 1]) + Math.abs(dl[i + 2] - dr[i + 2]);
      if (diff > 24) {
        total += 1;
        let inside = -1;
        let nearest = Infinity;
        for (let z = 0; z < hunt.diffs.length; z += 1) {
          const d = hunt.diffs[z];
          const dist = Math.hypot(x - d.zone.x, y - d.zone.y);
          if (dist < nearest) nearest = dist;
          if (inside < 0 && (dist <= d.zone.r + 14 || inHit(d, x, y, 8))) inside = z;
        }
        if (inside >= 0) zoneHits[inside] += 1;
        else {
          outside += 1;
          let nearHit = false;
          for (const d of hunt.diffs) if (inHit(d, x, y, 8)) nearHit = true;
          if (nearest > 110 && !nearHit) farOutside += 1;
        }
      }
    }
  }
  return {
    scene: scene.id,
    hunt: huntIdx,
    totalChanged: total,
    outsideZones: outside,
    farOutside,
    zones: hunt.diffs.map((d, i) => ({ id: d.id, changedPx: zoneHits[i] })),
  };
};
