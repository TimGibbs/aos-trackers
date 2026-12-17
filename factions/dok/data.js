// Faction mechanic data for Daughters of Khaine, Age of Sigmar 4th edition
// (Battletome: Daughters of Khaine, 2026, and the Spearhead rules).
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.

window.DOK_DATA = {
  // Rules Updates document the `updates` notes below were checked against.
  rulesUpdates: "November 2026",

  // Where the latest official rules are published. `for` lists the mode and
  // army ids each one covers.
  sources: [
    { name: "Battletome: Daughters of Khaine (2026)", covers: "Battle traits, blood rites, Blessings of Khaine, warscrolls, and the Champions of the Arena and Zainthar Kai Armies of Renown", where: "Printed book", for: ["battletome", "arena", "zainthar"] },
    { name: "Scourge of Ghyran: Daughters of Khaine", covers: "Coven Zealots and Arena Veterans battle formations, the Bloodshadow Rites prayer lore, and the Bloodwrack Shrine and Krethusa the Croneseer warscrolls", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
    { name: "General's Handbook 2026-27", covers: "Magma-Tunnel Map (Sparks of Aqshy)", where: "Printed book", for: ["battletome"] },
    { name: "Rules of Renown: Armies of Renown", covers: "The Croneseer's Pariahs", where: "Free download from Warhammer Community", download: true, for: ["pariahs"] },
    { name: "Spearhead: Heartflayer Troupe", covers: "Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["spearhead"] },
    { name: "Spearhead: Khainite Shadow Coven", covers: "Boiling Blood", where: "Free download from Warhammer Community", download: true, for: ["spearhead"] }
  ],

  // Heroes that can be anointed (Anointed Ritualist needs a non-UNIQUE
  // Daughters of Khaine HERO) and the EXALTED ability on each warscroll.
  // Anointed Ritualist: friendly anointed units treat the EXALTED abilities on
  // the warscrolls of destroyed friendly anointed units as if they were on
  // their own warscroll, so Exalted abilities pile up as heroes are sacrificed.
  heroes: [
    {
      id: "slaughter-queen",
      name: "Slaughter Queen",
      exalted: {
        name: "Fanatical Blademaster",
        timing: "Once per turn (army), your hero phase",
        effect: "Pick a friendly Daughters of Khaine unit within 12\" and roll a D6. On a 3+, that unit gets the effect of one blessing that is not active, until your next turn. If you have used Blessings of Khaine 3 or more times, it gets two.",
        scalesWithUses: 3
      }
    },
    {
      id: "hag-queen",
      name: "Hag Queen",
      exalted: {
        name: "Catechisms of Violence",
        timing: "Once per turn (army), any combat phase",
        effect: "After a friendly Daughters of Khaine unit within 12\" uses a Fight ability, a friendly Priest within 12\" gains 1 ritual point."
      }
    },
    {
      id: "high-gladiatrix",
      name: "High Gladiatrix",
      exalted: {
        name: "Paragon of Slaughter",
        timing: "Once per turn (army), your hero phase",
        effect: "Pick a friendly Daughters of Khaine Infantry unit within 12\". Add 1 to the Rend of its melee weapons this turn. If this unit is not in combat, you need a 3+ on a D6 for it to work."
      }
    },
    {
      id: "melusai-ironscale",
      name: "Melusai Ironscale",
      exalted: {
        name: "Ironscale's Fury",
        timing: "Once per turn (army), any combat phase",
        effect: "Pick friendly Daughters of Khaine units in combat range. For the rest of the phase, each time a model in a target unit is slain by a combat attack, roll a dice (two for Blood Sisters or Blood Stalkers). Each 5+ inflicts 1 mortal damage on the attacking unit.",
        updates: [{ page: 40 }]
      }
    },
    {
      id: "scourge-ironscale",
      name: "Scourge of Aqshy Melusai Ironscale",
      exalted: {
        name: "Frenzied Slaughter",
        timing: "Once per turn (army), your hero phase",
        effect: "Pick a friendly Daughters of Khaine unit within 12\" and roll a dice. If it is below your army's fury level, this unit and the target get +1 Attacks until your next turn. You can re-roll it if this unit is in combat."
      }
    },
    {
      id: "bloodwrack-medusa",
      name: "Bloodwrack Medusa",
      exalted: {
        name: "Arcane Resonance",
        timing: "Passive",
        effect: "Add 1 to casting rolls for Summon spells and to banishment rolls for this unit."
      }
    },
    {
      id: "bloodwrack-shrine",
      name: "Bloodwrack Shrine",
      exalted: {
        name: "Aura of Agony",
        timing: "Once per turn (army), your hero phase",
        effect: "Until your next turn, enemy Manifestations can't be set up within 12\" of this unit, and it has Ward (4+) against mortal damage from spells, prayers and manifestations."
      }
    },
    {
      id: "hag-queen-cauldron",
      name: "Hag Queen on Cauldron of Blood",
      exalted: {
        name: "Wrathful Repulsion",
        timing: "Once per turn (army), any combat phase",
        effect: "Pick a friendly Daughters of Khaine unit within 12\" that is fighting a unit that charged this turn. It has Ward (5+) for the rest of the turn. Pick a second unit if a Slaughter Queen on Cauldron of Blood is on the battlefield."
      }
    },
    {
      id: "slaughter-queen-cauldron",
      name: "Slaughter Queen on Cauldron of Blood",
      exalted: {
        name: "Icon of Slaughter",
        timing: "Passive",
        effect: "When a friendly Daughters of Khaine unit within 12\" uses Rally, make 3 extra rally rolls. If a Hag Queen on Cauldron of Blood is on the battlefield, also gain D3 rally points."
      }
    },
    { id: "other", name: "Other hero", exalted: null }
  ],

  // Errata to the Blood Rites battle trait, shown with the rites.
  ritesRule: {
    updates: [{ page: 40 }]
  },

  // Ways to perform a blood rite. Only one blood rite can be performed per
  // unit destroyed.
  rites: [
    {
      id: "anointed-kill",
      name: "Anointed kill",
      text: "An enemy unit was destroyed after taking damage from a friendly anointed unit's combat attacks this turn."
    },
    {
      id: "anointed-slain",
      name: "Anointed sacrifice",
      text: "A friendly anointed unit was destroyed. (Use the button in the Anointed panel to also pick a successor.)"
    },
    {
      id: "objective-sacrifice",
      name: "Martyr on an objective",
      text: "A friendly unit was destroyed while contesting an objective you control."
    },
    {
      id: "objective-kill",
      name: "Objective cleansed",
      text: "An enemy unit was destroyed by attacks from a friendly Daughters unit while contesting an objective you do not control."
    },
    {
      id: "place-of-power",
      name: "Place of Power",
      text: "Any unit was destroyed while it was within 3\" of a Place of Power at the start of the phase."
    }
  ],

  // Blessings of Khaine: once per turn, at the end of any turn, if you
  // performed a blood rite that turn, activate one blessing that is not
  // already active. Active blessings last for the battle and apply to friendly
  // DAUGHTERS OF KHAINE units.
  blessings: [
    { id: "ruthlessness", name: "Ruthlessness", effect: "Add 1 to hit rolls for combat attacks." },
    { id: "hatred", name: "Hatred", effect: "Add 1 to wound rolls for combat attacks." },
    { id: "haste", name: "Haste", effect: "Add 3\" to Move." },
    { id: "zeal", name: "Zeal", effect: "A unit that charged this turn has Ward (5+) for the rest of the turn." },
    { id: "shadow", name: "Shadow", effect: "Subtract 1 from hit rolls for shooting attacks that target them." },
    { id: "cruelty", name: "Cruelty", effect: "They can still use Charge and Shoot abilities in a turn they Retreated." },
    { id: "clarity", name: "Clarity", effect: "Add 1 to casting and chanting rolls." }
  ],

  // Armies of Renown. Each one replaces the Daughters of Khaine faction rules
  // (no anointed hero, blood rites or Blessings of Khaine). Their ids name
  // saved battles: never change them.
  // kind: "passive" | "turn" (once per turn, resets each turn) | "battle"
  // (once per battle). "optional" items (heroic traits, artefacts) are
  // switched on under "Your army".
  armies: [
    {
      id: "arena",
      name: "Champions of the Arena",
      short: "Champions of the Arena",
      requirement: "High Gladiatrix, Hag Queen, Slaughter Queen, Blood Hags, Sisters of Slaughter and Witch Aelves only. No Regiments of Renown.",
      widget: "arena",
      abilities: [
        { id: "frenzied-restoration", name: "Frenzied Restoration", kind: "turn", timing: "End of any turn, 1 CP", effect: "Replace a destroyed friendly Champions of the Arena Hero with an identical unit within 12\" of a friendly Shrine of Dark Tribute and more than 9\" from enemy units." },
        { id: "explosive-fury", name: "Explosive Fury", kind: "turn", timing: "Once per turn (army), any combat phase", effect: "Pick a friendly Slaughter Queen. Each Blood Hags unit and each Champions of the Arena unit within 12\" of her adds 3\" to pile-in moves until the end of the turn." },
        { id: "hero-killing-games", name: "Hero of the Killing Games", kind: "passive", optional: true, source: "Heroic trait", timing: "Any combat phase", effect: "While in combat with enemy Heroes, +1 Attacks, Rend and Damage on melee weapons, but all its attacks must target the same enemy Hero." },
        { id: "death-razor", name: "Death Razor", kind: "passive", optional: true, source: "Artefact", timing: "Reaction: this unit used a Fight ability", effect: "If its attacks slew any enemy models, a friendly Champions Priest within 12\" can use an unmodified chanting roll of 10 for its next prayer, even if this unit was destroyed." }
      ]
    },
    {
      id: "pariahs",
      name: "The Croneseer's Pariahs",
      short: "Pariahs",
      requirement: "Krethusa the Croneseer must be your general. Daughters of Khaine Aelf units only. No Morathi-Khaine, The Shadow Queen or Regiments of Renown.",
      widget: "cauldrons",
      abilities: [
        { id: "laden-prophecy", name: "Laden with Prophecy", kind: "turn", timing: "End of any turn", effect: "Pick an empty Cauldron of Blood whose combat attacks slew enemy models this turn. It becomes full.", updates: [{ page: 30 }] },
        { id: "skilled-skirmishers", name: "Skilled Skirmishers", kind: "turn", timing: "Once per turn (army), any charge phase", effect: "Pick a friendly Pariahs Cavalry unit that did not charge and is in combat with a unit that charged. On a 3+ it can Retreat at once, taking no mortal damage." },
        { id: "blood-reveals", name: "The Blood Reveals All", kind: "battle", timing: "Once per battle (army), your hero phase", effect: "A friendly Pariahs Hero near an empty Cauldron of Blood picks an enemy unit in its combat range and rolls a dice: inflict that many damage points (no ward). The cauldron then becomes full.", updates: [{ page: 30 }] },
        { id: "guided-morai-heg", name: "Guided by Morai-Heg", kind: "passive", timing: "Passive", effect: "Friendly non-Hero Infantry within 9\" of Krethusa add 1 to the Rend of their combat attacks." },
        { id: "proselyte", name: "Proselyte of Morai-Heg", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Enemy units in combat with this unit can't use commands." },
        { id: "prophetic-doom", name: "Blade of Prophetic Doom", kind: "turn", optional: true, source: "Artefact", timing: "Once per turn, end of any turn", effect: "Pick an enemy unit in combat and roll a dice. On a 2+, an undamaged target takes 1 mortal damage; a damaged target takes mortal damage equal to the roll." }
      ]
    },
    {
      id: "zainthar",
      name: "Zainthar Kai",
      short: "Zainthar Kai",
      requirement: "Morathi-Khaine and The Shadow Queen are required. Plus Melusai Ironscale, Blood Sisters, Blood Stalkers, Khinerai Heartrenders and Lifetakers, Bloodwrack Medusa and Bloodwrack Shrine. No Regiments of Renown.",
      abilities: [
        { id: "cursed-heritage", name: "Cursed Heritage", kind: "turn", timing: "Once per turn (army), end of your turn", effect: "Each enemy unit in combat with a friendly non-Unique Zainthar Kai unit suffers D3 mortal damage." },
        { id: "matriarch", name: "Matriarch of the Zainthar Kai", kind: "turn", timing: "Your hero phase, 1 CP (Morathi-Khaine)", effect: "Pick one: Morathi-Khaine has Move 12\" and Fly until your next turn; or use Iron Heart of Khaine as if a blood rite was performed; or an enemy unit within 18\" can't score critical hits this turn; or replace a destroyed non-Unique Zainthar Kai Hero within 3\" of her." },
        { id: "dark-majesty", name: "Dark Majesty", kind: "passive", timing: "Passive", effect: "Attacks by non-Hero units that target Morathi-Khaine fail on an unmodified hit roll of 1-4." },
        { id: "blood-saints", name: "The Blood Saints", kind: "passive", timing: "Passive", effect: "While The Shadow Queen is within 6\" of a friendly non-Hero Zainthar Kai unit, both have Ward (5+)." },
        { id: "khaines-inheritor", name: "Khaine's Inheritor", kind: "turn", optional: true, source: "Heroic trait", timing: "Your shooting phase", effect: "Pick an enemy unit within 12\". On a 2+ it suffers D3 mortal damage and its Move is halved until your next turn." },
        { id: "bladed-queen", name: "Amulet of the Bladed Queen", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Ward (5+) and add 1 to save rolls." }
      ]
    }
  ],
  // Cauldrons for The Croneseer's Pariahs.
  cauldronTypes: ["Hag Queen on Cauldron of Blood", "Slaughter Queen on Cauldron of Blood"],
  cauldronFull: "While full: Ward (4+) against damage from shooting attacks, and subtract 1 from hit rolls for enemy shooting attacks that target friendly Pariahs units within 9\" of this cauldron.",

  // Champions of the Arena (Army of Renown): Arena of Slaughter.
  // Counts destroyed units, friendly or enemy. Bonuses last for the rest of the battle.
  arena: [
    { at: 1, effect: "+1 to run rolls" },
    { at: 2, effect: "+1 to charge rolls" },
    { at: 3, effect: "+1 to hit rolls for combat attacks" },
    { at: 4, effect: "+1 to wound rolls for combat attacks" },
    { at: 5, effect: "+1 to the Attacks characteristic of melee weapons" }
  ],
  // Let the Blood Flow: Arena of Slaughter effects also apply within this
  // (wholly within) range of a friendly Shrine of Dark Tribute (9" in round 1 up to 21" in round 5).
  bloodFlowRange: [9, 12, 15, 18, 21],

  // Scourge of Ghyran: Daughters of Khaine. Ticked under Your army and shown
  // as cards. Ids start "sog-" to keep clear of the once-per-battle ids.
  ghyran: {
    name: "Scourge of Ghyran",
    hint: "Extra battle formations and the Bloodshadow Rites prayer lore. Pick a formation from here or the battletome.",
    items: [
      { id: "sog-zealots", name: "Higher Purpose", source: "Battle formation: Coven Zealots", timing: "Once per turn (army), end of any turn", effect: "Return D3 slain models to each friendly Daughters of Khaine AELF INFANTRY unit." },
      { id: "sog-veterans", name: "Graceful Elusion", source: "Battle formation: Arena Veterans", timing: "Any combat phase", effect: "For the rest of the phase, friendly Daughters of Khaine AELF INFANTRY units have Ward (5+) until they have used a Fight ability." },
      { id: "sog-scathscale", name: "Scáthscale", source: "Prayer (Bloodshadow Rites), chanting value 3", timing: "Your hero phase", effect: "Pick a friendly Daughters of Khaine AELF INFANTRY unit wholly within 12\" of the PRIEST. Until the start of your next turn, subtract 1 from wound rolls for combat attacks that target it. On a chanting roll of 8+, this applies instead to friendly Daughters of Khaine AELF INFANTRY units wholly within 12\" of that unit." },
      { id: "sog-exultation", name: "Exultation of Murder", source: "Prayer (Bloodshadow Rites), chanting value 4", timing: "Your hero phase", effect: "Pick a friendly Daughters of Khaine AELF INFANTRY unit wholly within 12\" of the PRIEST. Until the start of your next turn, add 1 to its wound rolls for combat attacks. On a chanting roll of 9+, also add 1 to the Attacks of its melee weapons." },
      { id: "sog-shadowstep", name: "Shadowstep", source: "Prayer (Bloodshadow Rites), chanting value 3, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly Daughters of Khaine AELF INFANTRY unit wholly within 12\" of the PRIEST that hasn't been picked for this prayer this turn. It can move up to 6\", through enemy combat ranges but not ending in combat. On a chanting roll of 8+, pick a second eligible unit as well." }
    ]
  },

  // Once-per-battle abilities. Tick the ones in your army under Your army.
  oncePerBattle: [
    {
      id: "shadow-queen",
      name: "Two Bodies, One Soul",
      source: "The Shadow Queen",
      timing: "Once per battle (army), your hero phase",
      effect: "Set up a replacement for a destroyed Morathi-Khaine or The Shadow Queen within 3\" of the other. Works even if The Shadow Queen has been destroyed. Needs Blessings of Khaine used 3 or more times.",
      needsUses: 3
    },
    {
      id: "krethusa",
      name: "Gift of Foresight",
      source: "Krethusa the Croneseer",
      timing: "Once per battle, your movement phase",
      effect: "Set up a replacement for a destroyed non-Unique Daughters of Khaine Aelf Infantry or Cavalry unit at half strength (rounded up), within 9\" of a battlefield edge and more than 9\" from enemy units."
    },
    {
      id: "magma-map",
      name: "Magma-Tunnel Map",
      source: "Artefact (Sparks of Aqshy)",
      page: "General's Handbook 2026-27",
      timing: "Once per battle, your movement phase",
      effect: "Remove a friendly unit near a Place of Power and set it up near another Place of Power, away from enemy units."
    }
  ],

  // Spearhead: Heartflayer Troupe. At the start of each battle round, friendly
  // units gain that round's Blood Rite and keep the earlier ones.
  spearhead: {
    name: "Heartflayer Troupe",
    rites: [
      { round: 1, name: "Quickening Bloodlust", effect: "Add 1 to run rolls." },
      { round: 2, name: "Headlong Fury", effect: "Add 1 to charge rolls." },
      { round: 3, name: "Zealot's Rage", effect: "Add 1 to hit rolls for combat attacks." },
      { round: 4, name: "Slaughterer's Strength", effect: "Add 1 to wound rolls for combat attacks." }
    ],
    epiphany:
      "Murderous Epiphany (regiment ability, once per battle, your hero phase): friendly units gain the Blood Rite they would get at the start of the next battle round now. They don't gain it twice.",
    oncePerBattle: [
      {
        id: "shademist",
        name: "Flask of Shademist",
        source: "Heartflayer Troupe enhancement",
        timing: "Once per battle, any combat phase",
        effect: "Until the end of the phase, subtract 1 from hit rolls for attacks that target friendly units wholly within 12\" of your general."
      },
      {
        id: "boiling-blood",
        name: "Boiling Blood",
        source: "Khainite Shadow Coven",
        timing: "Once per battle",
        effect: "Roll a dice for a visible enemy unit within 12\" of your general. If it equals or beats that unit's Save, halve its Move until your next turn."
      }
    ]
  }
};
