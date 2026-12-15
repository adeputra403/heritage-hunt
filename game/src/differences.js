// differences.js — the difference engine. A scene lists twelve candidate
// differences; a hunt uses a fair subset of them. The right panel is the
// same scene graph with those candidates applied, so the two pictures are
// near-identical by construction and every difference is counted, sized
// and spaced by the fairness rules below.
window.HH = window.HH || {};
HH.scenes = HH.scenes || [];

HH.ZONE_R = 30;
HH.MIN_ZONE_GAP = 70;
HH.ZONE_MARGIN = 30;

HH.cloneObjects = function cloneObjects(objects) {
  return objects.map((o) => Object.assign({}, o));
};

HH.jitterDecorations = function jitterDecorations(objects, rng) {
  for (const o of objects) {
    if (o.deco) {
      o.x += Math.round((rng() - 0.5) * 10);
      o.y += Math.round((rng() - 0.5) * 6);
    }
  }
  return objects;
};

HH.pickCandidates = function pickCandidates(scene, huntIndex) {
  const need = scene.diffCount;
  if (huntIndex === 0) return scene.candidates.slice(0, need);
  const rng = HH.makeRng(scene.seed * 100 + huntIndex * 37 + 11);
  return HH.rngShuffle(rng, scene.candidates).slice(0, need);
};

HH.buildHunt = function buildHunt(scene, huntIndex) {
  const chosen = HH.pickCandidates(scene, huntIndex);
  const rng = HH.makeRng(scene.seed * 1000 + huntIndex * 17 + 5);
  const left = HH.jitterDecorations(HH.cloneObjects(scene.objects), rng);
  const right = HH.cloneObjects(left);
  const byId = {};
  for (const o of right) byId[o.id] = o;
  const diffs = [];
  for (const cand of chosen) {
    const target = byId[cand.target];
    if (target) Object.assign(target, cand.set);
    diffs.push({
      id: cand.id,
      target: cand.target,
      label: cand.label,
      zone: { x: cand.zone.x, y: cand.zone.y, r: cand.zone.r || HH.ZONE_R },
      hit: cand.hit || null,
    });
  }
  return { left, right, diffs, huntIndex };
};

HH.verifyHunt = function verifyHunt(scene, huntIndex) {
  const problems = [];
  const hunt = HH.buildHunt(scene, huntIndex);
  if (scene.candidates.length !== 12) problems.push(`${scene.id}: ${scene.candidates.length} candidates, want 12`);
  if (hunt.diffs.length !== scene.diffCount) problems.push(`${scene.id} hunt ${huntIndex}: ${hunt.diffs.length} diffs, want ${scene.diffCount}`);
  const ids = new Set(scene.objects.map((o) => o.id));
  for (const cand of scene.candidates) {
    if (!ids.has(cand.target)) problems.push(`${scene.id}: candidate ${cand.id} targets missing object ${cand.target}`);
  }
  for (const d of hunt.diffs) {
    const z = d.zone;
    if (z.r < 28) problems.push(`${scene.id} ${d.id}: zone radius ${z.r} under 28`);
    if (z.x < HH.ZONE_MARGIN || z.x > HH.GEO.panelW - HH.ZONE_MARGIN || z.y < HH.ZONE_MARGIN || z.y > HH.GEO.panelH - HH.ZONE_MARGIN) {
      problems.push(`${scene.id} ${d.id}: zone centre ${z.x},${z.y} too close to panel edge`);
    }
  }
  for (let i = 0; i < hunt.diffs.length; i += 1) {
    for (let j = i + 1; j < hunt.diffs.length; j += 1) {
      const a = hunt.diffs[i].zone;
      const b = hunt.diffs[j].zone;
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < HH.MIN_ZONE_GAP) problems.push(`${scene.id} hunt ${huntIndex}: zones ${hunt.diffs[i].id} and ${hunt.diffs[j].id} only ${Math.round(dist)}px apart`);
    }
  }
  return problems;
};

HH.renderScene = function renderScene(g, scene, objects, t) {
  scene.backdrop(g, t);
  const ordered = objects.slice().sort((a, b) => ((a.layer || 0) - (b.layer || 0)) || (a.y - b.y));
  for (const o of ordered) {
    if (o.hide) continue;
    const painter = HH.paint[o.kind];
    if (painter) painter(g, o, t);
  }
};
