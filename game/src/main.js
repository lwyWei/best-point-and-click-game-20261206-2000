// point-click main: the game itself. One job: the state machine, the loop,
// and what every click does. Boots from ?shot= for staged screenshots:
// title, play, puzzle, win (plus workshop / tower for testing).

import { GAME_WIDTH, GAME_HEIGHT, FLOOR_Y } from './config.js';
import { createInventory, addItem, removeItem, hasItem, combine, slotAt } from './inventory.js';
import { createPuzzles, chestDigitRect, chestArrowRect, tryChestCode, nudgeHour, nudgeMinute, crankWorks } from './puzzles.js';
import { createWalker, walkTo, updateWalker, enterScene } from './explore.js';
import { brambleLines, noteLines, hintLine } from './dialogue.js';
import { render } from './render.js';
import { createPointer, toGameCoords, pickAt, hoverLabel } from './point-click.js';
import { sfx, ensureAudio, toggleMute, isMuted } from './sound.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

function freshState() {
  return {
    screen: 'title',
    scene: 'attic',
    flags: {
      metBramble: false, hasNote: false, hasRustyKey: false, hasOil: false,
      hasGear: false, chestOpen: false, doorUnlocked: false,
      gearInstalled: false, clockSet: false,
    },
    inventory: createInventory(),
    puzzles: createPuzzles(),
    walker: createWalker(),
    dialogue: [],
    toast: '',
    toastUntil: 0,
    helpOpen: false,
    muted: false,
    hover: null,
    pointer: createPointer(),
    pointerLabel: '',
    showAllHotspots: false,
    moves: 0,
  };
}

let state = freshState();

function say(text, ms) {
  state.toast = text;
  state.toastUntil = performance.now() + (ms || 2800);
}

function startGame() {
  state.screen = 'play';
  ensureAudio();
  sfx.pickup();
  say('Find the clockmaker’s note. Bramble the raven may know more.');
}

// --- hotspot actions: what happens when Mira reaches what she clicked ---

function useSelectedOn(hotspot) {
  const sel = state.inventory.selected;
  if (!sel) return false;
  if (hotspot.id === 'tower-door' && sel === 'oiledKey') {
    state.flags.doorUnlocked = true;
    state.inventory.selected = null; // used up: clear the selection
    sfx.unlock();
    say('The oiled key turns! The tower door is unlocked.');
    enterScene(state, 'tower');
    return true;
  }
  if (hotspot.id === 'gear-socket' && sel === 'brassGear') {
    removeItem(state.inventory, 'brassGear');
    state.flags.gearInstalled = true;
    state.flags.hasGear = false;
    sfx.unlock();
    say('The brass gear clicks home. Now set the hands to 3:17.');
    return true;
  }
  say('That does not work here.');
  sfx.wrong();
  return true;
}

function doHotspotAction(hotspot) {
  const f = state.flags;
  const id = hotspot.action;
  if (id === 'talk-bramble') {
    state.dialogue = brambleLines(f);
    f.metBramble = true;
    sfx.talk();
  } else if (id === 'read-note') {
    if (!f.hasNote) {
      addItem(state.inventory, 'note');
      f.hasNote = true;
      sfx.pickup();
    }
    state.dialogue = noteLines();
  } else if (id === 'take-rusty-key') {
    if (!f.hasRustyKey) {
      addItem(state.inventory, 'rustyKey');
      f.hasRustyKey = true;
      sfx.pickup();
      say('A rusty key was hidden under the rug!');
    } else say('Just the rug, and dust.');
  } else if (id === 'open-chest') {
    if (f.chestOpen) {
      if (!f.hasGear) {
        addItem(state.inventory, 'brassGear');
        f.hasGear = true;
        sfx.pickup();
        say('You take the brass gear from the chest!');
      } else say('The chest is empty now.');
    } else {
      state.puzzles.chest.panel = true;
      sfx.click();
    }
  } else if (id === 'look-window') {
    say('The moon is high. Dawn is only hours away.');
  } else if (id === 'exit-workshop') {
    sfx.click();
    enterScene(state, 'workshop');
  } else if (id === 'exit-attic') {
    sfx.click();
    enterScene(state, 'attic');
  } else if (id === 'take-oil') {
    if (!f.hasOil) {
      addItem(state.inventory, 'oilCan');
      f.hasOil = true;
      sfx.pickup();
      say('You take the oil can. The rusty key will like this.');
    } else say('The bench is tidy now.');
  } else if (id === 'look-shelves') {
    say('Jars of spare parts — springs, screws, and one very smug-looking gear mould.');
  } else if (id === 'look-wall-clock') {
    say('Stopped at midnight, like every clock in town.');
  } else if (id === 'tower-door') {
    if (f.doorUnlocked) {
      sfx.click();
      enterScene(state, 'tower');
    } else if (state.inventory.selected === 'oiledKey') {
      useSelectedOn(hotspot);
    } else if (hasItem(state.inventory, 'rustyKey')) {
      say('Locked — and the rusty key would jam. Oil it first.');
      sfx.wrong();
    } else {
      say('Locked tight. The tower door needs a key.');
      sfx.wrong();
    }
  } else if (id === 'open-clock') {
    state.puzzles.clock.panel = true;
    sfx.click();
  } else if (id === 'install-gear') {
    if (f.gearInstalled) say('The gear is already in place, turning slowly.');
    else if (state.inventory.selected === 'brassGear') useSelectedOn(hotspot);
    else if (hasItem(state.inventory, 'brassGear')) say('Select the brass gear in your inventory, then click the socket.');
    else say('The socket is empty — it needs a gear.');
  } else if (id === 'wind-crank') {
    if (crankWorks(f, state.puzzles)) {
      state.screen = 'win';
      sfx.win();
    } else if (!f.gearInstalled) {
      say('The crank spins freely. A gear is missing.');
      sfx.wrong();
    } else {
      say('The hands are wrong. Set them to 3:17 first.');
      sfx.wrong();
    }
  } else if (id === 'look-dawn') {
    say('A thin gold line on the horizon. Dawn is coming — hurry, Mira.');
  }
}

// --- puzzle panel clicks ---------------------------------------------------

function clickChestPanel(x, y) {
  const p = state.puzzles.chest;
  for (let i = 0; i < 3; i++) {
    const up = chestArrowRect(i, 'up');
    const dn = chestArrowRect(i, 'down');
    if (x >= up.x && x <= up.x + up.w && y >= up.y && y <= up.y + up.h) {
      p.digits[i] = (p.digits[i] + 1) % 10;
      sfx.tick();
      return;
    }
    if (x >= dn.x && x <= dn.x + dn.w && y >= dn.y && y <= dn.y + dn.h) {
      p.digits[i] = (p.digits[i] + 9) % 10;
      sfx.tick();
      return;
    }
  }
  if (x >= 560 && x <= 720 && y >= 480 && y <= 524) {
    if (tryChestCode(state.puzzles)) {
      state.flags.chestOpen = true;
      sfx.unlock();
      say('Click! The chest opens — a brass gear gleams inside!');
    } else {
      sfx.wrong();
      say('The dials refuse to turn. Wrong numbers.');
    }
    return;
  }
  if (y >= 530) p.panel = false;
}

function clickClockPanel(x, y) {
  const c = state.puzzles.clock;
  if (x >= 470 && x <= 620 && y >= 420 && y <= 468) {
    nudgeHour(state.puzzles);
    state.flags.clockSet = c.set;
    sfx.tick();
    if (c.set) say('The hands read 3:17! Now wind the crank.');
    return;
  }
  if (x >= 660 && x <= 810 && y >= 420 && y <= 468) {
    nudgeMinute(state.puzzles);
    state.flags.clockSet = c.set;
    sfx.tick();
    if (c.set) say('The hands read 3:17! Now wind the crank.');
    return;
  }
  if (y >= 530) state.puzzles.clock.panel = false;
}

// --- pointer events ---------------------------------------------------------

function onMove(e) {
  const p = toGameCoords(canvas, e);
  state.pointer.x = p.x;
  state.pointer.y = p.y;
  if (state.screen !== 'play' || state.dialogue.length > 0) {
    state.hover = null;
    state.pointerLabel = state.screen === 'play' ? hoverLabel(pickAt(state, p.x, p.y)) : '';
    return;
  }
  const picked = pickAt(state, p.x, p.y);
  state.hover = picked && picked.kind === 'hotspot' ? picked.hotspot.id : null;
  state.pointerLabel = hoverLabel(picked);
  canvas.style.cursor = picked ? 'pointer' : 'default';
}

function onClick(e) {
  const p = toGameCoords(canvas, e);
  state.moves += 1;
  ensureAudio();
  if (state.screen === 'title') { startGame(); return; }
  if (state.screen === 'win') { state = freshState(); startGame(); return; }
  if (state.helpOpen) { state.helpOpen = false; return; }
  if (state.puzzles.chest.panel) { clickChestPanel(p.x, p.y); return; }
  if (state.puzzles.clock.panel) { clickClockPanel(p.x, p.y); return; }
  if (state.dialogue.length > 0) {
    state.dialogue.shift();
    sfx.talk();
    return;
  }
  const picked = pickAt(state, p.x, p.y);
  if (!picked) {
    // Clicking empty floor: Mira walks there.
    if (p.y < 640) walkTo(state.walker, p.x, null);
    return;
  }
  if (picked.kind === 'button') {
    if (picked.id === 'sound') { state.muted = toggleMute(); }
    else if (picked.id === 'help') { state.helpOpen = true; }
    else if (picked.id === 'restart') { state = freshState(); startGame(); }
    sfx.click();
    return;
  }
  if (picked.kind === 'item') {
    const id = picked.id;
    if (state.inventory.selected && state.inventory.selected !== id) {
      const res = combine(state.inventory, state.inventory.selected, id);
      say(res.text);
      if (res.ok) sfx.unlock();
      else sfx.wrong();
    } else {
      state.inventory.selected = state.inventory.selected === id ? null : id;
      sfx.click();
    }
    return;
  }
  if (picked.kind === 'hotspot') {
    const h = picked.hotspot;
    if (state.inventory.selected && (h.id === 'tower-door' || h.id === 'gear-socket')) {
      walkTo(state.walker, h.walkX, () => useSelectedOn(h));
      return;
    }
    state.inventory.selected = null;
    walkTo(state.walker, h.walkX, () => doHotspotAction(h));
  }
}

canvas.addEventListener('mousemove', onMove);
canvas.addEventListener('click', onClick);
window.addEventListener('keydown', (e) => {
  if (e.key === 'm' || e.key === 'M') state.muted = toggleMute();
  if (e.key === 'h' || e.key === 'H') state.helpOpen = !state.helpOpen;
  if (e.key === 'Escape') {
    state.puzzles.chest.panel = false;
    state.puzzles.clock.panel = false;
    state.helpOpen = false;
  }
});

// --- staged screenshots -----------------------------------------------------
// ?shot=title | play | puzzle | win (workshop / tower for testing).
// Each one sets the game up deterministically so a screenshot shows the
// moment at its best: cover first, hotspots glowing, dialogue on screen.

function stageShot(shot) {
  if (shot === 'play') {
    state.screen = 'play';
    state.flags.metBramble = true;
    state.flags.hasNote = true;
    state.flags.hasRustyKey = true;
    addItem(state.inventory, 'note');
    addItem(state.inventory, 'rustyKey');
    state.walker.x = 100; // left of the dialogue box, by the Workshop door
    state.showAllHotspots = true;
    state.dialogue = [{ speaker: 'Bramble', text: 'Raven counts three. Moon counts one. Clock counts seven. That is all I will say. Caw!' }];
  } else if (shot === 'puzzle') {
    state.screen = 'play';
    state.flags.metBramble = true;
    state.flags.hasNote = true;
    state.flags.hasRustyKey = true;
    addItem(state.inventory, 'note');
    addItem(state.inventory, 'rustyKey');
    state.walker.x = 955;
    state.puzzles.chest.panel = true;
    state.puzzles.chest.digits = [3, 1, 6];
  } else if (shot === 'win') {
    state.screen = 'win';
    state.moves = 47;
  } else if (shot === 'workshop') {
    state.screen = 'play';
    state.flags.hasNote = true;
    state.flags.hasRustyKey = true;
    state.flags.chestOpen = true;
    state.flags.hasGear = true;
    addItem(state.inventory, 'note');
    addItem(state.inventory, 'brassGear');
    addItem(state.inventory, 'rustyKey');
    state.walker.x = 700;
    state.showAllHotspots = true;
    enterScene(state, 'workshop');
    state.walker.x = 700;
  } else if (shot === 'tower') {
    state.screen = 'play';
    state.flags.hasNote = true;
    state.flags.chestOpen = true;
    state.flags.hasGear = true;
    state.flags.doorUnlocked = true;
    state.flags.gearInstalled = true;
    state.flags.hasOiledKey = true;
    state.flags.clockSet = true;
    state.puzzles.clock.hour = 3;
    state.puzzles.clock.minute = 17;
    state.puzzles.clock.set = true;
    addItem(state.inventory, 'note');
    state.walker.x = 950;
    state.showAllHotspots = true;
    enterScene(state, 'tower');
    state.walker.x = 950;
  }
  // title is the default: nothing to stage.
}

const params = new URLSearchParams(window.location.search);
stageShot(params.get('shot') || 'title');

// A read-only handle for play-testing (screenshots and automated walkthroughs).
Object.defineProperty(window, '__game', { get: () => state });

// --- game loop ---------------------------------------------------------------

let last = performance.now();
let firstFrame = true;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (state.toast && now > state.toastUntil) state.toast = '';
  if (state.screen === 'play') updateWalker(state.walker, dt, () => sfx.walk());
  ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  render(ctx, state, now);
  if (firstFrame) {
    firstFrame = false;
    window.__shotReady = true;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
