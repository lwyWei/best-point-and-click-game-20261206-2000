// point-click art: every painted background and character, drawn on canvas.
// One job: how the game looks. No game logic lives here.

import { COLORS, FLOOR_Y } from './config.js';

function wallGradient(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, 640);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 640);
}

function floorBoards(ctx, colorA, colorB) {
  ctx.fillStyle = colorA;
  ctx.fillRect(0, FLOOR_Y, 1280, 160);
  ctx.fillStyle = colorB;
  for (let x = 0; x < 1280; x += 128) ctx.fillRect(x, FLOOR_Y, 4, 160);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, FLOOR_Y, 1280, 6);
}

function moonWindow(ctx, x, y, r, skyTop, skyBottom) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  const g = ctx.createLinearGradient(0, y - r, 0, y + r);
  g.addColorStop(0, skyTop);
  g.addColorStop(1, skyBottom);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath();
  ctx.arc(x + r * 0.3, y - r * 0.3, r * 0.28, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff8e0';
  for (const [sx, sy] of [[-0.5, -0.4], [-0.2, 0.2], [0.45, 0.35], [0.1, -0.55]]) {
    ctx.beginPath();
    ctx.arc(x + sx * r, y + sy * r, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x + r, y);
  ctx.moveTo(x, y - r);
  ctx.lineTo(x, y + r);
  ctx.stroke();
}

function rug(ctx, x, y, w, h) {
  ctx.fillStyle = '#7a3b2e';
  roundRect(ctx, x, y, w, h, 18);
  ctx.fill();
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 4;
  roundRect(ctx, x + 12, y + 10, w - 24, h - 20, 12);
  ctx.stroke();
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + h / 2, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a3b2e';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + h / 2, 12, 0, Math.PI * 2);
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function chest(ctx, x, y, w, h, open) {
  ctx.fillStyle = '#5a3a22';
  roundRect(ctx, x, y, w, h, 8);
  ctx.fill();
  ctx.fillStyle = '#7a5230';
  roundRect(ctx, x, y, w, h * 0.45, 8);
  ctx.fill();
  ctx.fillStyle = '#c98f2d';
  ctx.fillRect(x + w / 2 - 10, y + h * 0.32, 20, 22);
  ctx.fillRect(x + 8, y + 6, 10, h - 12);
  ctx.fillRect(x + w - 18, y + 6, 10, h - 12);
  if (open) {
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h * 0.55, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h * 0.55, 18, 0, Math.PI * 2);
    ctx.fill();
  }
}

function desk(ctx, x, y) {
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(x, y, 220, 16);
  ctx.fillRect(x + 10, y + 16, 14, 90);
  ctx.fillRect(x + 196, y + 16, 14, 90);
  ctx.fillStyle = '#f4e3b2';
  ctx.save();
  ctx.translate(x + 110, y - 18);
  ctx.rotate(-0.06);
  ctx.fillRect(-42, -26, 84, 52);
  ctx.restore();
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 82, y - 34);
  ctx.lineTo(x + 138, y - 34);
  ctx.moveTo(x + 82, y - 22);
  ctx.lineTo(x + 128, y - 22);
  ctx.stroke();
  // candle
  ctx.fillStyle = '#f7ead0';
  ctx.fillRect(x + 176, y - 44, 12, 30);
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.arc(x + 182, y - 50, 7, 0, Math.PI * 2);
  ctx.fill();
}

function door(ctx, x, y, w, h, color, label) {
  ctx.fillStyle = color;
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 3;
  roundRect(ctx, x + 10, y + 12, w - 20, h - 24, 6);
  ctx.stroke();
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath();
  ctx.arc(x + w - 22, y + h / 2, 7, 0, Math.PI * 2);
  ctx.fill();
  if (label) {
    ctx.fillStyle = '#f4e3b2';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + w / 2, y - 10);
  }
}

// --- Scene painters -------------------------------------------------------

export function paintAttic(ctx, flags) {
  wallGradient(ctx, '#5a3d2c', '#3a2718');
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  for (let x = 0; x < 1280; x += 160) ctx.fillRect(x, 0, 26, 560);
  moonWindow(ctx, 1080, 170, 86, '#1c1440', '#6b4a7a');
  // raven perch
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(150, 300);
  ctx.lineTo(330, 300);
  ctx.stroke();
  ctx.fillStyle = '#2e2118';
  ctx.fillRect(240, 300, 10, 60);
  // desk + rug + chest + door
  desk(ctx, 420, 470);
  rug(ctx, 560, 560, 300, 64);
  // the rusty key peeks out from under the rug until Mira takes it
  if (!flags.hasRustyKey) {
    ctx.fillStyle = '#9a8a7a';
    ctx.beginPath();
    ctx.arc(826, 566, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(834, 563, 22, 6);
  }
  chest(ctx, 880, 470, 150, 90, flags.chestOpen);
  door(ctx, 60, 300, 110, 260, '#6b4a2f', 'Workshop');
  floorBoards(ctx, '#6b4a2f', '#5a3d2c');
  // scattered gears on the floor
  ctx.strokeStyle = '#c98f2d';
  ctx.lineWidth = 4;
  for (const [gx, gy, gr] of [[700, 610, 16], [740, 622, 11], [1010, 620, 13]]) {
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(gx, gy, 4, 0, Math.PI * 2);
    ctx.stroke();
  }
}

export function paintWorkshop(ctx, flags) {
  wallGradient(ctx, '#3d4c5e', '#26313d');
  // shelves with jars and tools
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(80, 190, 300, 14);
  ctx.fillRect(80, 300, 300, 14);
  for (const [jx, jy, c] of [[110, 150, '#5ec4b6'], [170, 150, '#e07856'], [230, 150, '#f2c14e'], [290, 150, '#8fb8a8'], [120, 260, '#c98f2d'], [200, 260, '#5ec4b6'], [280, 260, '#e07856']]) {
    ctx.fillStyle = c;
    roundRect(ctx, jx, jy, 40, 40, 6);
    ctx.fill();
  }
  // workbench
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(480, 440, 380, 20);
  ctx.fillRect(500, 460, 18, 100);
  ctx.fillRect(822, 460, 18, 100);
  // the oil can, sitting on the bench until Mira takes it
  if (!flags.hasOil) {
    ctx.fillStyle = '#5ec4b6';
    ctx.beginPath();
    ctx.arc(740, 416, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(732, 388, 12, 14);
    ctx.beginPath();
    ctx.moveTo(754, 400);
    ctx.lineTo(772, 386);
    ctx.lineTo(772, 402);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#c98f2d';
  ctx.beginPath();
  ctx.arc(600, 420, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a5a1e';
  ctx.beginPath();
  ctx.arc(600, 420, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a5a1e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(700, 440);
  ctx.lineTo(760, 380);
  ctx.stroke();
  // wall clock
  ctx.fillStyle = '#f4e3b2';
  ctx.beginPath();
  ctx.arc(1080, 150, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(1080, 150, 62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(1080, 150);
  ctx.lineTo(1080, 108);
  ctx.moveTo(1080, 150);
  ctx.lineTo(1112, 150);
  ctx.stroke();
  // tower door
  door(ctx, 980, 300, 130, 260, '#2c2a4a', flags.doorUnlocked ? 'Clock Tower' : 'Locked Door');
  if (!flags.doorUnlocked) {
    ctx.fillStyle = '#c98f2d';
    ctx.fillRect(1080, 420, 16, 26);
    ctx.beginPath();
    ctx.arc(1088, 414, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  door(ctx, 60, 300, 110, 260, '#6b4a2f', 'Attic');
  floorBoards(ctx, '#4a3a2c', '#3a2c20');
}

export function paintTower(ctx, flags) {
  wallGradient(ctx, '#34325e', '#1e1c38');
  // stone blocks
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 40; y < 560; y += 80) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  // dawn window
  ctx.save();
  ctx.beginPath();
  ctx.arc(180, 180, 90, 0, Math.PI * 2);
  ctx.clip();
  const g = ctx.createLinearGradient(0, 90, 0, 270);
  g.addColorStop(0, '#2c2a6e');
  g.addColorStop(0.6, '#e07856');
  g.addColorStop(1, '#f2c14e');
  ctx.fillStyle = g;
  ctx.fillRect(90, 90, 180, 180);
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.arc(180, 230, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(180, 180, 90, 0, Math.PI * 2);
  ctx.stroke();
  // the Great Clock
  const cx = 760, cy = 300, r = 170;
  ctx.fillStyle = '#f4e3b2';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c98f2d';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#2e2118';
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let h = 1; h <= 12; h++) {
    const a = (h / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(String(h), cx + Math.cos(a) * (r - 34), cy + Math.sin(a) * (r - 34));
  }
  // hands at the state's current time
  const ha = ((flags.clockHour % 12) + flags.clockMinute / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  const ma = (flags.clockMinute / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(ha) * 82, cy + Math.sin(ha) * 82);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(ma) * 122, cy + Math.sin(ma) * 122);
  ctx.stroke();
  ctx.fillStyle = '#c98f2d';
  ctx.beginPath();
  ctx.arc(cx, cy, 12, 0, Math.PI * 2);
  ctx.fill();
  // gear socket under the clock
  ctx.fillStyle = '#8a5a1e';
  ctx.fillRect(700, 490, 120, 60);
  if (flags.gearInstalled) {
    ctx.strokeStyle = '#f2c14e';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(760, 520, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(760, 520, 8, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#f4e3b2';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('empty socket', 760, 525);
  }
  // winding crank
  ctx.strokeStyle = '#c98f2d';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(1060, 520);
  ctx.lineTo(1060, 470);
  ctx.lineTo(1100, 470);
  ctx.stroke();
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath();
  ctx.arc(1100, 470, 12, 0, Math.PI * 2);
  ctx.fill();
  door(ctx, 60, 300, 110, 260, '#33414f', 'Workshop');
  floorBoards(ctx, '#3a3348', '#2c2838');
}

// --- Characters -----------------------------------------------------------

export function drawMira(ctx, x, y, facing, walkPhase, t) {
  ctx.save();
  ctx.translate(x, y);
  const bob = walkPhase ? Math.sin(walkPhase) * 3 : Math.sin(t / 300) * 1.5;
  // legs
  ctx.strokeStyle = '#3a2c20';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  const step = walkPhase ? Math.sin(walkPhase) * 10 : 0;
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(-8 + step, 0);
  ctx.moveTo(0, -34);
  ctx.lineTo(8 - step, 0);
  ctx.stroke();
  // apron dress
  ctx.fillStyle = '#5ec4b6';
  ctx.beginPath();
  ctx.moveTo(-16, -34 + bob * 0.3);
  ctx.lineTo(16, -34 + bob * 0.3);
  ctx.lineTo(22, 2 + bob * 0.3);
  ctx.lineTo(-22, 2 + bob * 0.3);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f4e3b2';
  ctx.fillRect(-14, -30 + bob * 0.3, 28, 18);
  // arms
  ctx.strokeStyle = '#e8b48c';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-12, -52 + bob * 0.3);
  ctx.lineTo(-20, -30 + bob * 0.3);
  ctx.moveTo(12, -52 + bob * 0.3);
  ctx.lineTo(20, -30 + bob * 0.3);
  ctx.stroke();
  // head + hair
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath();
  ctx.arc(0, -66 + bob * 0.3, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6b3a1e';
  ctx.beginPath();
  ctx.arc(0, -70 + bob * 0.3, 15, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-15, -72 + bob * 0.3, 6, 26);
  ctx.fillRect(9, -72 + bob * 0.3, 6, 26);
  // eyes
  ctx.fillStyle = '#2e2118';
  ctx.beginPath();
  ctx.arc(-5 * facing, -66 + bob * 0.3, 2, 0, Math.PI * 2);
  ctx.arc(5 * facing, -66 + bob * 0.3, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBramble(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x, y);
  const blink = (t % 3000) < 120 ? 0.2 : 1;
  // tail
  ctx.fillStyle = '#1c1440';
  ctx.beginPath();
  ctx.moveTo(-14, 6);
  ctx.lineTo(-34, 22);
  ctx.lineTo(-8, 16);
  ctx.closePath();
  ctx.fill();
  // body
  ctx.fillStyle = '#241a33';
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 34, 0.15, 0, Math.PI * 2);
  ctx.fill();
  // brass gear on the chest
  ctx.strokeStyle = '#c98f2d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(2, 4, 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(2, 4, 3, 0, Math.PI * 2);
  ctx.stroke();
  // wing
  ctx.fillStyle = '#1c1440';
  ctx.beginPath();
  ctx.ellipse(-8, 2, 18, 22, 0.5, 0, Math.PI * 2);
  ctx.fill();
  // head + beak
  ctx.fillStyle = '#241a33';
  ctx.beginPath();
  ctx.arc(12, -30, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath();
  ctx.moveTo(24, -34);
  ctx.lineTo(42, -28);
  ctx.lineTo(24, -22);
  ctx.closePath();
  ctx.fill();
  // eye
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath();
  ctx.arc(16, -34, 4 * blink, 0, Math.PI * 2);
  ctx.fill();
  // little clockmaker hat
  ctx.fillStyle = '#5ec4b6';
  ctx.fillRect(0, -48, 24, 6);
  ctx.fillRect(4, -58, 16, 12);
  ctx.restore();
}

export { COLORS };
