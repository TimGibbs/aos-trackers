// Rules data for Stormcast Eternals, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const GHB = "General's Handbook 2026-27";
  const REALM = { name: "The Celestial Realm", timing: "Deployment phase", effect: "If you have more STORMCAST ETERNALS units on the battlefield than in reserve, pick a friendly STORMCAST ETERNALS unit that hasn't been deployed. It is set up in reserve in the Celestial Realm." };
  const SCIONS = { name: "Scions of the Storm", timing: "Your movement phase", effect: "Set up a friendly STORMCAST ETERNALS unit from the Celestial Realm more than 9\" from all enemy units." };
  const AURA = "Pick a friendly RUINATION CHAMBER unit. It has WARD (5+) for the rest of the turn.";
  const COMET = "If you don't have an Everblaze Comet on the battlefield, set one up wholly within 18\" of the caster.";

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Stormcast Eternals (2024)", covers: "Battle traits, battle formations, heroic traits, artefacts, lores, the Stormreach Portal, and the Heroes of the First-Forged and Ruination Brotherhood Armies of Renown", where: "Printed book", for: ["battletome", "first-forged", "ruination"] },
      { name: "Battletome Supplement: Stormcast Eternals", covers: "The Sacrosanct Convocation battle formation (Legends)", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Aqshy: Stormcast Eternals", covers: "The Pennant of Azyrite Majesty, Blade of the Six Smiths and Fractured Astral Jewel artefacts, and the Scars of War", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Stormcast Eternals", covers: "The Stormforged Qualities heroic traits and Relics of Sigmaron artefacts", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Rules of Renown: Armies of Renown", covers: "The Draconith Skywing", where: "Free download from Warhammer Community", download: true, for: ["skywing"] },
      { name: "White Dwarf 503", covers: "The Astral Templars", where: "Magazine, August 2024", for: ["astral"] },
      { name: "Spearhead: Stormcast Eternals – Yndrasta's Spearhead and Vigilant Brotherhood", covers: "Yndrasta's Spearhead and Vigilant Brotherhood Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["yndrasta", "vigilant"] }
    ],

    // ---------- Battle traits ----------

    traits: {
      realm: REALM,
      scions: SCIONS,
      hour: { name: "Their Finest Hour", timing: "Your hero phase, once per turn", effect: "Pick a friendly STORMCAST ETERNALS unit that hasn't used this yet this battle. For the rest of the turn, add 1 to wound rolls for its combat attacks and add 1 to its save rolls." }
    },
    heavens: { id: "heavens", name: "Heavens-Sent", source: "Battle trait", timing: "Your movement phase, 1 command point", effect: "Pick a friendly non-UNIQUE STORMCAST ETERNALS INFANTRY or CAVALRY unit that started the battle with 2 or more models and has been destroyed. Set up a replacement with half its models (rounding up) more than 9\" from all enemy units." },
    portal: { name: "Step Into the Storm", timing: "Your movement phase", effect: "Pick a friendly non-MONSTER STORMCAST ETERNALS unit that isn't in combat and is wholly within 6\" of your Stormreach Portal. Set it up again more than 9\" from all enemy units. It can use a MOVE ability to reach the portal first.", updates: [{ page: 7, faq: true }] },

    heroes: [
      "Celestant-Prime", "Drakesworn Templar", "Gardus Steel Soul", "Ionus Cryptborn", "Iridan the Witness", "Karazai the Scarred",
      "Knight-Arcanum", "Knight-Azyros", "Knight-Draconis", "Knight-Judicator with Gryph-hounds", "Knight-Questor", "Knight-Relictor", "Knight-Vexillor",
      "Krondys, Son of Dracothion", "Lorai, Child of the Abyss", "Lord-Aquilor", "Lord-Celestant", "Lord-Celestant on Dracoth", "Lord-Celestant on Stardrake",
      "Lord-Commander Bastian Carthalos", "Lord-Imperatant", "Lord-Relictor", "Lord-Terminos", "Lord-Veritant", "Lord-Vigilant on Gryph-stalker",
      "Lord-Vigilant on Morrgryph", "Neave Blacktalon", "Tornus the Redeemed", "Vandus Hammerhand", "Yndrasta, the Celestial Spear", "Another HERO"
    ],

    // `size` is the unit's models in the Battle Profiles, for the units
    // Heavens-Sent can bring back: non-UNIQUE INFANTRY and CAVALRY with 2 or
    // more models. `single` units can't be reinforced.
    units: [
      { name: "Annihilators", size: 3 }, { name: "Annihilators with Meteoric Grandhammers", size: 3 },
      { name: "Dracothian Guard Concussors", size: 2 }, { name: "Dracothian Guard Desolators", size: 2 },
      { name: "Dracothian Guard Fulminators", size: 2 }, { name: "Dracothian Guard Tempestors", size: 2 },
      { name: "Liberators", size: 5 }, { name: "Praetors", size: 3 }, { name: "Prosecutors", size: 3 },
      { name: "Questor Soulsworn", size: 6, single: true }, { name: "Reclusians", size: 3 }, { name: "Stormcoven", size: 3, single: true },
      { name: "Stormstrike Palladors", size: 3 }, { name: "Vanguard-Hunters", size: 5 },
      { name: "Vanguard-Palladors", size: 3 }, { name: "Vanguard-Raptors", size: 3 },
      { name: "Vanquishers", size: 5 }, { name: "Vigilors", size: 5 }, { name: "Vindictors", size: 5 },
      { name: "Aetherwings" }, { name: "Dracothian Guard (1 model)" }, { name: "Gryph-hounds" }, { name: "Neave's Companions" },
      { name: "Stormdrake Guard" }, { name: "Stormstrike Chariot" }, { name: "Another unit" }
    ],

    // ---------- Battle formations ----------

    formations: [
      { id: "sentinels", name: "Sentinels of the Bleak Citadels", perTurn: true, ability: { id: "f-aura", name: "Ancient Aura", source: "Sentinels of the Bleak Citadels", timing: "Any hero phase", effect: AURA } },
      { id: "vanguard", name: "Vanguard Wing", perTurn: true, ability: { id: "f-manoeuvres", name: "Peerless Manoeuvres", source: "Vanguard Wing", timing: "Your movement phase", effect: "Pick a friendly VANGUARD CHAMBER unit that isn't in combat and hasn't used a MOVE ability this turn. Roll a dice. On a 3+, set it up again more than 9\" from all enemy units." } },
      { id: "thunderhead", name: "Thunderhead Host", ability: { id: "f-strikes", name: "Synchronised Strikes", source: "Thunderhead Host", timing: "Passive", effect: "Add 1 to hit rolls for combat attacks by friendly WARRIOR CHAMBER units while they are wholly within 12\" of a friendly non-HERO, non-BEAST STORMCAST ETERNALS unit that isn't WARRIOR CHAMBER." } },
      { id: "echelon", name: "Lightning Echelon", perTurn: true, ability: { id: "f-oncoming", name: "Oncoming Storm", source: "Lightning Echelon", timing: "Any combat phase", effect: "Pick a friendly EXTREMIS CHAMBER unit that charged this turn and roll a dice. On a 3+, it has STRIKE-FIRST for the rest of the turn." } },
      { id: "sacrosanct", name: "Sacrosanct Convocation", perTurn: true, ability: { id: "f-cycle", name: "Cycle of the Storm", source: "Sacrosanct Convocation (Legends)", timing: "End of your turn", effect: "Pick a friendly SACROSANCT CHAMBER unit that had models slain this turn. Return 1 slain model to it." } }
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
          { id: "shock", name: "Shock and Awe", source: "Heroic trait", timing: "Passive", effect: "Each time this HERO is set up with Scions of the Storm, subtract 1 from hit rolls for attacks that target them for the rest of the battle round. The same goes for each friendly STORMCAST ETERNALS unit set up with it wholly within 12\" of this HERO." },
          { id: "envoy", kind: "turn", name: "Envoy of the Heavens", source: "Heroic trait", timing: "Your hero phase", effect: "If a friendly STORMCAST ETERNALS unit was destroyed in the previous turn, pick a visible friendly STORMCAST ETERNALS unit wholly within 12\" of this HERO. It has WARD (5+) until the start of your next turn." },
          { id: "staunch", name: "Staunch Defender", source: "Heroic trait", timing: "Passive", effect: "While this HERO is contesting an objective in friendly territory, add 3 to the control scores of friendly STORMCAST ETERNALS units contesting that objective." },
          { id: "pendant", kind: "battle", name: "Null Pendant", source: "Artefact", timing: "End of any turn", effect: "Pick an enemy unit in combat with the bearer. Subtract 5 from its control score for the rest of the turn." },
          { id: "draught", kind: "battle", name: "Quicksilver Draught", source: "Artefact", timing: "Any combat phase", effect: "The bearer has STRIKE-FIRST for the rest of the turn." },
          { id: "mirrorshield", name: "Mirrorshield", source: "Artefact", timing: "Passive", effect: "The bearer can't be targeted by shooting attacks unless the attacking model is within 9\" of them." }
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
        hint: { "Artefact": "HEROES only.", "Scar of War": "For non-HERO, non-BEAST STORMCAST ETERNALS units." },
        items: [
          { id: "soa-pennant", kind: "turn", name: "Pennant of Azyrite Majesty", source: "Artefact (Scourge of Aqshy)", timing: "Start of any turn, 1 rage dice", effect: "Pick a visible enemy unit within 18\" of the bearer. You can also pick a friendly STORMCAST ETERNALS unit wholly within 12\" of them. Spend 1 rage dice. If your opponent's fury level is lower than yours, they raise it by 1 (to a maximum of 7). For the rest of the turn, while each is visible to the bearer, subtract 1 from casting and chanting rolls for the enemy unit and add 1 to those rolls for the friendly one." },
          { id: "soa-blade", kind: "turn", name: "Blade of the Six Smiths", source: "Artefact (Scourge of Aqshy)", timing: "Any combat phase", effect: "Pick one of the bearer's non-Companion melee weapons. For the rest of the turn, halve its Attacks (rounding up), double its Damage, and it scores critical hits on unmodified hit rolls of 3+." },
          { id: "soa-jewel", name: "Fractured Astral Jewel", source: "Artefact (Scourge of Aqshy)", timing: "Passive", effect: "Abilities can't heal enemy units, or return slain models to them, while they are within 6\" of the bearer." },
          { id: "soa-uncaged", name: "Uncaged Lightning", source: "Scar of War (Scourge of Aqshy)", timing: "Passive", effect: "Each time an enemy unit in combat with this unit moves or is removed from the battlefield, inflict D3 mortal damage on it once that ability is resolved, if it is on the battlefield and no longer in combat with this unit." },
          { id: "soa-amberstone", name: "Veterans of Amberstone Watch", source: "Scar of War (Scourge of Aqshy)", timing: "Passive", effect: "Enemy units don't have STRIKE-FIRST while they are in combat with this unit. Those with STRIKE-LAST still have it." },
          { id: "soa-pyrotechnic", name: "Pyrotechnic Souls", source: "Scar of War (Scourge of Aqshy)", timing: "Passive", whenDead: "You gain 3 rage dice.", effect: "When this unit is destroyed, you gain 3 rage dice." }
        ]
      },
      {
        name: "Scourge of Ghyran",
        hint: "HEROES only.",
        items: [
          { id: "sog-tenacity", kind: "battle", name: "Legendary Tenacity", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "The first time this HERO would be destroyed", effect: "Roll a dice. On a 3+, they aren't destroyed, any remaining damage points have no effect, and you Heal (D3) them." },
          { id: "sog-glory", name: "Hour of Glory", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Passive", effect: "This HERO can use Their Finest Hour even if they have already used it this battle. When they use it, also add 5 to their control score for the rest of the turn." },
          { id: "sog-piety", kind: "turn", name: "Intense Piety", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "Pick a visible enemy PRIEST or WIZARD within 18\" of this HERO and roll a dice. On a 3+, subtract 1 from their casting and chanting rolls until the start of your next turn." },
          { id: "sog-banner", kind: "battle", name: "Banner of Sigmar", source: "Artefact (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "Pick an objective within 18\" of the bearer. Until the start of your next turn, your opponent can't control it while they have no units contesting it." },
          { id: "sog-sigil", kind: "turn", name: "Sigil of Morrda", source: "Artefact (Scourge of Ghyran, not current)", timing: "Reaction: opponent declared a command or RAMPAGE ability for a unit in combat with the bearer", effect: "Roll a dice. On a 3+, that ability has no effect. It still counts as used, and any command points spent on it are lost." },
          { id: "sog-beacon", kind: "battle", name: "Beacon of Azyr", source: "Artefact (Scourge of Ghyran, not current)", timing: "Any hero phase", effect: "Pick a visible friendly STORMCAST ETERNALS WIZARD or PRIEST wholly within 12\" of the bearer. The next time they use a SPELL or PRAYER ability this turn, you can use an unmodifiable 7 instead of making the casting or chanting roll. Then reset their ritual points to 0." }
        ]
      }
    ],

    // ---------- Lores ----------

    lores: [
      {
        name: "Lore of the Storm",
        items: [
          { id: "l-blast", name: "Lightning Blast", source: "Spell · casting value 5, unlimited", timing: "Your hero phase", effect: "Inflict D3 mortal damage on the closest visible enemy unit to the caster that hasn't been picked for this spell this turn. If several are tied, you pick." },
          { id: "l-thundershock", name: "Thundershock", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the caster. Subtract 1 from wound rolls for its attacks until the start of your next turn." },
          { id: "l-starfall", name: "Starfall", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy INFANTRY or CAVALRY unit within 18\" of the caster. Until the start of your next turn, roll 1 fewer dice for its charge rolls (to a minimum of 1)." }
        ]
      },
      {
        name: "Prayers of the Stormhosts",
        items: [
          { id: "l-healing", name: "Healing Storm", source: "Prayer · chanting value 4, unlimited", timing: "Your hero phase", effect: "Heal (D3) a visible friendly STORMCAST ETERNALS unit wholly within 12\" of the chanter. On an 8+, Heal (D3) every such unit instead." },
          { id: "l-bless", name: "Bless Weapons", source: "Prayer · chanting value 6", timing: "Your hero phase", effect: "Pick a visible friendly STORMCAST ETERNALS INFANTRY unit wholly within 12\" of the chanter. Its melee weapons have +1 Attacks until the start of your next turn. On a 12+, this affects all visible friendly STORMCAST ETERNALS units wholly within 12\" of the chanter." },
          { id: "l-translocation", name: "Translocation", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible friendly STORMCAST ETERNALS unit wholly within 12\" of the chanter. Set it up again more than 9\" from all enemy units. On an 8+, also subtract 1 from hit rolls for attacks that target it for the rest of the battle round." }
        ]
      },
      {
        name: "Manifestations of the Storm",
        items: [
          { id: "l-dais", name: "Summon Dais Arcanum", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: "If you don't have a Dais Arcanum on the battlefield, pick a friendly STORMCAST ETERNALS INFANTRY HERO without FLY wholly within 12\" of the caster. Set up a Dais Arcanum within ½\" of them, visible to the caster and not in combat, and put the HERO on its platform.", updates: [{ page: 79 }] },
          { id: "l-vortex", name: "Summon Celestian Vortex", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: "If you don't have a Celestian Vortex on the battlefield, set one up wholly within 18\" of the caster and more than 9\" from all enemy units." },
          { id: "l-comet", name: "Summon Everblaze Comet", source: "Spell · casting value 8, summon", timing: "Your hero phase", effect: COMET }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `widget` is a panel in
    // faction.js.
    armies: [
      {
        id: "first-forged",
        name: "Heroes of the First-Forged",
        short: "First-Forged",
        requirement: "Lord-Commander Bastian Carthalos, who gains WARMASTER and must be your general. Also Karazai the Scarred, Krondys, the Celestant-Prime, Yndrasta, WARRIOR CHAMBER HEROES, Praetors and either kind of Annihilators. No Regiments of Renown.",
        widget: "realm",
        abilities: [
          { id: "ff-summon", name: "Summon the Storm", kind: "turn", timing: "Your movement phase", effect: "If Bastian Carthalos is on the battlefield and wasn't set up this turn, set up a friendly unit from the Celestial Realm wholly within 6\" of him and more than 3\" from all enemy units. Either kind of Annihilators set up this way counts as having used Scions of the Storm this turn for Blazing Impact." },
          { id: "ff-punch", name: "Punch Through", kind: "turn", timing: "Your charge phase", effect: "Pick a friendly INFANTRY unit in combat that hasn't charged this turn. It can immediately use Charge, and can move through enemy models when it does." },
          { id: "ff-wreathed", name: "Wreathed in the Storm", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly STORMCAST ETERNALS unit wholly within 12\" of the caster. For the rest of the turn, each unmodified save roll of 6 for a combat attack that targets it inflicts 1 mortal damage on the attacking unit after it has fought." },
          { id: "ff-wrath", name: "Storm's Wrath", kind: "other", source: "Spell, casting value 6", timing: "Your hero phase", effect: "Inflict D3 mortal damage on each of up to 3 visible enemy units within 9\" of the caster." },
          { id: "ff-speed", name: "Speed of the Righteous", kind: "other", source: "Prayer, chanting value 4, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly STORMCAST ETERNALS unit wholly within 12\" of the chanter. It has +2\" Move for the rest of the turn. On a 6+, you can pick a second unit." },
          { id: "ff-comet", name: "Summon Everblaze Comet", kind: "other", source: "Spell, casting value 8, summon", timing: "Your hero phase", effect: COMET },
          { id: "ff-thegn", name: "Thegn of Bellicos", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "This HERO's melee weapons have +1 Attacks while they are wholly within 6\" of Bastian Carthalos." },
          { id: "ff-shield", name: "Shield of Skjordamar", kind: "turn", optional: true, source: "Artefact", timing: "Any combat phase", effect: "Pick an enemy unit in combat with the bearer and roll a dice. On a 4+, no ward rolls can be made for it for the rest of the battle." }
        ]
      },
      {
        id: "ruination",
        name: "Ruination Brotherhood",
        short: "Ruination Brotherhood",
        requirement: "Iridan the Witness, who gains WARMASTER and must be your general. Also RUINATION CHAMBER units, Liberators, Knight-Questors and other non-HERO WARRIOR CHAMBER units. No Regiments of Renown.",
        widget: "torment",
        abilities: [
          { id: "rb-aura", name: "Ancient Aura", kind: "turn", timing: "Any hero phase", effect: AURA },
          { id: "rb-screech", name: "Entropic Screech", kind: "turn", source: "Battle trait, RAMPAGE", timing: "Any combat phase", effect: "Pick a friendly RUINATION CHAMBER MONSTER that hasn't used a RAMPAGE ability this turn, and up to 3 enemy units in combat with it. Roll a D3 for each. On a 2+, inflict that much mortal damage on it." },
          { id: "rb-temper", name: "Temper the Flaw", kind: "turn", timing: "End of any turn", effect: "You must use this each turn. For each friendly non-HERO RUINATION CHAMBER unit that fought this turn: if it is wholly within 12\" of a friendly RUINATION CHAMBER HERO, return 1 slain model to it. If not, it is tormented until the end of the next turn: its melee weapons have +1 Attacks, but it can't contest objectives or use commands." },
          { id: "rb-hallowed", name: "Hallowed Presence", kind: "passive", timing: "Passive", effect: "Friendly WARRIOR CHAMBER units have WARD (6+) while they are wholly within 12\" of a friendly RUINATION CHAMBER unit." },
          { id: "rb-embrace", name: "Morrda's Embrace", kind: "other", source: "Prayer, chanting value 5, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the chanter and roll a dice. If it beats the unit's Health, 1 model in it is slain. If the chanting roll was 10+, roll 2D6 instead." },
          { id: "rb-flock", name: "Murderous Flock", kind: "other", source: "Prayer, chanting value 4", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the chanter and roll a dice for each model in it. Each 5+ inflicts 1 mortal damage on it. If the chanting roll was 10+, each 4+ does instead." },
          { id: "rb-flight", name: "Raven's Flight", kind: "other", source: "Prayer, chanting value 4", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of the chanter. It has +2\" Move for the rest of the turn. On an 8+, it can also use CHARGE abilities this turn even if it ran.", updates: [{ page: 79 }] },
          { id: "rb-corven", name: "Corven Lord", kind: "turn", optional: true, source: "Heroic trait", timing: "Passive, with the Ruination Chamber reaction", effect: "If this HERO has the Ruination Chamber ability, they can use it once per turn even if another friendly unit has used it this turn.", updates: [{ page: 79 }] },
          { id: "rb-scrolls", name: "Hallowed Scrolls", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "The bearer has WARD (5+) if they are INFANTRY. Otherwise they have WARD (6+)." }
        ]
      },
      {
        id: "skywing",
        name: "Draconith Skywing",
        short: "Draconith Skywing",
        requirement: "Stormdrake Guard, Karazai the Scarred, Krondys, Ionus Cryptborn and Knights-Draconis. No Regiments of Renown.",
        abilities: [
          { id: "ds-roar", name: "Thunderous Roar", kind: "turn", source: "Battle trait, RAMPAGE", timing: "Any combat phase", effect: "Pick a friendly MONSTER that hasn't used a RAMPAGE ability this turn, and up to 3 enemy units in combat with it. Roll a dice for each. On a 3+, subtract 5 from its control score for the rest of the turn." },
          { id: "ds-cyclone", name: "Aetheric Cyclone", kind: "turn", source: "Battle trait, RAMPAGE", timing: "Any combat phase", effect: "Pick a friendly MONSTER that hasn't used a RAMPAGE ability this turn, and an enemy unit in combat with it. Roll a dice. On a 3+, subtract 1 from wound rolls for its attacks for the rest of the turn." },
          { id: "ds-shields", name: "Shields of the Warden", kind: "passive", timing: "Passive", effect: "While a friendly Stormdrake Guard unit is within Ionus Cryptborn's combat range, he has WARD (4+). For each successful ward roll, allocate 1 damage point to a friendly Stormdrake Guard unit within his combat range once his own damage is resolved, with no ward rolls." },
          { id: "ds-exemplars", name: "Exemplars of Fury", kind: "passive", timing: "Passive", effect: "Companion weapons used by friendly HEROES have +1 Attacks while the HERO is within 6\" of 2 or more friendly Stormdrake Guard units." },
          { id: "ds-regal", name: "Regal Authority", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of the caster. Add 5 to its control score for the rest of the turn." },
          { id: "ds-grace", name: "Sigmar's Grace", kind: "other", source: "Prayer, chanting value 4, unlimited", timing: "Your hero phase", effect: "Heal (D3) a friendly unit wholly within 12\" of the chanter. On an 8+, Heal (2D3) it instead." },
          { id: "ds-sanctification", name: "Sanctification", kind: "other", source: "Prayer, chanting value 4", timing: "Your hero phase", effect: "Until the start of your next turn, subtract 1 from casting rolls for enemy WIZARDS within 30\" of the chanter. On a 12+, subtract 1 from casting rolls for enemy WIZARDS for the rest of the battle instead, and your PRIESTS can't use this again." },
          { id: "ds-comet", name: "Summon Everblaze Comet", kind: "other", source: "Spell, casting value 8, summon", timing: "Your hero phase", effect: COMET },
          { id: "ds-fliers", name: "Fearless Fliers", kind: "turn", optional: true, source: "Heroic trait", timing: "End of any turn", effect: "If this HERO isn't in combat, they can move D6\", and can end that move in combat." },
          { id: "ds-ensign", name: "Celestium Ensign", kind: "battle", optional: true, source: "Artefact", timing: "End of any turn", effect: "Heal (3) each friendly unit wholly within 12\" of the bearer." }
        ]
      },
      {
        id: "astral",
        name: "Astral Templars",
        short: "Astral Templars",
        requirement: "Yndrasta, Hamilcar Bear-Eater (a Legends unit) and VANGUARD CHAMBER units, plus up to 1 other non-UNIQUE STORMCAST ETERNALS unit for each VANGUARD CHAMBER unit. No Regiments of Renown or faction terrain.",
        widget: "prowess",
        abilities: [
          { id: "at-prowess", name: "Hunter's Prowess", kind: "passive", timing: "Passive", effect: "You gain 1 hunter's prowess point each time you declare an ATTACK ability for a friendly unit. Each time a friendly unit's combat attack scores a critical hit, you can spend 1 point to inflict 1 mortal damage on the target after the ATTACK ability is resolved." },
          { id: "at-thrive", name: "Thrive on the Attack", kind: "passive", timing: "Passive", effect: "Friendly units can't use All-out Defence, but up to 2 of them can use All-out Attack each phase." },
          { id: "at-trackers", name: "Tenacious Trackers", kind: "other", timing: "Your movement phase, 1 command point", effect: "Pick a friendly unit. The next time you make a run roll for it this phase, roll 1 more dice (to a maximum of 2)." },
          { id: "at-land", name: "Live Off the Land", kind: "turn", timing: "End of any turn", effect: "Heal (D3) a friendly unit that is wholly within enemy territory and not in combat." },
          { id: "at-wreathed", name: "Wreathed in the Storm", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster and roll a dice for each model in it. Each 6 inflicts 1 mortal damage on it." },
          { id: "at-wrath", name: "Storm's Wrath", kind: "other", source: "Spell, casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of the caster. Until the start of your next turn, it has +3\" Move, and subtract 1 from hit rolls and wound rolls for shooting attacks that target it." },
          { id: "at-speed", name: "Speed of the Righteous", kind: "other", source: "Prayer, chanting value 4, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of the chanter. Add 1 to wound rolls for its combat attacks for the rest of the turn. On a 6+, you can pick up to 2 units." },
          { id: "at-comet", name: "Summon Everblaze Comet", kind: "other", source: "Spell, casting value 6, summon", timing: "Your hero phase", effect: "Set up an Everblaze Comet wholly within 18\" of the caster." },
          { id: "at-ursricht", name: "Champion of Ursricht", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "This HERO's melee weapons have +1 Damage against enemy HEROES and MONSTERS." },
          { id: "at-plate", name: "Godbeast Plate", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Attacks with Companion weapons that target the bearer fail on an unmodified wound roll of 1-3." }
        ]
      }
    ],

    // Units each Army of Renown's own list offers.
    firstForged: ["Lord-Commander Bastian Carthalos", "Karazai the Scarred", "Krondys, Son of Dracothion", "Celestant-Prime", "Yndrasta, the Celestial Spear", "WARRIOR CHAMBER HERO", "Praetors", "Annihilators", "Annihilators with Meteoric Grandhammers"],
    ruined: ["Prosecutors", "Reclusians", "Another RUINATION CHAMBER unit"],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds.
    spearheads: {
      vigilant: {
        name: "Vigilant Brotherhood",
        traits: [
          { id: "t-shield", kind: "turn", name: "Shield of Azyr", source: "Battle trait", timing: "Your hero phase", effect: "Pick a friendly unit. It has WARD (5+) until the start of your next turn.", updates: [{ page: 15 }] },
          { id: "t-charge", kind: "battle", name: "Storm Charge", source: "Battle trait", timing: "Your charge phase", effect: "Pick a friendly unit that isn't in combat. It can use CHARGE abilities this turn even if it ran." }
        ],
        regiment: [
          { id: "sh-strike", kind: "battle", name: "Strike Where Needed", source: "Regiment ability", timing: "Reaction: you declared a RETREAT ability", effect: "The retreating unit suffers no mortal damage from that ability, and it can still use CHARGE abilities this turn." },
          { id: "sh-blaze", kind: "battle", name: "Blaze of Glory", source: "Regiment ability", timing: "Any combat phase", effect: "Pick a friendly unit in combat. Until the end of the phase, roll a dice each time a model in it is slain. On a 4+, inflict 1 mortal damage on an enemy unit in combat with it." }
        ],
        enhancements: [
          { id: "e-scrolls", kind: "passive", name: "Hallowed Scrolls", source: "Enhancement", timing: "Passive", effect: "Your general has WARD (5+)." },
          { id: "e-draught", kind: "battle", name: "Quicksilver Draught", source: "Enhancement", timing: "Any combat phase", effect: "Your general has STRIKE-FIRST this phase." },
          { id: "e-talon", kind: "passive", name: "Morrda's Talon", source: "Enhancement", timing: "Passive", effect: "Your general's Hallowed Greataxe has Crit (Mortal)." },
          { id: "e-pendant", kind: "battle", name: "Null Pendant", source: "Enhancement", timing: "End of any turn", effect: "Roll a dice for each enemy unit contesting the same objective as your general. On a 2+, subtract the roll from that unit's control score this turn." }
        ]
      },
      yndrasta: {
        name: "Yndrasta's Spearhead",
        traits: [],
        // Units that start in reserve, and the first battle round they can
        // arrive in.
        reserves: {
          units: ["Yndrasta", "Annihilators"],
          from: 3,
          rule: { name: "Lightning-strike Arrival", timing: "Your movement phase, from battle round 3", effect: "Yndrasta and your Annihilators aren't set up in the deployment phase. From the third battle round, each can be set up more than 6\" from all enemy units." }
        },
        regiment: [
          { id: "sh-defend", kind: "passive", name: "Defend to the Last", source: "Regiment ability", timing: "Passive", effect: "Friendly units have WARD (6+) while they are contesting an objective you control." },
          { id: "sh-drive", kind: "turn", name: "Drive Them Back", source: "Regiment ability", timing: "End of any turn", effect: "Any number of friendly units that are both contesting an objective and in combat can each make a pile-in move. For each that did, pick an enemy unit within 1\" of it and roll a dice. On a 4+, inflict 1 mortal damage on that enemy unit." }
        ],
        enhancements: [
          { id: "e-huntress", kind: "passive", name: "The Prime Huntress", source: "Enhancement", timing: "Passive", effect: "Thengavar, Yndrasta's spear, has 2D6 Damage against MONSTERS." },
          { id: "e-radiance", kind: "battle", name: "Dazzling Radiance", source: "Enhancement", timing: "Your movement phase", effect: "If your general was set up this phase, you can return 1 slain model to each friendly unit wholly within 12\" of them." },
          { id: "e-rage", kind: "passive", name: "Strike with the Tempest's Rage", source: "Enhancement", timing: "Passive", effect: "Your general has STRIKE-FIRST if they charged this turn." },
          { id: "e-hawk", kind: "battle", name: "Hawk of the Celestial Skies", source: "Enhancement", timing: "Any combat phase", effect: "Until the end of the phase, add 1 to hit rolls for attacks by friendly units while they are wholly within 12\" of your general." }
        ]
      }
    }
  };
})();
