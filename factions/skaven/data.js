// Rules data for Skaven, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const SOA = "Scourge of Aqshy: Skaven";
  const GHB = "General's Handbook 2026-27";
  const VERMINTIDE = "If you don't have a Vermintide on the battlefield, set one up wholly within 13\" of the caster, visible to them and more than 9\" from all enemy units.";
  const VORTEX = "If you don't have a Warp Lightning Vortex on the battlefield, set up its first part within 18\" of the caster and visible to them. Set up the other two parts exactly 7\" from the first and from each other, to form a triangle.";

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Skaven (2024)", covers: "Battle traits, battle formations, heroic traits, artefacts, lores, the Gnawhole, and the Great-Grand Gnawhorde and Thanquol's Mutated Menagerie Armies of Renown", where: "Printed book", for: ["battletome", "gnawhorde", "menagerie"] },
      { name: "Battletome Supplement: Skaven Eshin", covers: "The Kill-Pack battle formation", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: SOA, covers: "The Masterclan Connections, Master of the Swarm and Essence of the Gnaw heroic traits, and the Moulder Mutations", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Skaven", covers: "Envoys of the Deepengnaw and Gathering of the Clans battle formations, and the Ruinous Realm-Gnawers heroic traits", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Spearhead: Skaven – Gnawfeast Clawpack and Warpspark Clawpack", covers: "Gnawfeast Clawpack and Warpspark Clawpack Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["gnawfeast", "warpspark"] },
      { name: "Spearhead: City of Ash", covers: "Crixxit's Kill-Pack Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["crixxit"] }
    ],

    // ---------- Battle traits ----------

    traits: {
      lurking: { name: "The Lurking Vermintide", timing: "Deployment phase", effect: "Pick a friendly SKAVEN unit that hasn't been deployed. It is set up in reserve in the tunnels below." },
      ambush: { name: "Gnawhole Ambush", timing: "Your movement phase", effect: "Set up a friendly SKAVEN unit from the tunnels below wholly within 6\" of a friendly Gnawhole and more than 9\" from all enemy units." },
      splinters: { name: "Splinters of the Vermindoom", timing: "Start of battle round, once per battle round", effect: "If you have fewer than 3 Gnawholes on the battlefield, set one up more than 9\" from all enemy units, more than 3\" from all objectives and more than 1\" from all other terrain features.", updates: [{ page: 70 }] },
      quick: { name: "Too Quick to Hit-hit", timing: "Passive", effect: "Friendly SKAVEN INFANTRY and CAVALRY units suffer no mortal damage from RETREAT abilities." }
    },

    clawsteps: { id: "clawsteps", name: "Always Three Clawsteps Ahead", timing: "Enemy hero phase", effect: "Pick a friendly non-MONSTER SKAVEN unit that isn't in combat and wasn't set up this turn. It can use Normal Move as if it were your movement phase." },

    // ---------- Gnawholes (faction terrain) ----------

    maxGnawholes: 3,
    gnawhole: {
      volatile: { name: "Volatile Ground", timing: "Passive", effect: "Models can pass through a Gnawhole but can't be set up or end a move on it. Each time an enemy unit ends a move that passed through or across one, roll a D3. On a 2+, inflict that much mortal damage on it. Units with FLY are affected too.", updates: [{ page: 71, faq: true }] },
      tunnels: { name: "Tunnels Through Reality", timing: "Your movement phase", effect: "Pick a friendly SKAVEN unit that isn't in combat and is wholly within 6\" of a Gnawhole. Set it up again wholly within 6\" of another friendly Gnawhole and more than 9\" from all enemy units." }
    },
    endless: { id: "endless", name: "The Endless Vermintide", timing: "End of your turn, 1 command point", effect: "Pick a friendly non-HERO SKAVEN INFANTRY unit that has been destroyed. Set up a replacement with half its models (rounding up) wholly within 6\" of a friendly Gnawhole and more than 3\" from all enemy units." },

    // `size` is the unit's models in the Battle Profiles, for the units The
    // Endless Vermintide can bring back: non-HERO SKAVEN INFANTRY. `single`
    // units can't be reinforced.
    units: [
      { name: "Acolyte Globadiers", size: 5 }, { name: "Clanrats", size: 20 }, { name: "Gutter Runners", size: 10 },
      { name: "Night Runners", size: 10 }, { name: "Plague Monks", size: 20 }, { name: "Plaguepack", size: 5, single: true },
      { name: "Rat Ogors", size: 3 }, { name: "Ratling Guns", size: 3 }, { name: "Stormfiends", size: 3 },
      { name: "Stormvermin", size: 10 }, { name: "Warpfire Throwers", size: 3 }, { name: "Warplock Jezzails", size: 3 },
      { name: "Warpvolt Scourgers", size: 3 },
      { name: "Brood Terror" }, { name: "Doom-Flayers" }, { name: "Doomwheel" }, { name: "Hell Pit Abomination" }, { name: "Plagueclaw" },
      { name: "Ratling Warpblaster" }, { name: "Warp-Grinder" }, { name: "Warp Lightning Cannon" },
      { name: "HERO" }, { name: "Another unit" }
    ],

    // ---------- Battle formations ----------

    // `table` is a dice roll for each target, in faction.js. Its effects last
    // for the turn, or with `long` until the start of your next turn.
    // `watch` is an enemy or friend whose death changes the rule.
    formations: [
      { id: "virulent", name: "Virulent Procession", perTurn: true, ability: { id: "f-earth", name: "Corrupted Earth", source: "Virulent Procession", timing: "End of any turn", effect: "Pick up to 3 friendly PESTILENS units that are in combat. Each makes a pile-in move. Then pick an enemy unit in combat with it and roll a D3. On a 2+, inflict that much mortal damage on the enemy unit." } },
      { id: "fleshmeld", name: "Fleshmeld Menagerie", perTurn: true, ability: { id: "f-prized", name: "Prized Creations", source: "Fleshmeld Menagerie", timing: "Your hero phase", effect: "Pick up to 3 friendly non-HERO MOULDER units and roll a dice for each. 1-2: it suffers D3 mortal damage. 3-4: +1 Attacks for its melee weapons until the start of your next turn. 5-6: the same, and it has WARD (5+) until the start of your next turn." },
        table: { long: true, rows: [
          { from: 5, name: "Blinded by Frenzy", effect: "+1 Attacks for melee weapons and WARD (5+)" },
          { from: 3, name: "Rabid Infusion", effect: "+1 Attacks for melee weapons" },
          { from: 1, name: "Self-destructive Fury", effect: "D3 mortal damage to the unit" }
        ] } },
      { id: "clawhorde", name: "Claw-horde", perTurn: true, ability: { id: "f-clawpicked", name: "Claw-picked", source: "Claw-horde", timing: "Your combat phase", effect: "Pick up to 3 friendly VERMINUS units that charged this turn. Their melee weapons have +1 Rend for the rest of the turn." } },
      { id: "warpcog", name: "Warpcog Convocation", perTurn: true, ability: { id: "f-prototypes", name: "Skryre Prototypes", source: "Warpcog Convocation", timing: "Your shooting phase", effect: "Pick up to 3 friendly SKRYRE units and roll a dice for each. 1: it suffers D3 mortal damage. 2-5: add 1 to wound rolls for its shooting attacks this turn. 6: the same, and its ranged weapons have +1 Rend this turn." },
        table: { rows: [
          { from: 6, name: "More-more Power!", effect: "+1 to wound rolls for shooting attacks and +1 Rend for ranged weapons" },
          { from: 2, name: "More Power!", effect: "+1 to wound rolls for shooting attacks" },
          { from: 1, name: "Kaboom!", effect: "D3 mortal damage to the unit" }
        ] } },
      { id: "killpack", name: "Kill-Pack", ability: { id: "f-killkill", name: "Kill-kill! Scurry-flee!", source: "Kill-Pack", timing: "Deployment phase", effect: "Pick an enemy HERO. For the rest of the battle, once it has been destroyed, friendly ESHIN units have +2\" Move." },
        watch: { target: "Enemy HERO you picked", before: "No bonus until it is destroyed.", after: "Friendly ESHIN units have +2\" Move." } },
      { id: "envoys", name: "Envoys of the Deepengnaw", ability: { id: "f-will", name: "Will of the Horned Rat", source: "Envoys of the Deepengnaw (Scourge of Ghyran, not current)", timing: "Passive", effect: "While a friendly SKAVEN DAEMON is within the combat range of a friendly non-HERO SKAVEN INFANTRY unit, it has WARD (4+). For each successful ward roll, allocate 1 mortal damage to a friendly non-HERO SKAVEN INFANTRY unit within its combat range once its own damage is resolved, with no ward rolls." } },
      { id: "gathering", name: "Gathering of the Clans", perTurn: true, ability: { id: "f-allies", name: "Backstabbing Allies", source: "Gathering of the Clans (Scourge of Ghyran, not current)", timing: "Reaction: you declared Redeploy for a friendly SKAVEN unit", effect: "Pick up to 2 other friendly VERMINUS, SKRYRE, MOULDER, PESTILENS or ESHIN units that aren't in combat and are wholly within 13\" of that unit. After it has redeployed, each can use Redeploy for no command points." } }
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
          { id: "scurry", kind: "turn", name: "Scurry Away", source: "Heroic trait", timing: "Any combat phase", effect: "If this HERO is in combat, roll a dice. On a 3+, they can use Retreat as if it were your movement phase." },
          { id: "tempered", name: "Short-tempered", source: "Heroic trait", timing: "Passive", effect: "Add 1 to run rolls and charge rolls for friendly SKAVEN units while they are wholly within 13\" of this HERO." },
          { id: "manipulator", name: "Skilled Manipulator", source: "Heroic trait", timing: "Passive", effect: "While this HERO is within the combat range of a friendly non-HERO SKAVEN INFANTRY unit, they have WARD (4+). For each successful ward roll, allocate 1 damage point to a friendly non-HERO SKAVEN INFANTRY unit within their combat range once their own damage is resolved, with no ward rolls." },
          { id: "foulhide", kind: "turn", name: "Foulhide", source: "Artefact", timing: "End of any turn", effect: "Heal D3 on the bearer." },
          { id: "charm", kind: "turn", name: "Warpstone Charm", source: "Artefact", timing: "Any combat phase", effect: "Pick an enemy unit in combat with the bearer and roll a dice. On a 3+, subtract 1 from its save rolls for the rest of the turn." },
          { id: "skavenbrew", kind: "battle", name: "Skavenbrew", source: "Artefact", timing: "Any combat phase", effect: "Pick a friendly non-HERO SKAVEN INFANTRY unit wholly within 13\" of the bearer. Inflict D3 mortal damage on it. Then its melee weapons have +1 Attacks for the rest of the turn." }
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
        hint: { "Heroic trait": "HEROES only.", "Moulder Mutation": "For non-HERO, non-WAR MACHINE SKAVEN units." },
        items: [
          { id: "soa-connections", name: "Masterclan Connections", source: "Heroic trait (Scourge of Aqshy)", timing: "Reaction: you declared a SPELL or UNBIND ability", effect: "Use this for a visible SKAVEN unit wholly within 13\" of this HERO. Add D3 to that casting roll or unbinding roll." },
          { id: "soa-swarm", name: "Master of the Swarm", source: "Heroic trait (Scourge of Aqshy)", timing: "Passive", effect: "Each time an ability returns any slain models to a friendly SKAVEN unit wholly within 13\" of this HERO, you can return 1 more to it afterwards." },
          { id: "soa-essence", kind: "turn", name: "Essence of the Gnaw", source: "Heroic trait (Scourge of Aqshy)", timing: "Any combat phase", effect: "Pick another visible friendly SKAVEN unit wholly within 13\" of this HERO and in combat. For the rest of the turn, this HERO has STRIKE-FIRST and that unit has STRIKE-LAST.", updates: [{ page: 32 }] },
          { id: "soa-brains", kind: "turn", name: "Transplanted Brains", source: "Moulder Mutation (Scourge of Aqshy)", timing: "Any hero phase", effect: "Pick a brain for the rest of the turn. Warpstone Addict's Brain: add 1 to hit rolls for this unit's combat attacks, but its control score can't be higher than 1. Warlock Whelp's Brain: add 10 to its control score." },
          { id: "soa-accelerators", name: "Anabolic Accelerators", source: "Moulder Mutation (Scourge of Aqshy)", timing: "Your charge phase", effect: "If this unit was set up this turn, roll 1 more dice for its charge rolls (to a maximum of 3), then remove 1 dice of your choice." },
          { id: "soa-protrusions", name: "Serrated Bone Protrusions", source: "Moulder Mutation (Scourge of Aqshy)", timing: "Passive", effect: "Each unmodified hit roll of 1 for an enemy combat attack that targets this unit inflicts 1 mortal damage on the attacking unit after it has fought." }
        ]
      },
      {
        name: "Scourge of Ghyran",
        hint: "HEROES only.",
        items: [
          { id: "sog-underling", name: "Devious Underling", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Deployment phase", effect: "Pick another friendly SKAVEN HERO on the battlefield with at least as much Health as this one. Until they are slain, friendly SKAVEN INFANTRY units have WARD (6+) while wholly within 13\" of this HERO. Once they are slain, add 2 to charge rolls for those units instead.",
            watch: { target: "Friendly HERO you picked", before: "SKAVEN INFANTRY units wholly within 13\" of the Devious Underling have WARD (6+).", after: "Add 2 to charge rolls for SKAVEN INFANTRY units wholly within 13\" of the Devious Underling." } },
          { id: "sog-fleshmeddler", kind: "turn", name: "Fleshmeddler", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "Pick a friendly MOULDER unit wholly within 13\" of this HERO, and one of its melee weapons. That weapon has +1 Rend for the rest of the turn." },
          { id: "sog-tinkerer", name: "Pit Tinkerer", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Passive", effect: "You can re-roll the dice for the random Move of friendly SKRYRE WAR MACHINES while they are wholly within 13\" of this HERO. Rolling Doom and Whirling Doom inflict 1 more mortal damage, if they inflict any, when used by a friendly SKRYRE WAR MACHINE wholly within 18\" of this HERO." }
        ]
      }
    ],

    // ---------- Lores ----------

    lores: [
      {
        name: "Lore of Ruin",
        items: [
          { id: "l-skitterleap", name: "Skitterleap", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly SKAVEN HERO wholly within 13\" of the caster. Set them up again more than 9\" from all enemy units." },
          { id: "l-wither", name: "Wither", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Inflict D3 mortal damage on a visible enemy unit within 13\" of the caster." },
          { id: "l-warpgale", name: "Warpgale", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. It has STRIKE-LAST for the rest of the turn." }
        ]
      },
      {
        name: "Noxious Prayers",
        items: [
          { id: "l-filthcrust", name: "Filth-crust", source: "Prayer · chanting value 4, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly SKAVEN INFANTRY unit wholly within 13\" of the chanter. Until the start of your next turn, add 1 to wound rolls for its combat attacks. On an 8+, its melee weapons also have Crit (Mortal).", updates: [{ page: 71, faq: true }] },
          { id: "l-bile", name: "Bile-torrent", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible enemy unit within 13\" of the chanter and roll a dice for each model in it. Each 5+ inflicts 1 mortal damage on it. If the chanting roll was 8+, each 4+ does instead." },
          { id: "l-rabid", name: "Rabid-tough", source: "Prayer · chanting value 5", timing: "Your hero phase", effect: "Pick a visible friendly SKAVEN INFANTRY unit wholly within 13\" of the chanter. Until the start of your next turn, subtract 1 from wound rolls for attacks that target it. On an 8+, also add 1 to its save rolls." }
        ]
      },
      {
        name: "Manifestations of Doom",
        items: [
          { id: "l-vortex", name: "Summon Warp Lightning Vortex", source: "Spell · casting value 7, summon", timing: "Your hero phase", effect: VORTEX },
          { id: "l-vermintide", name: "Summon Vermintide", source: "Spell · casting value 7, summon", timing: "Your hero phase", effect: VERMINTIDE },
          { id: "l-bell", name: "Summon Bell of Doom", source: "Spell · casting value 7, summon", timing: "Your hero phase", effect: "If you don't have a Bell of Doom on the battlefield, set one up wholly within 13\" of the caster, visible to them and more than 9\" from all enemy units." }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `widget` is a panel in
    // faction.js. `throe` marks the WARPSHATTER THROES abilities, and
    // `rampage` the RAMPAGE abilities.
    armies: [
      {
        id: "gnawhorde",
        name: "The Great-Grand Gnawhorde",
        short: "Gnawhorde",
        requirement: "Vizzik Skour, and non-UNIQUE MASTERCLAN, VERMINUS, SKRYRE and MOULDER units. No Regiments of Renown or faction terrain.",
        widget: "throes",
        abilities: [
          { id: "volley", throe: true, name: "Unstoppable Warp-volley", kind: "other", timing: "Any shooting phase", effect: "Pick up to 3 friendly GNAWHORDE units. For the rest of the turn, their ranged weapons have +3\" Range, but they can't use commands." },
          { id: "momentum", throe: true, name: "Frenzied Momentum", kind: "other", timing: "Your movement phase", effect: "Pick up to 3 friendly GNAWHORDE units. For the rest of the turn, add 2 to their run rolls and charge rolls, and subtract 1 from their control scores." },
          { id: "abandon", throe: true, name: "Reckless Abandon", kind: "other", timing: "Any combat phase", effect: "Pick up to 3 friendly GNAWHORDE units. For the rest of the turn, their melee weapons have +1 Attacks, but add 1 to hit rolls for combat attacks that target them." },
          { id: "disciples", name: "Disciples of Vizzik", kind: "passive", timing: "Passive", effect: "While Vizzik Skour is within the combat range of another friendly GNAWHORDE unit, he has WARD (4+). For each successful ward roll, allocate 1 damage point to a friendly GNAWHORDE unit within his combat range once his own damage is resolved." },
          { id: "frenzy", name: "Deafening Frenzy", kind: "other", source: "Spell, casting value 8, unlimited", timing: "Your hero phase", effect: "The casting roll can't be modified. Pick a visible friendly GNAWHORDE INFANTRY unit wholly within 13\" of the caster. Until the start of your next turn, it has STRIKE-FIRST but can't use commands." },
          { id: "ritual", name: "Reverberating Ritual", kind: "other", source: "Prayer, chanting value 7, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly GNAWHORDE INFANTRY unit wholly within 13\" of the chanter. Until the start of your next turn, it can move an extra 3\" when it piles in. On an 8+, also add 1 to its control score." },
          { id: "vermintide", name: "Summon Vermintide", kind: "other", source: "Spell, casting value 7, summon", timing: "Your hero phase", effect: VERMINTIDE },
          { id: "harbinger", name: "Harbinger of the Great Ascendancy", kind: "battle", optional: true, source: "Heroic trait", timing: "Start of any turn", effect: "If this HERO isn't in combat, you can use 2 different WARPSHATTER THROES abilities this turn instead of 1." },
          { id: "icon", name: "Icon of Great-total Supremacy", kind: "battle", optional: true, source: "Artefact", timing: "Your hero phase", effect: "Return up to D3 slain models to each friendly GNAWHORDE INFANTRY unit with a Health characteristic of 3 or less." }
        ]
      },
      {
        id: "menagerie",
        name: "Thanquol's Mutated Menagerie",
        short: "Mutated Menagerie",
        requirement: "Thanquol on Boneripper, Master Moulders, Hell Pit Abominations, Brood Terrors, Rat Ogors and Stormfiends. No Regiments of Renown or faction terrain.",
        widget: "beasts",
        abilities: [
          { id: "mutation", name: "More-more Mutation!", kind: "other", timing: "Your hero phase, once per turn", effect: "Pick a friendly non-HERO MUTATED MENAGERIE unit that hasn't been picked for this yet this battle. For the rest of the battle, it has +2 Health, +2\" Move, +1 Attacks for its melee weapons and WARD (5+). At the end of each turn, allocate D3+2 damage points to it." },
          { id: "swarms", rampage: "Swarms", name: "Spiteful Swarms", kind: "other", timing: "Any combat phase, once per turn", effect: "Pick a friendly non-HERO MONSTER that hasn't used a RAMPAGE ability this turn. It has STRIKE-FIRST for the rest of the turn, then is destroyed at the end of it. When it would be destroyed, roll a dice for each enemy unit within 6\" of it. On a 3+, that unit's melee weapons have -1 Attacks for the rest of the battle.", updates: [{ page: 70 }] },
          { id: "demise", rampage: "Demise", name: "Rampaging Demise", kind: "other", timing: "Any combat phase, once per turn", effect: "Pick a friendly non-HERO MONSTER that hasn't used a RAMPAGE ability this turn. It has STRIKE-FIRST for the rest of the turn, then is destroyed at the end of it. When it would be destroyed, roll a D3 for each enemy unit within 6\" of it. On a 2+, inflict that much mortal damage on that unit. A Hell Pit Abomination can still survive this with Too Horrible to Die.", updates: [{ page: 70 }, { page: 71, faq: true }] },
          { id: "entourage", name: "Monstrous Entourage", kind: "passive", timing: "Passive", effect: "The Companion weapon ability has no effect on MUTATED MENAGERIE units. While Thanquol is within the combat range of another friendly MUTATED MENAGERIE unit, he has WARD (4+). For each successful ward roll, allocate 1 damage point to a friendly MUTATED MENAGERIE unit within his combat range once his own damage is resolved.", updates: [{ page: 70 }] },
          { id: "untapped", name: "Untapped Mutation", kind: "other", source: "Spell, casting value 5, unlimited", timing: "Your hero phase", effect: "Pick up to 3 visible friendly units wholly within 13\" of the caster that are affected by More-more Mutation! For each damage point that ability allocates to one at the end of this turn, add 1 to that unit's control score until the start of your next turn." },
          { id: "vortex", name: "Summon Warp Lightning Vortex", kind: "other", source: "Spell, casting value 7, summon", timing: "Your hero phase", effect: VORTEX },
          { id: "pack", name: "Pack Tactics", kind: "battle", optional: true, source: "Heroic trait", timing: "Any combat phase", effect: "Pick up to 2 friendly non-HERO MUTATED MENAGERIE MONSTERS wholly within 13\" of this HERO. Each can use All-out Attack or All-out Defence this phase, even if a friendly unit has already used that command this phase." },
          { id: "innards", name: "Warpstone Innards", kind: "battle", optional: true, source: "Artefact", timing: "Your hero phase", whenDead: "The effect on the beast lasts for the rest of the battle.", effect: "Pick a friendly non-HERO MUTATED MENAGERIE MONSTER wholly within 13\" of the bearer. Its melee weapons have +1 Attacks for the rest of the battle, but at the end of each turn, allocate D3 damage points to it." }
        ]
      }
    ],

    // Non-HERO units in Thanquol's Mutated Menagerie.
    beasts: [
      { name: "Hell Pit Abomination", monster: true }, { name: "Brood Terror", monster: true }, { name: "Rat Ogors" }, { name: "Stormfiends" }
    ],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds. `widget` is a panel in
    // faction.js.
    spearheads: {
      gnawfeast: {
        name: "Gnawfeast Clawpack",
        widget: "tunnels",
        traits: [],
        lurking: { name: "The Lurking Vermintide", timing: "Deployment phase, once per battle", effect: "Set up a friendly unit in reserve in the tunnels below. It is destroyed if it hasn't used Gnawhole Ambush by the end of the third battle round." },
        ambush: { name: "Gnawhole Ambush", timing: "Your movement phase", effect: "Set up the unit in the tunnels below wholly within 6\" of a corner of the battlefield and more than 9\" from all enemy units." },
        lastRound: 3,
        units: ["Clawlord on Gnaw-beast", "Grey Seer", "Warlock Engineer", "Clanrats", "Rat Ogors"],
        regiment: [
          { id: "sh-bullets", kind: "battle", name: "Warpstone-laced Bullets", source: "Regiment ability", timing: "Your shooting phase", effect: "Pick a ranged weapon a friendly unit is armed with. It has Crit (Mortal) this phase." },
          { id: "sh-quick", kind: "passive", name: "Too Quick to Hit-hit", source: "Regiment ability", timing: "Passive", effect: "Friendly units suffer no mortal damage when they use RETREAT abilities." }
        ],
        enhancements: [
          { id: "e-horde", kind: "passive", name: "Lead the Seething Horde", source: "Enhancement", timing: "Reaction: you declared Call for Reinforcements", effect: "You can set up the replacement unit wholly within 13\" of your general and not in combat, instead of following the usual set-up instructions." },
          { id: "e-charm", kind: "passive", name: "Warpstone Charm", source: "Enhancement", timing: "Passive", effect: "Subtract 1 from save rolls for enemy units in combat with your general." },
          { id: "e-skryre", kind: "passive", name: "Skryre Connections", source: "Enhancement", timing: "Passive", effect: "Your general's Ratling Pistol has 2D6 Attacks instead of D6." },
          { id: "e-cloak", kind: "passive", name: "Cloak of Stitched Victories", source: "Enhancement", timing: "Passive", effect: "Your general has WARD (5+)." }
        ]
      },
      warpspark: {
        name: "Warpspark Clawpack",
        traits: [
          { id: "t-clawsteps", kind: "turn", name: "Always Three Clawsteps Ahead", source: "Battle trait", timing: "Enemy movement phase", effect: "Pick a friendly unit that isn't in combat. It can use Normal Move as if it were your movement phase." }
        ],
        regiment: [
          { id: "sh-armour", kind: "battle", name: "Warpstone-laced Armour", source: "Regiment ability", timing: "Reaction: opponent declared an ATTACK ability that targets your Stormfiends", effect: "Your Stormfiends have WARD (5+) for the rest of the turn.", updates: [{ page: 16 }] },
          { id: "sh-endless", kind: "passive", name: "Endless Swarm of Rats", source: "Regiment ability", timing: "Passive", effect: "When a friendly Clanrats unit uses Seething Swarm, you can return D6 slain models to it instead of D3." }
        ],
        enhancements: [
          { id: "e-manipulator", kind: "passive", name: "Skilled Manipulator", source: "Enhancement", timing: "Passive", effect: "Your general has WARD (4+) while within 1\" of any friendly Clanrats unit." },
          { id: "e-cage", kind: "battle", name: "Cage of Warp Lightning", source: "Enhancement", timing: "Any combat phase", effect: "Pick a visible enemy unit within 6\" of your general and roll a dice. On a 2+, it has STRIKE-LAST this phase. On a 1, inflict 1 mortal damage on your general." },
          { id: "e-skitterleap", kind: "turn", name: "Skitterleap", source: "Enhancement", timing: "Your hero phase", effect: "Make a 2D6 casting roll. On a 6+, set up your general again more than 6\" from all enemy units. They can't use MOVE abilities in the next movement phase." },
          { id: "e-scurry", kind: "turn", name: "Scurry Away", source: "Enhancement", timing: "Any combat phase", effect: "Roll a dice. On a 3+, your general can use Retreat as if it were your movement phase, and suffers no mortal damage from it." }
        ]
      },
      crixxit: {
        name: "Crixxit's Kill-Pack",
        widget: "bombrats",
        traits: [
          { id: "t-cloaked", kind: "turn", name: "Cloaked in Shadow", source: "Battle trait", timing: "Any combat phase", effect: "Pick a friendly HERO, and a different friendly unit with 2 or more models. Make a shadow-travel roll of a D6. On a 3+, set up the HERO again wholly within 6\" of that unit. They can be set up in combat with enemy units that are already in combat." }
        ],
        bombRats: { id: "bombrats", name: "Bomb Rats", source: "Gutter Runners", timing: "Your charge phase", effect: "Pick a Gutter Runners unit that has its Bomb Rat, and an enemy unit within 9\" of it. Roll a dice. On a 3+, inflict 1 mortal damage on the enemy unit. On a 1-2, the Gutter Runners lose their Bomb Rat." },
        regiment: [
          { id: "sh-shade", kind: "battle", name: "Way of the Skittering Shade", source: "Regiment ability", timing: "Your movement phase", effect: "Pick a friendly unit wholly within 6\" of a battlefield edge. Set it up again wholly within 3\" of a battlefield edge and more than 6\" from all enemy units." },
          { id: "sh-claw", kind: "battle", name: "Way of the Fiendish Claw", source: "Regiment ability", timing: "Any combat phase", effect: "Pick a friendly HERO. They have STRIKE-FIRST for the rest of the turn." }
        ],
        enhancements: [
          { id: "e-acrobatics", kind: "passive", name: "Murderous Acrobatics", source: "Enhancement", timing: "Passive", effect: "Your general can pass through enemy models when they charge." },
          { id: "e-shadow", kind: "passive", name: "Just Another Shadow", source: "Enhancement", timing: "Passive", effect: "Your general has WARD (4+) while wholly within the combat range of a friendly unit with 3 or more models." },
          { id: "e-master", kind: "passive", name: "Master of Shadows", source: "Enhancement", timing: "Passive", effect: "Add 1 to the shadow-travel roll when your general uses Cloaked in Shadow." },
          { id: "e-screech", kind: "turn", name: "Death Screech", source: "Enhancement", timing: "Any combat phase", effect: "Pick an enemy unit within 6\" of your general and roll a dice. On a 3+, subtract 1 from hit rolls for its attacks for the rest of the turn." }
        ]
      }
    }
  };
})();
