// point-click config: canvas size, palette, item and scene ids.
// One job: the constants every other game file shares.
export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 720;
export const FLOOR_Y = 560; // where Mira walks
export const INVENTORY_Y = 640; // top of the inventory strip
export const DIALOGUE_Y = 470; // top of the dialogue box

export const COLORS = {
  night: '#241a33',
  atticWall: '#4a3226',
  atticFloor: '#6b4a2f',
  workshopWall: '#33414f',
  towerWall: '#2c2a4a',
  gold: '#f2c14e',
  brass: '#c98f2d',
  parchment: '#f4e3b2',
  ink: '#2e2118',
  teal: '#5ec4b6',
  rose: '#e07856',
};

export const ITEMS = {
  note: { id: 'note', name: 'Torn Note', color: '#f4e3b2', blurb: 'A note in the clockmaker\'s hand.' },
  rustyKey: { id: 'rustyKey', name: 'Rusty Key', color: '#9a8a7a', blurb: 'Stiff with rust. It needs oil.' },
  oilCan: { id: 'oilCan', name: 'Oil Can', color: '#5ec4b6', blurb: 'Clock oil. One careful drop.' },
  oiledKey: { id: 'oiledKey', name: 'Oiled Key', color: '#f2c14e', blurb: 'The key turns smoothly now.' },
  brassGear: { id: 'brassGear', name: 'Brass Gear', color: '#c98f2d', blurb: 'A gear the Great Clock is missing.' },
};

export const SCENE_IDS = ['attic', 'workshop', 'tower'];
export const SCENE_NAMES = {
  attic: 'The Attic',
  workshop: 'The Workshop',
  tower: 'The Clock Tower',
};

// The chest code, and the time the Great Clock must show. The torn note
// spells both out in words, so the player solves them from the story.
export const CHEST_CODE = [3, 1, 7];
export const CLOCK_TARGET = { hour: 3, minute: 17 };
