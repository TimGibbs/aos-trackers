// Rules data for Ossiarch Bonereapers, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const SOA = "Scourge of Aqshy: Ossiarch Bonereapers";
  const GHB = "General's Handbook 2026-27";
  const WD = "White Dwarf 506";
  const setUp = (name) => `If you don't have a ${name} on the battlefield, set one up wholly within 12" of the caster, visible to them and more than 9" from all enemy units.`;

  // HEROES and the number after their RELENTLESS DISCIPLINE keyword. `hurt` is
  // the number once the unit has `at` damage points. `rules` are the warscroll
  // abilities that spend or gain points: `spend` and `gain` are a number, or
  // "any" if the player picks it. `free` labels a use that costs nothing, and
  // `once` is a rule that can only be used once per turn.
  const ZANDTOS = {
    name: "Arch-Kavalos Zandtos", value: 7, rules: [
      { id: "h-breath", name: "Still Their Breath!", spend: 1, free: "Free: Zandtos in combat", timing: "Any combat phase", effect: "Pick a friendly non-HERO OSSIARCH BONEREAPERS CAVALRY unit wholly within 12\" of Zandtos. Its melee weapons have Charge (+1 Damage) for the rest of the turn. If Zandtos is in combat, this costs no points." }
    ]
  };
  const LIEGE_KAVALOS = { name: "Liege-Kavalos", value: 6 };
  const LIEGE_CHARIOT = { name: "Liege-Kavalos on War Chariot", value: 6 };

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Ossiarch Bonereapers (2026)", covers: "Battle traits, battle formations, heroic traits, artefacts, lores, the Bone-tithe Nexus, and the Lance of Ossia and Null Myriad Armies of Renown", where: "Printed book", for: ["battletome", "lance", "null-myriad"] },
      { name: SOA, covers: "The Banner of Old Ossia, Scarabaean Cloak and Soulweb Gem artefacts, and the Mortisan Refinements", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Ossiarch Bonereapers", covers: "Tithe Guards and Hekatos Drillmasters battle formations, and the Lore of Necrotheurgy", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: WD, covers: "The Petrifex Elite", where: "Magazine, November 2024. Now Warhammer Legends", for: ["petrifex"] },
      { name: "Spearhead: Ossiarch Bonereapers – Kavalos Vanguard", covers: "Kavalos Vanguard Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["vanguard"] },
      { name: "Spearhead: Ossiarch Bonereapers – Mortisan Elite", covers: "Mortisan Elite Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["mortisan"] },
      { name: "Spearhead: Fire and Jade", covers: "Tithe-Reaper Echelon Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["echelon"] }
    ],

    // ---------- Relentless discipline ----------

    elite: { name: "Immortal Elite", timing: "Start of battle round, once per battle round", effect: "If you have any OSSIARCH BONEREAPERS HEROES on the battlefield, you must pick one. You gain relentless discipline points equal to the number after its RELENTLESS DISCIPLINE keyword. Unspent points are lost at the end of the battle round." },

    // Each costs 1 point. `once` is once per turn for the army.
    discipline: [
      { id: "d-march", name: "Remorseless March", timing: "Your movement phase", effect: "Pick a friendly OSSIARCH BONEREAPERS unit. Add 3\" to its Move for the rest of the phase. It can't use RUN abilities for the rest of the turn.", updates: [{ page: 67 }] },
      { id: "d-retreat", name: "Impassive Retreat", timing: "Your movement phase", effect: "Pick a friendly OSSIARCH BONEREAPERS unit. For the rest of the turn, it can use CHARGE abilities even if it used a RETREAT ability this turn.", updates: [{ page: 67 }] },
      { id: "d-exterminate", once: true, name: "Ruthless Extermination", timing: "Reaction: you declared a SHOOT ability, once per turn", phase: "shooting", effect: "Subtract 1 from ward rolls for damage points inflicted by that SHOOT ability's attacks.", updates: [{ page: 67 }] },
      { id: "d-assault", name: "Pitiless Assault", timing: "Reaction: you declared a FIGHT ability", phase: "combat", effect: "Add 1 to wound rolls for that FIGHT ability's attacks.", updates: [{ page: 67 }] },
      { id: "d-legions", name: "Inviolate Legions", timing: "Reaction: opponent declared an ATTACK ability", effect: "A friendly OSSIARCH BONEREAPERS unit targeted by it has WARD (5+) against damage points inflicted by its attacks. A unit can use this more than once per phase.", updates: [{ page: 67 }] }
    ],
    disciplineHint: "A unit can only use one of these if it hasn't used a RELENTLESS DISCIPLINE ability yet this phase, except for Inviolate Legions, which has no such limit.",

    heroes: [
      ZANDTOS,
      { name: "Arkhan the Black", value: 3 },
      { name: "Katakros", value: 10, hurt: { at: 10, value: 4 }, rules: [
        { id: "h-supreme", name: "Supreme Lord of the Bonereaper Legions", spend: "any", timing: "Any combat phase", effect: "If Katakros isn't in combat, pick a visible friendly OSSIARCH BONEREAPERS unit wholly within 12\" of him that is in combat and hasn't used a RELENTLESS DISCIPLINE ability this phase. Spend points equal to its Health. It can use 2 FIGHT abilities this phase, but has STRIKE-LAST after the first, and can't use RELENTLESS DISCIPLINE abilities for the rest of the phase.", updates: [{ page: 67 }] }
      ] },
      LIEGE_KAVALOS,
      LIEGE_CHARIOT,
      { name: "Liege-Mortek", value: 5 },
      { name: "Mortisan Boneshaper", value: 2 },
      { name: "Mortisan Ossifector", value: 2 },
      { name: "Mortisan Soulmason", value: 2 },
      { name: "Mortisan Soulreaper", value: 2, rules: [
        { id: "h-blast", name: "Necrotic Blast", gain: "any", once: true, timing: "Any combat phase, once per turn", effect: "Roll a D3 for each enemy unit in combat with the Soulreaper. On a 2+, inflict that much mortal damage on it. Then gain points equal to the damage points this allocated." }
      ] },
      { name: "Nagash", value: 3 },
      { name: "Vokmortian", value: 2 },
      { name: "Scourge of Aqshy Vokmortian", value: 2, rules: [
        { id: "h-tithe", name: "Master of the Bone-tithe", gain: 4, once: true, timing: "Your hero phase", effect: "Your opponent picks whether to pay the tithe. If they deny it, one of the effects you can pick is to gain 4 relentless discipline points." }
      ] },
      { name: "Kainan's Reapers", value: 2 },
      { name: "Thanatek's Tithe", value: 2, rules: [
        { id: "h-truebone", name: "Truebone Mastery", gain: 1, timing: "Your hero phase", effect: "Spend any number of this unit's portions of truebone. For each, one of the effects you can pick is to gain 1 relentless discipline point." }
      ] }
    ],

    // ---------- Bone-tithe Nexus (faction terrain) ----------

    // `ranges` is for battle rounds 1 to 5.
    nexus: { name: "Deathly Aura", timing: "Passive", ranges: [9, 12, 15, 18, 21], effect: "Enemy units can't be set up within 9\" of the Bone-tithe Nexus in the first battle round. The range grows by 3\" each battle round, to 21\" in the fifth. Enemy manifestations and faction terrain are stopped too.", updates: [{ page: 68, faq: true }] },

    // ---------- Battle formations ----------

    // `choices` are effects to pick from, which last until the start of your
    // next turn.
    formations: [
      { id: "border", name: "Border Guards", ability: { id: "f-sentinels", name: "Grim Sentinels", source: "Border Guards", timing: "Passive", effect: "Melee weapons used by friendly OSSIARCH BONEREAPERS units have Anti-charge (+1 Rend) while the unit is wholly within neutral territory, or wholly within 6\" of both enemy and friendly territory." } },
      { id: "ruthless", name: "Ruthless Legion", perTurn: true, ability: { id: "f-wedge", name: "Nadirite Wedge", source: "Ruthless Legion", timing: "Any combat phase", effect: "Pick a friendly OSSIARCH BONEREAPERS unit that charged this turn and roll a dice. On a 3+, its melee weapons, Companion ones included, have Crit (2 Hits) for the rest of the turn." } },
      { id: "inevitable", name: "The Inevitable Empire", perTurn: true, ability: { id: "f-silent", name: "Silent Empire", source: "The Inevitable Empire", timing: "Your hero phase", effect: "Pick an enemy unit and roll a dice. On a 3+, until the start of your next turn, its control score can't be higher than 1 while it is within neutral territory or your territory." } },
      { id: "remorseless", name: "Remorseless Conquerors", ability: { id: "f-pace", name: "Unfaltering Pace", source: "Remorseless Conquerors", timing: "Reaction: you declared a RUN ability for an OSSIARCH BONEREAPERS unit", phase: "movement", effect: "If the roll for how far it runs is 1-3, you can use 4 instead." } },
      { id: "tithe", name: "Tithe Guards", perTurn: true, ability: { id: "f-bone", name: "Plentiful Bone", source: "Tithe Guards (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "Pick a friendly non-UNIQUE OSSIARCH BONEREAPERS WIZARD, then up to 3 visible friendly non-FLY OSSIARCH BONEREAPERS units wholly within 12\" of them. Roll a D3 for each unit. On a 2+, heal that much on it if it is damaged. If it isn't, return slain models to it with a combined Health of up to the roll." } },
      { id: "hekatos", name: "Hekatos Drillmasters", perTurn: true, ability: { id: "f-hekatoi", name: "Disciplined Hekatoi", source: "Hekatos Drillmasters (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "Pick a friendly non-HERO, non-FLY OSSIARCH BONEREAPERS INFANTRY unit, and one effect for it until the start of your next turn: WARD (5+), add 1 to charge rolls, add 1 to wound rolls for its attacks, or Anti-charge (+1 Rend) for its melee weapons." },
        choices: ["WARD (5+)", "+1 to charge rolls", "+1 to wound rolls", "Anti-charge (+1 Rend)"] }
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
          { id: "mind", kind: "battle", name: "Manufactured Mind", source: "Heroic trait", timing: "Start of battle round", effect: "When you pick a HERO for Immortal Elite this battle round, you can pick one that has been destroyed." },
          { id: "immaculate", name: "Immaculate Defender", source: "Heroic trait", timing: "Passive", effect: "Ignore the first damage point allocated in the combat phase to each friendly OSSIARCH BONEREAPERS INFANTRY unit that is wholly within 12\" of this HERO." },
          { id: "imperious", name: "Imperious Will", source: "Heroic trait", timing: "Reaction: you declared a FIGHT ability for a non-HERO OSSIARCH BONEREAPERS unit wholly within 12\" of this HERO", phase: "combat", effect: "Pick an enemy unit in combat with that unit that didn't charge this turn and roll a D3. On a 2+, inflict that much mortal damage on it. This can be used more than once per phase, but only once per FIGHT ability.", updates: [{ page: 67 }] },
          { id: "shard", name: "Shard of the Necris", source: "Artefact", timing: "Passive", effect: "If the bearer didn't charge this turn, attacks that target them fail on unmodified hit rolls of 1-4." },
          { id: "nadir", name: "Blade of the Nadir", source: "Artefact", timing: "Deployment phase", effect: "Pick one of the bearer's non-Companion melee weapons. For the rest of the battle, each unmodified wound roll of 6 for its combat attacks inflicts D3 mortal damage on the target after the FIGHT ability." },
          { id: "gnosis", name: "Amulet of Gnosis", source: "Artefact", timing: "Passive", effect: "Friendly OSSIARCH BONEREAPERS units suffer no mortal damage from RETREAT abilities while they are wholly within 12\" of the bearer." }
        ]
      },
      {
        name: "Sparks of Aqshy",
        hint: "HEROES only, but not in a Regiment of Renown.",
        items: [
          { id: "magmamap", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: GHB },
          { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: GHB },
          { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: GHB }
        ]
      },
      {
        name: "Scourge of Aqshy",
        hint: { Artefact: "HEROES only.", "Mortisan Refinement": "For non-HERO OSSIARCH BONEREAPERS units." },
        items: [
          { id: "soa-banner", name: "Banner of Old Ossia", source: "Artefact (Scourge of Aqshy)", timing: "Reaction: you declared Rally for a visible OSSIARCH BONEREAPERS unit wholly within 12\" of the bearer", effect: "You can also spend the rally points on other units. For 1 point, Heal (1) another visible friendly non-HERO OSSIARCH BONEREAPERS unit wholly within 12\" of the bearer. For points equal to its Health, return a slain model to a visible friendly OSSIARCH BONEREAPERS unit wholly within 12\" of the bearer.", updates: [{ page: 34, faq: true }] },
          { id: "soa-cloak", kind: "battle", name: "Scarabaean Cloak", source: "Artefact (Scourge of Aqshy)", timing: "Your movement phase", effect: "Set the bearer up again more than 9\" from all enemy units." },
          { id: "soa-gem", kind: "battle", name: "Soulweb Gem", source: "Artefact (Scourge of Aqshy)", timing: "End of any turn", whenDead: "You can use it at the end of the turn the bearer was destroyed in.", effect: "Only if the bearer was destroyed this turn. Set up an identical replacement wholly within friendly territory and not in combat. Then allocate damage points to it equal to its Health minus 1, with no ward rolls." },
          { id: "soa-weapons", name: "Perpetually Empowered Weapons", source: "Mortisan Refinement (Scourge of Aqshy)", timing: "Passive", effect: "This unit's melee weapons, Companion ones included, have Crit (2 Hits)." },
          { id: "soa-tibias", name: "Elongated Tibias", source: "Mortisan Refinement (Scourge of Aqshy)", timing: "Passive", effect: "You can re-roll charge rolls for this unit.", updates: [{ page: 32 }] },
          { id: "soa-unquestioning", name: "Utterly Unquestioning", source: "Mortisan Refinement (Scourge of Aqshy)", timing: "Passive", effect: "The first time this unit uses a RELENTLESS DISCIPLINE ability each battle round, it costs no points.", updates: [{ page: 32 }] }
        ]
      }
    ],

    // ---------- Lores ----------

    lores: [
      {
        name: "Lore of Ossian Sorcery",
        items: [
          { id: "l-empower", name: "Empower Nadirite Weapons", source: "Spell · casting value 5, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly OSSIARCH BONEREAPERS unit wholly within 12\" of the caster. Its melee weapons have Crit (2 Hits) until the start of your next turn. If all its non-Companion melee weapons already had that, its combat attacks score critical hits on unmodified 5+ instead. A unit can be affected more than once." },
          { id: "l-flames", name: "Immolating Flames", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly OSSIARCH BONEREAPERS unit wholly within 12\" of the caster. Until the start of your next turn, each time one of its models is slain by a combat attack while in combat with the attacker, roll dice equal to the unit's Health. Each 5+ inflicts 1 mortal damage on the attacker after the FIGHT ability." },
          { id: "l-drain", name: "Drain Vitality", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the caster. Until the start of your next turn, subtract 1 from hit rolls for its attacks and from its save rolls." }
        ]
      },
      {
        name: "Lore of Necrotheurgy",
        hint: "Scourge of Ghyran, not current.",
        items: [
          { id: "l-bolster", name: "Bolster Creation", source: "Spell · casting value 5, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly OSSIARCH BONEREAPERS unit wholly within 12\" of the caster. Until the start of your next turn, ignore the first damage point allocated to it in each phase." },
          { id: "l-invigorate", name: "Invigorate the Ranks", source: "Spell · casting value 5", timing: "Your hero phase", effect: "Pick a visible friendly OSSIARCH BONEREAPERS unit wholly within 12\" of the caster. Its melee weapons have +1 Attacks until the start of your next turn." },
          { id: "l-soulclaim", name: "Soul-claim", source: "Spell · casting value 5", timing: "Your hero phase", effect: "Inflict D3 mortal damage on a visible enemy unit within 18\" of the caster. If that slays any models, you can pick a visible friendly OSSIARCH BONEREAPERS unit wholly within 12\" of the caster, chosen when you cast this, to Heal (3) or to get back slain models with a combined Health of up to 3." }
        ]
      },
      {
        name: "Horrors of the Necropolis",
        items: [
          { id: "l-predator", name: "Summon Nightmare Predator", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: setUp("Nightmare Predator") },
          { id: "l-shrieker", name: "Summon Bone-tithe Shrieker", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: setUp("Bone-tithe Shrieker") },
          { id: "l-carrion", name: "Summon Soulstealer Carrion", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: setUp("Soulstealer Carrion") }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `widget` is a panel in
    // faction.js. `spend` marks the abilities that cost relentless discipline
    // points, and `gain` a once-per-turn ability that adds them.
    armies: [
      {
        id: "lance",
        name: "The Lance of Ossia",
        short: "Lance of Ossia",
        requirement: "Arch-Kavalos Zandtos as your general, and Liege-Kavalos on War Chariot, Kavalos War Chariots and OSSIARCH BONEREAPERS CAVALRY. No Regiments of Renown or faction terrain.",
        widget: "discipline",
        heroes: [ZANDTOS, LIEGE_KAVALOS, LIEGE_CHARIOT],
        elite: { name: "Praetorian Elite", timing: "Start of battle round, once per battle round", effect: "If you have any LANCE OF OSSIA HEROES on the battlefield, you must pick one. You gain relentless discipline points equal to the number after its RELENTLESS DISCIPLINE keyword. Unspent points are lost at the end of the battle round." },
        disciplineHint: "A unit can only use one of these if it hasn't used a RELENTLESS DISCIPLINE ability yet this phase.",
        abilities: [
          { id: "outriders", spend: 1, name: "Vengeful Outriders", kind: "other", timing: "Your movement phase", effect: "Pick a friendly LANCE OF OSSIA unit. Add 2\" to its Move for the rest of the phase.", updates: [{ page: 67 }] },
          { id: "menace", spend: 1, name: "Silent Menace", kind: "other", timing: "Your movement phase", effect: "Pick a friendly LANCE OF OSSIA unit, then a visible enemy unit within 12\" of it. That enemy unit can't use Redeploy for the rest of the turn.", updates: [{ page: 67 }] },
          { id: "fury", spend: 1, name: "Fury of Zandtos", kind: "other", timing: "Any charge phase", effect: "Pick a friendly LANCE OF OSSIA unit that charged this turn. Its melee weapons, Companion ones included, have Crit (2 Hits) for the rest of the turn.", updates: [{ page: 67 }] },
          { id: "hooves", spend: 1, name: "Blood-smeared Hooves", kind: "other", timing: "Any combat phase", effect: "Pick a friendly LANCE OF OSSIA unit that charged this turn. Its weapons, Companion ones included, have +1 Rend for the rest of the turn.", updates: [{ page: 67 }] },
          { id: "kavalos-lance", name: "Kavalos Lance", kind: "passive", timing: "Passive", effect: "When a friendly LANCE OF OSSIA unit uses Power Through, the target doesn't need to have a lower Health than it." },
          { id: "tactician", gain: 2, name: "Prevailing Tactician", kind: "turn", optional: true, source: "Heroic trait", timing: "Your hero phase", effect: "If Zandtos isn't wholly within 12\" of this HERO, gain 2 relentless discipline points. Marking this used adds them." },
          { id: "tyranny", name: "Helm of Tyranny", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Subtract 3 from the control scores of enemy units while they are within 12\" of the bearer." }
        ]
      },
      {
        id: "null-myriad",
        name: "The Null Myriad",
        short: "Null Myriad",
        requirement: "Arkhan the Black as your general, non-UNIQUE OSSIARCH BONEREAPERS WIZARD HEROES, and non-HERO OSSIARCH BONEREAPERS INFANTRY. No Regiments of Renown.",
        widget: "nexus",
        abilities: [
          { id: "immunity", name: "Arcane Immunity", kind: "passive", timing: "Passive", effect: "Friendly NULL MYRIAD units have WARD (4+) against damage points from SPELL abilities, PRAYER abilities and abilities used by MANIFESTATIONS." },
          { id: "absorption", name: "Supernatural Absorption", kind: "turn", timing: "Your hero phase", effect: "Pick an enemy MANIFESTATION within a friendly NULL MYRIAD unit's combat range and roll a dice. On a 3+, it is banished. The friendly unit then heals the manifestation's Health if it is damaged. If it isn't, return slain models to it with a combined Health of up to that much." },
          { id: "mortarchs", name: "First of the Mortarchs", kind: "passive", timing: "Passive", effect: "When Arkhan the Black successfully casts a spell without miscasting, it can't be unbound if 2 or more of the unmodified casting dice match." },
          { id: "aura", name: "Unearthly Aura", kind: "other", source: "Spell, casting value 5, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly NULL MYRIAD unit wholly within 12\" of the caster. Add 1 to wound rolls for its combat attacks until the start of your next turn." },
          { id: "reinforce", name: "Reinforce Construct", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly NULL MYRIAD unit wholly within 12\" of the caster. It has WARD (5+) until the start of your next turn." },
          { id: "horror", name: "Summon Horror of the Necropolis", kind: "other", source: "Spell, casting value 6, summon, unlimited", timing: "Your hero phase", effect: "Pick a Soulstealer Carrion, Bone-tithe Shrieker or Nightmare Predator you don't have on the battlefield. Set it up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." },
          { id: "enervation", name: "Aura of Enervation", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Subtract 1 from wound rolls for shooting attacks that target friendly NULL MYRIAD units while they are wholly within 12\" of this HERO." },
          { id: "cartouche", name: "Gothizzar Cartouche", kind: "turn", optional: true, source: "Artefact", timing: "Your combat phase", effect: "Pick a visible enemy unit within 12\" of the bearer and roll a dice. On a 3+, add 1 to hit rolls for friendly NULL MYRIAD units' combat attacks that target it for the rest of the turn." }
        ]
      },
      {
        id: "petrifex",
        name: "Petrifex Elite (Warhammer Legends)",
        short: "Petrifex Elite",
        requirement: "Up to 1 Grand Necromystic, who must be your general, and Mortisan Ossifectors, Mortisan Soulmasons, Gothizzar Harvesters, Immortis Guard, Necropolis Stalkers, Morghast Harbingers and Mortek Crawlers. No Regiments of Renown or faction terrain.",
        abilities: [
          { id: "petrified", name: "Constructs of Petrified Bone", kind: "passive", timing: "Passive", effect: "Ignore the first damage point allocated to each friendly PETRIFEX ELITE unit in each phase." },
          { id: "onslaught", name: "Relentless Onslaught", kind: "battle", timing: "End of any turn", effect: "Pick a friendly non-HERO INFANTRY unit that has been destroyed and roll a dice. If the roll is lower than the number of models it had, set up a replacement with half of them (rounding up) in friendly territory, wholly within 6\" of a battlefield edge and more than 9\" from all enemy units." },
          { id: "shattering", name: "Shattering Strike", kind: "other", timing: "Any combat phase, 1 command point", effect: "Pick a friendly PETRIFEX ELITE unit that charged this turn. It can use 2 FIGHT abilities this phase, but has STRIKE-LAST for the rest of the turn after the first." },
          { id: "ceaseless", name: "Ceaseless Advance", kind: "turn", timing: "Your movement phase", effect: "Pick a friendly PETRIFEX ELITE unit in combat. For the rest of the turn, it suffers no mortal damage from RETREAT abilities, but must end a retreat closer to enemy territory or in it." },
          { id: "diamond", name: "Hard as Diamond", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of the caster. Subtract 1 from wound rolls for attacks that target it until the start of your next turn." },
          { id: "grasp", name: "Skeletal Grasp", kind: "other", source: "Spell, casting value 8", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the caster. Until the start of your next turn, halve its Move and roll 1 fewer dice for its charge rolls (to a minimum of 1)." },
          { id: "tremors", name: "Tremors from the Entombed", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a terrain feature within 12\" of the caster. Roll a D3 for each unit within 3\" of it, yours and theirs. On a 2+, inflict that much mortal damage on the unit. If it is faction terrain, inflict 2D6 mortal damage on it instead, and only roll for the units if that destroys it." },
          { id: "predator", name: "Summon Nightmare Predator", kind: "other", source: "Spell, casting value 6, summon", timing: "Your hero phase", effect: "Set up a Nightmare Predator wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." },
          { id: "plunderer", name: "Plunderer of Parts", kind: "turn", optional: true, source: "Heroic trait", timing: "End of any turn", effect: "If this HERO's combat attacks slew any enemy models this turn, roll a D3. On a 2+, heal that much on them." },
          { id: "fang", name: "Titan's Fang", kind: "battle", optional: true, source: "Artefact", timing: "Any combat phase", effect: "Inflict D3 mortal damage on each enemy unit in combat with the bearer." }
        ]
      }
    ],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds. `reserve` is a unit that arrives
    // later, from battle round `from`. `widget` is a panel in faction.js.
    spearheads: {
      vanguard: {
        name: "Kavalos Vanguard",
        traits: [
          { id: "t-lance", kind: "turn", name: "Kavalos Lance", source: "Battle trait", timing: "Your hero phase", effect: "Pick a friendly unit. For the rest of the turn, it can pass across enemy models as if it had FLY." },
          { id: "t-feint", kind: "passive", name: "Calculated Feint", source: "Battle trait", timing: "Passive", effect: "Friendly CAVALRY units suffer no mortal damage from RETREAT abilities." }
        ],
        regiment: [
          { id: "sh-feigned", kind: "battle", name: "Feigned Retreat", source: "Regiment ability", timing: "Your movement phase", effect: "For the rest of the turn, friendly units can use CHARGE abilities even if they used a RETREAT ability this turn." },
          { id: "sh-reinforced", kind: "battle", name: "Reinforced Constructs", source: "Regiment ability", timing: "Any combat phase", effect: "Pick a friendly unit. It has WARD (5+) for the rest of the turn." }
        ],
        enhancements: [
          { id: "e-mighty", kind: "passive", name: "Mighty Archaeossian", source: "Enhancement", timing: "Passive", effect: "Your general has WARD (5+)." },
          { id: "e-imperious", kind: "turn", name: "Imperious Commander", source: "Enhancement", timing: "Your movement phase", effect: "Pick a visible friendly unit wholly within 12\" of your general and roll a dice. On a 3+, add 2\" to its Move for the rest of the turn." },
          { id: "e-blade", kind: "passive", name: "Murderous Blade", source: "Enhancement", timing: "Passive", effect: "Your general's Commander's Blade has Crit (2 Hits)." },
          { id: "e-savagery", kind: "turn", name: "Cold Savagery", source: "Enhancement", timing: "Any combat phase", effect: "If your general is in combat and didn't charge this turn, pick a visible friendly unit wholly within 12\" of them and roll a dice. On a 3+, its melee weapons, Companion ones included, have +1 Rend for the rest of the turn." }
        ]
      },
      echelon: {
        name: "Tithe-Reaper Echelon",
        widget: "commands",
        traits: [],
        reserve: { unit: "Mortek Guard", from: 3, rule: { name: "Contingent Arrival", timing: "Your movement phase", effect: "One of your Mortek Guard units isn't set up during deployment. From the third battle round, set it up wholly within 3\" of a battlefield edge and more than 6\" from all enemy units." } },
        commandPoints: 2,
        commandHint: "You get 2 points at the start of each battle round and lose any left at the end of it. A unit can't use more than one OSSIARCH COMMAND in a phase.",
        // OSSIARCH COMMANDS from the warscrolls. Each costs 1 point.
        commands: [
          { id: "c-reknit", name: "Reknit Construct", source: "Mortisan Soulreaper", timing: "Your movement phase", effect: "Pick a friendly unit wholly within 12\" of the Soulreaper that isn't in combat. Heal (D3) it. If it isn't damaged, you can return slain models to it with a combined Health of up to D3." },
          { id: "c-wedge", name: "Deathrider Wedge", source: "Kavalos Deathriders", timing: "Your charge phase", effect: "This phase, the unit can pass across enemy INFANTRY models as if it had FLY. After it has charged, pick an enemy unit it passed across and roll a dice. On a 2+, inflict D3 mortal damage on it." },
          { id: "c-assault", name: "Nadirite Assault", source: "Mortek Guard", timing: "Any combat phase", effect: "The unit's melee weapons have Crit (2 Hits) until the end of the phase." }
        ],
        maxTithe: 6,
        harvest: { name: "Bone Harvest", timing: "Passive", effect: "Each time an enemy model in combat with the Gothizzar Harvester is slain, it gains 1 bone-tithe point, to a maximum of 6." },
        repair: { name: "Repair Construct", timing: "End of any turn", effect: "Pick a friendly Mortek Guard unit within 6\" of the Harvester and roll a dice for each bone-tithe point. For each 4+, you can return 1 slain model to the unit. Then the points go back to 0." },
        // Both are OSSIARCH COMMANDS too, so marking one used spends a point.
        regiment: [
          { id: "sh-impenetrable", kind: "battle", name: "Impenetrable Ranks", source: "Regiment ability", timing: "Any combat phase, 1 Ossiarch command point", effect: "Pick a friendly unit. Add 1 to its ward rolls until the end of the phase." },
          { id: "sh-reform", kind: "battle", name: "Re-form Ranks", source: "Regiment ability", timing: "Your movement phase, 1 Ossiarch command point", effect: "Pick a friendly Mortek Guard unit in combat. It can use a RETREAT ability this phase and suffer no mortal damage from it." }
        ],
        enhancements: [
          { id: "e-empower", kind: "turn", name: "Empower Nadirite Weapons", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly Mortek Guard unit wholly within 12\" of your general and make a 2D6 casting roll. On a 5+, its melee weapons have +1 Rend until the start of your next turn." },
          { id: "e-drive", kind: "passive", name: "Murderous Drive", source: "Enhancement", timing: "Passive", effect: "Your general's Soulreaper Scythe has Crit (2 Hits)." },
          { id: "e-unstoppable", kind: "turn", name: "Unstoppable Commander", source: "Enhancement", timing: "Your movement phase", effect: "Pick a friendly Mortek Guard unit wholly within 12\" of your general and roll a dice. On a 2+, add 3\" to its Move this phase." },
          { id: "e-marrowpact", kind: "passive", name: "Marrowpact", source: "Enhancement", timing: "Passive", effect: "Each time your general uses a FIGHT ability, heal them afterwards by the number of damage points its attacks allocated." }
        ]
      },
      mortisan: {
        name: "Mortisan Elite",
        widget: "rolls",
        traits: [],
        reserve: { unit: "Morghast Archai", from: 2, rule: { name: "Dread Descent", timing: "Your movement phase", effect: "Your Morghast Archai aren't set up during deployment. From the second battle round, set them up anywhere more than 6\" from all enemy units." } },
        rule: { name: "Relentless Discipline", timing: "Once per phase", effect: "Pick a friendly unit and roll a dice, adding 1 if it is wholly within 12\" of your general. On a 4+, it gets the effect for that phase. Morghast Archai add 1 while they aren't wholly within 12\" of your general." },
        target: 4,
        // One use in each phase.
        rolls: [
          { id: "r-move", name: "Relentless Discipline: movement", timing: "Your movement phase", effect: "Add 2\" to the unit's Move for the rest of the phase." },
          { id: "r-charge", name: "Relentless Discipline: charge", timing: "Your charge phase", effect: "Add 1 to the unit's charge rolls for the rest of the phase." },
          { id: "r-combat", name: "Relentless Discipline: combat", timing: "Any combat phase", effect: "Either add 1 to wound rolls for the unit's combat attacks, or give it WARD (5+), for the rest of the phase." }
        ],
        regiment: [
          { id: "sh-cohesion", kind: "turn", name: "Peerless Cohesion", source: "Regiment ability", timing: "Reaction: you declared Relentless Discipline", phase: "black", effect: "You can use Relentless Discipline a second time this phase, on a different unit." },
          { id: "sh-generalship", kind: "passive", rollBonus: 1, name: "Immaculate Generalship", source: "Regiment ability", timing: "Passive", effect: "Add 1 to your discipline rolls." }
        ],
        enhancements: [
          { id: "e-storm", kind: "turn", name: "Shard Storm", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of your general and make a 2D6 casting roll. On a 7+, roll a dice for each model in it. Each 5+ inflicts 1 mortal damage on it." },
          { id: "e-lode", kind: "passive", name: "Lode of Saturation", source: "Enhancement", timing: "Passive", effect: "Subtract 1 from the Rend of melee weapons for combat attacks that target your general." },
          { id: "e-mend", kind: "turn", name: "Mend Constructs", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of your general and make a 2D6 casting roll. On a 6+, Heal (D3) it." },
          { id: "e-helm", kind: "battle", name: "Helm of Tyranny", source: "Enhancement", timing: "End of your turn", effect: "Pick an enemy unit within 12\" of your general and roll a dice. On a 3+, subtract 3 from its control score for the rest of the turn." }
        ]
      }
    }
  };
})();
