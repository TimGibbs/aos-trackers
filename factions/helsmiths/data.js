// Rules data for Helsmiths of Hashut, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const SOA = "Scourge of Aqshy: Helsmiths of Hashut";
  const GHB = "General's Handbook 2026-27";

  // What 1, 2 and 3 daemonic power points do for a unit. The first entry is
  // for none.
  const RESILIENCE = ["", "WARD (6+)", "WARD (5+)", "WARD (5+), or WARD (4+) against SPELLS, PRAYERS and MANIFESTATIONS"];
  const CRUSH = ["", "+1 to charge rolls", "+2 to charge rolls", "+3 to charge rolls"];
  const REND = ["", "+1 Rend for ranged weapons", "+2 Rend for ranged weapons", "+3 Rend for ranged weapons"];
  const ENGINE = ["", "+1\" Move and +1 Attacks", "+2\" Move and +2 Attacks", "+3\" Move and +3 Attacks"];
  const TARGETS = ["", "Ruinous Bombardment: 1 extra target", "Ruinous Bombardment: 2 extra targets", "Ruinous Bombardment: 3 extra targets"];

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Helsmiths of Hashut (2025)", covers: "Battle traits, battle formations, heroic traits, artefacts, lores, and the Taar's Grand Forgehost and Ziggurat Stampede Armies of Renown", where: "Printed book", for: ["battletome", "forgehost", "stampede"] },
      { name: SOA, covers: "The Gem of Utorak, Casque of Belittlement and Horn of the Bullfather artefacts, and the Infernal Motivators, Earthwrack Stabilisers and Bullfather's Scorn Accursed Devices", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Helsmiths of Hashut", covers: "The Domination Force and Industrial Polluters battle formations, and the Greed Pistons, Overdrive Switch and Breath of Contempt Accursed Devices", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Spearhead: Helsmiths of Hashut – Helforge Host", covers: "Helforge Host Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["helforge"] }
    ],

    // ---------- Battle traits ----------

    maxPower: 3,
    traits: {
      harness: { name: "Harness Daemonic Power", timing: "Start of your turn", effect: "You must use this. Remove all daemonic power points from your units; they are lost. Then gain 1 for each friendly desolation token on the battlefield, and allocate them to friendly non-HOBGROT HELSMITHS OF HASHUT units, up to 3 each. Any you don't allocate are lost.", updates: [{ page: 51, faq: true }] },
      reserves: { name: "Reserves of Daemonic Power", timing: "Any hero phase, once per turn, 1 command point", effect: "Pick a friendly non-HOBGROT HELSMITHS OF HASHUT unit with no daemonic power points. Give it 2.", updates: [{ page: 50 }] },
      ruin: { name: "Leave the Land in Ruin", timing: "Start of any turn, once per turn", effect: "Pick a terrain feature or objective without a friendly desolation token, contested by a friendly HELSMITHS OF HASHUT unit that isn't in combat. Give it a desolation token." }
    },

    // Units that can hold daemonic power points. `power` is what the points do
    // on the unit's warscroll. `size` is the models in the Battle Profiles for
    // non-HERO INFANTRY, which Dread Ranks Unbroken can bring back. `forgehost`
    // units can be in Taar's Grand Forgehost. `unique` HEROES can't take enhancements.
    units: [
      { name: "Anointed Sentinels", power: CRUSH },
      { name: "Anointed Sentinels (Scourge of Aqshy)", power: RESILIENCE },
      { name: "Ashen Elder", hero: true, forgehost: true, power: ["", "Stoked Fanaticism range 12\"", "Stoked Fanaticism range 18\"", "Stoked Fanaticism range 24\""] },
      { name: "Bull Centaurs", power: ["", "+1 to charge rolls and Bull-charge dice", "+2 to charge rolls and Bull-charge dice", "+3 to charge rolls and Bull-charge dice"] },
      { name: "Daemonsmith", hero: true, ranged: true, forgehost: true, power: ["", "Molten Mending range 12\", heals D3+1", "Molten Mending range 18\", heals D3+2", "Molten Mending range 24\", heals D3+3"] },
      { name: "Daemonsmith on Infernal Taurus", hero: true, ranged: true, power: RESILIENCE },
      { name: "Deathshrieker Rocket Battery", ranged: true, forgehost: true, power: ["", "Watch Them Burn: 1 dice per unit", "Watch Them Burn: 2 dice per unit", "Watch Them Burn: 3 dice per unit"] },
      { name: "Dominator Engine with Bane Maces", forgehost: true, power: ENGINE },
      { name: "Dominator Engine with Immolation Cannons", ranged: true, forgehost: true, power: ENGINE },
      { name: "Infernal Cohort with Hashutite Blades", size: 10, forgehost: true, power: RESILIENCE },
      { name: "Infernal Cohort with Hashutite Spears", size: 10, forgehost: true, power: RESILIENCE },
      { name: "Infernal Razers with Blunderbusses", size: 5, ranged: true, forgehost: true, power: REND },
      { name: "Infernal Razers with Flamehurlers", size: 5, ranged: true, forgehost: true, power: REND },
      { name: "Tormentor Bombard", ranged: true, forgehost: true, power: TARGETS },
      { name: "Urak Taar, the First Daemonsmith", hero: true, unique: true, ranged: true, forgehost: true, power: ["", "WARD (6+)", "+1 to casting rolls, WARD (5+)", "+2 to casting rolls, WARD (5+), or WARD (4+) against SPELLS, PRAYERS and MANIFESTATIONS"] },
      { name: "War Despot", hero: true, forgehost: true, power: ["", "Black-hearted Conqueror range 12\"", "Black-hearted Conqueror range 18\"", "Black-hearted Conqueror range 24\""] },
      { name: "War Despot (Scourge of Ghyran)", hero: true, forgehost: true, power: ["", "Units with 0 points within 9\" count as having 1", "Units with 0 points within 12\" count as having 1", "Units with 0 points within 15\" count as having 1"] },
      { name: "Another HERO", hero: true, forgehost: true, power: ["", "", "", ""] },
      { name: "Another unit", forgehost: true, power: ["", "", "", ""] }
    ],

    // ---------- Battle formations ----------

    // `power` is what the formation adds to a unit with 1, 2 and 3 points,
    // shown next to the unit. With `ranged`, only to those with ranged weapons.
    formations: [
      { id: "host", name: "Hashutite Host", ability: { id: "f-legions", name: "Amassed Legions", source: "Hashutite Host", timing: "Passive", effect: "When a friendly HELSMITHS OF HASHUT unit uses Rally while within the combat range of a friendly HELSMITHS OF HASHUT INFANTRY unit with any daemonic power points, you can make 3 more rally rolls.", updates: [{ page: 51 }] } },
      { id: "horns", name: "The Bullfather's Horns", power: ["", "+1\" Move (Bullfather's Horns)", "+2\" Move (Bullfather's Horns)", "+3\" Move (Bullfather's Horns)"], ability: { id: "f-bulls", name: "Bulls of the Ziggurat", source: "The Bullfather's Horns", timing: "Passive", effect: "Friendly HELSMITHS OF HASHUT units have +1\" Move for each daemonic power point they have.", updates: [{ page: 51 }] } },
      { id: "battery", name: "Castigation Battery", ranged: true, power: ["", "", "Crit (2 Hits) for ranged weapons", "Crit (2 Hits) for ranged weapons"], ability: { id: "f-munitions", name: "Experimental Munitions", source: "Castigation Battery", timing: "Passive", effect: "While a friendly HELSMITHS OF HASHUT unit has 2 or more daemonic power points, its ranged weapons have Crit (2 Hits).", updates: [{ page: 51 }] } },
      { id: "cabal", name: "Daemonsmith Cabal", ability: { id: "f-dominance", name: "Arcane Dominance", source: "Daemonsmith Cabal", timing: "Passive", effect: "Add 1 to casting, chanting, unbinding and banishment rolls for a friendly HELSMITHS OF HASHUT WIZARD or PRIEST while it is wholly within 12\" of another friendly one with any daemonic power points.", updates: [{ page: 51 }] } },
      { id: "domination", name: "Domination Force", ability: { id: "f-hexes", name: "Dominion Hexes", source: "Domination Force (Scourge of Ghyran, not current)", timing: "Passive", effect: "Double the Health of friendly non-HOBGROT HELSMITHS OF HASHUT units when working out the Power Through command, whether you or your opponent uses it." } },
      { id: "polluters", name: "Industrial Polluters", ability: { id: "f-smog", name: "Smog and Smoke", source: "Industrial Polluters (Scourge of Ghyran, not current)", timing: "Passive", effect: "Subtract 1 from hit rolls for shooting attacks that target friendly HELSMITHS OF HASHUT INFANTRY or CAVALRY units while they are wholly within 9\" of a friendly HELSMITHS OF HASHUT WAR MACHINE." } }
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
          { id: "automaton", name: "Servile Automaton", source: "Heroic trait", timing: "Deployment phase", effect: "Pick a friendly HELSMITHS OF HASHUT AUTOMATON unit within this HERO's combat range to be their bodyguard for the rest of the battle. While the bodyguard is within their combat range, it has STRIKE-FIRST if this HERO is in combat, and an INFANTRY HERO has WARD (5+)." },
          { id: "eye", kind: "turn", name: "An Eye for Weakness", source: "Heroic trait", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of this HERO. Until the start of your next turn, add 1 to wound rolls for combat attacks by friendly HELSMITHS OF HASHUT units that target it." },
          { id: "worms", kind: "turn", name: "'Fire, You Worms!'", source: "Heroic trait", timing: "Enemy charge phase", effect: "Pick a friendly HELSMITHS OF HASHUT INFANTRY unit that isn't in combat and is wholly within 12\" of this HERO. It can use Shoot as if it were your shooting phase. All its attacks must target one enemy unit that charged this phase, and they only hit on unmodified 6s." },
          { id: "petrification", kind: "battle", name: "Scroll of Petrification", source: "Artefact", timing: "Any hero phase", effect: "Pick a friendly HELSMITHS OF HASHUT unit wholly within 12\" of the bearer. For the rest of the turn, it has WARD (2+), but it can only use passive abilities and friendly abilities can't target it. Enemy units can ignore its combat range when they move and charge, and can ignore it when they are set up, but can't be set up on it.", updates: [{ page: 50 }] },
          { id: "crucible", kind: "battle", name: "Crucible of Spite", source: "Artefact", timing: "Your hero phase", effect: "Give the bearer up to 3 daemonic power points. They can't be given or allocated any more for the rest of the battle." },
          { id: "gauntlets", kind: "turn", name: "Gauntlets of Punishment", source: "Artefact", timing: "Your shooting phase", effect: "Pick a visible enemy unit within 12\" of the bearer and roll a D3. On a 2+, inflict that much mortal damage on it." }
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
        hint: { "Artefact": "HEROES only.", "Accursed Device": "For HELSMITHS OF HASHUT WAR MACHINES." },
        items: [
          { id: "soa-gem", kind: "battle", name: "Gem of Utorak", source: "Artefact (Scourge of Aqshy)", timing: "Your hero phase", effect: "Until the start of your next turn, a bearer who isn't a WIZARD has WIZARD (2). A bearer who is a WIZARD adds 1 to their power level and D3 to their casting rolls instead." },
          { id: "soa-casque", kind: "turn", name: "Casque of Belittlement", source: "Artefact (Scourge of Aqshy)", timing: "Any combat phase", effect: "Pick an enemy unit in combat with the bearer and roll dice equal to your fury level, adding 1 to each if the bearer charged this turn. Each 3+ inflicts 1 mortal damage on it." },
          { id: "soa-horn", name: "Horn of the Bullfather", source: "Artefact (Scourge of Aqshy)", timing: "Deployment phase", effect: "Pick a visible friendly HELSMITHS OF HASHUT unit, and if you like a visible friendly Hobgrot Vandalz unit too. Set them up again wholly within 7\" of the battlefield edge and more than 9\" from all enemy units." },
          { id: "soa-motivators", name: "Infernal Motivators", source: "Accursed Device (Scourge of Aqshy)", timing: "Passive", effect: "This unit has +2\" Move." },
          { id: "soa-stabilisers", name: "Earthwrack Stabilisers", source: "Accursed Device (Scourge of Aqshy)", timing: "Passive", effect: "This unit's melee weapons have +1 Rend if it hasn't charged this turn." },
          { id: "soa-scorn", kind: "turn", name: "Bullfather's Scorn", source: "Accursed Device (Scourge of Aqshy)", timing: "Your shooting phase", effect: "Spend 1 rage dice, or roll a dice and get a 3+. This unit's ranged weapons then have Crit (2 Hits) until the start of your next turn. If they all have it already, its shooting attacks score critical hits on unmodified hit rolls of 5+ instead. If you spent a rage dice and your opponent's fury level is lower than yours, theirs goes up by 1 (to a maximum of 7)." }
        ]
      },
      {
        name: "Scourge of Ghyran",
        hint: "For WAR MACHINES.",
        items: [
          { id: "sog-pistons", name: "Greed Pistons", source: "Accursed Device (Scourge of Ghyran, not current)", timing: "Passive", effect: "Roll 1 more dice for this unit's charge rolls (to a maximum of 3), then remove 1 dice of your choice." },
          { id: "sog-overdrive", kind: "turn", name: "Overdrive Switch", source: "Accursed Device (Scourge of Ghyran, not current)", timing: "Reaction: you declared an ATTACK ability for this unit", effect: "For the rest of the phase, add 1 to hit rolls for this unit's attacks, Companion weapons included, that target an enemy unit within 9\" of it. Each unmodified hit roll of 1 allocates 1 damage point to this unit after the ability, with no ward rolls." },
          { id: "sog-breath", kind: "turn", name: "Breath of Contempt", source: "Accursed Device (Scourge of Ghyran, not current)", timing: "End of any turn", effect: "Pick up to 3 enemy units in combat with this unit and roll a D3 for each. On a 2+, inflict that much mortal damage on it." }
        ]
      }
    ],

    // ---------- Lores ----------

    lores: [
      {
        name: "Lore of Infernal Power",
        items: [
          { id: "l-fractures", name: "Hateful Fractures", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Halve its Move until the start of your next turn." },
          { id: "l-smog", name: "Ashen Smog", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible terrain feature within 18\" of the caster that has a friendly desolation token. It is Obscuring until the start of your next turn. Then roll a D3 for each enemy unit contesting it. On a 2+, inflict that much damage on that unit.", updates: [{ page: 50 }] },
          { id: "l-molten", name: "Molten Metal", source: "Spell · casting value 8", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster and roll dice equal to the unmodified casting roll. Each one that equals or beats the unit's Save inflicts 1 mortal damage on it." }
        ]
      },
      {
        name: "Prayers of the Scorched Sect",
        items: [
          { id: "l-flames", name: "Black Flames of Hashut", source: "Prayer · chanting value 4, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the chanter and roll a dice for each model in it. Each 5+ inflicts 1 mortal damage on it. If the chanting roll was 8+, each 4+ does instead." },
          { id: "l-furnace", name: "Furnace Blessing", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible friendly HELSMITHS OF HASHUT unit wholly within 12\" of the chanter. Its melee weapons have +1 Rend for the rest of the turn. On an 8+, they also have Crit (Mortal)." },
          { id: "l-obsidian", name: "Storm of Obsidian Shards", source: "Prayer · chanting value 5", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the chanter. Inflict D3 mortal damage on it and subtract 3 from its control score for the rest of the turn. On a 10+, you can pick a second unit as well." }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `widget` is a panel in
    // faction.js.
    armies: [
      {
        id: "forgehost",
        name: "Taar's Grand Forgehost",
        short: "Forgehost",
        requirement: "Urak Taar, the First Daemonsmith as your general, non-HOBGROT HELSMITHS OF HASHUT INFANTRY and non-HERO HELSMITHS OF HASHUT WAR MACHINES. No Regiments of Renown.",
        widget: "ranks",
        abilities: [
          { id: "weaponry", name: "Rising Fire: Daemonic Weaponry", kind: "passive", rounds: [2, 3, 4, 5], timing: "Battle round 2 onwards", effect: "Friendly GRAND FORGEHOST units' weapons have Crit (2 Hits)." },
          { id: "sorcery", name: "Rising Fire: Harnessed Sorcery", kind: "passive", rounds: [3, 4, 5], timing: "Battle round 3 onwards", effect: "Add 1 to casting rolls and chanting rolls for friendly GRAND FORGEHOST units." },
          { id: "channelled", name: "Rising Fire: Channelled Power", kind: "passive", rounds: [4, 5], timing: "Battle round 4 onwards", effect: "Attacks by friendly GRAND FORGEHOST units score critical hits on unmodified hit rolls of 5+." },
          { id: "dominance", name: "Rising Fire: Arcane Dominance", kind: "passive", rounds: [5], timing: "Battle round 5", effect: "Add 1 to the power level of friendly GRAND FORGEHOST WIZARDS and PRIESTS." },
          { id: "daemonworks", name: "Masterful Daemonworks", kind: "passive", timing: "Passive", effect: "Friendly GRAND FORGEHOST WAR MACHINES have WARD (6+)." },
          { id: "dread", name: "Dread Ranks Unbroken", kind: "turn", timing: "Your movement phase, 1 command point", effect: "Pick a friendly non-HERO GRAND FORGEHOST INFANTRY unit that has been destroyed. Set up a replacement with half its models (rounding up) wholly within 6\" of the battlefield edge and more than 9\" from all enemy units." },
          { id: "reinforce", name: "Reinforce Daemonsteel", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Until the start of your next turn, ignore the first damage point allocated in each phase to each friendly HELSMITHS OF HASHUT unit while it is wholly within 12\" of the caster. This doesn't stack with an Ashen Elder's Stoked Fanaticism." },
          { id: "shackling", name: "Shackling Curse", kind: "other", source: "Spell, casting value 6", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Its attacks can't score critical hits for the rest of the turn; treat them as normal hits." },
          { id: "grasp", name: "Grasp of Stone", kind: "other", source: "Prayer, chanting value 4, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the chanter. Its melee weapons have -1 Attacks until the start of your next turn. On an 8+, it also has STRIKE-LAST until then." },
          { id: "lava", name: "Lava Storm", kind: "other", source: "Prayer, chanting value 5", timing: "Your hero phase", effect: "Pick an enemy unit, then roll 6 dice and pick 1 more for each 6. Then make the chanting roll. On a 7+, pick 1 more. Inflict D3 mortal damage on each unit picked.", updates: [{ page: 50 }] },
          { id: "overseer", name: "Ruthless Overseer", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Each time a friendly GRAND FORGEHOST unit wholly within 12\" of this HERO uses Rally, you can make 3 more rally rolls." },
          { id: "talisman", name: "Talisman of Obsidian", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Subtract 1 from hit rolls for attacks that target the bearer." }
        ]
      },
      {
        id: "stampede",
        name: "Ziggurat Stampede",
        short: "Stampede",
        requirement: "Daemonsmiths on Infernal Taurus, and HELSMITHS OF HASHUT CAVALRY and AUTOMATON units. No Regiments of Renown.",
        widget: "charges",
        abilities: [
          { id: "tremble", name: "Let the Realms Tremble", kind: "passive", timing: "Passive", effect: "Add 1 to charge rolls for friendly ZIGGURAT STAMPEDE units for each friendly ZIGGURAT STAMPEDE unit that has already charged this phase." },
          { id: "break", name: "'Break Them, One and All...'", kind: "passive", timing: "Passive", effect: "Any number of friendly ZIGGURAT STAMPEDE units can use the Power Through command in the same turn." },
          { id: "roughshod", name: "Run Roughshod", kind: "other", timing: "Your movement phase, 1 command point", effect: "Pick a friendly ZIGGURAT STAMPEDE unit in combat. For the rest of the turn, it can use SHOOT and CHARGE abilities even if it used a RETREAT ability, and RETREAT abilities inflict no mortal damage on it.", updates: [{ page: 50 }] },
          { id: "detonation", name: "Searing Detonation", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "Roll a D3 for each enemy unit in combat with the caster. On a 2+, inflict that much mortal damage on it." },
          { id: "weapons", name: "Flaming Weapons", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly ZIGGURAT STAMPEDE unit wholly within 12\" of the caster. Its melee weapons have +1 Rend until the start of your next turn." },
          { id: "ash", name: "Burn to Ash", kind: "other", source: "Spell, casting value 8", timing: "Your hero phase", effect: "Pick a terrain feature within 18\" of the caster. If it has a Health characteristic, inflict 2D3 mortal damage on it. Unless that destroys it, it is Obscuring for the rest of the battle, and if it is FACTION TERRAIN, the abilities on its warscroll have no effect until the start of your next turn.", updates: [{ page: 50 }] },
          { id: "animus", name: "Raging Animus", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Each unmodified save roll of 1 for a combat attack that targets this HERO inflicts D3 mortal damage on the attacking unit after it has fought." },
          { id: "visage", name: "Visage of the Great Bull", kind: "passive", optional: true, source: "Artefact", timing: "Your charge phase", effect: "Roll 1 more dice for the bearer's charge rolls, to a maximum of 3." }
        ]
      }
    ],

    // ---------- Spearhead ----------

    // Spearhead battles last 4 battle rounds.
    spearhead: {
      name: "Helforge Host",
      harness: { name: "Harness Daemonic Power", timing: "Start of your hero phase", effect: "You must use this. Remove all daemonic power points from your units. Then gain points equal to the battle round number plus 1, and allocate them to friendly units, up to 3 each. Any you don't allocate are lost.", updates: [{ page: 50 }, { page: 51, faq: true }] },
      conqueror: { name: "Black-hearted Conqueror", timing: "Passive", effect: "While the War Despot has any daemonic power points, friendly units with none count as having 1 while they are visible to the War Despot and wholly within range: 6\", plus 3\" for each point the War Despot has.", updates: [{ page: 50 }] },
      units: [
        { name: "War Despot", power: ["", "Units with 0 points within 9\" count as having 1", "Units with 0 points within 12\" count as having 1", "Units with 0 points within 15\" count as having 1"] },
        { name: "Dominator Engine", power: ENGINE },
        { name: "Tormentor Bombard", power: TARGETS },
        { name: "Infernal Cohort", power: ["", "WARD (6+)", "WARD (5+)", "WARD (5+), and ignore the first damage point each phase"] },
        { name: "Infernal Cohort with Gong Carrier", power: ["", "WARD (6+)", "WARD (5+)", "WARD (5+), and ignore the first damage point each phase"] }
      ],
      gongs: { id: "sh-gongs", kind: "battle", name: "Strike the Gongs", source: "Infernal Cohort with Gong Carrier", timing: "Any hero phase", effect: "Remove the unit's Gong Carrier to return D3 slain models to it." },
      regiment: [
        { id: "sh-advance", kind: "battle", name: "Grinding Advance", source: "Regiment ability", timing: "Deployment phase", effect: "Pick up to 2 friendly Infernal Cohort units. Each can move up to 3\", but can't use CHARGE abilities in the first battle round." },
        { id: "sh-suppressive", kind: "turn", name: "Suppressive Bombardment", source: "Regiment ability", timing: "Your shooting phase", effect: "Pick an enemy INFANTRY unit that a friendly Tormentor Bombard's shooting attacks damaged this turn. Until the start of your next turn, roll 1 fewer dice for its charge rolls (to a minimum of 1)." }
      ],
      enhancements: [
        { id: "e-petrification", kind: "battle", name: "Scroll of Petrification", source: "Enhancement", timing: "Any hero phase", effect: "For the rest of the turn, your general has WARD (2+), but can't use abilities or be the target of friendly abilities." },
        { id: "e-talisman", kind: "passive", name: "Talisman of Obsidian", source: "Enhancement", timing: "Passive", effect: "Ignore the first damage point allocated to your general in each phase." },
        { id: "e-chalice", kind: "battle", name: "Chalice of Darkness", source: "Enhancement", timing: "Your shooting phase", effect: "Inflict D3 mortal damage on a visible enemy unit within 12\" of your general." },
        { id: "e-amulet", kind: "battle", name: "Amulet of Burning Hate", source: "Enhancement", timing: "Any combat phase", effect: "For the rest of the turn, your general's attacks score critical hits on unmodified hit rolls of 5+." }
      ]
    }
  };
})();
