// Rules data for Maggotkin of Nurgle, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const SOA = "Scourge of Aqshy: Maggotkin of Nurgle";
  const GHB = "General's Handbook 2026-27";

  // The CYCLE abilities of the Cycle of Corruption, in order. `turn: true`
  // ones are used once per turn; the rest are passive.
  const CYCLE = [
    { id: "c-vitality", name: "Unnatural Vitality", timing: "Passive", effect: "Friendly non-MONSTER CYCLE OF CORRUPTION HEROES have WARD (4+)." },
    { id: "c-vigour", turn: true, name: "Fecund Vigour", timing: "Your hero phase", effect: "Heal (D3) each friendly CYCLE OF CORRUPTION unit." },
    { id: "c-filth", name: "Burgeoning Filth", timing: "Passive", effect: "Subtract 3 from the control scores of enemy units while they are in combat with any friendly CYCLE OF CORRUPTION units." },
    { id: "c-misery", name: "Plague of Misery", timing: "Passive", effect: "Enemy units within 12\" of any friendly CYCLE OF CORRUPTION units can't use abilities that heal or return slain models." },
    { id: "c-revulsion", name: "Nauseous Revulsion", timing: "Passive", effect: "Subtract 1 from charge rolls for enemy units." },
    { id: "c-rampant", name: "Rampant Disease", timing: "Passive", effect: "Melee weapons used by friendly non-HERO CYCLE OF CORRUPTION units have Crit (2 Hits)." },
    { id: "c-regrowth", turn: true, name: "Corrupted Regrowth", timing: "Your hero phase", effect: "Heal (7) each friendly Feculent Gnarlmaw. If you have none on the battlefield, you can set one up more than 9\" from all enemy units and more than 3\" from all objectives and other terrain features." }
  ];

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Maggotkin of Nurgle (2026)", covers: "Battle traits, battle formations, heroic traits, artefacts, lores, the Feculent Gnarlmaw, and the Cycle of Corruption and Gardeners of Nurgle Armies of Renown", where: "Printed book", for: ["battletome", "cycle", "gardeners"] },
      { name: SOA, covers: "Plaguefather's Poxes and the Benedictions of Sickness prayers", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Maggotkin of Nurgle", covers: "The Grandfather's Gifts heroic traits and the older Benedictions of Sickness prayers", where: "Not current: it was for the General's Handbook 2025-26 season", for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Spearhead: Bleak Host", covers: "Bleak Host Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["bleak"] },
      { name: "Spearhead: Bubonic Cell", covers: "Bubonic Cell Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["bubonic"] }
    ],

    // ---------- Battle traits ----------

    traits: {
      blessed: {
        id: "blessed", name: "Blessed by the Plaguefather", source: "Battle trait", timing: "End of any turn",
        effect: "Pick one. Infect: pick an enemy unit within 7\" of a friendly MAGGOTKIN OF NURGLE unit. It is DISEASED if it is in combat with one, or on a 4+ if not. Spread: pick a DISEASED enemy unit. Each other enemy unit within its combat range is DISEASED. Mutate: if every enemy unit on the battlefield is DISEASED, inflict 1 mortal damage on each of them.",
        updates: [{ page: 60, faq: true }]
      },
      wracked: { id: "wracked", name: "Wracked with Disease", source: "Battle trait", timing: "End of any turn", effect: "Inflict D3 mortal damage on each DISEASED enemy unit on the battlefield, but not on those in reserve. Finish this before you resolve Burst Pustules.", updates: [{ page: 60, faq: true }] },
      ceaseless: { id: "ceaseless", name: "Ceaseless Infectors", source: "Battle trait", timing: "End of any turn", effect: "Pick an enemy unit that was in combat with a friendly ROTBRINGERS unit that was destroyed this turn. On a 3+, it is DISEASED." },
      burst: { name: "Burst Pustules", source: "Battle trait", timing: "Passive", effect: "When a DISEASED enemy unit is destroyed, roll a dice. On a 3+, pick another enemy unit within 9\" of its last model. That unit is DISEASED." },
      remedies: { name: "Desperate Remedies", source: "Battle trait", timing: "Passive", effect: "If an ability would heal a DISEASED enemy unit or return slain models to it, it doesn't. Instead, the unit is no longer DISEASED, even if it was undamaged.", updates: [{ page: 60, faq: true }] },
      regrowth: { name: "Blighted Regrowth", source: "Battle trait", timing: "Your hero phase", effect: "If you have no Feculent Gnarlmaw on the battlefield, set one up wholly within 12\" of an objective you control and more than 3\" from all enemy units, objectives and other terrain features." }
    },
    diseaseNote: "MANIFESTATIONS and terrain features can't be DISEASED. Some spells, prayers and warscrolls also cause it, such as Gift of Disease, a Great Unclean One's Plague Wind, The Glottkin's Overgrowth of Flesh and Pox-Wretches' Contagious Catarrh.",

    // ---------- Battle formations ----------

    formations: [
      {
        id: "tallyband", name: "Tallyband of Nurgle", ability: {
          id: "f-progenitor", name: "Plague Progenitor", source: "Tallyband of Nurgle", timing: "Deployment phase",
          effect: "Pick an enemy unit on the battlefield to be the plague progenitor for the battle. Roll 2D3: on a 6, or if the roll is at least its Health, it is DISEASED. In the first battle round, abilities can't heal it, return models to it or cure it while it is DISEASED. Each time you pick it for Spread, also inflict D3 mortal damage on each other enemy unit within its combat range, even those already DISEASED.",
          updates: [{ page: 58 }, { page: 60, faq: true }]
        }
      },
      { id: "plague", name: "Plague Cyst", perTurn: true, ability: { id: "f-vectors", name: "Vectors of Contagion", source: "Plague Cyst", timing: "End of any turn", effect: "Pick a DISEASED enemy unit that is in combat with both a friendly ROTBRINGERS unit and a friendly MAGGOTKIN OF NURGLE DAEMON unit. Its control score can't be higher than 1 for the rest of the turn.", updates: [{ page: 59 }] } },
      { id: "menagerie", name: "Nurgle's Menagerie", perTurn: true, ability: { id: "f-denizens", name: "Denizens of the Garden", source: "Nurgle's Menagerie", timing: "Reaction: you declared Power Through for a MAGGOTKIN OF NURGLE unit", effect: "Pick a friendly MAGGOTKIN OF NURGLE CAVALRY or BEAST unit. Once that command is resolved, it can use Power Through for free, and its target doesn't need to have a lower Health.", updates: [{ page: 59 }] } },
      { id: "affliction", name: "Affliction Cyst", ability: { id: "f-blooms", name: "Filth-laden Daemonic Blooms", source: "Affliction Cyst", timing: "Reaction: you declared a RUN ability for a MAGGOTKIN OF NURGLE unit", effect: "If the run roll is 1-3, you can count it as a 4.", updates: [{ page: 59 }] } }
    ],

    // ---------- Enhancements ----------

    // Options ticked under Your army. Ticked ones show as cards. Those with
    // kind "battle" or "turn" also join the once-per-battle or once-per-turn
    // list.
    options: [
      {
        name: "Heroic traits and artefacts",
        hint: "HEROES only.",
        items: [
          { id: "blessing", kind: "turn", name: "Grandfather's Blessing", source: "Heroic trait", timing: "End of any turn", effect: "If this HERO is in combat with a DISEASED enemy unit, Heal (D3) them." },
          { id: "febrile", kind: "turn", name: "Gift of Febrile Frenzy", source: "Heroic trait", timing: "Any combat phase", effect: "Pick a visible friendly non-HERO MAGGOTKIN OF NURGLE unit wholly within 12\" of this HERO. On a 3+, add 1 to the Attacks of its melee weapons for the rest of the turn." },
          { id: "stench", kind: "turn", name: "Overpowering Stench", source: "Heroic trait", timing: "Any combat phase", effect: "Pick an enemy unit in combat with this HERO and roll off. If your roll is higher, pick one for the rest of the turn: ignore positive modifiers to its save rolls, or subtract 1 from its ward rolls." },
          { id: "witherstave", kind: "turn", name: "The Witherstave", source: "Artefact", timing: "Any combat phase", effect: "Pick an enemy unit in combat with the bearer that charged this turn. On a 3+, subtract 1 from the Damage of its melee weapons for the rest of the turn." },
          { id: "dirge", kind: "battle", name: "The Carrion Dirge", source: "Artefact", timing: "Any hero phase", effect: "Pick up to 3 enemy units within 18\" of the bearer. Subtract 5 from their control scores until the start of your next turn." },
          { id: "rustfang", kind: "turn", name: "Rustfang", source: "Artefact", timing: "Any combat phase", effect: "Pick an enemy HERO or MONSTER in combat with the bearer. Subtract 1 from its save rolls for the rest of the turn." },
          { id: "magmamap", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: GHB },
          { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: GHB },
          { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: GHB }
        ]
      },
      {
        name: "Scourge of Aqshy",
        hint: "For non-HERO MAGGOTKIN OF NURGLE units.",
        items: [
          { id: "soa-snuggling", kind: "turn", name: "Snuggling Sickness", source: "Plaguefather's Pox (Scourge of Aqshy)", timing: "Any hero phase", effect: "Pick an enemy unit in combat with this unit. For the rest of the turn, each time it uses a RETREAT ability while in combat with this unit, roll 2D6 and add its Control: on an 8+, the RETREAT has no effect. It also can't be removed from the battlefield by abilities that would set it up elsewhere or in reserve." },
          { id: "soa-murrain", name: "Chuckling Murrain", source: "Plaguefather's Pox (Scourge of Aqshy)", timing: "Passive", effect: "Enemy units in combat with this unit must spend 1 more rage dice to use Eruption of Fury, and 1 more each time they spend any on Fight Through the Pain. The extra dice doesn't count towards the ability." },
          { id: "soa-flux", name: "The Weeping Flux", source: "Plaguefather's Pox (Scourge of Aqshy)", timing: "Passive", effect: "Each time a model in this unit is slain by a combat attack, roll a number of dice equal to this unit's Health. Each 6 inflicts 1 mortal damage on the attacking unit." }
        ]
      },
      {
        name: "Scourge of Ghyran",
        hint: "HEROES only.",
        items: [
          { id: "sog-plague", kind: "battle", name: "Living Plague", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Any combat phase", effect: "If this HERO charged this turn, pick an enemy unit in combat with them. It is DISEASED." },
          { id: "sog-preacher", name: "Unctuous Preacher", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Passive", effect: "This HERO has PRIEST (1). If they were already a PRIEST, add 1 to their chanting rolls instead." },
          { id: "sog-avalanche", kind: "turn", name: "Corpulent Avalanche", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Any charge phase", effect: "If this HERO charged this turn, pick a visible enemy unit within 1\" and roll a number of dice equal to this HERO's Move. Each 3+ inflicts 1 mortal damage. If any damage points were allocated, this HERO can move 2D3\", through enemy combat ranges if you like, but must end in combat with the units they were already in combat with." }
        ]
      },
      {
        name: "Faction terrain",
        hint: "Tick it if you set one up before the battle.",
        items: [
          { id: "gnarlmaw", holder: false, name: "Feculent Gnarlmaw", source: "Faction terrain", timing: "Deployment phase", effect: "Start the battle with one on the battlefield. Without it, you can still grow one with Blighted Regrowth." }
        ]
      }
    ],

    // ---------- Faction terrain ----------

    // What a Feculent Gnarlmaw does while it is on the battlefield.
    gnarlmaw: [
      { id: "riddled", name: "Riddled with Disease", timing: "Passive", effect: "When a friendly MAGGOTKIN OF NURGLE DAEMON unit wholly within 12\" of it uses Rally, make 1 more rally roll, or 3 more if the unit isn't a HERO." },
      { id: "blossom", name: "Rot-blossom", timing: "Passive", effect: "Friendly ROTBRINGERS units wholly within 12\" of it have WARD (5+)." },
      { id: "tendrils", name: "Tendrils of Corruption", timing: "Any movement phase", effect: "It moves 3\". It can't move through or end within enemy combat ranges, or end on an objective or another terrain feature. It can't use MOVE, RUN, RETREAT or CHARGE abilities.", updates: [{ page: 58 }] }
    ],

    // ---------- Lores ----------

    lores: [
      {
        name: "Lore of Malignance",
        items: [
          { id: "l-abundance", name: "Fleshy Abundance", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly MAGGOTKIN OF NURGLE unit wholly within 12\" of the caster. Heal (D3) it, or subtract 1 from wound rolls for attacks that target it until the start of your next turn." },
          { id: "l-despair", name: "Crippling Despair", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. It can't use commands for the rest of the turn." },
          { id: "l-quagmire", name: "Cloying Quagmire", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Until the start of your next turn, halve its Move, and if its Save is 3+ or better, subtract 1 from its run and charge rolls." }
        ]
      },
      {
        name: "Lore of Virulence",
        items: [
          { id: "l-gift", name: "Gift of Disease", source: "Prayer · chanting value 3, unlimited", timing: "Your hero phase", effect: "Until the start of your next turn, subtract 1 from wound rolls for enemy units' attacks while they are in combat with the chanter. On a 10+, each enemy unit in combat with the chanter is also DISEASED." },
          { id: "l-poxes", name: "Favoured Poxes", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the chanter. Until the start of your next turn, subtract 2 from its charge rolls. On a 10+, it rolls 1 fewer dice for charge rolls instead, to a minimum of 1." },
          { id: "l-bloated", name: "Bloated with Sickness", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible friendly non-MONSTER MAGGOTKIN OF NURGLE unit wholly within 12\" of the chanter. Until the start of your next turn, ignore the first damage point allocated to it in each phase. On a 10+, you can pick a second unit." }
        ]
      },
      {
        name: "Benedictions of Sickness (Scourge of Aqshy)",
        items: [
          { id: "l-advance", name: "Febrile Advance", source: "Prayer · chanting value 3, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly MAGGOTKIN OF NURGLE unit wholly within 12\" of the chanter. Until the start of your next turn, it can pile in 3\" further. On a 6+, you can pick a second unit." },
          { id: "l-blunting", name: "Blunting Blight", source: "Prayer · chanting value 5", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the chanter. Until the start of your next turn, its attacks can't score critical hits; they count as normal hits. On a 10+, you can pick a second unit." },
          { id: "l-vomiting", name: "Agonising Vomiting", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the chanter and roll 7 dice. Add 1 to each if the unit is DISEASED, and 1 to each on a chanting roll of 7+. Each 5+ inflicts 1 mortal damage." }
        ]
      },
      {
        name: "Benedictions of Sickness (Scourge of Ghyran, not current)",
        items: [
          { id: "l-surge", name: "Infectious Surge", source: "Prayer · chanting value 3, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly MAGGOTKIN OF NURGLE unit wholly within 12\" of the chanter. It has +2\" Move for the rest of the turn. On a 6+, it can also charge this turn even if it retreated." },
          { id: "l-vomiting-old", name: "Agonising Vomiting", source: "Prayer · chanting value 3", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the chanter and roll 7 dice, adding 2 to each on a chanting roll of 6+. Each 5+ inflicts 1 mortal damage." },
          { id: "l-mucus", name: "Frothing Mucus", source: "Prayer · chanting value 3", timing: "Your hero phase", effect: "Pick a visible friendly MAGGOTKIN OF NURGLE unit wholly within 12\" of the chanter. Until the start of your next turn, Charge (+1 Damage) has no effect on combat attacks that target it. On a 6+, no weapon abilities except Companion do." }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `widget` is a panel in
    // faction.js.
    armies: [
      {
        id: "cycle",
        name: "Cycle of Corruption",
        short: "Cycle",
        requirement: "ROTBRINGERS units only. No Regiments of Renown.",
        widget: "cycle",
        cycle: CYCLE,
        abilities: [
          { id: "revolution", name: "Revolution and Revulsion", kind: "other", timing: "Once per battle round, start of battle round", effect: "In the first battle round, roll a dice to see which CYCLE ability is ripe. In each later battle round, the next one in the sequence is ripe, going back to Unnatural Vitality after Corrupted Regrowth. You can only use the ripe one." },
          ...CYCLE.map((x, i) => Object.assign({ kind: "other", source: `CYCLE ability ${i + 1}` }, x)),
          { id: "crustitis", name: "Epidermal Crustitis", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Until the start of your next turn, subtract 1 from the Damage of melee weapons used for attacks that target the caster." },
          { id: "rank", name: "Rank and Vile", kind: "other", source: "Spell, casting value 6", timing: "Your hero phase", effect: "Pick a visible enemy INFANTRY unit within 18\" of the caster. Until the start of your next turn, roll a dice each time a model in it is slain. On a 4+, return 1 slain model to a friendly non-HERO CYCLE OF CORRUPTION INFANTRY unit within 6\" of it." },
          { id: "spittledrain", name: "Spittledrain", kind: "other", source: "Spell, casting value 6", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the caster. Subtract 1 from its Move until the start of your next turn. Then roll a dice for each model in it. Each 6 inflicts 1 mortal damage, to a maximum of 7." },
          { id: "bacterial", name: "Bacterial Blessing", kind: "other", source: "Prayer, chanting value 4, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly CYCLE OF CORRUPTION unit wholly within 12\" of the chanter. Until the start of your next turn, add 1 to wound rolls for its combat attacks. On a 7+, you can pick a second unit." },
          { id: "turning", name: "Ever Turning", kind: "other", source: "Prayer, chanting value 5", timing: "Your hero phase", effect: "The next CYCLE ability in the sequence is ripe for the rest of the battle round instead of the current one. On a 12+, you pick which one is ripe." },
          { id: "agonies", name: "Virulent Agonies", kind: "other", source: "Prayer, chanting value 4", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the chanter. Inflict 1 mortal damage on it, or D3 on a 7+. Then inflict 1 mortal damage on each other enemy unit within its combat range." },
          { id: "disgusting", name: "Utterly Disgusting", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Subtract 1 from hit rolls for attacks that target this HERO." },
          { id: "nail", name: "Cankerous Nail", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Add 1 to the Rend of the bearer's melee weapons." }
        ]
      },
      {
        id: "gardeners",
        name: "The Gardeners of Nurgle",
        short: "Gardeners",
        requirement: "Horticulous Slimux, who must be included, and MAGGOTKIN OF NURGLE DAEMON units only. No Regiments of Renown.",
        widget: "garden",
        // Abilities that set up another Gnarlmaw, with a button in the panel.
        planters: ["grows", "sporeseed"],
        abilities: [
          { id: "grows", name: "The Garden Grows", kind: "turn", timing: "Your hero phase", effect: "Set up a Feculent Gnarlmaw more than 3\" from all enemy units, objectives and other terrain features." },
          { id: "transplanting", name: "Transplanting", kind: "turn", timing: "Your movement phase", effect: "Pick a friendly Feculent Gnarlmaw. Set it up again within 3\" of a friendly GARDENERS OF NURGLE HERO and more than 3\" from all enemy units, objectives and other terrain features." },
          { id: "head", name: "Head Gardener", kind: "battle", timing: "Your movement phase", effect: "Horticulous Slimux can use Cultivating the Garden of Nurgle this phase however many Feculent Gnarlmaws you have on the battlefield." },
          { id: "sap", name: "Putrescent Sap", kind: "turn", timing: "Your combat phase", effect: "Roll a D3 for each enemy unit within 3\" of any friendly Feculent Gnarlmaws. On a 2+, inflict that much mortal damage on it." },
          { id: "fauna", name: "Foul Fauna", kind: "passive", timing: "Passive", effect: "Friendly GARDENERS OF NURGLE Beasts of Nurgle and Plague Drones have +2\" Move while wholly within 6\" of a friendly Feculent Gnarlmaw." },
          { id: "spores", name: "Sickly Spores", kind: "passive", timing: "Passive", effect: "While a friendly GARDENERS OF NURGLE INFANTRY unit is wholly within 12\" of a friendly Feculent Gnarlmaw, ignore the first damage point allocated to it in each phase." },
          { id: "blights", name: "Munificent Blights", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Until the start of your next turn, Putrescent Sap inflicts 1 more mortal damage on it." },
          { id: "scumfall", name: "Scumfall", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Until the start of your next turn, friendly GARDENERS OF NURGLE units wholly within 12\" of a friendly Feculent Gnarlmaw can't be seen by units more than 9\" away." },
          { id: "canopy", name: "Canopy of Virulence", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly GARDENERS OF NURGLE unit wholly within 12\" of the caster. Until the start of your next turn, while it is wholly within 12\" of a friendly Feculent Gnarlmaw, enemy units in combat with it can't make ward rolls." },
          { id: "orchardist", name: "Foetid Orchardist", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Add 1 to hit rolls for this HERO's combat attacks while they are wholly within 7\" of a friendly Feculent Gnarlmaw." },
          { id: "sporeseed", name: "Stinking Sporeseed", kind: "battle", optional: true, source: "Artefact", timing: "Your movement phase", effect: "Set up a Feculent Gnarlmaw within 3\" of the bearer and more than 3\" from all enemy units, objectives and other terrain features." }
        ]
      }
    ],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds. `arrivals` are the units that
    // aren't set up in deployment: each can arrive from round `from`. `widget`
    // is a panel in faction.js.
    spearheads: {
      bleak: {
        name: "Bleak Host",
        widget: "embrace",
        arrivals: {
          from: 3,
          rule: { name: "Daemonic Summoning", source: "Battle trait", timing: "Your movement phase, from battle round 3", effect: "Set it up anywhere on the battlefield more than 6\" from all enemy units." },
          units: [{ id: "a-blightlord", name: "Pusgoyle Blightlord" }, { id: "a-plaguebearers", name: "Plaguebearers" }]
        },
        arrivalNote: "Don't set up one of your Pusgoyle Blightlords and one of your Plaguebearers units, who can arrive from battle round 3.",
        diseased: { name: "Diseased", effect: "You get 1 disease point each time an attack by a friendly model scores a critical hit, up to 7." },
        embrace: { name: "Nurgle's Embrace", timing: "End of any turn", effect: "Spend any number of disease points. For each, pick an enemy unit in combat with any of your units and roll a dice. On a 5+, inflict 1 mortal damage on it. You can pick the same unit more than once.", updates: [{ page: 17 }] },
        regiment: [
          { id: "sh-locus", kind: "turn", name: "Locus of Fecundity", source: "Regiment ability", timing: "Your hero phase", effect: "Pick a friendly unit and Heal (D3) it." },
          { id: "sh-infested", kind: "passive", name: "Infested with Wonders", source: "Regiment ability", timing: "Passive", effect: "Each time a friendly model is slain, you can pick an enemy unit within 1\" of it and roll a dice. On a 4+, inflict 1 mortal damage on that unit." }
        ],
        enhancements: [
          { id: "e-summoner", kind: "turn", name: "Summoner of Plaguebearers", source: "Enhancement", timing: "End of any turn", effect: "Pick a friendly Plaguebearers unit wholly within 14\" of your general and return 1 slain model to it." },
          { id: "e-breath", kind: "turn", name: "Pestilent Breath", source: "Enhancement", timing: "Your shooting phase", effect: "Pick an enemy unit within 7\" of your general and roll a dice for each model in it. Each 5+ inflicts 1 mortal damage." },
          { id: "e-gardener", kind: "turn", name: "Gardener of Nurgle", source: "Enhancement", timing: "Your movement phase", effect: "If your general is contesting an objective that no enemy models are contesting, roll a dice. On a 3+, it is desecrated until your opponent gains control of it. Friendly units have WARD (4+) while contesting a desecrated objective." },
          { id: "e-frenzy", kind: "battle", name: "Gift of Febrile Frenzy", source: "Enhancement", timing: "Any combat phase", effect: "Until the end of the phase, add 1 to the Attacks of melee weapons used by friendly units while they are wholly within 7\" of your general." }
        ]
      },
      bubonic: {
        name: "Bubonic Cell",
        widget: "cycle",
        cycleRule: "Roll a dice in the first battle round, rolling again on a 5 or 6. Each battle round after that, the next ability in the sequence replaces it, going back to the first after the fourth.",
        // In the order of the wheel on the printed sheet.
        cycle: [
          { id: "c-pests", name: "Numberless Pests", timing: "Passive", effect: "Subtract 1 from hit rolls for attacks that target friendly units." },
          { id: "c-misery", name: "Plague of Misery", timing: "Passive", effect: "Enemy units within 6\" of any friendly units can't use abilities that heal or return slain models." },
          { id: "c-filth", name: "Burgeoning Filth", timing: "Passive", effect: "Subtract 3 from the control scores of enemy units while they are in combat with any friendly units." },
          { id: "c-revulsion", name: "Nauseous Revulsion", timing: "Passive", effect: "Subtract 1 from charge rolls for enemy units." }
        ],
        regiment: [
          { id: "sh-land", kind: "turn", name: "Corruption of the Land", source: "Regiment ability", timing: "End of your turn", effect: "Pick a terrain feature and roll a dice for each enemy unit within 3\" of it. On a 4+, inflict D3 mortal damage on that unit." },
          { id: "sh-ground", kind: "battle", name: "Putrefied Ground", source: "Regiment ability", timing: "Enemy hero phase", effect: "For the rest of the turn, subtract 1 from the Move of enemy units and from their run rolls." }
        ],
        enhancements: [
          { id: "e-vitality", kind: "passive", name: "Unnatural Vitality", source: "Enhancement", timing: "Passive", effect: "Your general has WARD (4+)." },
          { id: "e-gaseous", kind: "battle", name: "Gaseous Emanation", source: "Enhancement", timing: "Any combat phase", effect: "Pick an enemy unit within your general's combat range. It has STRIKE-LAST for the rest of the turn." },
          { id: "e-suppuration", kind: "passive", name: "Subcutaneous Suppuration", source: "Enhancement", timing: "Passive", effect: "Subtract 1 from wound rolls for attacks that target your general." },
          { id: "e-heads", kind: "turn", name: "Overripe Death's Heads", source: "Enhancement", timing: "Your shooting phase", effect: "If your general isn't in combat, pick a visible enemy unit within 7\" of them. On a 4+, inflict 1 mortal damage on it." }
        ]
      }
    }
  };
})();
