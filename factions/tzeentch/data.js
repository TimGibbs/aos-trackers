// Rules data for Disciples of Tzeentch, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const SOA = "Scourge of Aqshy: Disciples of Tzeentch";
  const GHB = "General's Handbook 2026-27";
  const SIMULACRUM = "If you have an Argent Shard on the battlefield, set up a second one wholly within friendly territory and more than 3\" from all objectives and other terrain features.";
  const SHIFTING = "Pick a Burning Sigil of Tzeentch, Daemonic Simulacrum or Tome of Eyes that you don't have on the battlefield. If you have another of the three there, it is banished and removed from play. Then set up the one you picked within 1\" of the caster and visible to them.";

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Disciples of Tzeentch (2026)", covers: "Battle traits, battle formations, heroic traits, artefacts, lores, the Argent Shard, and the Change-cult Uprising and Oracles of Fate Armies of Renown", where: "Printed book", for: ["battletome", "changecult", "oracles"] },
      { name: SOA, covers: "The Tome of Scorched Insight, Five Verses of Volarian and Searing Eye artefacts, and the Visions of Fate", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Disciples of Tzeentch", covers: "Masters of Fate and Spellweaver Coven battle formations, and the Esoteric Treasures artefacts", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "White Dwarf 514", covers: "The Pyrofane Cult", where: "Magazine, July 2025", for: ["pyrofane"] },
      { name: "Spearhead: Tzaangor Warflock", covers: "Tzaangor Warflock Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["warflock"] },
      { name: "Spearhead: Fluxblade Coven", covers: "Fluxblade Coven Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["fluxblade"] }
    ],

    // ---------- Battle traits ----------

    traits: {
      plan: { name: "All Part of the Plan", timing: "Passive", effect: "You start the battle with 0 fate points and can have up to 9.", updates: [{ page: 41 }] },
      illusions: { id: "illusions", name: "Eldritch Illusions", source: "Battle trait", timing: "Deployment phase", effect: "Pick up to 3 friendly non-MONSTER DISCIPLES OF TZEENTCH units on the battlefield. Set them up in reserve, masked by illusion. Units still masked are destroyed at the end of battle round 5, not at the start of battle round 4." },
      simulacrum: { id: "simulacrum", name: "Silver Simulacrum", source: "Battle trait", timing: "Deployment phase", effect: SIMULACRUM },
      smoke: { id: "smoke", name: "Smoke and Mirrors", source: "Battle trait", timing: "Any hero phase", effect: "Pick a friendly non-MONSTER DISCIPLES OF TZEENTCH unit that wasn't set up this turn, or with this ability last turn. Set up a unit that is masked by illusion wholly within 6\" of it and not in combat. Then the first unit goes into reserve, masked by illusion.", updates: [{ page: 41 }, { page: 43, faq: true }] }
    },

    // Ways to gain 1 fate point. The Argent Shard has its own panel.
    gains: [
      { id: "priority", name: "Lost the priority roll" },
      { id: "unbound", name: "Your spell was unbound" },
      { id: "miscast", name: "Your spell was miscast" },
      { id: "objective", name: "Lost an objective" },
      { id: "other", name: "Other" }
    ],
    gainNote: "An objective counts if you controlled it at the start of the turn and your opponent takes it. Spells and miscasts must be by your DISCIPLES OF TZEENTCH units.",

    // Any number of points can be spent each time, for 1 of these each.
    spends: [
      { id: "serve", name: "−1 damage", effect: "Destined to Serve (before allocating damage to a DISCIPLES OF TZEENTCH unit): remove 1 damage point for each fate point." },
      { id: "arcana", name: "+1 to cast", effect: "Destined Arcana (when a DISCIPLES OF TZEENTCH unit casts a spell): add 1 to the casting roll for each fate point." },
      { id: "battle", name: "+1 to charge", effect: "Destined for Battle (when a DISCIPLES OF TZEENTCH unit charges in your turn): add 1 to the charge roll for each fate point." },
      { id: "other", name: "Other", effect: "Other abilities, such as Silver Summoner (1 point) and the Fatemaster's Long in the Planning (2 points)." }
    ],

    // Rules that get stronger with your fate points: {n} is the number of
    // points, times `times`, and at least `min`.
    scales: [
      { name: "Infernal Gateway", min: 5, text: "{n} dice" },
      { name: "Daemonic Simulacrum", times: 2, text: "+{n} Attacks" },
      { name: "Kairic Acolytes", text: "Driven by Destiny moves {n}\"" },
      { name: "Jade Obelisk", text: "Chosen by the Stone −{n}\" Move, down to half at most" }
    ],

    // Units that can be masked by illusion, so not MONSTERS. `returns` ones go
    // back into reserve, masked, when they are destroyed.
    units: [
      { name: "Blue Horrors and Brimstone Horrors" }, { name: "Burning Chariot of Tzeentch" }, { name: "Changecaster" },
      { name: "Chaos Spawn of Tzeentch", returns: true }, { name: "Curseling" }, { name: "Exalted Flamer of Tzeentch" },
      { name: "Fatemaster" }, { name: "Fateskimmer" }, { name: "Flamers of Tzeentch" }, { name: "Gaunt Summoner" },
      { name: "Gaunt Summoner on Disc" }, { name: "Jade Obelisk" }, { name: "Kairic Acolytes" }, { name: "Magister" },
      { name: "Magister on Disc" }, { name: "Ogroid Thaumaturge" }, { name: "Pink Horrors" }, { name: "Screamers of Tzeentch" },
      { name: "The Changeling" }, { name: "Tzaangor Enlightened" }, { name: "Tzaangor Enlightened on Foot" },
      { name: "Tzaangor Shaman" }, { name: "Tzaangor Skyfires" }, { name: "Tzaangors" }, { name: "Another unit" }
    ],

    // ---------- Battle formations ----------

    formations: [
      { id: "blades", name: "Fated Blades", ability: { id: "f-hour", name: "Cometh the Hour", source: "Fated Blades", timing: "Passive", effect: "If you make a charge roll of 9+ for a friendly DISCIPLES OF TZEENTCH unit, add 1 to the Attacks of its melee weapons for the rest of the turn." } },
      { id: "towers", name: "Denizens of the Silver Towers", ability: { id: "f-twist", name: "Twist of Fate", source: "Denizens of the Silver Towers", timing: "Passive", effect: "After a friendly DISCIPLES OF TZEENTCH unit uses an ability that cost 1 or more fate points, or you use Destined to Serve for one, roll a dice. On a 4+, gain 1 fate point. Roll once each time, however many points you spent." } },
      { id: "schemers", name: "Malevolent Schemers", perTurn: true, ability: { id: "f-ending", name: "Inevitable Ending", source: "Malevolent Schemers", timing: "Start of any turn", effect: "Pick a unit, yours or the enemy's. If it is destroyed this turn, gain 1 fate point." } },
      { id: "mutants", name: "Mutants and Mad Things", perTurn: true, ability: { id: "f-hideous", name: "Hideous Unpredictability", source: "Mutants and Mad Things", timing: "Your movement phase", effect: "Set up a friendly unit that is masked by illusion wholly within 6\" of a battlefield edge and more than 9\" from all enemy units." } },
      { id: "masters", name: "Masters of Fate", ability: { id: "f-symbiotic", name: "Symbiotic Madness", source: "Masters of Fate (Scourge of Ghyran, not current)", timing: "Passive", effect: "Friendly ARCANITE units' melee weapons have Crit (2 Hits) while they are wholly within 12\" of a friendly DISCIPLES OF TZEENTCH DAEMON unit." } },
      { id: "spellweaver", name: "Spellweaver Coven", perTurn: true, ability: { id: "f-sorcerers", name: "Sorcerers of War", source: "Spellweaver Coven (Scourge of Ghyran, not current)", timing: "Your combat phase", effect: "Pick a friendly DISCIPLES OF TZEENTCH WIZARD in combat. They can cast a non-SUMMON spell as if it were your hero phase, even if they already cast this turn. Only the caster and enemy units in combat with them can be its targets." } }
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
          { id: "summoner", kind: "turn", name: "Silver Summoner", source: "Heroic trait", timing: "Your movement phase, 1 fate point", effect: "Pick a friendly non-WARFLOCK ARCANITE unit that has been destroyed. Set up a replacement with half its models (rounding up) wholly within 12\" of a friendly Argent Shard that this HERO can see, and more than 9\" from all enemy units." },
          { id: "illusionist", kind: "turn", name: "Grand Illusionist", source: "Heroic trait", timing: "Any hero phase", effect: "If this HERO was set up this turn, they can move D3\", but not through or into enemy combat ranges." },
          { id: "devolving", kind: "turn", name: "Devolving Aura", source: "Heroic trait", timing: "Any hero phase", effect: "Pick a visible enemy unit within 12\" and roll a dice, adding 1 if it was allocated any damage this phase. On a 3+, its control score can't be higher than 1 until the start of your next turn." },
          { id: "slicer", kind: "turn", name: "Fate Slicer", source: "Artefact", timing: "End of any turn", effect: "Gain 1 fate point if the bearer slew any models this turn." },
          { id: "wyrdflame", name: "Cloaked in Wyrdflame", source: "Artefact", timing: "Passive", effect: "Subtract 1 from wound rolls for attacks that target the bearer." },
          { id: "kairic", name: "Kairic Tome", source: "Artefact", timing: "Reaction: you declared a SPELL ability for a DISCIPLES OF TZEENTCH unit wholly within 6\"", effect: "Add 1 to the casting roll, or subtract 1 from it. The bearer can do this more than once a phase, but only once for each spell." },
          { id: "magmamap", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: GHB },
          { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: GHB },
          { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: GHB }
        ]
      },
      {
        name: "Scourge of Aqshy",
        hint: { Artefact: "HEROES only.", "Vision of Fate": "For non-HERO, non-BEAST DISCIPLES OF TZEENTCH units." },
        items: [
          { id: "soa-tome", name: "Tome of Scorched Insight", source: "Artefact (Scourge of Aqshy)", timing: "Reaction: you declared a non-SUMMON SPELL ability for the bearer", effect: "The casting roll becomes 12 and can't be modified, and the spell can't be unbound. The bearer can't use that spell again this battle." },
          { id: "soa-verses", name: "The Five Verses of Volarian", source: "Artefact (Scourge of Aqshy)", timing: "Passive", effect: "The bearer has Move 14\" and can FLY." },
          { id: "soa-eye", name: "The Searing Eye", source: "Artefact (Scourge of Aqshy)", timing: "Reaction: you declared a SPELL ability for a DISCIPLES OF TZEENTCH unit wholly within 12\", 1 rage dice", effect: "If your opponent's fury level is lower than yours, they raise it by 1 (to a maximum of 7). Then roll a dice. If it matches any dice in the casting roll, the spell is miscast. Otherwise, add it to the casting roll." },
          { id: "soa-defiant", kind: "battle", name: "Vision of Defiant Supremacy", source: "Vision of Fate (Scourge of Aqshy)", timing: "Any hero phase", effect: "This unit has STRIKE-FIRST for the rest of the turn if you won the priority roll this battle round and let your opponent go first, or if your opponent seized the initiative this battle round." },
          { id: "soa-conquest", kind: "battle", name: "Vision of Destined Conquest", source: "Vision of Fate (Scourge of Aqshy)", timing: "Start of your turn", effect: "Use this if the unit is contesting an objective that you control and that is wholly outside friendly territory. If you are the underdog, gain 1 fate point for each command point you have. If not, roll a dice for each: every 3+ gains 1 fate point." },
          { id: "soa-sacrifice", name: "Vision of Arcane Sacrifice", source: "Vision of Fate (Scourge of Aqshy)", timing: "Passive", effect: "Units within 6\" of this unit, yours and theirs, add 1 to unbinding rolls, and their spells are miscast on an unmodified casting roll of 4 or less. The first time this unit is destroyed, gain D6 fate points.", whenDead: "Its aura is gone. The first time, gain D6 fate points." }
        ]
      },
      {
        name: "Scourge of Ghyran",
        hint: "HEROES only.",
        items: [
          { id: "sog-blade", name: "Mutating Blade", source: "Artefact (Scourge of Ghyran, not current)", timing: "Deployment phase", effect: "Pick one of the bearer's melee weapons. It has 2D6 Attacks for the rest of the battle." },
          { id: "sog-siphon", kind: "turn", name: "Arcane Siphon", source: "Artefact (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "Pick a visible MANIFESTATION within 12\" of the bearer, yours or theirs, that wasn't set up this turn, and roll a dice. On a 3+, it is banished, and you heal the bearer by its Health." },
          { id: "sog-amulet", kind: "turn", name: "Spell-catcher Amulet", source: "Artefact (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "If any enemy MANIFESTATIONS were banished this phase, the bearer can use a SUMMON ability from your manifestation lore. It doesn't count towards the SPELL or BANISH abilities they can use this phase." }
        ]
      },
      {
        name: "Faction terrain",
        hint: "Tick it to track it.",
        items: [
          { id: "argent", holder: false, name: "Argent Shard", source: "Faction terrain", timing: "Any hero phase", effect: "Your spells can be measured from it. It can move or split in two, and you gain 1 fate point when one is demolished." }
        ]
      }
    ],

    // ---------- Faction terrain ----------

    shard: {
      focus: { id: "focus", name: "Magical Focus", source: "Argent Shard", timing: "Any hero phase", effect: "The next time a friendly DISCIPLES OF TZEENTCH unit casts a spell this phase, you can measure range and visibility from this Argent Shard instead of the caster when picking targets. Your opponent can do the same when they unbind it.", updates: [{ page: 43, faq: true }] },
      duplication: { id: "duplication", name: "Sorcerous Duplication", source: "Argent Shard", timing: "Any movement phase", effect: "If you have only 1 Argent Shard, set up another wholly within 12\" of it. Or remove this one and set it up again. Either way, it must be more than 1\" from other terrain features, 3\" from objectives and 9\" from enemy units. With a Gaunt Summoner's Masters of the Silver Towers, more than one Argent Shard can do this in the same phase.", updates: [{ page: 42 }] }
    },

    // ---------- Lores ----------

    lores: [
      {
        name: "Lore of Fate",
        items: [
          { id: "l-gateway", name: "Infernal Gateway", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster that this spell hasn't targeted this turn. Roll 5 dice, or as many dice as you have fate points. Each 4+ inflicts 1 mortal damage." },
          { id: "l-haze", name: "Wyrdflame Haze", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Until the start of your next turn, enemy units more than 12\" away can't see friendly DISCIPLES OF TZEENTCH units that are wholly within 12\" of a friendly DISCIPLES OF TZEENTCH unit that was set up in the same turn." },
          { id: "l-shield", name: "Shield of Fate", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly DISCIPLES OF TZEENTCH unit wholly within 12\" of the caster. Until the start of your next turn, it has WARD (5+), and you subtract 1 from hit rolls for attacks that target it. This lasts even if the unit is masked by illusion and set up again.", updates: [{ page: 43, faq: true }] }
        ]
      },
      {
        name: "Lore of Change",
        items: [
          { id: "l-bolt", name: "Bolt of Tzeentch", source: "Spell · casting value 7, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster that this spell hasn't targeted this turn. Inflict D3 mortal damage on it, and subtract 1 from wound rolls for its attacks until the start of your next turn." },
          { id: "l-fold", name: "Fold Reality", source: "Spell · casting value 6", timing: "Your hero phase", effect: "You can do either or both. First, put a friendly non-MONSTER DISCIPLES OF TZEENTCH unit wholly within 12\" of the caster into reserve, masked by illusion. Then set up a unit that is masked by illusion wholly within 12\" of the caster or a friendly Argent Shard, and more than 9\" from all enemy units.", updates: [{ page: 41 }] },
          { id: "l-spawn", name: "Transformed to Spawn", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster and inflict D3 mortal damage on it. If that slays any models, you can set up a friendly Chaos Spawn of Tzeentch that is masked by illusion in combat with that unit and no other enemy units." }
        ]
      },
      {
        name: "Manifestations of Tzeentch",
        items: [
          { id: "l-sigil", name: "Summon Burning Sigil of Tzeentch", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: "Set it up wholly within 18\" of the caster and visible to them." },
          { id: "l-simulacrum", name: "Summon Daemonic Simulacrum", source: "Spell · casting value 7, summon", timing: "Your hero phase", effect: "Set it up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." },
          { id: "l-tome", name: "Summon Tome of Eyes", source: "Spell · casting value 5, summon", timing: "Your hero phase", effect: "Set it up wholly within 18\" of the caster, visible to them and more than 9\" from all enemy units.", updates: [{ page: 41 }] }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `widget` is a panel in
    // faction.js.
    armies: [
      {
        id: "changecult",
        name: "Change-cult Uprising",
        short: "Change-cult",
        requirement: "ARCANITE units only, but no WARFLOCK units. No Regiments of Renown.",
        widget: "schemes",
        // Paid for with 1 fate point. Those with `needs` are only there while
        // that option is ticked and its holder is alive.
        schemes: [
          { id: "overtaken", name: "Overtaken by Events", timing: "Any hero phase", effect: "Pick an enemy unit within 24\" of a friendly CHANGE-CULT HERO and visible to them. It can't use commands for the rest of the turn." },
          { id: "discord", name: "Seeds of Discord", timing: "End of any turn", effect: "Pick an enemy model within 24\" of a friendly CHANGE-CULT HERO and visible to them, then another enemy unit within that model's combat range. The model attacks that unit with one of its melee weapons, which you pick." },
          { id: "call-anarchy", needs: "anarchy", name: "Call of Anarchy", timing: "Your movement phase", effect: "Bring back a unit within 3\" of a terrain feature." }
        ],
        abilities: [
          { id: "simulacrum", name: "Silver Simulacrum", kind: "battle", timing: "Deployment phase", effect: SIMULACRUM },
          { id: "infiltration", name: "Illusory Infiltration", kind: "battle", timing: "Deployment phase", effect: "Pick up to 3 friendly CHANGE-CULT Kairic Acolytes units that aren't reinforced. Set them up again wholly within 3\" of a terrain feature and not in combat." },
          { id: "puppet", name: "Puppet on a String", kind: "turn", timing: "Any hero phase", effect: "Pick an enemy HERO within 24\" of a friendly CHANGE-CULT HERO and visible to them. Gain 1 fate point each time they use a CORE ability this turn." },
          { id: "overtaken", name: "Overtaken by Events", kind: "other", timing: "Once per turn, any hero phase, 1 fate point", effect: "Pick an enemy unit within 24\" of a friendly CHANGE-CULT HERO and visible to them. It can't use commands for the rest of the turn." },
          { id: "discord", name: "Seeds of Discord", kind: "other", timing: "Once per turn, end of any turn, 1 fate point", effect: "Pick an enemy model within 24\" of a friendly CHANGE-CULT HERO and visible to them, then another enemy unit within that model's combat range. The model attacks that unit with one of its melee weapons, which you pick." },
          { id: "strength", name: "Eldritch Strength", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly CHANGE-CULT unit wholly within 12\" of the caster. Add 1 to wound rolls for its attacks until the start of your next turn." },
          { id: "shifting", name: "Shifting Manifestations", kind: "other", source: "Spell, casting value 6, summon", timing: "Your hero phase", effect: SHIFTING, updates: [{ page: 42 }] },
          { id: "anarchy", name: "Call of Anarchy", kind: "other", optional: true, source: "Heroic trait", timing: "Your movement phase, 1 fate point", effect: "Pick a terrain feature within 18\" of this HERO, and a friendly non-HERO CHANGE-CULT unit that is masked by illusion or has been destroyed. Set up the masked unit, or a replacement with half the destroyed unit's models (rounding up), wholly within 3\" of the terrain feature and more than 6\" from all enemy units." },
          { id: "pendant", name: "Spell-eater Pendant", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Gain 1 fate point each time the bearer unbinds a spell or banishes an enemy MANIFESTATION." }
        ]
      },
      {
        id: "oracles",
        name: "The Oracles of Fate",
        short: "Oracles",
        requirement: "Kairos Fateweaver and DISCIPLES OF TZEENTCH DAEMON units only. No Regiments of Renown or faction terrain.",
        widget: "oracles",
        abilities: [
          { id: "destiny", name: "Masters of Destiny", kind: "other", timing: "Deployment phase", effect: "Roll 9 dice: these are your destiny dice, and you can never have more than 9. For a friendly ORACLES OF FATE unit, you can spend one in place of each D6 of a casting, unbinding, banishment, run, hit, wound or save roll, or a charge roll in your turn. The result counts as unmodified. It can't be re-rolled, and your own abilities can only make it worse. You can't replace a re-roll." },
          { id: "ninefold", name: "Ninefold Blessings", kind: "other", timing: "Once per battle round, start of your turn", effect: "If your unspent destiny dice add up to exactly 9, re-roll them all. Until the start of your next turn, friendly ORACLES OF FATE units have WARD (5+), and you subtract 1 from save rolls for enemy units." },
          { id: "gift", name: "Fateweaver's Gift", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Pick one. Change the Past: pick a visible enemy unit in combat within 12\" of the caster that this hasn't targeted this turn, and roll 4 dice, or as many as you have unspent destiny dice. Each 4+ inflicts 1 mortal damage. Seize the Present: until the start of your next turn, add 1 to run and charge rolls for friendly ORACLES OF FATE units wholly within 12\" of the caster. Predict the Future: roll a dice, which must replace one of your destiny dice." },
          { id: "shifting", name: "Shifting Manifestations", kind: "other", source: "Spell, casting value 6, summon", timing: "Your hero phase", effect: SHIFTING, updates: [{ page: 42 }] },
          { id: "nexus", name: "Nexus of Fate", kind: "turn", optional: true, source: "Heroic trait", timing: "Your hero phase", effect: "Roll a dice and add it to your destiny dice. If you already have 9, it must replace one of them." },
          { id: "leystone", name: "Corrupted Leystone", kind: "turn", optional: true, source: "Artefact", timing: "Your movement phase", effect: "If the bearer is contesting an objective, set them up again contesting an objective and more than 7\" from all enemy units." }
        ]
      },
      {
        id: "pyrofane",
        name: "Pyrofane Cult",
        short: "Pyrofane",
        requirement: "ARCANITE units only, but no WARFLOCK units, plus up to 1 Gaunt Summoner (on foot or Disc). No Regiments of Renown.",
        widget: "pyres",
        // Immolation of the Realms, by the number of WYRDPYRES on the
        // battlefield. `from` is the lowest number.
        immolation: [
          { from: 1, name: "1-2", effect: "Inflict 1 mortal damage on each unit within 3\" of a WYRDPYRE. Friendly units that took any have +2\" Move this battle round." },
          { from: 3, name: "3-4", effect: "Inflict D3 mortal damage on each unit within 3\" of a WYRDPYRE. Friendly units that took any add 1 to wound rolls for combat attacks this battle round." },
          { from: 5, name: "5-6", effect: "Inflict D3 mortal damage on each unit within 6\" of a WYRDPYRE. Friendly units that took any have +1 Attacks on melee weapons this battle round." },
          { from: 7, name: "7-8", effect: "Inflict D3 mortal damage on each unit within 6\" of a WYRDPYRE. Friendly units that took any have +2\" Move, +1 to wound rolls for combat attacks and +1 Attacks on melee weapons this battle round." },
          { from: 9, name: "9+", effect: "Inflict D3+3 mortal damage on each unit within 6\" of a WYRDPYRE. Then pick a WYRDPYRE that is not faction terrain. Starting with the active player, each player sets up their models on it again within 3\" of it but not on it, in combat if they like. Models that can't be set up are slain. Then remove the terrain feature." }
        ],
        abilities: [
          { id: "barrage", name: "Wyrdflame Barrage", kind: "passive", timing: "Passive", effect: "Friendly weapons with the Wyrdflame ability can also shoot visible terrain features in range. If they aren't faction terrain, treat them as having Save 5+ and infinite Health. After the shooting, if any damage was allocated to the terrain feature, roll a dice. If the roll is no higher than the damage allocated to it this phase, it is a WYRDPYRE for the rest of the battle." },
          { id: "instigator", name: "Hidden Instigator", kind: "other", timing: "Deployment phase", effect: "Set up a friendly WIZARD in reserve, hidden among cultists. They aren't destroyed at the start of battle round 4." },
          { id: "revealed", name: "Deception Revealed", kind: "other", timing: "Any hero phase", effect: "Pick a PYROFANE WIZARD hidden among cultists, and a friendly PYROFANE INFANTRY unit with 3 or more models. Set up the WIZARD within the unit's combat range, in combat if you like. Magical Intervention costs them no command points this phase." },
          { id: "rally", name: "Rally the Warclans", kind: "turn", timing: "End of any turn", effect: "Pick an objective contested by a friendly Kairic Acolytes unit. It is a WYRDPYRE for the rest of the battle." },
          { id: "immolation", name: "Immolation of the Realms", kind: "other", timing: "Once per battle round, start of battle round", effect: "You must use this if there are any WYRDPYRES on the battlefield. They damage the units near them, and friendly units that took any of the damage get a bonus. The more WYRDPYRES there are, the stronger it is." },
          { id: "flaming", name: "Flaming Weapon", kind: "other", source: "Spell, casting value 4, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly PYROFANE HERO wholly within 12\" of the caster. Add 1 to the Damage of their melee weapons until the start of your next turn." },
          { id: "leader", name: "Summon Cult Leader", kind: "other", source: "Spell, casting value 8", timing: "Your hero phase", effect: "Pick a friendly WIZARD that has been destroyed. Set up an identical replacement in reserve, hidden among cultists." },
          { id: "anguish", name: "Burning Anguish", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster that was damaged by Immolation of the Realms this battle round. It can't use commands for the rest of the battle round." },
          { id: "sigil", name: "Summon Burning Sigil of Tzeentch", kind: "other", source: "Spell, casting value 7, summon", timing: "Your hero phase", effect: "Set it up wholly within 12\" of the caster and visible to them." },
          { id: "aegis", name: "Wyrdflame Aegis", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "This HERO can ignore the damage from Immolation of the Realms and still get its bonus." },
          { id: "conduit", name: "Pyroflux Conduit", kind: "turn", optional: true, source: "Artefact", timing: "Your movement phase", effect: "If the bearer is within 3\" of a WYRDPYRE terrain feature, set them up again wholly within 9\" of a WYRDPYRE terrain feature and more than 9\" from all enemy units. You can also pick a friendly PYROFANE unit wholly within 12\" of them first, and set it up wholly within 9\" of them and more than 9\" from all enemy units." }
        ]
      }
    ],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds. `arrivals` are the units that
    // aren't set up in deployment: each can arrive from round `from`. `widget`
    // is a panel in faction.js.
    spearheads: {
      warflock: {
        name: "Tzaangor Warflock",
        widget: "tactics",
        arrivals: {
          from: 2,
          rule: { name: "Fated Arrival", source: "Battle trait", timing: "Your movement phase, from battle round 2", effect: "Set it up wholly within friendly territory, within 1\" of a battlefield edge and more than 6\" from all enemy units." },
          units: [{ id: "a-enlightened", name: "Tzaangor Enlightened" }]
        },
        traits: [
          { id: "predict", kind: "turn", name: "Predict the Future", source: "Battle trait", timing: "Your hero phase", effect: "Look at up to 3 cards from the top of your battle tactic deck. Put each back face down on the top or bottom, in any order." }
        ],
        cheat: { name: "Cheat Destiny", timing: "Reaction: you used a command on a battle tactic card", effect: "Put the card face down on the bottom of your battle tactic deck instead of discarding it." },
        regiment: [
          { id: "sh-flux", kind: "passive", name: "Constant Flux", source: "Regiment ability", timing: "Passive", effect: "While you are the underdog, subtract 1 from the Rend of weapons used for attacks that target friendly units." },
          { id: "sh-ritualists", kind: "passive", name: "Arcane Ritualists", source: "Regiment ability", timing: "Passive", effect: "Add 1 to casting rolls for your general while they are wholly within 6\" of another friendly unit." }
        ],
        enhancements: [
          { id: "e-strike", kind: "battle", name: "Predicted Strike", source: "Enhancement", timing: "Enemy movement phase", effect: "Pick a visible friendly unit wholly within 12\" of your general that is not in combat. It can move D6\", but not through or into enemy combat ranges." },
          { id: "e-gateway", kind: "turn", name: "Infernal Gateway", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of your general and make a 2D6 casting roll. On a 5+, roll 3 dice, or as many as the battle tactic cards you have discarded this battle. Each 4+ inflicts 1 mortal damage." },
          { id: "e-fold", kind: "turn", name: "Fold Reality", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of your general and make a 2D6 casting roll. On a 6+, set it up again wholly within 12\" of your general and more than 6\" from all enemy units." },
          { id: "e-mutagenic", kind: "turn", name: "Mutagenic Sorcery", source: "Enhancement", timing: "End of any turn", effect: "Pick a visible enemy unit within 12\" of your general, and a friendly Tzaangors unit in combat with it. Roll a D3. On a 2+, inflict that much mortal damage on the enemy unit, and you can return 1 slain model to the Tzaangors." }
        ]
      },
      fluxblade: {
        name: "Fluxblade Coven",
        widget: "destiny",
        traits: [],
        destiny: "Roll 9 destiny dice at the start of the first battle round. You can use one in place of each D6 of a casting, run, charge, hit, wound or save roll. It counts as unmodified and can't be re-rolled or modified, but a save roll is still reduced by Rend.",
        regiment: [
          { id: "sh-transient", kind: "passive", name: "Transient Forms", source: "Regiment ability", timing: "Passive", effect: "Roll a dice each time a friendly Kairic Acolytes model is slain in the combat phase. On a 4+, you can return 1 slain model to a friendly Tzaangors unit within 9\" of it." },
          { id: "sh-conflagration", kind: "passive", name: "Eternal Conflagration", source: "Regiment ability", timing: "Passive", effect: "Add 1 to the Rend of ranged weapons used by your Flamers of Tzeentch." }
        ],
        enhancements: [
          { id: "e-shield", kind: "turn", name: "Shield of Fate", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 18\" of your general and make a 2D6 casting roll. On a 6+, it has WARD (6+) until the start of your next turn, or adds 1 to ward rolls if it already had a ward." },
          { id: "e-glimpse", kind: "turn", name: "Glimpse the Future", source: "Enhancement", timing: "Your hero phase", effect: "If you have fewer than 6 destiny dice, make a 2D6 casting roll. On a 7+, you can roll a dice and add it to your destiny dice." },
          { id: "e-daemonheart", kind: "battle", name: "Daemonheart", source: "Enhancement", timing: "Any combat phase", effect: "Pick an enemy unit within 1\" of your general. Inflict mortal damage on it equal to the number of the battle round." },
          { id: "e-timeslip", kind: "battle", name: "Timeslip Pendant", source: "Enhancement", timing: "Any combat phase", effect: "Pick an enemy unit within 9\" of your general. It has STRIKE-LAST this phase." }
        ]
      }
    }
  };
})();
