// rng.js — one seeded random source for the whole game.
// Every variant roll (which differences appear, where decorations jitter)
// comes from here, so a seed always rebuilds the same hunt.
window.HH = window.HH || {};

HH.makeRng = function makeRng(seed) {
  let state = (seed >>> 0) || 1;
  return function nextRandom() {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
};

HH.rngPick = function rngPick(rng, list) {
  return list[Math.floor(rng() * list.length) % list.length];
};

HH.rngShuffle = function rngShuffle(rng, list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
};
