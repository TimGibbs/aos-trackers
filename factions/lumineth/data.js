// Rules data for Lumineth Realm-lords, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
window.FACTION_DATA = {
  // Rules Updates document the `updates` notes below were checked against.
  rulesUpdates: "November 2026",

  sources: [
    { name: "Battletome: Lumineth Realm-lords (2026)", covers: "Depict Rune, battle formations, heroic traits, artefacts, the Lore of Hysh, Lore of the Awakened Realms and Manifestations of Hysh, and the Aelementiri Conclave and Vanari Paragons Armies of Renown", where: "Printed book", for: ["battletome", "conclave", "paragons"] },
    { name: "Scourge of Aqshy: Lumineth Realm-lords", covers: "Scholar of the Sigils, Peerless Swordsman and Dispassionate Soul heroic traits, and the Flawless Manoeuvres", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
    { name: "Scourge of Ghyran: Lumineth Realm-lords", covers: "Aspects of Enlightenment heroic traits and the Lore of Prismatic Resonance", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
    { name: "General's Handbook 2026-27", covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
    { name: "Spearhead: Hurakan Vanguard", covers: "Hurakan Vanguard Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["hurakan"] },
    { name: "Spearhead: Fire and Jade", covers: "Glittering Phalanx Spearhead rules", where: "Printed book, changed by the Rules Updates", for: ["phalanx"] }
  ],

  // Depict Rune (battletome). `targets` runes pick up to 2 units for each
  // instance of the rune on the scripture. Each `enhanced` effect is on while
  // the rune named in `with` is on the scripture too.
  runesHint: "Once per battle round, at the start of the battle round, depict 1 rune. Its effect lasts for the battle round, and the rune stays on your scripture to strengthen later ones.",
  runes: [
    {
      id: "varinor", name: "Varinor", of: "Strength", targets: true, updates: [{ page: 56, faq: true }],
      effect: "Add 1 to run and charge rolls for each target, however many times the rune is depicted.",
      enhanced: [
        { with: "ydriliqi", effect: "Add 1 to wound rolls for the targets' combat attacks." },
        { with: "oreali", effect: "The targets can SHOOT and/or CHARGE even if they used a RETREAT ability this turn." }
      ]
    },
    {
      id: "alaithi", name: "Alaithi", of: "the Mountain", targets: true,
      effect: "Each target has WARD (5+).",
      enhanced: [
        { with: "varinor", effect: "The targets' melee weapons have Anti-charge (+1 Rend)." },
        { with: "ydriliqi", effect: "Subtract 1 from wound rolls for attacks made by enemy units in combat with any of the targets." }
      ]
    },
    {
      id: "ydriliqi", name: "Ydriliqi", of: "the River", targets: true,
      effect: "Subtract 2 from charge rolls for enemy units within 12\" of any of the targets.",
      enhanced: [
        { with: "alaithi", effect: "Ignore negative modifiers to hit and wound rolls for the targets' attacks." },
        { with: "oreali", effect: "Each target can immediately move up to 3\". It can pass through enemy combat ranges and end in combat." }
      ]
    },
    {
      id: "oreali", name: "Oreali", of: "the Wind", targets: true,
      effect: "Subtract 1 from hit rolls for attacks made by enemy units in combat with any of the targets.",
      enhanced: [
        { with: "varinor", effect: "Add 4\" to each target's Move." },
        { with: "alaithi", effect: "Add 5 to each target's control score." }
      ]
    },
    {
      id: "thalari", name: "Thalari", of: "the Zenith",
      effect: "Add 2 to casting rolls for friendly LUMINETH REALM-LORDS units.",
      enhanced: [
        { unique: 4, effect: "Add 4\" to the Move of friendly LUMINETH REALM-LORDS units, and their attacks score critical hits on unmodified hit rolls of 5+." }
      ]
    }
  ],

  // Battle formations. `perTurn` ones join the once-per-turn list.
  formations: [
    { id: "duality", name: "Warhost of Duality", ability: { id: "f-duality", name: "Strike as One", source: "Warhost of Duality", timing: "Passive", effect: "When players are alternating FIGHT abilities and it is your turn to pick, you can pick 2 friendly LUMINETH REALM-LORDS units instead of 1. The second fights immediately after the first. If any other unit has STRIKE-FIRST, the second unit you pick needs it too.", updates: [{ page: 56, faq: true }] } },
    { id: "haixiah", name: "Pilgrims of Haixiah", ability: { id: "f-haixiah", name: "Trick of the Light", source: "Pilgrims of Haixiah", timing: "Passive", effect: "Friendly LUMINETH REALM-LORDS units can use the Power Through command even if they haven't charged this turn." } },
    { id: "guardians", name: "Aelementor Guardians", perTurn: true, ability: { id: "f-guardians", name: "Ancient Spirits", source: "Aelementor Guardians", timing: "Any hero phase", effect: "Pick a friendly LUMINETH REALM-LORDS MONSTER. For the rest of the turn, ignore the first damage point allocated in each phase to each visible friendly LUMINETH REALM-LORDS unit wholly within 12\" of it." } },
    { id: "scinari", name: "Scinari Council", ability: { id: "f-scinari", name: "Arcane Focus", source: "Scinari Council", timing: "Passive", effect: "Spells from the Lore of Hysh and the Lore of the Awakened Realms are UNLIMITED for friendly LUMINETH REALM-LORDS WIZARDS, but the same unit can't be the target of the same spell twice in a turn." } }
  ],

  // Options ticked under Your army. Ticked ones show as cards, and those with
  // kind "battle" also join the once-per-battle list.
  options: [
    {
      name: "Heroic traits and artefacts",
      hint: "From the battletome and the General's Handbook. HEROES only.",
      items: [
        { id: "tactician", name: "Masterful Tactician", source: "Heroic trait", timing: "Reaction: you declared Redeploy for a visible friendly LUMINETH REALM-LORDS unit wholly within 12\" of this HERO", effect: "If you roll 1–3 for the distance, you can use 4 instead." },
        // Adds a target to Depict Rune: see faction.js.
        { id: "acolyte", name: "Acolyte of the Runes", source: "Heroic trait", timing: "Start of battle round", effect: "Pick a friendly LUMINETH REALM-LORDS HERO wholly within 12\" of this HERO. It can be an additional target the next time you use Depict Rune." },
        { id: "commander", name: "Flawless Commander", source: "Heroic trait", timing: "Deployment phase", effect: "Pick up to 3 visible friendly LUMINETH REALM-LORDS INFANTRY units wholly within 18\" of this HERO. Each can make a Normal Move as if it were your movement phase." },
        { id: "phoenix", kind: "battle", name: "Phoenix Stone", source: "Artefact", timing: "Passive, the first time the bearer would be destroyed", effect: "Roll a dice. On a 3+, the bearer isn't destroyed and any remaining damage has no effect. Then Heal (D3) the bearer." },
        { id: "wand", name: "Silver Wand", source: "Artefact", timing: "Passive", effect: "WIZARD: add 1 to the bearer's casting rolls. Otherwise, the bearer can use Unbind as if it had WIZARD (1)." },
        { id: "waystone", name: "Waystone", source: "Artefact", timing: "Your movement phase", effect: "Remove the bearer from the battlefield and set it up again wholly within friendly territory and more than 9\" from all enemy units." },
        { id: "magmamap", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: "General's Handbook 2026-27" },
        { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: "General's Handbook 2026-27" },
        { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: "General's Handbook 2026-27" }
      ]
    },
    {
      name: "Scourge of Aqshy",
      hint: "You can take one of these heroic traits instead of a battletome one. Your army can also have one of the Flawless Manoeuvres, on a unit that isn't a HERO or MONSTER.",
      items: [
        // Takes one rune out of Depict Rune: see faction.js.
        { id: "soa-scholar", name: "Scholar of the Sigils", source: "Heroic trait (Scourge of Aqshy)", timing: "Deployment phase", effect: "Pick a rune. This HERO has its effect for the rest of the battle, but you can't depict that rune this battle." },
        { id: "soa-swordsman", name: "Peerless Swordsman", source: "Heroic trait (Scourge of Aqshy)", timing: "Any combat phase", effect: "FIGHT ability. Pick an enemy unit with a starting size of 1 in combat with this HERO, and one of this HERO's melee weapons (not Companion). Roll dice equal to that weapon's Attacks. Each 3+ subtracts 1 from the Attacks of the target's non-Companion melee weapons this turn, and each 5+ also inflicts 1 mortal damage on it." },
        { id: "soa-dispassionate", kind: "battle", name: "Dispassionate Soul", source: "Heroic trait (Scourge of Aqshy)", timing: "End of your turn", effect: "If this HERO is in combat with an enemy HERO, lower your opponent's fury level by the number of unique runes on your battle scripture." },
        { id: "soa-footwork", name: "Perfect Footwork", source: "Flawless Manoeuvre (Scourge of Aqshy)", timing: "Enemy movement phase", effect: "If every model in this unit is contesting the same objective, it can move up to 6\", through enemy combat ranges. It must end with every model contesting one objective, which can be a different one, and can only be in combat with units it was already in combat with. It can't RUN for the rest of the turn.", updates: [{ page: 34, faq: true }] },
        { id: "soa-patient", name: "Patient Strike", source: "Flawless Manoeuvre (Scourge of Aqshy)", timing: "Enemy combat phase", effect: "FIGHT ability. Pick an enemy unit in combat with this unit and roll a dice for each model in this unit that is in combat with it. Each 4+ inflicts 1 mortal damage." },
        { id: "soa-dazzling", name: "Dazzling Phalanx", source: "Flawless Manoeuvre (Scourge of Aqshy)", timing: "Reaction: your opponent declared a CHARGE ability for a visible unit within 9\" of this unit, 1 rage dice", effect: "If your opponent's fury level is lower than yours, theirs goes up by 1 (to a maximum of 7). For the rest of the turn, add 1 to wound rolls for this unit's combat attacks that target the charging unit." }
      ]
    },
    {
      name: "Scourge of Ghyran",
      hint: "Not current: these rules were for the General's Handbook 2025-26 season. You can take one of these heroic traits instead of a battletome one.",
      items: [
        { id: "sog-commander", name: "Flawless Commander (Ghyran)", source: "Heroic trait (Scourge of Ghyran)", timing: "Passive", effect: "Add 2\" to the Move of friendly LUMINETH REALM-LORDS INFANTRY units while they are wholly within 12\" of this HERO." },
        { id: "sog-requisitioner", kind: "battle", name: "Aetherquartz Requisitioner", source: "Heroic trait (Scourge of Ghyran)", timing: "Reaction: you declared a spell for a LUMINETH REALM-LORDS WIZARD within this HERO's combat range", effect: "Add 3 to the casting roll." },
        { id: "sog-perfectionist", name: "Martial Perfectionist", source: "Heroic trait (Scourge of Ghyran)", timing: "Any combat phase", effect: "Pick a visible enemy unit within 12\" of this HERO that is damaged or had models slain this turn. On a 3+, add 1 to wound rolls for friendly LUMINETH REALM-LORDS INFANTRY units' combat attacks that target it this turn." }
      ]
    },
    {
      name: "Warscrolls that change your scripture",
      hint: "Tick these if you have the unit. They add controls to your battle scripture.",
      items: [
        { id: "realmscribe", kind: "battle", name: "Realmscribe", source: "Scinari Calligrave", timing: "Reaction: you declared Depict Rune", effect: "Replace 1 rune already on your battle scripture with Varinor, Ydriliqi, Alaithi or Oreali." },
        { id: "discs", kind: "battle", name: "Discs of the Aelementiri", source: "Archmage Teclis and Celennar", timing: "Start of battle round, not in battle round 1", effect: "Add a rune of your choice to your battle scripture, on top of the one you depict. It has no effect of its own this battle round." }
      ]
    }
  ],

  // The rune picked for Scholar of the Sigils.
  scholar: {
    varinor: "Add 1 to run and charge rolls for this HERO.",
    alaithi: "This HERO has WARD (5+).",
    ydriliqi: "This HERO's melee weapons have Anti-charge (+1 Rend) and its ranged weapons have Shoot in Combat.",
    oreali: "Subtract 1 from hit rolls for combat attacks that target this HERO.",
    thalari: "Add 1 to casting rolls for this HERO."
  },

  // Spell and manifestation lores, shown for reference.
  lores: [
    {
      name: "Lore of Hysh",
      items: [
        { id: "beacon", name: "Beacon of Hysh", source: "Spell · casting value 6 · unlimited", timing: "Your hero phase", effect: "Pick a visible friendly LUMINETH REALM-LORDS unit, not a MONSTER, wholly within 12\" of the caster. Until the start of your next turn, attacks that target it fail on an unmodified hit roll of 1–3." },
        { id: "heat", name: "Overwhelming Heat", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Halve its Move until the start of your next turn, then roll a dice. If the roll equals or beats its Save, inflict D3 mortal damage on it." },
        { id: "refraction", name: "Piercing Refraction", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster and roll a dice for each model in it. Each 5+ inflicts 1 mortal damage." }
      ]
    },
    {
      name: "Lore of the Awakened Realms",
      items: [
        { id: "erosion", name: "Focused Erosion", source: "Spell · casting value 6 · unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Subtract 1 from the Rend of its weapons until the start of your next turn." },
        { id: "push", name: "Elemental Push", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly LUMINETH REALM-LORDS unit wholly within 12\" of the caster that wasn't set up this turn. Subtract 1 from the casting roll if it is in combat. It can move up to 5\", through enemy combat ranges, but can't end in combat." },
        { id: "realmshield", name: "Realmshield", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Until the start of your next turn, friendly LUMINETH REALM-LORDS units have WARD (5+) while they are wholly within 12\" of the caster." }
      ]
    },
    {
      name: "Lore of Prismatic Resonance",
      hint: "Scourge of Ghyran. Not current: it was for the General's Handbook 2025-26 season.",
      items: [
        { id: "beam", name: "Beam of Hysh", source: "Spell · casting value 6 · unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster that this spell hasn't targeted this battle round. The casting value goes up by 1 for each time friendly WIZARDS have already cast it this turn. Inflict D3 mortal damage, plus 1 for each of those earlier casts (to a maximum of 3)." },
        { id: "unseen", name: "Unseen Force", source: "Spell · casting value 6 · unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. It can't RUN until the start of your next turn. If this spell already targeted it this battle round, also subtract 1 from hit rolls for its combat attacks." },
        { id: "beacons", name: "Beacons of Protection", source: "Spell · casting value 6 · unlimited", timing: "Your hero phase", effect: "Until the start of your next turn, ignore the first damage point allocated in each phase to friendly LUMINETH REALM-LORDS units, not MONSTERS, while they are wholly within 9\" of a friendly LUMINETH REALM-LORDS WIZARD. Add 3\" to that range for each extra time the spell is cast this battle round." }
      ]
    },
    {
      name: "Manifestations of Hysh",
      items: [
        { id: "twinstones", name: "Summon Hyshian Twinstones", source: "Manifestation · casting value 6", timing: "Your hero phase", effect: "If you have no Hyshian Twinstones on the battlefield, set them up wholly within 18\" of the caster, visible to them and more than 9\" from all enemy units.", updates: [{ page: 56 }] },
        { id: "petrification", name: "Summon Rune of Petrification", source: "Manifestation · casting value 7", timing: "Your hero phase", effect: "If you have no Rune of Petrification on the battlefield, set one up wholly within 12\" of the caster and visible to them." },
        { id: "sanctum", name: "Summon Sanctum of Amyntok", source: "Manifestation · casting value 7", timing: "Your hero phase", effect: "If you have no Sanctum of Amyntok on the battlefield, set one up wholly within 12\" of the caster and more than 3\" from all enemy units. Its 3 parts must touch to form a ring." }
      ]
    }
  ],

  // Armies of Renown. kind: "passive", "turn", "battle" or "other".
  armies: [
    {
      id: "conclave",
      name: "Aelementiri Conclave",
      short: "Conclave",
      requirement: "ALARITH, HURAKAN and YDRILAN units only. No Regiments of Renown.",
      widget: "library",
      abilities: [
        { id: "world-runes", name: "World Runes", kind: "other", timing: "Deployment phase", effect: "Add runes to your library for your units on the battlefield: 1 Alaithi for each ALARITH unit, 1 Oreali for each HURAKAN unit and 1 Ydriliqi for each YDRILAN unit, to a maximum of 6 of each." },
        { id: "c-depict", name: "Depict Rune", kind: "other", timing: "Once per battle round, start of battle round", effect: "You must use this. Clear your battle scripture, then move any number of runes from your library onto it. They are gone from the library for the rest of the battle. Your warscrolls say what they do." },
        { id: "entreat", name: "Entreat Spirit", kind: "other", timing: "Once per turn, your movement phase", effect: "Needs 3 or more runes in your library. Remove any 3 of them, then set up a replacement for a destroyed friendly MONSTER that isn't UNIQUE, wholly within 6\" of a terrain feature and more than 9\" from all enemy units. Allocate 6 damage points to it, with no ward rolls." },
        { id: "realms", name: "The Realms Fight Back", kind: "turn", timing: "Any combat phase", effect: "Pick a terrain feature and an enemy unit within 6\" of it, then roll a D3 for the rest of the turn. 1: inflict 3 mortal damage on it. 2: subtract 5 from its control score. 3: it has STRIKE-LAST." },
        { id: "vexing", name: "Vexing Spirits", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the caster. It can't use commands for the rest of the turn." },
        { id: "cycle", name: "Cycle Manifestation", kind: "other", source: "Manifestation lore, casting value 6", timing: "Your hero phase", effect: "Pick a Sanctum of Amyntok, Hyshian Twinstones or Rune of Petrification that isn't on the battlefield. Any friendly one of the three already there is banished. Set the new one up within 1\" of the caster and visible to them. A Sanctum of Amyntok goes wholly within 12\" of the caster and more than 3\" from all enemy units instead, with its 3 parts touching in a ring.", updates: [{ page: 56 }] },
        { id: "world-mage", name: "World-mage", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Add 1 to this HERO's casting rolls for each unique rune on your battle scripture." },
        { id: "focus", name: "Aelementor Focus", kind: "other", optional: true, source: "Artefact", timing: "Any hero phase", effect: "Pick a terrain feature. Measure range and visibility for the bearer's next spell from it instead of from the bearer." }
      ]
    },
    {
      id: "paragons",
      name: "Vanari Paragons",
      short: "Paragons",
      requirement: "VANARI units that aren't UNIQUE, plus The Light of Eltharion. No Regiments of Renown.",
      widget: "labours",
      abilities: [
        { id: "valour", name: "Rewards of Valour", kind: "battle", extraPicks: { count: 1, types: ["Artefact"] }, timing: "Deployment phase", effect: "Pick a friendly VANARI HERO that isn't UNIQUE and has no artefact of power. Give it one of the artefacts below: tick it under Your army." },
        // `labour` abilities count towards the Blessing of Tyrion.
        { id: "control", name: "Labour of Control", kind: "battle", labour: "At least 1 different friendly unit within 6\" of each battlefield edge.", timing: "End of any turn", effect: "Needs at least 1 different friendly unit within 6\" of each battlefield edge. For the rest of the battle, add 2\" to the Move of friendly LUMINETH REALM-LORDS units." },
        { id: "might", name: "Labour of Might", kind: "battle", labour: "3 or more enemy units destroyed this battle.", timing: "End of any turn", effect: "Needs 3 or more enemy units destroyed this battle. For the rest of the battle, add 1 to wound rolls for friendly LUMINETH REALM-LORDS units' combat attacks." },
        { id: "precision", name: "Labour of Precision", kind: "battle", labour: "No enemy units with an artefact of power on the battlefield.", timing: "End of any turn", effect: "Needs no enemy units with an artefact of power on the battlefield. For the rest of the battle, add 10 to the control scores of friendly LUMINETH REALM-LORDS units." },
        { id: "tyrion", name: "Blessing of Tyrion", kind: "battle", timing: "End of any turn", effect: "Needs all 3 labours completed. For the rest of the battle, friendly LUMINETH REALM-LORDS units have WARD (5+)." },
        { id: "duellist", name: "Master Duellist", kind: "other", optional: true, source: "Heroic trait", timing: "Any combat phase", effect: "Pick a visible enemy HERO in combat with this HERO. On a 4+, it loses its artefact of power, if it has one, and has STRIKE-LAST for the rest of the turn." },
        { id: "swiftfeather", name: "Swiftfeather Talisman", kind: "other", optional: true, source: "Artefact", timing: "Your movement phase", effect: "Pick a friendly LUMINETH REALM-LORDS unit wholly within 12\" of the bearer. Add 2\" to its Move this turn." },
        { id: "nullstone", name: "Nullstone Beads", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "The bearer can use Unbind as if it had WIZARD (1)." },
        { id: "phoenix-blade", name: "Phoenix Blade", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "The bearer's combat attacks score critical hits on unmodified hit rolls of 5+." }
      ]
    }
  ],

  // Spearheads. Spearhead battles last 4 battle rounds. `once` lists the
  // once-per-battle abilities every player of that Spearhead has.
  spearheads: {
    hurakan: {
      name: "Hurakan Vanguard",
      // Clockwise, seen from your side of the table.
      edges: ["Your edge", "Left edge", "Enemy edge", "Right edge"],
      windHint: "In the deployment phase, pick the leeward edge (Storm Brewing). After each RIDE THE HURRICANE ability, it moves on to the next edge clockwise. Edges are named from your side of the table.",
      // RIDE THE HURRICANE abilities: ticking one moves the leeward edge.
      ride: [
        { id: "pulled", name: "Pulled by the Winds", source: "Battle trait", timing: "Any movement phase", effect: "Pick a friendly unit that is not in combat. It can move D6\", through enemy combat ranges, but must end closer to the leeward edge and not in combat." },
        { id: "gale", name: "Gale Force", source: "Battle trait", timing: "Reaction: you declared an ATTACK ability", effect: "If the target is closer to the leeward edge than the attacking unit, add 1 to hit rolls for those attacks." },
        { id: "leap", holder: true, name: "Leap into the Storm", source: "Hurakan Windchargers", timing: "End of your turn", effect: "If this unit is not in combat, remove it and set it up again wholly within 3\" of the leeward edge and more than 6\" from all enemy units." }
      ],
      once: [],
      regiment: [
        { id: "headwind", kind: "battle", name: "Roaring Headwind", source: "Regiment ability", timing: "Enemy hero phase", effect: "Pick an enemy unit. For the rest of the turn, each time it uses a MOVE ability it must end closer to the leeward edge." },
        { id: "debris", kind: "ride", name: "Lifted Debris", source: "Regiment ability", timing: "Your hero phase", effect: "Pick an enemy unit closer to the leeward edge than the large terrain feature in friendly territory is. Roll dice equal to the battle round number. Each 3+ inflicts 1 mortal damage on it." }
      ],
      enhancements: [
        { id: "scattered", kind: "passive", name: "Scattered to the Winds", source: "Enhancement", timing: "Passive", effect: "Subtract 1 from the control scores of enemy units within 6\" of your general for each RIDE THE HURRICANE ability you have used this battle round." },
        { id: "temple", kind: "passive", name: "Temple Guardians", source: "Enhancement", timing: "Passive", effect: "While any friendly INFANTRY units are within your general's combat range, they and your general have WARD (5+)." },
        { id: "whisperer", kind: "battle", name: "Wind Whisperer", source: "Enhancement", timing: "Any hero phase", effect: "Pick a battlefield edge. It becomes the leeward edge: tap it above." },
        { id: "curved", kind: "passive", name: "Curved Shots", source: "Enhancement", timing: "Passive", effect: "You can measure range and visibility for your general's shooting attacks from any point on the leeward edge." }
      ]
    },
    phalanx: {
      name: "Glittering Phalanx",
      facetHint: "At the start of each battle round, you must pick one Facet of War to use that battle round. You can't use the other.",
      facets: [
        { id: "shining", name: "Shining Company", source: "Facet of War", timing: "Passive", effect: "Subtract 1 from hit rolls for attacks that target friendly units.", updates: [{ page: 15 }] },
        { id: "power", kind: "turn", name: "Power of Hysh", source: "Facet of War", timing: "Your hero phase", effect: "Pick a friendly unit. On a 2+, its attacks score critical hits on unmodified hit rolls of 5+ until the start of your next turn." }
      ],
      always: { id: "lightning", name: "Lightning Reactions", source: "Battle trait", timing: "Passive", effect: "When players are alternating FIGHT abilities and it is your turn to pick, you can pick 2 units instead of 1. The second fights immediately after the first.", updates: [{ page: 15 }] },
      once: [
        { id: "flask", holder: true, name: "Moonfire Flask", source: "Vanari Auralan Wardens", timing: "Any combat phase", effect: "Pick an enemy unit in combat with this unit that charged this turn. On a 2+, inflict D3 mortal damage on it." }
      ],
      regiment: [
        { id: "prowess", kind: "passive", name: "Arcane Prowess", source: "Regiment ability", timing: "Passive", effect: "Add 1 to casting rolls for your general." },
        { id: "reflexes", kind: "passive", name: "Heightened Reflexes", source: "Regiment ability", timing: "Passive", effect: "Add 1 to save rolls until the end of the phase for a friendly unit that fights second because of Lightning Reactions." }
      ],
      enhancements: [
        { id: "gp-waystone", kind: "other", name: "Waystone", source: "Enhancement", timing: "Your movement phase", effect: "Remove your general and set them up again anywhere on the battlefield more than 6\" from all enemy units." },
        { id: "protection", kind: "other", name: "Protection of Hysh", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of your general and make a casting roll. On a 7+, it has WARD (5+) until the start of your next turn." },
        { id: "speed", kind: "other", name: "Speed of Hysh", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 18\" of your general and make a casting roll. On a 5+, double its Move until the start of your next turn." },
        { id: "gp-heat", kind: "other", name: "Overwhelming Heat", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible enemy unit within 24\" of your general and make a casting roll. On a 7+, halve its Move until the start of your next turn and roll a dice. If the roll equals or beats its Save, inflict D3 mortal damage on it." }
      ]
    }
  }
};
