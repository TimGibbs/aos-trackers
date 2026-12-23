// Rules data for Idoneth Deepkin, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
window.FACTION_DATA = {
  // Rules Updates document the `updates` notes below were checked against.
  rulesUpdates: "November 2026",

  sources: [
    { name: "Battletome: Idoneth Deepkin (2025)", covers: "The Tides of the Sea and Tides of the Storm, battle formations, heroic traits, artefacts, spell and manifestation lores, and the First Phalanx of Ionrach and Wardens of the Chorrileum Armies of Renown", where: "Printed book", for: ["battletome", "ionrach", "chorrileum"] },
    { name: "Rules Updates, December 2026", covers: "Twin Tides, a battle trait added by errata after the battletome was printed, in its latest wording", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
    { name: "Scourge of Aqshy: Idoneth Deepkin", covers: "Abyssal Dweller, Cursed Lineage and Adherent of Kir-Nadarr heroic traits, and the Ethersea Companions", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
    { name: "Scourge of Ghyran: Idoneth Deepkin", covers: "Deep-sea Stalkers and Ethersea Predators battle formations, and the Leaders of the Raid heroic traits", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
    { name: "General's Handbook 2026-27", covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
    { name: "Spearhead: Akhelian Tide Guard", covers: "Akhelian Tide Guard Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["tide-guard"] },
    { name: "Spearhead: Soulraid Hunt", covers: "Soulraid Hunt Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["soulraid"] }
  ],

  // Tidal battle traits. You can use one in each battle round. The first in a
  // track can't be used two battle rounds running; each later one needs the
  // one before it to have been used in the previous battle round.
  // lasts: "round" (rest of the battle round), "turn" or "now" (one-off).
  tidesHint: "Use one tidal ability per battle round. Each one opens the next in its track for the following battle round. Switching track, or skipping a battle round, starts you again at the top.",
  tides: [
    {
      id: "sea",
      name: "Tides of the Sea",
      steps: [
        { id: "concealing", name: "Concealing Tide", lasts: "round", timing: "Any hero phase", effect: "For the rest of the battle round, subtract 1 from hit rolls for attacks that target friendly IDONETH DEEPKIN units that haven't used a CHARGE ability that turn." },
        { id: "swift", name: "Swift Tide", lasts: "round", timing: "Any hero phase", effect: "For the rest of the battle round, friendly IDONETH DEEPKIN units can use RUN abilities and still use SHOOT and/or CHARGE abilities later in the turn." },
        { id: "embrace", name: "Sea's Embrace", lasts: "turn", timing: "Your hero phase", effect: "Friendly IDONETH DEEPKIN units have STRIKE-FIRST for the rest of the turn." }
      ]
    },
    {
      id: "storm",
      name: "Tides of the Storm",
      steps: [
        { id: "unpredictable", name: "Unpredictable Tide", lasts: "now", timing: "Your hero phase", effect: "Pick a friendly IDONETH DEEPKIN unit that is not in combat. Remove it and set it up again wholly within 7\" of a battlefield edge and more than 9\" from all enemy units." },
        { id: "inexorable", name: "Inexorable Tide", lasts: "round", timing: "Any hero phase", effect: "For the rest of the battle round, subtract 1 from the Rend of attacks that target friendly IDONETH DEEPKIN units." },
        { id: "wrath", name: "Storm's Wrath", lasts: "turn", timing: "Your hero phase", effect: "Friendly IDONETH DEEPKIN units' melee weapons have Crit (Mortal) for the rest of the turn." }
      ]
    }
  ],

  // Once per turn (army) battle traits.
  perTurn: [
    { id: "twin", name: "Twin Tides", source: "Battle trait", page: "Rules Updates, December 2026 (latest wording)", updates: [{ page: 51 }], timing: "Reaction: you declared an ATTACK ability for a friendly AKHELIAN unit in any shooting or combat phase", effect: "Once that attack is resolved, pick a visible friendly NAMARTI unit wholly within 12\" of the AKHELIAN unit that hasn't used an ATTACK ability this phase. It can shoot if the AKHELIAN unit shot, or fight if it fought. If it does, add 1 to the Attacks of its weapons for the rest of the phase, but it can only target enemy units the AKHELIAN unit attacked this phase." }
  ],

  // Battle formations. `perTurn` ones join the once-per-turn list.
  formations: [
    { id: "namarti", name: "Namarti Corps", ability: { id: "f-namarti", name: "Namarti Corps", source: "Battle formation", timing: "Passive", effect: "You can re-roll run and charge rolls for friendly NAMARTI units while they are wholly within 12\" of a friendly AKHELIAN unit." } },
    { id: "isharann", name: "Isharann Council", ability: { id: "f-isharann", name: "Isharann Council", source: "Battle formation", timing: "Passive", effect: "Add 1 to casting, ritual and lurelight rolls for friendly ISHARANN units while they are within the combat range of another friendly ISHARANN unit." } },
    { id: "beastmasters", name: "Akhelian Beastmasters", ability: { id: "f-beastmasters", name: "Akhelian Beastmasters", source: "Battle formation", timing: "Passive", effect: "Add 1 to hit rolls for combat attacks made with Companion weapons by friendly AKHELIAN units." } },
    // `tideNote` is shown on Unpredictable Tide while this formation is picked.
    { id: "ambushers", name: "Soul-raid Ambushers", tideNote: "Soul-raid Ambushers: pick up to 2 units instead of 1.", ability: { id: "f-ambushers", name: "Fade Like Mist", source: "Soul-raid Ambushers", timing: "Passive", effect: "When you use Unpredictable Tide, you can pick up to 2 units instead of 1." } },
    { id: "stalkers", name: "Deep-sea Stalkers", ability: { id: "f-stalkers", name: "Outflank the Enemy", source: "Deep-sea Stalkers (Scourge of Ghyran, not current)", timing: "Passive", effect: "While a friendly IDONETH DEEPKIN unit is wholly within 9\" of a battlefield edge, add 2\" to its Move and, if it hasn't charged this turn, subtract 1 from hit rolls for attacks that target it." } },
    { id: "predators", name: "Ethersea Predators", perTurn: true, ability: { id: "f-predators", name: "Blood in the Water", source: "Ethersea Predators (Scourge of Ghyran, not current)", timing: "End of any turn, 1 command point", effect: "If any units, yours or the enemy's, were destroyed this turn, pick a destroyed friendly Akhelian Allopex unit. Set up an identical replacement wholly within 9\" of a battlefield edge and more than 9\" from all enemy units." } }
  ],

  // Options ticked under Your army. Ticked ones show as cards, and those with
  // kind "battle" also join the once-per-battle list.
  options: [
    {
      name: "Heroic traits and artefacts",
      hint: "From the battletome and the General's Handbook. HEROES only.",
      items: [
        { id: "fangmora", name: "Form of the Fangmora", source: "Heroic trait", timing: "Passive", effect: "Attacks that target this HERO fail on an unmodified hit roll of 1–3." },
        { id: "hunter", kind: "battle", name: "Hunter of Souls", source: "Heroic trait", timing: "Deployment phase", effect: "Pick Anti-CAVALRY, Anti-INFANTRY or Anti-MONSTER (+1 Rend). This HERO's melee weapons have it for the rest of the battle." },
        { id: "nightmare", name: "Nightmare Legacy", source: "Heroic trait", timing: "Passive", effect: "Subtract 3 from the control scores of enemy units while they are within 6\" of this HERO." },
        { id: "cythai", name: "Armour of the Cythai", source: "Artefact", timing: "Passive", effect: "If the bearer hasn't charged this turn, subtract 1 from hit rolls for attacks made by enemy units in combat with it." },
        { id: "lifekelp", name: "Lifekelp Pod", source: "Artefact", timing: "Any movement phase", effect: "Heal (D3) each friendly IDONETH DEEPKIN CAVALRY unit within the bearer's combat range." },
        { id: "dritchleech", name: "Dritchleech", source: "Artefact", timing: "Passive", effect: "Subtract 1 from casting rolls for enemy WIZARDS within 18\" of the bearer. Each time one of them fails to cast a spell, Heal (1) the bearer." },
        { id: "magmamap", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: "General's Handbook 2026-27" },
        { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: "General's Handbook 2026-27" },
        { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: "General's Handbook 2026-27" }
      ]
    },
    {
      name: "Scourge of Aqshy",
      hint: "You can take one of these heroic traits instead of a battletome one. Your army can also have one of the Ethersea Companions, on a non-HERO unit.",
      items: [
        { id: "soa-dweller", kind: "battle", name: "Abyssal Dweller", source: "Heroic trait (Scourge of Aqshy)", timing: "Any hero phase", effect: "Pick an objective within 18\" of this HERO. For the rest of the battle, enemy units can't use RUN, RETREAT or CHARGE abilities while they are contesting it.", updates: [{ page: 32 }] },
        { id: "soa-lineage", name: "Cursed Lineage", source: "Heroic trait (Scourge of Aqshy)", timing: "End of your turn", effect: "Pick a visible enemy unit within 12\" of this HERO and roll dice equal to your opponent's fury level. Each 3+ inflicts 1 mortal damage on it." },
        { id: "soa-adherent", name: "Adherent of Kir-Nadarr", source: "Heroic trait (Scourge of Aqshy)", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of this HERO. On a 3+, friendly IDONETH DEEPKIN units ignore negative modifiers to hit and wound rolls for combat attacks that target it this turn. You can spend 1 rage dice instead of rolling: it works automatically and, if your opponent's fury level is lower than yours, theirs goes up by 1 (to a maximum of 7)." },
        { id: "soa-barnacles", name: "Ironshell Barnacles", source: "Ethersea Companion (Scourge of Aqshy)", timing: "Passive", effect: "INFANTRY: subtract 1 from the Damage of attacks that target this unit. CAVALRY: subtract 1 from the Rend of attacks that target it. MONSTER: ignore negative modifiers to its run and charge rolls." },
        { id: "soa-anemone", name: "Stonefoot Anemone", source: "Ethersea Companion (Scourge of Aqshy)", timing: "Your movement phase", effect: "Pick an enemy unit within 12\" of this unit. On a 3+, it can't use MOVE abilities for the rest of the turn." },
        { id: "soa-nettles", name: "Aqshian Sea Nettles", source: "Ethersea Companion (Scourge of Aqshy)", timing: "Any charge phase, 1 rage dice", effect: "Pick an enemy unit in combat with this unit that charged this turn. If your opponent's fury level is lower than yours, theirs goes up by 1 (to a maximum of 7). This turn, other enemy units can't fight while the target is still able to, and all the target's attacks must be aimed at this unit. STRIKE-FIRST and STRIKE-LAST still apply." }
      ]
    },
    {
      name: "Scourge of Ghyran",
      hint: "Not current: these rules were for the General's Handbook 2025-26 season. You can take one of these heroic traits instead of a battletome one. The Scourge of Ghyran battle formations are in the list above.",
      items: [
        { id: "sog-raider", name: "Merciless Raider", source: "Heroic trait (Scourge of Ghyran)", timing: "Any combat phase", effect: "If this HERO is within 6\" of a damaged enemy unit, it can move 6\". It can pass through enemy combat ranges but must end in combat with a damaged enemy unit." },
        { id: "sog-lord", name: "Lord of Storm and Sea", source: "Heroic trait (Scourge of Ghyran)", timing: "Passive", effect: "Each time an ability returns any slain models to a friendly unit wholly within 12\" of this HERO, you can return 1 more slain model to it." },
        { id: "sog-storm", kind: "battle", name: "Endless Sea-Storm", source: "Heroic trait (Scourge of Ghyran)", timing: "Any hero phase", effect: "This HERO's power level goes up by 1 this turn, or it gains WIZARD (1) this turn if it isn't a WIZARD. Add 2 to its next casting or banishment roll this turn." }
      ]
    }
  ],

  // Spell and manifestation lores, shown for reference.
  lores: [
    {
      name: "Lore of the Deeps",
      items: [
        { id: "steed", name: "Steed of Tides", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly IDONETH DEEPKIN unit wholly within 12\" of the caster that is not in combat. Remove it and set it up again more than 9\" from all enemy units." },
        { id: "counter", name: "Counter-Current", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Until the start of your next turn, halve its run and charge rolls." },
        { id: "pressure", name: "Pressure of the Deep", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster and roll a dice for each model in it. Each 5+ inflicts 1 mortal damage." }
      ]
    },
    {
      name: "Lore of the Abyss",
      items: [
        { id: "incarnate", name: "Summon Incarnate of the Deep", source: "Manifestation · casting value 8", timing: "Your hero phase", effect: "If you have no Incarnate of the Deep on the battlefield, set one up wholly within 12\" of the caster and more than 9\" from all enemy units. It is banished on a 9+, and each Abyssal Tendril adds 1 to your opponent's banishment rolls.", updates: [{ page: 51 }, { page: 52, faq: true }] }
      ]
    }
  ],

  // Armies of Renown. kind: "passive", "turn", "battle" or "other".
  // `spend` abilities cost 1 asydrazor point.
  armies: [
    {
      id: "ionrach",
      name: "First Phalanx of Ionrach",
      short: "First Phalanx",
      requirement: "Volturnos, High King of the Deep must be your general. Otherwise AKHELIAN units only. No Regiments of Renown.",
      widget: "asydrazor",
      abilities: [
        { id: "last-cythai", name: "The Last Living Cythai", kind: "passive", timing: "Passive", effect: "Volturnos has STRIKE-FIRST." },
        { id: "teachings", name: "Teachings of the Asydrazor", kind: "turn", timing: "Your hero phase", effect: "Gain D3 asydrazor points." },
        { id: "shield", name: "The Shield of Ulchiss", kind: "other", spend: true, timing: "Your movement phase", effect: "Costs 1 asydrazor point. Pick a friendly FIRST PHALANX unit in combat. This turn it can use RETREAT abilities and still SHOOT and/or CHARGE, and it suffers no mortal damage from retreating." },
        { id: "spear", name: "The Spear of Asphoren", kind: "other", spend: true, timing: "Any charge phase", effect: "Costs 1 asydrazor point. Pick a friendly FIRST PHALANX unit that is not in combat. Add 1 to its charge rolls this turn." },
        { id: "sword", name: "The Sword of Gwynnar", kind: "other", spend: true, timing: "Your combat phase", effect: "Costs 1 asydrazor point. Pick a friendly FIRST PHALANX unit in combat. It has STRIKE-FIRST this turn.", updates: [{ page: 51 }] },
        { id: "prodigy", name: "Prodigy of the Asydrazor", kind: "battle", optional: true, source: "Heroic trait", timing: "Reaction: you declared an asydrazor ability for a friendly FIRST PHALANX unit within 12\" of this HERO", effect: "That ability costs no asydrazor points." },
        { id: "crest", name: "Crest of the Ionrach", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "The bearer has WARD (6+)." },
        { id: "void-chill", name: "Void Chill Darkness", kind: "passive", optional: true, source: "Bond-beast trait (CAVALRY)", timing: "Passive", effect: "If this unit charged this turn, subtract 1 from hit rolls for attacks that target it." },
        { id: "deep-connection", name: "Deep Connection", kind: "passive", optional: true, source: "Bond-beast trait (CAVALRY)", timing: "Passive", effect: "Ignore the Companion weapon ability on this unit's weapons." },
        { id: "skirmisher", name: "Swift-finned Skirmisher", kind: "other", optional: true, source: "Bond-beast trait (CAVALRY)", timing: "Reaction: you declared Redeploy for this unit", effect: "If the move roll is 1–3, you can use 4 instead." }
      ]
    },
    {
      id: "chorrileum",
      name: "Wardens of the Chorrileum",
      short: "Wardens",
      requirement: "Exactly 1 Eidolon of Mathlann (Aspect of the Sea or Aspect of the Storm), plus any ISHARANN units, NAMARTI units and AKHELIAN INFANTRY. No Regiments of Renown.",
      widget: "spirits",
      abilities: [
        { id: "conceals", name: "The Ocean Conceals", kind: "battle", timing: "Deployment phase", effect: "You must use this to deploy your CHORRILEUM Eidolon. It is set up in reserve, awaiting a summons.", updates: [{ page: 51 }] },
        { id: "spirits", name: "Spirits of the Chorrileum", kind: "passive", timing: "Passive", effect: "Gain chorrileum spirit points, up to 1 per turn: see the spirit point counter." },
        { id: "tsunami", name: "Call Forth the Tsunami", kind: "battle", timing: "Your combat phase", effect: "If you have 3 or more spirit points, set up the unit awaiting a summons anywhere on the battlefield. Then inflict D3 mortal damage on each enemy unit in combat with it." },
        { id: "mathlann", name: "Wrath of Mathlann", kind: "turn", timing: "Any combat phase", effect: "RAMPAGE. Your CHORRILEUM Eidolon can use 2 FIGHT abilities this phase. After the first, it has STRIKE-LAST for the rest of the turn." },
        { id: "essence", name: "Essence of the Chorrileum", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly CHORRILEUM unit wholly within 12\" of the caster. Heal (D3) it, or return D6 slain models to it instead if it is NAMARTI." },
        { id: "slipstream", name: "Slipstream", kind: "other", source: "Spell, casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly CHORRILEUM unit wholly within 12\" of the caster that is not in combat. It can move up to D6\", but can't pass through or end within enemy combat ranges.", updates: [{ page: 51 }] },
        { id: "w-incarnate", name: "Summon Incarnate of the Deep", kind: "other", source: "Manifestation lore, casting value 8", timing: "Your hero phase", effect: "If you have no Incarnate of the Deep on the battlefield, set one up wholly within 12\" of the caster and more than 9\" from all enemy units. It is banished on a 9+, and each Abyssal Tendril adds 1 to your opponent's banishment rolls.", updates: [{ page: 51 }, { page: 52, faq: true }] },
        { id: "enclave", name: "Serve the Enclave", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "While this HERO and a friendly CHORRILEUM NAMARTI unit are contesting the same objective, this HERO's control score is 10 and can't be modified." },
        { id: "carnyx", name: "Ammonite Carnyx", kind: "battle", optional: true, source: "Artefact", timing: "Your hero phase", effect: "Pick a destroyed friendly CHORRILEUM NAMARTI unit. Set up a replacement with half its models (rounding up) wholly within 12\" of the bearer." }
      ]
    }
  ],

  // Wardens of the Chorrileum: Spirits of the Chorrileum.
  spirits: {
    needed: 3, // for Call Forth the Tsunami
    hint: "Gain 1 the first time any of these happens in a turn:",
    triggers: [
      "A friendly ISHARANN WIZARD makes an unmodified casting roll of 8+.",
      "An enemy unit is destroyed within 12\" of a friendly ISHARANN unit.",
      "A friendly unit is destroyed wholly within 12\" of a friendly ISHARANN unit, or while contesting an objective you control."
    ]
  },

  // Spearheads. Spearhead battles last 4 battle rounds. `once` lists the
  // once-per-battle abilities every player of that Spearhead has; `round`
  // limits one to that battle round.
  spearheads: {
    "tide-guard": {
      name: "Akhelian Tide Guard",
      once: [
        { id: "imperative", round: 3, name: "Royal Imperative", source: "Battle trait", timing: "Any combat phase, battle round 3 only", effect: "Pick one for the rest of the battle round: friendly units have STRIKE-FIRST (Into Them!), or friendly units' melee weapons have Crit (Mortal) (Strike Sure)." },
        { id: "tg-blast", holder: true, name: "Biovoltaic Blast", source: "Akhelian Morrsarr Guard", timing: "Any charge phase", effect: "If this unit charged this phase, pick an enemy unit within 1\" and roll a dice for each model in this unit, adding 1 to each if the target has more models. Each 3+ inflicts 1 mortal damage on the target." },
        { id: "tg-barrier", holder: true, name: "Biovoltaic Barrier", source: "Akhelian Ishlaen Guard", timing: "Any combat phase", effect: "Pick an enemy unit in combat with this unit. On a 3+, subtract 1 from the Attacks of its weapons for the rest of the turn." }
      ],
      regiment: [
        { id: "tg-spear", kind: "turn", name: "The Spear of Asphoren", source: "Regiment ability", timing: "Any charge phase", effect: "Pick a friendly unit that is not in combat. Add 1 to its charge rolls for the rest of the turn." },
        { id: "tg-shield", kind: "turn", name: "The Shield of Ulchiss", source: "Regiment ability", timing: "Your movement phase", effect: "Pick a friendly unit in combat. It suffers no mortal damage from using RETREAT abilities for the rest of the turn." }
      ],
      enhancements: [
        { id: "dutiful", kind: "battle", name: "Dutiful Souls", source: "Enhancement", timing: "Your hero phase", effect: "Pick a friendly unit wholly within 12\" of your general. Return 1 slain model to it, or D3 if it is INFANTRY." },
        { id: "amulet", kind: "passive", name: "Shimmering Amulet", source: "Enhancement", timing: "Passive", effect: "Your general has WARD (5+)." },
        { id: "voltaic", kind: "passive", name: "Voltaic Charge", source: "Enhancement", timing: "Passive", effect: "Your general's Akhelian Royal Weapons have Charge (+1 Damage)." },
        { id: "stealer", kind: "other", name: "Soul Stealer", source: "Enhancement", timing: "End of any turn", effect: "If your general is in combat, Heal (D3) your general." }
      ]
    },
    soulraid: {
      name: "Soulraid Hunt",
      // Tides of Death: the ability for each battle round, on all friendly units.
      rounds: [
        { id: "low", name: "Low Tide", effect: "Subtract 1 from hit rolls for shooting attacks that target friendly units." },
        { id: "flood", name: "Flood Tide", effect: "Friendly units can use RUN abilities and still SHOOT and/or CHARGE later in the turn." },
        { id: "high", name: "High Tide", effect: "Friendly units have STRIKE-FIRST." },
        { id: "ebb", name: "Ebb Tide", effect: "Friendly units can use RETREAT abilities and still SHOOT and/or CHARGE later in the turn." }
      ],
      once: [
        { id: "sr-blast", holder: true, name: "Biovoltaic Blast", source: "Akhelian Morrsarr Guard", timing: "Any charge phase", effect: "If this unit charged this phase, pick an enemy unit within 1\" and roll a dice for each model in this unit, adding 1 to each if the target has more models. Each 4–5 inflicts 1 mortal damage on the target, and each 6+ inflicts D3." }
      ],
      regiment: [
        { id: "cresting", kind: "passive", name: "Way of the Cresting Wave", source: "Regiment ability", timing: "Passive", effect: "Add 1 to the Rend of melee weapons used by friendly Namarti Thralls units that charged this turn." },
        { id: "sr-predators", kind: "turn", name: "Ethersea Predators", source: "Regiment ability", timing: "End of any turn", effect: "Pick a friendly CAVALRY unit that used a FIGHT ability this turn. Heal (D3) it.", updates: [{ page: 15 }] }
      ],
      enhancements: [
        { id: "ritualist", kind: "passive", name: "Arch-Ritualist", source: "Enhancement", timing: "Passive", effect: "Add 1 to rolls for your general's Ritual of the Creeping Mist." },
        { id: "steelshell", kind: "passive", name: "Steelshell Armour", source: "Enhancement", timing: "Passive", effect: "Ignore all modifiers to save rolls for your general, good and bad." },
        { id: "flare", kind: "battle", name: "Mind Flare", source: "Enhancement", timing: "Any combat phase", effect: "Pick an enemy unit in combat with your general. For the rest of the phase, its attacks only hit on unmodified 6s." },
        { id: "morsels", kind: "other", name: "Delicious Morsels", source: "Enhancement", timing: "Your hero phase", effect: "Heal (1) each friendly CAVALRY unit within your general's combat range." }
      ]
    }
  }
};
