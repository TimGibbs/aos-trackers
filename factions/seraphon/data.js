// Rules data for Seraphon, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const SOA = "Scourge of Aqshy: Seraphon";
  const GHB = "General's Handbook 2026-27";

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Seraphon (2026)", covers: "Battle traits, battle formations, heroic traits, artefacts, lores, the Realmshaper Engine, and the Envoys of Tepok and Starborne Warhost Armies of Renown", where: "Printed book", for: ["battletome", "envoys", "starborne"] },
      { name: SOA, covers: "The Arcane Determination, Calm and Collected and Lord of Space and Time heroic traits, and the Beasts of the Dark Jungle Monstrous Traits", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Seraphon", covers: "The Keeper of the Old Ways, Child of the Stars and Chosen of Quetzl heroic traits, and the older Monstrous Traits", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Spearhead: Seraphon – Sunblooded Prowlers", covers: "Sunblooded Prowlers Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["prowlers"] },
      { name: "Spearhead: Seraphon – Starscale Warhost", covers: "Starscale Warhost Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["starscale"] },
      { name: "Spearhead: Seraphon – Claws of Tepok", covers: "Claws of Tepok Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["claws"] }
    ],

    // ---------- Battle traits ----------

    plan: { name: "Interpret the Great Plan", timing: "Army composition", effect: "Pick 3 of the 5 stages and write them on your roster. Completing one lets you witness another asterism." },
    will: { name: "Will of the Old Ones", timing: "Deployment phase, once per battle", effect: "Pick an asterism to witness." },
    heed: { name: "Heed the Stars", timing: "Start of any turn", effect: "If you meet the condition of one of your stages that you haven't completed yet, you complete it. Pick an asterism to witness. You can use this more than once in a turn." },

    planSize: 3, // stages picked for the army
    // `from` is the first battle round a stage can be completed in, and
    // `count` how many spells and prayers it needs.
    stages: [
      { id: "malefactor", name: "Destroy the Malefactor", condition: "An enemy HERO has been destroyed this battle." },
      { id: "astromatrix", name: "Restore the Astromatrix", condition: "There is a friendly SERAPHON unit wholly within 12\" of each corner of the battlefield." },
      { id: "leylines", name: "Awaken the Ley Lines", condition: "Friendly SERAPHON units have successfully cast or chanted 5 or more spells and prayers this battle, in any mix.", count: 5 },
      { id: "corruption", name: "Scour the Corruption", condition: "A friendly SERAPHON unit is contesting a terrain feature you control that is within enemy territory and not within yours." },
      { id: "realmshaper", name: "Protect the Realmshaper", condition: "It is battle round 3 or later, and a friendly Realmshaper Engine is on the battlefield with no enemy units within 6\" of it.", from: 3 }
    ],

    extraTargetAt: 3, // asterisms witnessed to pick an extra target
    asterisms: [
      { id: "sotek", name: "Coils of Sotek", timing: "Any hero phase", effect: "Pick a friendly SERAPHON unit, and an enemy unit in combat with it. For the rest of the turn, that enemy unit's melee weapons have -1 Attacks while it is in combat with any of the units you picked." },
      { id: "tepok", name: "Eye of Tepok", timing: "Any hero phase", effect: "Pick a friendly SERAPHON unit. The next time it uses a SPELL or PRAYER ability this turn, roll 1 more dice for the casting or chanting roll (to a maximum of 3), then remove 1 dice of your choice." },
      { id: "chotec", name: "Rays of Chotec", timing: "Any movement phase", effect: "Pick a friendly SERAPHON unit. For the rest of the turn, it can use SHOOT and CHARGE abilities even if it used a RUN ability this turn." },
      { id: "itzl", name: "Jaws of Itzl", timing: "Any combat phase", effect: "Pick a friendly SERAPHON unit. For the rest of the turn, while it is within 6\" of a damaged enemy unit, its Companion weapons have +1 Attacks, and +1 Damage too if it is a MONSTER." }
    ],

    // ---------- Realmshaper Engine (faction terrain) ----------

    engine: [
      { name: "Sacred Edifice", timing: "Any combat phase", effect: "Pick each enemy unit within 9\" of the Realmshaper Engine. For the rest of the turn, add 1 to hit rolls for friendly SERAPHON units' combat attacks that target them." },
      { name: "Focused Realmshaping", timing: "Your hero phase", effect: "If a friendly SERAPHON WIZARD is within 3\" of the Realmshaper Engine, pick another terrain feature within 24\" of it and roll a dice. On a 3+, that feature is Obscuring for the rest of the battle." }
    ],

    // ---------- Battle formations ----------

    formations: [
      { id: "thunderquake", name: "Thunderquake Starhost", ability: { id: "f-bastions", name: "Living Bastions", source: "Thunderquake Starhost", timing: "Passive", effect: "Friendly SERAPHON units have WARD (6+) while wholly within 12\" of a friendly SERAPHON MONSTER." } },
      { id: "brightfang", name: "Brightfang Warhost", ability: { id: "f-beasthandlers", name: "Expert Beasthandlers", source: "Brightfang Warhost", timing: "Passive", effect: "Friendly SERAPHON units' SPELL and PRAYER abilities can affect friendly SERAPHON units' Companion weapons." } },
      { id: "shadowstrike", name: "Shadowstrike Starhost", perTurn: true, ability: { id: "f-stalkers", name: "Stealthy Stalkers", source: "Shadowstrike Starhost", timing: "Your hero phase", effect: "Pick a terrain feature. Until the start of your next turn, a friendly non-MONSTER SERAPHON unit with every model within 1\" of it can only be seen by enemy units within its combat range." } },
      { id: "swiftfeather", name: "Swiftfeather Warhost", perTurn: true, ability: { id: "f-skirmishers", name: "Agile Skirmishers", source: "Swiftfeather Warhost", timing: "End of your turn", effect: "Pick up to 3 friendly SERAPHON units that aren't in combat. Each can move D6\". They can't move into combat at any point." } }
    ],

    // ---------- Enhancements ----------

    // Options ticked under Your army. Ticked ones show as cards. Those with
    // kind "battle" or "turn" also join the once-per-battle or once-per-turn
    // list. `watch` is an enemy whose death changes the rule.
    options: [
      {
        name: "Heroic traits and artefacts",
        hint: "HEROES only.",
        items: [
          { id: "hunter", name: "Chosen Hunter", source: "Heroic trait", timing: "Deployment phase", effect: "Pick an enemy unit with at least as much Health as this HERO. Until it is destroyed, friendly SERAPHON INFANTRY units have +2\" Move while wholly within 12\" of this HERO. Once it is destroyed, this HERO can be picked as an extra target of your ASTERISM abilities, on top of any others.",
            watch: { target: "Enemy unit you picked", before: "SERAPHON INFANTRY units have +2\" Move while wholly within 12\" of the Chosen Hunter.", after: "The Chosen Hunter can be an extra target of each asterism you use." } },
          { id: "receptivity", name: "Arcane Receptivity", source: "Heroic trait", timing: "Passive", effect: "When a friendly SERAPHON unit wholly within 18\" of this HERO uses a SPELL, UNBIND or BANISH ability, you can measure its range and visibility from this HERO. If you do, this HERO counts as the caster for other abilities and spell effects, such as Unbind." },
          { id: "being", name: "Being of the Stars", source: "Heroic trait", timing: "Passive", effect: "Ignore all modifiers to this HERO's save rolls, good and bad." },
          { id: "familiar", kind: "battle", name: "Coatl Familiar", source: "Artefact", timing: "Any hero phase", effect: "Pick a visible friendly SERAPHON WIZARD or PRIEST wholly within 12\" of the bearer. The next time they use a SPELL or PRAYER ability this turn, you can use a 7 instead of making the casting or chanting roll. It can't be modified. On a prayer, ritual points can't be added and are lost afterwards." },
          { id: "crest", kind: "turn", name: "Crest of Chotec", source: "Artefact", timing: "Your shooting phase", effect: "Pick a point within 6\" of the bearer, plus 2\" for each asterism you have witnessed. Draw a straight line from it to the closest part of the bearer's base, and roll a D3 for each unit it crosses, yours and theirs. On a 2+, inflict that much mortal damage on that unit." },
          { id: "almanac", kind: "battle", name: "Golden Almanac", source: "Artefact", timing: "Your movement phase", effect: "If the bearer isn't in combat, you can also pick a visible friendly SERAPHON unit wholly within 12\" of them that isn't in combat. Set the bearer up again wholly within 9\" of a battlefield edge and more than 9\" from all enemy units. Then set up the other unit wholly within 6\" of the bearer and more than 9\" from all enemy units." }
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
        hint: { "Heroic trait": "HEROES only.", "Monstrous Trait": "For SERAPHON MONSTERS." },
        items: [
          { id: "soa-determination", name: "Arcane Determination", source: "Heroic trait (Scourge of Aqshy)", timing: "Passive", effect: "Add 10 to this HERO's control score while they are wholly within 12\" of a friendly MANIFESTATION." },
          { id: "soa-calm", kind: "battle", name: "Calm and Collected", source: "Heroic trait (Scourge of Aqshy)", timing: "End of your turn", effect: "Reduce both players' fury levels by the same amount, up to 3 (to a minimum of 0)." },
          { id: "soa-time", name: "Lord of Space and Time", source: "Heroic trait (Scourge of Aqshy)", timing: "End of your turn", effect: "Slann Starmasters only. Pick any number of friendly SERAPHON units wholly within 12\" of this HERO that haven't used a MOVE ability this turn, and gain a stored time point for each. Then, with 5 or more, you can pick up to 3 visible enemy units within 18\" of this HERO and halve their Move in your opponent's next turn. After that, this HERO can't use this again this battle.", updates: [{ page: 34, faq: true }] },
          { id: "soa-cruncher", kind: "turn", name: "Armour Cruncher", source: "Monstrous Trait (Scourge of Aqshy)", timing: "Any combat phase", effect: "RAMPAGE. Pick an enemy unit in combat with this unit. Either spend 1 rage dice, or roll a dice and equal or beat the target's Save. If you do, subtract 1 from its save rolls for the rest of the turn. If you spent the rage dice and your opponent's fury level is lower than yours, they raise it by 1 (to a maximum of 7)." },
          { id: "soa-slam", kind: "turn", name: "Titanic Slam", source: "Monstrous Trait (Scourge of Aqshy)", timing: "Your combat phase", effect: "RAMPAGE. Pick an enemy unit in combat with this unit and roll a dice, adding 1 if this unit charged this turn. On a 3+, the target has STRIKE-LAST for the rest of the turn." },
          { id: "soa-camouflage", name: "Chameleonic Camouflage", source: "Monstrous Trait (Scourge of Aqshy)", timing: "Passive", effect: "While this unit hasn't used a MOVE ability this turn, enemy units more than 12\" away can't see it." }
        ]
      },
      {
        name: "Scourge of Ghyran",
        hint: { "Heroic trait": "HEROES only.", "Monstrous Trait": "For MONSTERS." },
        items: [
          { id: "sog-keeper", name: "Keeper of the Old Ways", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Reaction: you declared Further the Great Plan", effect: "You can pick 2 different ASTERISM abilities instead of 1. Further the Great Plan is from the rules before the 2026 battletome, which has no ability with that name." },
          { id: "sog-child", kind: "battle", name: "Child of the Stars", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Passive", effect: "If this HERO would be destroyed, roll a dice. On a 3+, they aren't, any damage left has no effect, and you Heal (D3) them. They can't use this again this battle." },
          { id: "sog-quetzl", kind: "turn", name: "Chosen of Quetzl", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Any combat phase", effect: "Pick a visible friendly non-MONSTER SKINK unit in combat and wholly within 12\" of this HERO, and roll a dice. On a 3+, it can move up to 8\". It can pass through enemy combat ranges but can't end the move in combat." },
          { id: "sog-titan", name: "Titan of the Land", source: "Monstrous Trait (Scourge of Ghyran, not current)", timing: "Passive", effect: "This unit counts as a terrain feature when you pick targets for the friendly Realmshaper Engine's Power Unleashed, and suffers no mortal damage from it. Power Unleashed is from the Engine's rules before the 2026 battletome." },
          { id: "sog-defender", name: "Ancient Defender", source: "Monstrous Trait (Scourge of Ghyran, not current)", timing: "Passive", effect: "Add 1 to hit rolls for this unit's Companion weapons." },
          { id: "sog-cruncher", kind: "turn", name: "Armour Cruncher", source: "Monstrous Trait (Scourge of Ghyran, not current)", timing: "Any combat phase", effect: "RAMPAGE. Pick an enemy unit in combat with this unit and roll a dice. If it equals or beats the target's Save, subtract 1 from its save rolls for the rest of the turn." }
        ]
      }
    ],

    timeNeeded: 5, // stored time points for Lord of Space and Time

    // ---------- Lores ----------

    lores: [
      {
        name: "Lore of Celestial Manipulation",
        items: [
          { id: "l-celestite", name: "Empower Celestite", source: "Spell · casting value 7, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly SAURUS or KROXIGOR unit wholly within 12\" of the caster. Its melee weapons have +1 Rend for the rest of the turn." },
          { id: "l-reinforcements", name: "Celestial Reinforcements", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a friendly non-HERO, non-MONSTER SERAPHON unit that has been destroyed. Set up a replacement with half its models (rounding up) wholly within 12\" of the caster and more than 9\" from all enemy units. Subtract 1 from the casting roll in the enemy turn." },
          { id: "l-comet", name: "Comet's Call", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a point within 18\" of the caster. Inflict D3 mortal damage on each enemy unit within 3\" of it." }
        ]
      },
      {
        name: "Prayers to the Old Ones",
        items: [
          { id: "l-bite", name: "Bite of Chotec", source: "Prayer · chanting value 4, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly SERAPHON unit wholly within 12\" of the chanter. Its melee weapons have Crit (2 Hits) until the start of your next hero phase. On an 8+, you can pick a second unit." },
          { id: "l-huanchi", name: "Speed of Huanchi", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible friendly SKINK unit wholly within 12\" of the chanter that isn't in combat and wasn't set up this turn. It can move 5\", or 8\" on a 7+, but can't move into combat at any point. It counts as having used a RUN ability this turn." },
          { id: "l-teachings", name: "Teachings of Tepok", source: "Prayer · chanting value 3", timing: "Your hero phase", effect: "Pick a visible friendly SERAPHON unit wholly within 12\" of the chanter. Until the start of the next turn, while it is contesting an objective you control, Charge (+1 Damage) has no effect on attacks that target it. On a 7+, no weapon ability does, except Companion." }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `widget` is a panel in
    // faction.js. `star` marks the Starborne Warhost's ASTERISM abilities.
    armies: [
      {
        id: "envoys",
        name: "Envoys of Tepok",
        short: "Envoys of Tepok",
        requirement: "Blessed Tetaxi, Prophet of Tepok as your general, any SKINK HEROES and non-MONSTER SKINK units, and up to 1 KROXIGOR unit. No Regiments of Renown.",
        widget: "doom",
        abilities: [
          { id: "foretold", name: "A Doom Foretold", kind: "passive", timing: "Passive", effect: "Blessed Tetaxi is prophesying doom." },
          { id: "prevent", name: "Prevent the Coming Darkness", kind: "passive", timing: "Passive", effect: "While a friendly unit is prophesying doom, add 1 to its chanting rolls and run rolls, and its melee weapons have Crit (Auto-wound), Companion weapons included." },
          { id: "hysteria", name: "Growing Hysteria", kind: "turn", timing: "End of any turn", effect: "For each friendly unit that is prophesying doom, pick another friendly ENVOYS OF TEPOK SKINK unit within 3\" of it. Make a nervous muttering roll of a D6 for each one you picked. On a 4+, it is prophesying doom for the rest of the battle." },
          { id: "wrath", name: "Tepok's Wrath", kind: "passive", timing: "Passive", effect: "Each time a friendly ENVOYS OF TEPOK PRIEST makes an unmodified chanting roll of 1, each other friendly ENVOYS OF TEPOK SKINK unit wholly within 12\" of them and not in combat can move up to D6\" afterwards. It must end further from that PRIEST and not in combat." },
          { id: "excoriation", name: "Obsessive Excoriation", kind: "other", source: "Prayer, chanting value 5, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the chanter. If a friendly PRIEST has already used this prayer this turn, it must be the same unit. Until the start of your next turn, pick 1: -1 to hit rolls for its attacks, -1 to wound rolls for its attacks, or -1 Rend for its weapons. On a 10+, you can pick all three. The same effect can't apply twice at once." },
          { id: "harbingers", name: "Slay the Harbingers", kind: "other", source: "Prayer, chanting value 4", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the chanter. If there is no enemy omen of doom on the battlefield, it becomes one for the rest of the battle. Until the start of your next turn, add 1 to hit rolls for friendly ENVOYS OF TEPOK units' combat attacks that target an omen of doom. On an 8+, add 1 to wound rolls too." },
          { id: "guide", name: "Let Tepok Be Our Guide", kind: "other", source: "Prayer, chanting value 4", timing: "Your hero phase", effect: "Pick a visible friendly ENVOYS OF TEPOK unit wholly within 12\" of the chanter. It has +2\" Move for the rest of the turn. On an 8+, it can also use SHOOT and CHARGE abilities even if it used a RUN ability this turn." },
          { id: "favoured", name: "Favoured by Tepok", kind: "turn", optional: true, source: "Heroic trait", timing: "Reaction: you declared a PRAYER ability for a friendly ENVOYS OF TEPOK PRIEST within 3\" of this HERO", effect: "You can re-roll the chanting roll." },
          { id: "helm", name: "Starfoil Helm", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Add 1 to nervous muttering rolls for units that are visible to the bearer and wholly within 12\" of them." }
        ]
      },
      {
        id: "starborne",
        name: "Starborne Warhost",
        short: "Starborne Warhost",
        requirement: "At least 1 Slann Starmaster, and any SAURUS and KROXIGOR units. No Regiments of Renown.",
        widget: "nodes",
        abilities: [
          { id: "conjunction", name: "Stellar Conjunction", kind: "other", timing: "Deployment phase", effect: "Pick a star map for the rest of the battle, and which way round it goes. Its long and short edges line up with the battlefield's. Set up a flat 40mm celestial node at each location on it." },
          { id: "defiance", star: true, name: "Quetzl's Defiance", kind: "other", timing: "Your hero phase, once per turn", effect: "Draw a straight line between the closest points of 2 friendly celestial nodes, and pick up to 3 friendly STARBORNE units it crosses. Until the start of your next turn, weapons used for attacks that target them have -1 Rend." },
          { id: "hunger", star: true, name: "Sotek's Hunger", kind: "other", timing: "Your hero phase, once per turn", effect: "Draw a straight line between the closest points of 2 friendly celestial nodes, and pick up to 3 friendly STARBORNE units it crosses. Until the start of your next turn, add 1 to wound rolls for their combat attacks." },
          { id: "wanderings", star: true, name: "Xholankha's Wanderings", kind: "other", timing: "Your hero phase, once per turn", effect: "Pick a friendly STARBORNE unit wholly within 9\" of a friendly celestial node. Set it up again wholly within 6\" of a different celestial node and more than 9\" from all enemy units." },
          { id: "epiphany", name: "Celestial Epiphany", kind: "other", source: "Spell, casting value 5, unlimited", timing: "Your hero phase", effect: "For the rest of the turn, you count as having witnessed 1 more asterism for friendly abilities. This is cumulative." },
          { id: "bastion", name: "Bastion of the Old Ones", kind: "other", source: "Spell, casting value 6", timing: "Your hero phase", effect: "Pick a friendly celestial node within 18\" of the caster. Until the start of your next turn, friendly STARBORNE units have WARD (6+) while wholly within 6\" of it, or WARD (5+) while a friendly Saurus Astrolith Bearer is within 3\" of it." },
          { id: "flare", name: "Geomantic Flare", kind: "other", source: "Spell, casting value 6", timing: "Your hero phase", effect: "Pick a friendly celestial node within 3\" of the caster. Draw a straight line from it to another friendly celestial node, or to a point within 12\" of it. Inflict D3 mortal damage on each enemy unit the line crosses." },
          { id: "avatar", name: "Avatar of Cosmic Order", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "If this HERO isn't a WIZARD, they can use Unbind and Banish Manifestation as if they had WIZARD (1). If they are, add 1 to their casting rolls." },
          { id: "bore", name: "Nexus Bore", kind: "turn", optional: true, source: "Artefact", timing: "Any combat phase", effect: "Pick a friendly celestial node within 3\" of the bearer, then up to 3 friendly STARBORNE units wholly within 12\" of it. Remove the node. For the rest of the turn, those units' melee weapons have Crit (2 Hits), Companion weapons included." }
        ]
      }
    ],

    // Units that can be picked for Growing Hysteria, besides Blessed Tetaxi.
    envoys: ["Hunters of Huanchi", "Raptadon Chargers", "Raptadon Hunters", "Ripperdactyl Chief", "Ripperdactyl Riders", "Skink Oracle on Troglodon", "Skink Starpriest", "Skink Starseer", "Skinks", "Spawn of Chotec", "Stegadon Chief", "Terradon Chief", "Terradon Riders", "The Starblood Stalkers", "Another SKINK unit"],

    // The star maps for Stellar Conjunction. Each node is [x, y] in quarters
    // of the long and short edges, from the top left, and `lines` joins them.
    starMaps: [
      { nodes: [[0, 3], [1, 3], [2, 3], [2, 2], [4, 2]], lines: [[0, 1], [1, 2], [2, 3], [3, 4]] },
      { nodes: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], lines: [[0, 2], [1, 2], [3, 2], [4, 2]] },
      { nodes: [[0, 4], [1, 2], [2, 0], [3, 2], [4, 4]], lines: [[0, 1], [1, 2], [2, 3], [3, 4]] }
    ],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds. `widget` is a panel in
    // faction.js.
    spearheads: {
      prowlers: {
        name: "Sunblooded Prowlers",
        widget: "hidden",
        arrive: 3, // first battle round the hidden units can be set up
        hidden: ["Hunters of Huanchi 1", "Hunters of Huanchi 2", "Spawn of Chotec"],
        ambush: { name: "Hidden Hunters: Chameleon Ambush", timing: "Your movement phase, from battle round 3", effect: "Your 2 Hunters of Huanchi units and the Spawn of Chotec aren't set up in the deployment phase. From battle round 3, each can be set up anywhere more than 6\" from all enemy units." },
        traits: [
          { id: "t-vengeance", kind: "turn", name: "Vengeance of Azyr", source: "Battle trait", timing: "End of any turn", effect: "Roll a dice for each enemy unit in combat with a friendly SAURUS unit. On a 4+, inflict 1 mortal damage on it.", updates: [{ page: 18 }] }
        ],
        regiment: [
          { id: "sh-aegis", kind: "turn", name: "Scaled Aegis", source: "Regiment ability", timing: "Your hero phase", effect: "Pick a friendly SAURUS unit and roll a dice. On a 3+, it has WARD (6+) until the start of your next turn.", updates: [{ page: 18 }] },
          { id: "sh-huanchi", kind: "turn", name: "Followers of Huanchi", source: "Regiment ability", timing: "Your shooting phase", effect: "Pick a friendly SKINK unit and roll a dice. On a 3+, its ranged weapons have Crit (Auto-wound) for the rest of the turn, Companion weapons included.", updates: [{ page: 18 }] }
        ],
        enhancements: [
          { id: "e-commander", kind: "turn", name: "Instinctive Commander", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of your general and not in combat, and roll a dice. On a 3+, it can use Normal Move as if it were your movement phase." },
          { id: "e-venomites", kind: "turn", name: "Venomite Swarm", source: "Enhancement", timing: "Any combat phase", effect: "If your general's Venomites token is on the battlefield, pick an enemy unit in combat with your general and roll a D3. On a 1, remove the token. On a 2+, inflict that much mortal damage on the enemy unit." },
          { id: "e-mauling", kind: "turn", name: "Savage Mauling", source: "Enhancement", timing: "Any combat phase", effect: "Pick an enemy unit in combat with your general. No ward rolls can be made for it for the rest of the turn." },
          { id: "e-blessed", kind: "other", name: "Blessed by the Old Ones", source: "Enhancement", timing: "End of any turn", whenDead: "Use this at the end of the turn.", effect: "If your general has been destroyed, you must roll a dice. On a 2+, you can set up a replacement unit of 1 Sunblood anywhere more than 6\" from all enemy units." }
        ]
      },
      starscale: {
        name: "Starscale Warhost",
        traits: [
          { id: "t-beast", kind: "turn", name: "Beast of the Dark Jungles", source: "Battle trait", timing: "Any combat phase", effect: "If your general is in combat, pick 1. Gargantuan Jaws: pick an enemy unit in combat with your general and roll a dice. If it beats that unit's Health, 1 model in it is slain. Roar: pick an enemy unit in combat with your general and subtract D6 from its control score this turn." }
        ],
        regiment: [
          { id: "sh-predatory", kind: "turn", name: "Predatory Fighters", source: "Regiment ability", timing: "End of any turn", effect: "Roll a dice for each enemy unit in combat with any friendly units. On a 3+, inflict 1 mortal damage on it." },
          { id: "sh-guardians", kind: "passive", name: "Temple-city Guardians", source: "Regiment ability", timing: "Passive", effect: "Friendly units have WARD (6+) while wholly within friendly territory." }
        ],
        enhancements: [
          { id: "e-gaze", kind: "turn", name: "Sotek's Gaze", source: "Enhancement", timing: "End of any turn", effect: "Roll a dice and add it to your general's control score this turn." },
          { id: "e-blade", kind: "passive", name: "Blade of Realities", source: "Enhancement", timing: "Passive", effect: "Your general's Relic Celestite Weapon has +1 Rend." },
          { id: "e-strategist", kind: "battle", name: "Ancient Strategist", source: "Enhancement", timing: "Enemy movement phase", effect: "Pick a friendly unit, other than your general, wholly within 12\" of them. It can use Normal Move as if it were your movement phase." },
          { id: "e-chotec", kind: "passive", name: "The Wrath of Chotec", source: "Enhancement", timing: "Passive", effect: "Your general's Sunbolt Gauntlet has 6 Attacks instead of D6." }
        ]
      },
      claws: {
        name: "Claws of Tepok",
        widget: "toads",
        dispersed: { name: "Dispersed Formations", timing: "Passive", effect: "Friendly Terradon Riders and Ripperdactyl Riders units have a coherency range of 2\"." },
        toad: { name: "Blot Toad", timing: "Deployment phase, once per battle", effect: "Place a Blot Toad marker wholly within friendly territory, then another within enemy territory and more than 6\" from all enemy units. They can't go on models or terrain. Models can pass through them but can't end a move on them, and only Harmless Hopping can move them." },
        traits: [
          { id: "t-hopping", kind: "turn", name: "Harmless Hopping", source: "Battle trait", timing: "Any hero phase", effect: "Pick a friendly Blot Toad marker and a point within D6\" of it. Move the marker so that its base touches that point." },
          { id: "t-flocks", kind: "turn", name: "Circling Flocks", source: "Battle trait", timing: "Any hero phase", effect: "Pick a friendly Terradon Riders or Ripperdactyl Riders unit and return D3 slain models to it. Then set it up again wholly within 6\" of a battlefield edge and more than 6\" from all enemy units." }
        ],
        regiment: [
          { id: "sh-stink", kind: "passive", name: "Toad Stink", source: "Regiment ability", timing: "Passive", effect: "Subtract 3 from the control scores of enemy units within 1\" of a friendly Blot Toad marker." },
          { id: "sh-bait", kind: "battle", name: "Toad Bait", source: "Regiment ability", timing: "Reaction: you declared Harmless Hopping", effect: "You can pick a point within 6\" of the marker instead of D6\"." }
        ],
        enhancements: [
          { id: "e-shield", kind: "passive", name: "Shield of Tepok", source: "Enhancement", timing: "Passive", effect: "Shooting attacks that target a friendly unit wholly within 6\" of your general fail on an unmodified hit roll of 1-4." },
          { id: "e-prognostication", kind: "battle", name: "Swift Prognostication", source: "Enhancement", timing: "Deployment phase", effect: "Each friendly INFANTRY unit can use Normal Move as if it were your movement phase." },
          { id: "e-xapati", kind: "turn", name: "Wrath of Xapati", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of your general and make a chanting roll of 2D6. On a 4+, its melee weapons have +1 Damage for the rest of the turn while it is within 6\" of a damaged enemy unit." },
          { id: "e-fury", kind: "turn", name: "Fury of the Flock", source: "Enhancement", timing: "Any combat phase", effect: "Pick a friendly Blot Toad marker within 3\" of your general and remove it. Your general's Astromancer's Staff has 2D6 Attacks for the rest of the turn." }
        ]
      }
    }
  };
})();
