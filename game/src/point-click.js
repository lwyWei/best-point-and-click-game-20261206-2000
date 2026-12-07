// point-click input: the mouse. One job: turning pointer moves and clicks
// into hover labels, a cursor that says what answers back, and hotspot use.
// Mira walks to what she clicked, then uses it — walking and using answer
// at once, never a wait.

import { hotspotAt } from './scenes.js';
import { slotAt } from './inventory.js';

export function createPointer() {
  return { x: -1, y: -1, hover: null, down: false };
}

// Convert a DOM mouse event into game-canvas coordinates.
export function toGameCoords(canvas, e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) / r.width) * canvas.width,
    y: ((e.clientY - r.top) / r.height) * canvas.height,
  };
}

// What is under the pointer right now: a hotspot, an inventory slot, or a
// HUD button. Returns {kind, ...} or null.
export function pickAt(state, x, y) {
  // HUD buttons first (top-right corner).
  if (y >= 12 && y <= 48) {
    if (x >= 1130 && x <= 1170) return { kind: 'button', id: 'sound' };
    if (x >= 1180 && x <= 1220) return { kind: 'button', id: 'help' };
    if (x >= 1230 && x <= 1270) return { kind: 'button', id: 'restart' };
  }
  // Inventory slots.
  if (y >= 640) {
    const item = slotAt(state.inventory, x, y);
    if (item) return { kind: 'item', id: item };
  }
  // Dialogue box: a click advances it.
  if (state.dialogue.length > 0 && y >= 470 && y <= 640) {
    return { kind: 'dialogue' };
  }
  // A puzzle panel is open: its own buttons.
  if (state.puzzles.chest.panel) return { kind: 'chest-panel' };
  if (state.puzzles.clock.panel) return { kind: 'clock-panel' };
  // Otherwise the scene's hotspots.
  if (state.screen === 'play') {
    const h = hotspotAt(state.scene, state, x, y);
    if (h) return { kind: 'hotspot', hotspot: h };
  }
  return null;
}

// The label the cursor shows for what it hovers over.
export function hoverLabel(picked) {
  if (!picked) return '';
  if (picked.kind === 'hotspot') return picked.hotspot.label;
  if (picked.kind === 'item') return 'Use / combine';
  if (picked.kind === 'button') {
    return { sound: 'Sound on/off', help: 'How to play', restart: 'Restart' }[picked.id] || '';
  }
  if (picked.kind === 'dialogue') return 'Click to continue';
  return '';
}
