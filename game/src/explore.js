// point-click explore: moving between rooms, and walking Mira to the thing
// she clicked before she uses it. One job: getting around.

import { SCENE_ENTRY } from './scenes.js';

export function createWalker() {
  return { x: SCENE_ENTRY.attic, targetX: null, facing: 1, phase: 0, walking: false, pending: null };
}

// Ask Mira to walk to x, then run `pending` when she arrives.
export function walkTo(walker, x, pending) {
  walker.targetX = Math.max(90, Math.min(1190, x));
  walker.pending = pending || null;
  walker.walking = true;
}

export function updateWalker(walker, dt, onStep) {
  if (!walker.walking || walker.targetX === null) {
    walker.phase = 0;
    return;
  }
  const speed = 260; // pixels per second
  const dx = walker.targetX - walker.x;
  const step = speed * dt;
  if (Math.abs(dx) <= step) {
    walker.x = walker.targetX;
    walker.walking = false;
    walker.targetX = null;
    walker.phase = 0;
    const pending = walker.pending;
    walker.pending = null;
    if (pending) pending();
    return;
  }
  walker.facing = dx > 0 ? 1 : -1;
  walker.x += Math.sign(dx) * step;
  walker.phase += dt * 10;
  if (onStep) onStep();
}

// Switch scenes: Mira enters at the scene's doorway, facing the room.
export function enterScene(state, sceneId) {
  state.scene = sceneId;
  state.walker.x = SCENE_ENTRY[sceneId];
  state.walker.targetX = null;
  state.walker.pending = null;
  state.walker.walking = false;
  state.walker.facing = 1;
  state.hover = null;
  state.toast = '';
}
