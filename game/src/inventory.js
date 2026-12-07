// point-click inventory: the strip at the bottom of the screen, picking
// items up, selecting one to use, and combining two into a new item.
// One job: what Mira carries, and what two things become together.

import { ITEMS } from './config.js';

export function createInventory() {
  return { items: [], selected: null };
}

export function addItem(inv, id) {
  if (!inv.items.includes(id)) inv.items.push(id);
  inv.selected = null;
}

export function removeItem(inv, id) {
  inv.items = inv.items.filter((i) => i !== id);
  if (inv.selected === id) inv.selected = null;
}

export function hasItem(inv, id) {
  return inv.items.includes(id);
}

// Combining: click one item, then click another. Oil + rusty key = oiled key.
export function combine(inv, a, b) {
  const pair = [a, b].sort().join('+');
  if (pair === 'oilCan+rustyKey') {
    removeItem(inv, 'oilCan');
    removeItem(inv, 'rustyKey');
    addItem(inv, 'oiledKey');
    return { ok: true, made: 'oiledKey', text: 'You oil the rusty key. It turns smoothly now!' };
  }
  return { ok: false, text: 'Those two do not go together.' };
}

export function itemName(id) {
  return ITEMS[id] ? ITEMS[id].name : id;
}

export function itemColor(id) {
  return ITEMS[id] ? ITEMS[id].color : '#888';
}

// Inventory strip layout: slots across the bottom of the screen.
export function slotRect(index) {
  const slot = 72, gap = 10, startX = 470;
  return { x: startX + index * (slot + gap), y: 648, w: slot, h: slot };
}

export function slotAt(inv, x, y) {
  for (let i = 0; i < inv.items.length; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return inv.items[i];
  }
  return null;
}
