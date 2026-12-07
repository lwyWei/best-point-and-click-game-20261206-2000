// point-click dialogue: what Bramble the clockwork raven says, and what he
// remembers. One job: the conversation. Lines change with the story flags,
// so the raven remembers what the player has already done.

export function brambleLines(flags) {
  // Returns the queue of {speaker, text} lines for talking to Bramble now.
  if (!flags.metBramble) {
    return [
      { speaker: 'Bramble', text: 'Caw! A visitor, at this hour? The Great Clock stopped at midnight, and dawn is coming.' },
      { speaker: 'Mira', text: 'Then I have until dawn to fix it. Where do I start?' },
      { speaker: 'Bramble', text: 'The old clockmaker left a note on the desk. Read it. And mind the chest — it only opens for a number it trusts.' },
      { speaker: 'Bramble', text: 'Raven counts three. Moon counts one. Clock counts seven. That is all I will say. Caw!' },
    ];
  }
  if (!flags.chestOpen) {
    return [
      { speaker: 'Bramble', text: 'The chest, Mira. Three numbers. The note knows them, if you read it properly.' },
      { speaker: 'Bramble', text: 'Raven counts three. Moon counts one. Clock counts seven.' },
    ];
  }
  if (!flags.gearInstalled) {
    return [
      { speaker: 'Bramble', text: 'A brass gear! The tower clock lost that gear years ago. Take it to the tower — but the door is locked, and your key is rusted stiff.' },
      { speaker: 'Bramble', text: 'There is oil in the workshop. Oil the key, then the door will listen.' },
    ];
  }
  if (!flags.clockSet) {
    return [
      { speaker: 'Bramble', text: 'The gear is in! Now the hands, Mira. The note says the clock must show the hour the clockmaker loved best.' },
      { speaker: 'Bramble', text: 'Three past seventeen minutes. Click the hands until they read 3:17, then wind the crank.' },
    ];
  }
  return [
    { speaker: 'Bramble', text: 'Listen — can you hear it? Tick... tock... The Great Clock lives again. Dawn is saved, Mira. Caw!' },
  ];
}

export function noteLines() {
  return [
    { speaker: 'Torn Note', text: '"If you are reading this, the Great Clock has stopped again. The spare gear sleeps in my chest."' },
    { speaker: 'Torn Note', text: '"The chest opens for three numbers: the raven counts three, the moon counts one, the clock counts seven."' },
    { speaker: 'Torn Note', text: '"When the gear is home, set the hands to the hour I loved best — three past seventeen minutes — and wind it. — Your master"' },
  ];
}

export function hintLine(flags) {
  if (!flags.hasNote) return 'Something on the desk catches the candlelight.';
  if (!flags.chestOpen) return 'The chest has three brass dials. The note knows the numbers.';
  if (!flags.hasGear) return 'The chest is open. Take the gear.';
  if (!flags.hasOiledKey) return 'The tower door is locked. The rusty key needs oil — the workshop has an oil can.';
  if (!flags.doorUnlocked) return 'Use the oiled key on the tower door.';
  if (!flags.gearInstalled) return 'Fit the brass gear into the socket under the Great Clock.';
  if (!flags.clockSet) return 'Set the clock hands to 3:17, then wind the crank.';
  return 'Wind the crank and wake the Great Clock!';
}
