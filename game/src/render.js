// point-click render: everything the player sees, painted each frame.
// One job: drawing — the scene, Mira, the HUD (objectives, inventory
// strip, help), the dialogue box, the puzzle panels, and the title and
// win screens.

import { GAME_WIDTH, GAME_HEIGHT, FLOOR_Y, COLORS, SCENE_NAMES } from './config.js';
import { paintAttic, paintWorkshop, paintTower, drawMira, drawBramble, roundRect } from './art.js';
import { getHotspots } from './scenes.js';
import { slotRect, itemColor, itemName } from './inventory.js';
import { chestDigitRect, chestArrowRect } from './puzzles.js';
import { hintLine } from './dialogue.js';

function text(ctx, s, x, y, font, color, align) {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align || 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(s, x, y);
}

function panel(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill || 'rgba(20,14,30,0.92)';
  roundRect(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, 14);
  ctx.stroke();
}

export function renderTitle(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
  g.addColorStop(0, '#1c1440');
  g.addColorStop(0.6, '#4a3226');
  g.addColorStop(1, '#241a33');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  // the Great Clock behind the title
  ctx.fillStyle = 'rgba(244,227,178,0.12)';
  ctx.beginPath();
  ctx.arc(640, 330, 210, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(242,193,78,0.5)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(640, 330, 210, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(244,227,178,0.7)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(640, 330);
  ctx.lineTo(640 + Math.cos(-1.2) * 120, 330 + Math.sin(-1.2) * 120);
  ctx.moveTo(640, 330);
  ctx.lineTo(640 + Math.cos(2.4) * 80, 330 + Math.sin(2.4) * 80);
  ctx.stroke();
  drawBramble(ctx, 380, 470, t);
  drawMira(ctx, 950, 560, -1, 0, t);
  text(ctx, 'THE CLOCKMAKER’S ATTIC', 640, 130, 'bold 56px Georgia, serif', COLORS.gold, 'center');
  text(ctx, 'A point and click adventure', 640, 175, 'italic 24px Georgia, serif', COLORS.parchment, 'center');
  text(ctx, 'The Great Clock stopped at midnight. Dawn is coming.', 640, 560, '20px Georgia, serif', COLORS.parchment, 'center');
  const pulse = 0.6 + 0.4 * Math.sin(t / 400);
  ctx.fillStyle = `rgba(242,193,78,${pulse})`;
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('— Click anywhere to begin —', 640, 620);
  text(ctx, 'Mouse to explore · Click hotspots · Combine items in the inventory strip', 640, 680, '16px Georgia, serif', '#b8a88a', 'center');
}

export function renderWin(ctx, state, t) {
  const g = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
  g.addColorStop(0, '#2c2a6e');
  g.addColorStop(0.55, '#e07856');
  g.addColorStop(1, '#f2c14e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.arc(640, 210, 70, 0, Math.PI * 2);
  ctx.fill();
  drawBramble(ctx, 330, 480, t);
  drawMira(ctx, 950, 560, -1, 0, t);
  text(ctx, 'THE CLOCK STRIKES DAWN', 640, 120, 'bold 52px Georgia, serif', '#fff3c4', 'center');
  text(ctx, 'Tick… tock… The Great Clock lives again,', 640, 360, '24px Georgia, serif', '#2e2118', 'center');
  text(ctx, 'and the town wakes to a brand-new morning.', 640, 396, '24px Georgia, serif', '#2e2118', 'center');
  text(ctx, `You fixed it in ${state.moves} clicks. Thank you for playing!`, 640, 450, '20px Georgia, serif', '#2e2118', 'center');
  const pulse = 0.6 + 0.4 * Math.sin(t / 400);
  ctx.fillStyle = `rgba(46,33,24,${pulse})`;
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('— Click to play again —', 640, 620);
}

function renderHUD(ctx, state) {
  // Top bar: scene name + current objective.
  ctx.fillStyle = 'rgba(20,14,30,0.72)';
  ctx.fillRect(0, 0, GAME_WIDTH, 56);
  text(ctx, SCENE_NAMES[state.scene], 24, 36, 'bold 24px Georgia, serif', COLORS.gold);
  text(ctx, 'Objective: ' + hintLine(state.flags), 240, 36, '19px Georgia, serif', COLORS.parchment);
  // Top-right buttons.
  const btns = [
    { id: 'sound', x: 1130, label: state.muted ? '🔇' : '♪' },
    { id: 'help', x: 1180, label: '?' },
    { id: 'restart', x: 1230, label: '↺' },
  ];
  for (const b of btns) {
    ctx.fillStyle = 'rgba(244,227,178,0.15)';
    roundRect(ctx, b.x, 12, 40, 36, 8);
    ctx.fill();
    ctx.strokeStyle = COLORS.gold;
    ctx.lineWidth = 1.5;
    roundRect(ctx, b.x, 12, 40, 36, 8);
    ctx.stroke();
    text(ctx, b.label, b.x + 20, 38, 'bold 20px Georgia, serif', COLORS.parchment, 'center');
  }
  // Inventory strip.
  ctx.fillStyle = 'rgba(20,14,30,0.85)';
  ctx.fillRect(0, 640, GAME_WIDTH, 80);
  ctx.fillStyle = COLORS.gold;
  ctx.fillRect(0, 640, GAME_WIDTH, 3);
  text(ctx, 'Inventory', 24, 690, 'bold 20px Georgia, serif', COLORS.parchment);
  text(ctx, state.inventory.selected ? 'Selected: ' + itemName(state.inventory.selected) + ' — click another item to combine, or a hotspot to use it' : 'Click an item to select it', 150, 690, '16px Georgia, serif', '#b8a88a');
  for (let i = 0; i < state.inventory.items.length; i++) {
    const id = state.inventory.items[i];
    const r = slotRect(i);
    const sel = state.inventory.selected === id;
    ctx.fillStyle = sel ? '#f2c14e' : 'rgba(244,227,178,0.12)';
    roundRect(ctx, r.x, r.y, r.w, r.h, 10);
    ctx.fill();
    ctx.strokeStyle = sel ? '#fff3c4' : COLORS.gold;
    ctx.lineWidth = sel ? 3 : 1.5;
    roundRect(ctx, r.x, r.y, r.w, r.h, 10);
    ctx.stroke();
    drawItemIcon(ctx, id, r.x + r.w / 2, r.y + 30);
    text(ctx, itemName(id), r.x + r.w / 2, r.y + r.h - 8, '11px Georgia, serif', COLORS.parchment, 'center');
  }
}

export function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = itemColor(id);
  if (id === 'note') {
    ctx.fillRect(-14, -12, 28, 24);
    ctx.strokeStyle = '#2e2118';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-9, -4);
    ctx.lineTo(9, -4);
    ctx.moveTo(-9, 3);
    ctx.lineTo(5, 3);
    ctx.stroke();
  } else if (id === 'rustyKey' || id === 'oiledKey') {
    ctx.beginPath();
    ctx.arc(-8, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(0, -3, 20, 6);
    ctx.fillRect(12, 3, 4, 8);
    ctx.fillRect(18, 3, 4, 8);
  } else if (id === 'oilCan') {
    ctx.beginPath();
    ctx.arc(0, 4, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-4, -14, 8, 8);
    ctx.beginPath();
    ctx.moveTo(8, -8);
    ctx.lineTo(18, -16);
    ctx.lineTo(18, -6);
    ctx.closePath();
    ctx.fill();
  } else if (id === 'brassGear') {
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#241a33';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function renderDialogue(ctx, state) {
  if (state.dialogue.length === 0) return;
  const line = state.dialogue[0];
  panel(ctx, 140, 470, 1000, 150, 'rgba(24,18,36,0.94)');
  text(ctx, line.speaker, 170, 508, 'bold 20px Georgia, serif', COLORS.gold);
  wrapText(ctx, line.text, 170, 540, 940, 24, '21px Georgia, serif', COLORS.parchment);
  text(ctx, 'click to continue ▸', 1110, 600, '15px Georgia, serif', '#b8a88a', 'right');
}

function wrapText(ctx, s, x, y, maxW, lh, font, color) {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  const words = s.split(' ');
  let line = '';
  let yy = y;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = w;
      yy += lh;
    } else line = test;
  }
  ctx.fillText(line, x, yy);
}

function renderChestPanel(ctx, state) {
  const p = state.puzzles.chest;
  panel(ctx, 400, 180, 480, 380);
  text(ctx, 'The Locked Chest', 640, 230, 'bold 28px Georgia, serif', COLORS.gold, 'center');
  text(ctx, 'Three brass dials. The note knows the numbers.', 640, 264, '17px Georgia, serif', COLORS.parchment, 'center');
  for (let i = 0; i < 3; i++) {
    const r = chestDigitRect(i);
    const up = chestArrowRect(i, 'up');
    const dn = chestArrowRect(i, 'down');
    text(ctx, '▲', r.x + r.w / 2, up.y + 26, 'bold 22px Georgia, serif', COLORS.gold, 'center');
    ctx.fillStyle = '#f4e3b2';
    roundRect(ctx, r.x, r.y, r.w, r.h, 10);
    ctx.fill();
    text(ctx, String(p.digits[i]), r.x + r.w / 2, r.y + 56, 'bold 44px Georgia, serif', '#2e2118', 'center');
    text(ctx, '▼', r.x + r.w / 2, dn.y + 26, 'bold 22px Georgia, serif', COLORS.gold, 'center');
  }
  text(ctx, 'Click the dials, then press the brass button.', 640, 460, '16px Georgia, serif', '#b8a88a', 'center');
  ctx.fillStyle = COLORS.brass;
  roundRect(ctx, 560, 480, 160, 44, 10);
  ctx.fill();
  text(ctx, 'OPEN', 640, 510, 'bold 22px Georgia, serif', '#2e2118', 'center');
  text(ctx, '✕ close', 640, 548, '16px Georgia, serif', '#b8a88a', 'center');
}

function renderClockPanel(ctx, state) {
  const c = state.puzzles.clock;
  panel(ctx, 400, 180, 480, 380);
  text(ctx, 'The Great Clock', 640, 230, 'bold 28px Georgia, serif', COLORS.gold, 'center');
  text(ctx, 'Set the hands to the hour the clockmaker loved best:', 640, 262, '17px Georgia, serif', COLORS.parchment, 'center');
  text(ctx, 'three past seventeen minutes — 3:17.', 640, 288, 'italic 17px Georgia, serif', '#b8a88a', 'center');
  text(ctx, `${String(c.hour).padStart(2, '0')}:${String(c.minute).padStart(2, '0')}`, 640, 380, 'bold 64px Georgia, serif', c.set ? '#5ec4b6' : COLORS.parchment, 'center');
  const hb = { x: 470, y: 420, w: 150, h: 48 };
  const mb = { x: 660, y: 420, w: 150, h: 48 };
  for (const b of [hb, mb]) {
    ctx.fillStyle = COLORS.brass;
    roundRect(ctx, b.x, b.y, b.w, b.h, 10);
    ctx.fill();
  }
  text(ctx, 'Hour +1', hb.x + 75, hb.y + 32, 'bold 19px Georgia, serif', '#2e2118', 'center');
  text(ctx, 'Minute +1', mb.x + 75, mb.y + 32, 'bold 19px Georgia, serif', '#2e2118', 'center');
  if (c.set) text(ctx, 'The hands read 3:17 — now wind the crank!', 640, 510, 'bold 18px Georgia, serif', '#5ec4b6', 'center');
  text(ctx, '✕ close', 640, 548, '16px Georgia, serif', '#b8a88a', 'center');
}

function renderHelp(ctx) {
  panel(ctx, 340, 150, 600, 420);
  text(ctx, 'How to play', 640, 200, 'bold 30px Georgia, serif', COLORS.gold, 'center');
  const lines = [
    '• Move the mouse to explore. Hotspots glow when you hover them.',
    '• Click a hotspot: Mira walks over and uses it.',
    '• Talk to Bramble the raven — he remembers what you did.',
    '• Click items in the inventory strip to select them,',
    '  then click another item to combine, or a hotspot to use it.',
    '• Read the torn note: it hides the chest code and the clock time.',
    '• Goal: open the chest, oil the key, unlock the tower,',
    '  fit the gear, set the hands to 3:17, and wind the crank.',
    '',
    'Sound: WebAudio bleeps, no files. M toggles mute.',
  ];
  lines.forEach((l, i) => text(ctx, l, 380, 240 + i * 34, '18px Georgia, serif', COLORS.parchment));
  text(ctx, '✕ close', 640, 540, '16px Georgia, serif', '#b8a88a', 'center');
}

export function render(ctx, state, t) {
  if (state.screen === 'title') { renderTitle(ctx, t); return; }
  if (state.screen === 'win') { renderWin(ctx, state, t); return; }
  // play screen
  const flags = {
    chestOpen: state.flags.chestOpen,
    doorUnlocked: state.flags.doorUnlocked,
    gearInstalled: state.flags.gearInstalled,
    hasOil: state.flags.hasOil,
    hasRustyKey: state.flags.hasRustyKey,
    clockHour: state.puzzles.clock.hour,
    clockMinute: state.puzzles.clock.minute,
  };
  if (state.scene === 'attic') paintAttic(ctx, flags);
  else if (state.scene === 'workshop') paintWorkshop(ctx, flags);
  else paintTower(ctx, flags);
  // characters
  if (state.scene === 'attic') drawBramble(ctx, 240, 290, t);
  drawMira(ctx, state.walker.x, FLOOR_Y + 40, state.walker.facing, state.walker.phase, t);
  // hotspot glow: hovered one, or all of them in shot mode
  const spots = getHotspots(state.scene, state);
  for (const h of spots) {
    const active = state.hover === h.id || state.showAllHotspots;
    if (!active) continue;
    ctx.save();
    ctx.strokeStyle = state.hover === h.id ? '#fff3c4' : 'rgba(242,193,78,0.75)';
    ctx.lineWidth = state.hover === h.id ? 4 : 2.5;
    ctx.setLineDash([8, 6]);
    ctx.lineDashOffset = -t / 40;
    roundRect(ctx, h.x, h.y, h.w, h.h, 12);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = 'rgba(20,14,30,0.85)';
    const label = h.label;
    ctx.font = 'bold 15px Georgia, serif';
    const w = ctx.measureText(label).width + 18;
    roundRect(ctx, h.x + h.w / 2 - w / 2, h.y - 30, w, 24, 6);
    ctx.fill();
    text(ctx, label, h.x + h.w / 2, h.y - 13, 'bold 15px Georgia, serif', COLORS.gold, 'center');
  }
  renderHUD(ctx, state);
  renderDialogue(ctx, state);
  if (state.puzzles.chest.panel) renderChestPanel(ctx, state);
  if (state.puzzles.clock.panel) renderClockPanel(ctx, state);
  if (state.helpOpen) renderHelp(ctx);
  // toast message
  if (state.toast) {
    ctx.font = 'bold 20px Georgia, serif';
    const w = ctx.measureText(state.toast).width + 36;
    ctx.fillStyle = 'rgba(20,14,30,0.88)';
    roundRect(ctx, 640 - w / 2, 96, w, 40, 10);
    ctx.fill();
    ctx.strokeStyle = COLORS.gold;
    ctx.lineWidth = 1.5;
    roundRect(ctx, 640 - w / 2, 96, w, 40, 10);
    ctx.stroke();
    text(ctx, state.toast, 640, 123, 'bold 20px Georgia, serif', COLORS.parchment, 'center');
  }
  // cursor label near the pointer
  if (state.pointerLabel && state.pointer.x >= 0) {
    ctx.font = '15px Georgia, serif';
    const w = ctx.measureText(state.pointerLabel).width + 16;
    const lx = Math.min(state.pointer.x + 14, 1280 - w - 4);
    const ly = Math.max(state.pointer.y - 30, 60);
    ctx.fillStyle = 'rgba(20,14,30,0.9)';
    roundRect(ctx, lx, ly, w, 24, 6);
    ctx.fill();
    text(ctx, state.pointerLabel, lx + 8, ly + 17, '15px Georgia, serif', COLORS.gold);
  }
}
