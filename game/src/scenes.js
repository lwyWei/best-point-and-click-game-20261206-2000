// point-click scenes: the three rooms Mira can explore, and every
// clickable hotspot in each one. One job: where things are and what a click
// on them means. The actions themselves run in main.js.

export function getHotspots(sceneId, state) {
  const f = state.flags;
  if (sceneId === 'attic') {
    return [
      { id: 'bramble', x: 150, y: 210, w: 190, h: 110, label: 'Bramble the raven', action: 'talk-bramble', walkX: 260 },
      { id: 'note', x: 420, y: 420, w: 220, h: 70, label: f.hasNote ? 'The desk' : 'Torn note', action: 'read-note', walkX: 530 },
      { id: 'rug-key', x: 560, y: 556, w: 300, h: 68, label: f.hasRustyKey ? 'The rug' : 'Something under the rug', action: 'take-rusty-key', walkX: 700 },
      { id: 'chest', x: 880, y: 460, w: 150, h: 100, label: f.chestOpen ? 'Open chest' : 'Locked chest', action: 'open-chest', walkX: 955 },
      { id: 'window', x: 990, y: 80, w: 180, h: 180, label: 'Moonlit window', action: 'look-window', walkX: 1080 },
      { id: 'door-workshop', x: 60, y: 300, w: 110, h: 260, label: 'To the Workshop', action: 'exit-workshop', walkX: 120 },
    ];
  }
  if (sceneId === 'workshop') {
    return [
      { id: 'oil-can', x: 700, y: 370, w: 90, h: 80, label: f.hasOil ? 'The workbench' : 'Oil can', action: 'take-oil', walkX: 740 },
      { id: 'shelves', x: 80, y: 140, w: 300, h: 180, label: 'Jars of spare parts', action: 'look-shelves', walkX: 230 },
      { id: 'wall-clock', x: 1010, y: 80, w: 140, h: 140, label: 'Stopped wall clock', action: 'look-wall-clock', walkX: 1080 },
      { id: 'tower-door', x: 980, y: 300, w: 130, h: 260, label: f.doorUnlocked ? 'To the Clock Tower' : 'Locked tower door', action: 'tower-door', walkX: 1045 },
      { id: 'door-attic', x: 60, y: 300, w: 110, h: 260, label: 'To the Attic', action: 'exit-attic', walkX: 120 },
    ];
  }
  // tower
  return [
    { id: 'great-clock', x: 590, y: 130, w: 340, h: 340, label: 'The Great Clock', action: 'open-clock', walkX: 760 },
    { id: 'gear-socket', x: 700, y: 490, w: 120, h: 60, label: f.gearInstalled ? 'Gear in place' : 'Empty gear socket', action: 'install-gear', walkX: 760 },
    { id: 'crank', x: 1040, y: 450, w: 90, h: 90, label: 'Winding crank', action: 'wind-crank', walkX: 1085 },
    { id: 'dawn-window', x: 90, y: 90, w: 180, h: 180, label: 'Dawn over the town', action: 'look-dawn', walkX: 180 },
    { id: 'door-workshop', x: 60, y: 300, w: 110, h: 260, label: 'To the Workshop', action: 'exit-workshop', walkX: 120 },
  ];
}

export function hotspotAt(sceneId, state, x, y) {
  const list = getHotspots(sceneId, state);
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

// Where Mira stands when a scene opens.
export const SCENE_ENTRY = { attic: 420, workshop: 200, tower: 300 };
