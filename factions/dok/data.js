// Faction mechanic data for Daughters of Khaine, Age of Sigmar 4th edition
// (Battletome: Daughters of Khaine, 2026, and the Spearhead rules).
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.

window.DOK_DATA = {
  // Rules Updates document the `updates` notes below were checked against.
  rulesUpdates: "December 2026",

  // Where the latest official rules are published. `for` lists the mode and
  // army ids each one covers.
  sources: [
    { name: "Battletome: Daughters of Khaine (2026)", covers: "Battle traits, blood rites, Blessings of Khaine, battle formations, heroic traits, artefacts, lores, warscrolls, and the Champions of the Arena and Zainthar Kai Armies of Renown", where: "Printed book", for: ["battletome", "arena", "zainthar"] },
    { name: "Scourge of Aqshy: Daughters of Khaine", covers: "Murder Manifested, Loyal Unto Death and Honoured Among Sects heroic traits, and the Boons of Shadow", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
    { name: "Scourge of Ghyran: Daughters of Khaine", covers: "Coven Zealots and Arena Veterans battle formations, the Bloodshadow Rites prayer lore, and the Bloodwrack Shrine and Krethusa the Croneseer warscrolls", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
    { name: "General's Handbook 2026-27", covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
    { name: "Rules of Renown: Armies of Renown", covers: "The Croneseer's Pariahs", where: "Free download from Warhammer Community", download: true, for: ["pariahs"] },
    { name: "Spearhead: Heartflayer Troupe", covers: "Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["spearhead"] },
    { name: "Spearhead: Khainite Shadow Coven", covers: "Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["coven"] }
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
        effect: "Pick a visible friendly Daughters of Khaine unit wholly within 12\" and roll a D6. On a 3+, that unit gets the effect of one blessing that is not active, until your next turn. If you have used Blessings of Khaine 3 or more times, it gets two.",
        scalesWithUses: 3
      }
    },
    {
      id: "hag-queen",
      name: "Hag Queen",
      exalted: {
        name: "Catechisms of Violence",
        timing: "Once per turn (army), any combat phase",
        effect: "For the rest of the turn, each time a visible friendly Daughters of Khaine unit wholly within 12\" uses a Fight ability, a visible friendly Daughters of Khaine Priest wholly within 12\" gains 1 ritual point afterwards."
      }
    },
    {
      id: "high-gladiatrix",
      name: "High Gladiatrix",
      exalted: {
        name: "Paragon of Slaughter",
        timing: "Once per turn (army), your combat phase",
        effect: "Pick a visible friendly Daughters of Khaine Infantry unit wholly within 12\". Add 1 to the Rend of its melee weapons this turn. If this unit is not in combat, you need a 3+ on a D6 for it to work.",
        updates: [{ page: 40 }]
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
        effect: "Pick a visible friendly Daughters of Khaine unit wholly within 12\" and roll a dice. If it is below your army's fury level, this unit and the target get +1 Attacks until your next turn. You can re-roll it if this unit is in combat."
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
        effect: "Pick a visible friendly Daughters of Khaine unit wholly within 12\" that is fighting a unit that charged this turn. It has Ward (5+) for the rest of the turn. Pick a second unit if a Slaughter Queen on Cauldron of Blood is on the battlefield."
      }
    },
    {
      id: "slaughter-queen-cauldron",
      name: "Slaughter Queen on Cauldron of Blood",
      exalted: {
        name: "Icon of Slaughter",
        timing: "Passive",
        effect: "When a friendly Daughters of Khaine unit wholly within 12\" uses Rally, make 3 extra rally rolls. If a Hag Queen on Cauldron of Blood is on the battlefield, also gain D3 rally points."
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
        { id: "frenzied-restoration", name: "Frenzied Restoration", kind: "turn", timing: "End of any turn, 1 CP", effect: "Replace a destroyed friendly Champions of the Arena Hero with an identical unit wholly within 12\" of a friendly Shrine of Dark Tribute and more than 9\" from enemy units." },
        { id: "explosive-fury", name: "Explosive Fury", kind: "turn", timing: "Once per turn (army), any combat phase", effect: "Pick a friendly Slaughter Queen. Each friendly Blood Hags unit on the battlefield, and each visible friendly Champions of the Arena unit wholly within 12\" of her, adds 3\" to pile-in moves until the end of the turn." },
        { id: "hero-killing-games", name: "Hero of the Killing Games", kind: "passive", optional: true, source: "Heroic trait", timing: "Any combat phase", effect: "While in combat with enemy Heroes, +1 Attacks, Rend and Damage on melee weapons, but all its attacks must target the same enemy Hero." },
        { id: "death-razor", name: "Death Razor", kind: "passive", optional: true, source: "Artefact", timing: "Reaction: this unit used a Fight ability", effect: "If its attacks slew any enemy models, a friendly Champions Priest wholly within 12\" can use an unmodified chanting roll of 10 for its next prayer, even if this unit was destroyed." },
        { id: "a-consecration", name: "Violent Consecration", kind: "other", source: "Manifestation lore, chanting value 4", timing: "Your hero phase", effect: "Pick one that isn't on the battlefield. A Bloodwrack Viper or Bladewind is set up wholly within 12\" of the chanter, visible to them and more than 9\" from all enemy units. A Heart of Fury is set up wholly within 18\" of the chanter and visible to them. On a chanting roll of 10+, set up a second one as well." },
        { id: "a-rush", name: "Divine Rush", kind: "other", source: "Prayer, chanting value 3, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly Champions of the Arena unit wholly within 12\" of the chanter. If it is not in combat, it can move D6\" but can't end in combat. If it is in combat, it can pile in. On a chanting roll of 6+, pick a second unit." },
        { id: "a-call", name: "Call of the Arena", kind: "other", source: "Prayer, chanting value 3", timing: "Your hero phase", effect: "For the rest of the turn, add 1 to run rolls for friendly Champions of the Arena units while they are wholly within 12\" of the chanter. On a chanting roll of 6+, add 1 to their charge rolls as well." },
        { id: "a-shield", name: "Shield of Blood", kind: "other", source: "Prayer, chanting value 3", timing: "Your hero phase", effect: "Pick a visible friendly Champions of the Arena unit wholly within 12\" of the chanter. It has Ward (5+) until the start of your next turn. On a chanting roll of 10+, pick up to 2 more units." }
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
        { id: "blood-reveals", name: "The Blood Reveals All", kind: "battle", timing: "Once per battle (army), your hero phase", effect: "Pick a friendly Pariahs Hero within the combat range of a friendly empty Cauldron of Blood, then another unit, friendly or enemy, within that Hero's combat range. Roll a dice and allocate that many damage points to the unit (no ward). The cauldron then becomes full.", updates: [{ page: 30 }] },
        { id: "guided-morai-heg", name: "Guided by Morai-Heg", kind: "passive", timing: "Passive", effect: "Friendly non-Hero Infantry wholly within 9\" of Krethusa add 1 to the Rend of their combat attacks." },
        { id: "proselyte", name: "Proselyte of Morai-Heg", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Enemy units in combat with this unit can't use commands." },
        { id: "prophetic-doom", name: "Blade of Prophetic Doom", kind: "turn", optional: true, source: "Artefact", timing: "Once per turn, end of any turn", effect: "Pick an enemy unit in combat and roll a dice. On a 2+, an undamaged target takes 1 mortal damage; a damaged target takes mortal damage equal to the roll." },
        { id: "p-wings", name: "Wings of the Crone Goddess", kind: "other", source: "Prayer, chanting value 3, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly Pariahs unit wholly within 12\" of the chanter. Until the start of your next turn it has Fly and adds 2\" to its Move, or 6\" on a chanting roll of 8+." },
        { id: "p-augury", name: "Augury of Battle", kind: "other", source: "Prayer, chanting value 5", timing: "Your hero phase", effect: "Pick a visible friendly Pariahs unit wholly within 18\" of the chanter, or up to 2 on a chanting roll of 10+. It has Ward (5+) until the start of your next turn." },
        { id: "p-strike", name: "Auspicious Strike", kind: "other", source: "Prayer, chanting value 4", timing: "Your hero phase", effect: "Pick a visible friendly Pariahs unit wholly within 12\" of the chanter. Until the start of your next turn, each unmodified hit roll of 1 for attacks against it inflicts 1 mortal damage on the attacker once the fight is resolved. On a chanting roll of 10+, rolls of 1–2 do." }
      ]
    },
    {
      id: "zainthar",
      name: "Zainthar Kai",
      short: "Zainthar Kai",
      requirement: "Morathi-Khaine and The Shadow Queen are required. Plus Melusai Ironscale, Blood Sisters, Blood Stalkers, Khinerai Heartrenders and Lifetakers, Bloodwrack Medusa and Bloodwrack Shrine. No Regiments of Renown.",
      abilities: [
        { id: "cursed-heritage", name: "Cursed Heritage", kind: "turn", timing: "Once per turn (army), end of your turn", effect: "Each enemy unit in combat with a friendly non-Unique Zainthar Kai unit suffers D3 mortal damage." },
        { id: "matriarch", name: "Matriarch of the Zainthar Kai", kind: "turn", timing: "Your hero phase, 1 CP (Morathi-Khaine)", effect: "Pick one: Morathi-Khaine has Move 12\" and Fly until your next turn; or use Iron Heart of Khaine as if a blood rite was performed; or a visible enemy unit within 18\" can't score critical hits this turn; or replace a destroyed non-Unique Zainthar Kai Hero within 3\" of her." },
        { id: "dark-majesty", name: "Dark Majesty", kind: "passive", timing: "Passive", effect: "Attacks by non-Hero units that target Morathi-Khaine fail on an unmodified hit roll of 1-4." },
        { id: "blood-saints", name: "The Blood Saints", kind: "passive", timing: "Passive", effect: "While The Shadow Queen is wholly within 6\" of a friendly non-Hero Zainthar Kai unit, both have Ward (5+)." },
        { id: "khaines-inheritor", name: "Khaine's Inheritor", kind: "turn", optional: true, source: "Heroic trait", timing: "Your shooting phase", effect: "Pick a visible enemy unit within 12\" and roll a D3. On a 2+, it suffers mortal damage equal to the roll and its Move is halved until your next turn." },
        { id: "bladed-queen", name: "Amulet of the Bladed Queen", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Ward (5+) and add 1 to save rolls." },
        { id: "z-manifest", name: "Manifestations of Murder", kind: "other", source: "Manifestation lore, casting value 7, unlimited", timing: "Your hero phase", effect: "Pick one that isn't on the battlefield. A Bloodwrack Viper or Bladewind is set up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units. A Heart of Fury is set up wholly within 18\" of the caster and visible to them." },
        { id: "z-grace", name: "Ethereal Grace", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly Zainthar Kai unit wholly within 12\" of the caster. Add 2\" to its Move this turn." },
        { id: "z-wings", name: "On Wings of Shadow", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly Zainthar Kai unit wholly within 12\" of the caster. Remove it and set it up again more than 9\" from all enemy units." },
        { id: "z-speed", name: "Speed of the Scáthborn", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly Zainthar Kai unit wholly within 12\" of the caster. It has Strike-first for the rest of the turn." }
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

  // Battle formations. `perTurn` ones join the once-per-turn list. `was` is
  // the id of the tick that older saves used.
  formations: [
    { id: "blood", name: "Coven of Blood", ability: { id: "f-blood", name: "The Breath of Khaine", source: "Coven of Blood", timing: "Passive", effect: "While every model in a friendly Daughters of Khaine unit is contesting an objective you control, that unit isn't visible to enemy models more than 9\" away." } },
    { id: "murderers", name: "Cold-Hearted Murderers", ability: { id: "f-murderers", name: "Bloody-Handed Worshippers", source: "Cold-Hearted Murderers", timing: "Reaction: you declared a Fight ability for an anointed unit", effect: "Pick a friendly non-Hero Daughters of Khaine unit within its combat range that hasn't fought this turn. It can fight straight after the anointed unit. If it does, its melee weapons have Crit (Auto-wound) for the rest of the turn, or Crit (Mortal) if they already had Crit (Auto-wound)." } },
    { id: "devotees", name: "Frenzied Devotees", perTurn: true, ability: { id: "f-devotees", name: "Heretic's Bane", source: "Frenzied Devotees", timing: "Start of enemy turn", effect: "Pick an enemy Wizard or Priest and roll a dice for each objective you control. For each 3+, subtract 1 from its casting and chanting rolls this turn." } },
    { id: "ritualists", name: "Fervent Ritualists", perTurn: true, ability: { id: "f-ritualists", name: "Final Frenzy", source: "Fervent Ritualists", timing: "End of any turn", effect: "For each friendly Daughters of Khaine unit contesting an objective, return up to D3 slain models if its Health is 1 or 2, or 1 slain model if its Health is 3 or more." } },
    { id: "zealots", was: "sog-zealots", name: "Coven Zealots", perTurn: true, ability: { id: "f-zealots", name: "Higher Purpose", source: "Coven Zealots (Scourge of Ghyran, not current)", timing: "End of any turn", effect: "Return D3 slain models to each friendly Daughters of Khaine AELF INFANTRY unit." } },
    { id: "veterans", was: "sog-veterans", name: "Arena Veterans", ability: { id: "f-veterans", name: "Graceful Elusion", source: "Arena Veterans (Scourge of Ghyran, not current)", timing: "Any combat phase", effect: "For the rest of the phase, friendly Daughters of Khaine AELF INFANTRY units have Ward (5+) until they have used a Fight ability." } }
  ],

  // Options ticked under Your army. Ticked ones show as cards. Those with kind
  // "battle" or "turn" also join the once-per-battle or once-per-turn list.
  options: [
    {
      name: "Heroic traits and artefacts",
      hint: "HEROES only.",
      items: [
        { id: "shadow-blooded", name: "Shadow-blooded", source: "Heroic trait", timing: "Reaction: you declared Redeploy for a Daughters of Khaine unit wholly within 12\" of this Hero", effect: "If the move roll is 1–3, you can use 4 instead." },
        { id: "hand-khaine", name: "Hand of Khaine", source: "Heroic trait", timing: "Any combat phase", effect: "Pick an enemy Hero in combat with this Hero and roll 2D6. If you beat its Health characteristic, it is destroyed, and this Hero can use 2 Fight abilities this phase. After the first, this Hero has Strike-last for the rest of the turn." },
        { id: "duellist", name: "Murderous Duellist", source: "Heroic trait", timing: "Any combat phase", effect: "Pick a single-model enemy unit in combat with this Hero and roll 2D6. If you equal or beat its Control characteristic, all its attacks this turn must target this Hero while they are in combat." },
        { id: "draught", name: "Crimson Draught", source: "Artefact", timing: "Passive", effect: "You can re-roll charge rolls for the bearer." },
        { id: "elixir", name: "Darkling Elixir", source: "Artefact", timing: "End of your turn", effect: "Pick a visible friendly Daughters of Khaine unit wholly within 12\" of the bearer. On a 3+, it can Retreat as if it were your movement phase." },
        { id: "witchbrew", name: "Witchbrew", source: "Artefact", timing: "Your hero phase", effect: "Pick a visible friendly non-Unique Daughters of Khaine unit wholly within 12\" of the bearer. On a 3+, ignore negative modifiers to its save rolls until the start of your next turn." },
        { id: "magma-map", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: "General's Handbook 2026-27" },
        { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: "General's Handbook 2026-27" },
        { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: "General's Handbook 2026-27" }
      ]
    },
    {
      name: "Scourge of Aqshy",
      hint: { "Boon of Shadow": "For a non-HERO unit." },
      items: [
        { id: "soa-manifested", name: "Murder Manifested", source: "Heroic trait (Scourge of Aqshy)", timing: "Reaction: this HERO used Activate Place of Power", effect: "Use this instead of the Place of Power's own effect. Roll a dice. On a 1, this HERO suffers D3 mortal damage. On a 2+, if you have no Avatar of Khaine on the battlefield, set one up wholly within 12\" of this HERO, visible to them and more than 9\" from all enemy units." },
        { id: "soa-loyal", kind: "battle", name: "Loyal Unto Death", source: "Heroic trait (Scourge of Aqshy)", timing: "Deployment phase", effect: "Pick another friendly DAUGHTERS OF KHAINE HERO with at least as much Health as this one. For the rest of the battle, if that HERO would be destroyed while this one is within its combat range, it isn't: the remaining damage has no effect and you Heal (D3) it, then this HERO is destroyed instead." },
        { id: "soa-honoured", name: "Honoured Among Sects", source: "Heroic trait (Scourge of Aqshy)", timing: "Passive", effect: "While this HERO is anointed, every Blessing of Khaine applies to them as if it were active. Tick it in the Anointed hero panel when you anoint them." },
        { id: "soa-ulguan", name: "Ulguan Reactions", source: "Boon of Shadow (Scourge of Aqshy)", timing: "Passive", effect: "Each unmodified save roll of 6 for a combat attack that targets this unit inflicts 1 mortal damage on the attacker once the fight is resolved." },
        { id: "soa-talismans", name: "Talismans of Shadow", source: "Boon of Shadow (Scourge of Aqshy)", timing: "Reaction: you declared a SPELL, PRAYER or Unbind for a unit within 3\" of this unit", effect: "Spend 1 rage dice to add 1 to that casting, chanting or unbinding roll. If your opponent's fury level is lower than yours, theirs goes up by 1 (to a maximum of 7)." },
        { id: "soa-tenebrous", name: "Tenebrous Aura", source: "Boon of Shadow (Scourge of Aqshy)", timing: "Start of any turn", effect: "Pick an enemy unit in combat with this unit. For the rest of the turn it can't Retreat, and abilities can't heal it or return slain models to it." }
      ]
    }
  ],

  // Spell, prayer and manifestation lores, shown for reference.
  lores: [
    {
      name: "Lore of Shadows",
      items: [
        { id: "l-steed", name: "Steed of Shadows", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly Daughters of Khaine unit wholly within 12\" of the caster. It can charge this turn even if it used a Run ability." },
        { id: "l-mindrazor", name: "Mindrazor", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly Daughters of Khaine unit wholly within 12\" of the caster. Its melee weapons have Charge (+1 Damage) until the start of your next turn." },
        { id: "l-horror", name: "Black Horror of Ulgu", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a point within 18\" of the caster and up to 3 enemy units within 3\" of it. They can't use Run abilities until the start of your next turn." }
      ]
    },
    {
      name: "Prayers of the Khainite Cult",
      items: [
        { id: "l-catechism", name: "Catechism of Murder", source: "Prayer · chanting value 3, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly Daughters of Khaine unit wholly within 12\" of the chanter. Its melee weapons have Crit (Auto-wound) until the start of your next turn. On a chanting roll of 7+, its combat attacks also score critical hits on unmodified 5+." },
        { id: "l-covenant", name: "Covenant of the Iron Heart", source: "Prayer · chanting value 3", timing: "Your hero phase", effect: "Pick a visible friendly Daughters of Khaine unit wholly within 12\" of the chanter. Add 10 to its control score until the start of your next turn. On a chanting roll of 6+, also ignore the first damage point allocated to it each phase." },
        { id: "l-dance", name: "Dance of Doom", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible friendly non-Unique Daughters of Khaine unit wholly within 12\" of the chanter. Add 1 to the Attacks of its melee weapons this turn. On a chanting roll of 10+, it can also use 2 Fight abilities this turn: after the first, it has Strike-last for the rest of the turn." }
      ]
    },
    {
      name: "Bloodshadow Rites (Scourge of Ghyran)",
      hint: "Not current: this lore was for the General's Handbook 2025-26 season.",
      items: [
        { id: "sog-scathscale", name: "Scáthscale", source: "Prayer · chanting value 3", timing: "Your hero phase", effect: "Pick a friendly Daughters of Khaine AELF INFANTRY unit wholly within 12\" of the PRIEST. Until the start of your next turn, subtract 1 from wound rolls for combat attacks that target it. On a chanting roll of 8+, this applies instead to friendly Daughters of Khaine AELF INFANTRY units wholly within 12\" of that unit." },
        { id: "sog-exultation", name: "Exultation of Murder", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a friendly Daughters of Khaine AELF INFANTRY unit wholly within 12\" of the PRIEST. Until the start of your next turn, add 1 to its wound rolls for combat attacks. On a chanting roll of 9+, also add 1 to the Attacks of its melee weapons." },
        { id: "sog-shadowstep", name: "Shadowstep", source: "Prayer · chanting value 3, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly Daughters of Khaine AELF INFANTRY unit wholly within 12\" of the PRIEST that hasn't been picked for this prayer this turn. It can move up to 6\", through enemy combat ranges but not ending in combat. On a chanting roll of 8+, pick a second eligible unit as well." }
      ]
    },
    {
      name: "Manifestations of Khaine",
      items: [
        { id: "l-viper", name: "Summon Bloodwrack Viper", source: "Manifestation · casting value 6", timing: "Your hero phase", effect: "If you have no Bloodwrack Viper on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." },
        { id: "l-heart", name: "Summon Heart of Fury", source: "Manifestation · casting value 6", timing: "Your hero phase", effect: "If you have no Heart of Fury on the battlefield, set one up wholly within 18\" of the caster, visible to them." },
        { id: "l-bladewind", name: "Summon Bladewind", source: "Manifestation · casting value 6", timing: "Your hero phase", effect: "If you have no Bladewind on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." }
      ]
    }
  ],

  // Once per turn (army) battle trait, next to Blessings of Khaine.
  perTurn: [
    { id: "war-cry", name: "Strident War Cry", source: "Battle trait", timing: "Reaction: you declared a Charge ability for an anointed unit", effect: "Pick a friendly non-Hero Daughters of Khaine unit wholly within 12\" of the anointed unit that is not in combat and hasn't charged this turn. If the anointed unit charges, that unit can charge straight after it. You can re-roll that unit's charge rolls this phase." }
  ],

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
      holder: true,
      source: "Krethusa the Croneseer",
      timing: "Once per battle, your movement phase, 1 CP",
      effect: "Set up a replacement for a destroyed non-Unique Daughters of Khaine Aelf Infantry or Cavalry unit at half strength (rounded up), wholly within 9\" of a battlefield edge and more than 9\" from enemy units."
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
    // Heartflayer Troupe enhancements and regiment ability that aren't once
    // per battle. Ticked ones show as cards.
    enhancements: {
      name: "Heartflayer Troupe extras",
      hint: "Tick the regiment ability and the enhancement you took. Your general has one enhancement: the Flask of Shademist unless you tick another.",
      items: [
        { id: "blessing", holder: false, name: "Blessing of Khaine", source: "Regiment ability", timing: "Once per turn, any combat phase", effect: "Pick a friendly unit, other than your general, wholly within 12\" of your general. Add 1 to its ward rolls this phase.", updates: [{ page: 16 }] },
        { id: "bathed", name: "Bathed in Blood", source: "Enhancement", timing: "Passive", effect: "Each time your general slays a model, Heal (1) your general." },
        { id: "revenge", name: "Fuelled by Revenge", source: "Enhancement", timing: "Passive", effect: "Add 1 to the Rend of melee weapons used by friendly Blood Stalkers while they are wholly within 12\" of your general." },
        { id: "orator", name: "Zealous Orator", source: "Enhancement", timing: "Your hero phase", effect: "Pick a friendly unit wholly within 9\" of your general that is not in combat and roll a dice for each of its slain models. For each 5+, return 1 slain model to it." }
      ]
    },
    oncePerBattle: [
      {
        id: "shademist",
        name: "Flask of Shademist",
        holder: true,
        source: "Heartflayer Troupe enhancement",
        timing: "Once per battle, any combat phase",
        effect: "Until the end of the phase, subtract 1 from hit rolls for attacks that target friendly units wholly within 12\" of your general."
      }
    ]
  },

  // Spearhead: Khainite Shadow Coven. The core makes its page.
  coven: {
    name: "Khainite Shadow Coven",
    traits: [
      { id: "shadowmasked", kind: "turn", name: "Shadowmasked", source: "Battle trait", timing: "Any charge phase", effect: "Pick a friendly Infantry unit that is in combat and did not charge this turn. Subtract 1 from hit rolls and wound rolls for combat attacks that target it for the rest of the turn." }
    ],
    regiment: [
      { id: "bleed-pale", kind: "battle", name: "Bleed Them Pale", source: "Regiment ability", timing: "Any combat phase", effect: "Pick a friendly Infantry unit that is in combat and did not charge this turn. It can move 6\", but can't end that move in combat." },
      { id: "murderous-strike", kind: "passive", name: "Murderous Strike", source: "Regiment ability", timing: "Passive", effect: "Add 1 to the Rend of melee weapons used by friendly Infantry units that charged this turn." }
    ],
    enhancements: [
      { id: "shadow-avatar", kind: "battle", name: "Shadow Avatar", source: "Enhancement", timing: "Your combat phase", effect: "Add 1 to the Rend of your general's melee weapons for the rest of the turn." },
      { id: "frenzied-exhortations", kind: "turn", name: "Frenzied Exhortations", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of your general and roll a dice. On a 3+, add 1 to its ward rolls for the rest of the turn." },
      { id: "boiling-blood", kind: "turn", name: "Boiling Blood", source: "Enhancement", timing: "Your shooting phase", effect: "Pick a visible enemy unit within 12\" of your general and roll a dice. If the roll equals or beats its Save, halve its Move until the start of your next turn." },
      { id: "bladed-impact", kind: "turn", name: "Bladed Impact", source: "Enhancement", timing: "Any charge phase", effect: "If your general charged this phase, pick an enemy unit within 1\" of them and roll a D3. On a 2+, it suffers mortal damage equal to the roll." }
    ]
  }
};
