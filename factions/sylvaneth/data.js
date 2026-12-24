// Rules data for Sylvaneth, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
window.FACTION_DATA = {
  // Rules Updates document the `updates` notes below were checked against.
  rulesUpdates: "December 2026",

  sources: [
    { name: "Battletome: Sylvaneth (2026)", covers: "Battle traits, the creeping overgrowth, battle formations, heroic traits, artefacts, lores, and the Lords of the Clan, Soulpod Guardians and Evergreen Hunt Armies of Renown", where: "Printed book", for: ["battletome", "lords", "soulpod", "evergreen"] },
    { name: "Scourge of Aqshy: Sylvaneth", covers: "Relics of Nature artefacts and Aspects of the Deepwoods", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
    { name: "Scourge of Ghyran: Sylvaneth", covers: "Wargrove of the Burgeoning and Wargrove of Everdusk battle formations, and the Treasures of the Warglade artefacts", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
    { name: "General's Handbook 2026-27", covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
    { name: "Spearhead: Bitterbark Copse", covers: "Bitterbark Copse Spearhead rules (also printed in Spearhead: Fire and Jade)", where: "Free download from Warhammer Community", download: true, for: ["bitterbark"] },
    { name: "Spearhead: Spitewing Flight", covers: "Spitewing Flight Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["spitewing"] }
  ],

  // The Creeping Overgrowth (passive battle trait). The range is measured
  // from each terrain feature with a friendly overgrown token, and depends on
  // how many friendly overgrown tokens are on the battlefield.
  overgrowth: {
    name: "The Creeping Overgrowth",
    hint: "Measured from each terrain feature with a friendly overgrown token. A unit wholly within overlapping ranges of several overgrown terrain features counts as wholly within the overgrowth.",
    updates: [{ page: 81, faq: true }],
    tiers: [
      { at: 0, range: "6\"" },
      { at: 3, range: "9\"" },
      { at: 6, range: "12\"" },
      { at: 9, range: "Whole battlefield" }
    ],
    // Reclaimed by Nature only works while you have fewer than this many.
    maxWyldwoods: 3
  },

  // Start of each battle round, on every friendly Awakened Wyldwood.
  roundStart: [
    { id: "ever-growing", name: "Ever Growing", source: "Awakened Wyldwood", timing: "Once per battle round, start of the battle round", effect: "Each Awakened Wyldwood picks the closest terrain feature that has no friendly overgrown token. If your opponent doesn't control it, give it a friendly overgrown token." }
  ],

  // Once per turn (army) battle traits.
  perTurn: [
    { id: "dread", name: "Creeping Dread", source: "Battle trait", timing: "Start of any turn", effect: "Pick an enemy unit within the creeping overgrowth. This turn, the first time your opponent uses a command for it while it is not wholly within 12\" of one of their HEROES, the command has no effect unless they spend 1 extra command point. The command still counts as used and the points are still spent." },
    { id: "reclaimed", name: "Reclaimed by Nature", source: "Battle trait", timing: "Your hero phase", needsRoom: true, effect: "If you have fewer than 3 friendly Awakened Wyldwoods, set up another one more than 3\" from all objectives and enemy units, more than 12\" from your other Awakened Wyldwoods and more than 1\" from all other terrain features." },
    { id: "endless", name: "Endless Growth", source: "Battle trait", timing: "End of any turn", effect: "Each friendly SYLVANETH unit wholly within the creeping overgrowth rolls a D3: either Heal that many, or return slain models whose combined Health is no more than the roll." }
  ],

  // Command abilities from the battle traits, shown for reference.
  commands: [
    { id: "fury", name: "Fury of the Forest", source: "Battle trait · 1 command point", timing: "Enemy combat phase", effect: "Pick a friendly SYLVANETH unit wholly within the creeping overgrowth that is in combat with only one enemy unit. It has STRIKE-FIRST this turn.", updates: [{ page: 81, faq: true }] },
    { id: "land", name: "The Land Awakens", source: "Battle trait · 1 command point", timing: "End of your turn", effect: "Set up a replacement for a destroyed friendly non-HERO REVENANT INFANTRY or DRYADS unit with half its models (rounding up), wholly within the creeping overgrowth and more than 9\" from all enemy units." }
  ],

  // Battle formations. `perTurn` ones join the once-per-turn list.
  formations: [
    { id: "outcasts", name: "Outcasts", ability: { id: "f-deepwoods", name: "Fear of the Deepwoods", source: "Outcasts", timing: "Passive", effect: "Creeping Dread works while the enemy unit is not wholly within 6\" of one of their HEROES, instead of 12\"." } },
    { id: "kurnoth", name: "Followers of Kurnoth", perTurn: true, ability: { id: "f-quarry", name: "Sacred Quarry", source: "Followers of Kurnoth", timing: "Your hero phase", effect: "Pick a friendly SYLVANETH unit. Until the start of your next turn, add 1 to its hit rolls while it is wholly within 12\" of the enemy general or an enemy WARMASTER." } },
    { id: "clan", name: "Lords of the Clan", ability: { id: "f-titans", name: "Nature's Titans", source: "Lords of the Clan", timing: "Passive", effect: "When Endless Growth picks a friendly MONSTER, Heal (3) it instead of rolling." } },
    { id: "glade", name: "Glade Defenders", perTurn: true, ability: { id: "f-memories", name: "Memories of the Fallen", source: "Glade Defenders", timing: "Any hero phase", effect: "For each friendly SYLVANETH unit or Awakened Wyldwood destroyed in the previous turn, pick a friendly SYLVANETH unit. Add 1 to the Attacks of its melee weapons for the rest of the turn." } },
    { id: "burgeoning", name: "Wargrove of the Burgeoning", perTurn: true, ability: { id: "f-paths", name: "Walk the Hidden Paths", source: "Wargrove of the Burgeoning (Scourge of Ghyran, not current)", timing: "End of your turn", effect: "Pick a friendly SYLVANETH unit wholly within 12\" of a friendly Awakened Wyldwood. Set it up again wholly within 12\" of another friendly Awakened Wyldwood and more than 9\" from all enemy units." } },
    { id: "everdusk", name: "Wargrove of Everdusk", ability: { id: "f-dusk", name: "Spiteful Dusk", source: "Wargrove of Everdusk (Scourge of Ghyran, not current)", timing: "Passive", effect: "The first time each phase an enemy unit within the creeping overgrowth uses a command, it suffers D3 mortal damage once the command has resolved (or, for a reaction, once the ability it reacted to has resolved)." } }
  ],

  // Options ticked under Your army. Ticked ones show as cards. Those with kind
  // "battle" or "turn" also join the once-per-battle or once-per-turn list.
  options: [
    {
      name: "Heroic traits and artefacts",
      hint: "From the battletome and the General's Handbook. HEROES only.",
      items: [
        { id: "spellsinger", name: "Spellsinger", source: "Heroic trait", timing: "Passive", effect: "If this HERO is a WIZARD, add 1 to their casting rolls. If not, they can Unbind as if they had WIZARD (1)." },
        { id: "seed", kind: "battle", name: "Seed of Rebirth", source: "Artefact", timing: "Reaction: the bearer would be destroyed for the first time", effect: "Roll a dice. On a 3+, the bearer isn't destroyed and any remaining damage points have no effect. Then Heal (D3) it." },
        { id: "glaive", name: "Wychwood Glaive", source: "Artefact", timing: "End of any turn", effect: "Pick an enemy unit that was allocated any damage points by the bearer's combat attacks this turn. Subtract 1 from its save rolls for the rest of the battle. This works even if the bearer was destroyed this turn." },
        { id: "dark-forest", kind: "battle", name: "Spirit of the Dark Forest", source: "Heroic trait", timing: "Enemy hero phase", effect: "Pick a visible enemy HERO. Halve its Move characteristic for the rest of the turn." },
        { id: "realmroot", kind: "battle", name: "Realmroot Guide", source: "Heroic trait", timing: "Your movement phase", effect: "While this HERO is wholly within the creeping overgrowth, pick it and up to 1 other friendly SYLVANETH unit in its combat range. Set them up again wholly within the creeping overgrowth and more than 9\" from all enemy units." },
        { id: "nectar", kind: "battle", name: "Amberglade Nectar", source: "Artefact", timing: "Any combat phase", effect: "Pick a visible enemy unit within 6\" of the bearer. For the rest of the turn, add 1 to the Damage of friendly SYLVANETH Companion weapons for attacks that target it." },
        { id: "magmamap", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: "General's Handbook 2026-27" },
        { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: "General's Handbook 2026-27" },
        { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: "General's Handbook 2026-27" }
      ]
    },
    {
      name: "Scourge of Aqshy",
      hint: "You can take one of these artefacts, the Relics of Nature, instead of a battletome one. Your army can also have one of the Aspects of the Deepwoods, on a non-HERO, non-MONSTER unit.",
      items: [
        { id: "glamourweave", name: "Glamourweave", source: "Artefact (Scourge of Aqshy)", timing: "Passive", effect: "Each turn, you can re-roll 1 hit roll, 1 wound roll and 1 save roll for the bearer.", updates: [{ page: 33 }] },
        { id: "soa-mystiflies", name: "Dancing Mystiflies", source: "Artefact (Scourge of Aqshy)", timing: "Reaction: opponent declared a SPELL ability for a unit within 30\" of the bearer", effect: "The bearer can Unbind as if it had WIZARD (1), or one extra time each phase if it is already a WIZARD. If it unbinds the spell and the caster is within the creeping overgrowth, inflict mortal damage on the caster equal to the difference between the two rolls, up to 6." },
        { id: "soa-resonance", name: "Amulet of Resonance", source: "Artefact (Scourge of Aqshy)", timing: "End of any turn", effect: "If the bearer used Eruption of Fury this turn, or you spent rage dice on Fight Through the Pain for it this turn, give 1 ritual point to each visible friendly SYLVANETH PRIEST wholly within 12\" of it." },
        { id: "soa-harvestboon", name: "Aspect of Harvestboon", source: "Aspect of the Deepwoods (Scourge of Aqshy)", timing: "Passive", effect: "Add 2\" to this unit's Move while it is wholly within the creeping overgrowth." },
        { id: "soa-ironbark", name: "Aspect of Ironbark", source: "Aspect of the Deepwoods (Scourge of Aqshy)", timing: "Passive", effect: "When you spend rage dice on Fight Through the Pain for this unit, you can re-roll any of the dice that decide whether damage points are removed. If those re-rolls total 10 or more, this has no effect for the rest of the battle." },
        { id: "soa-heartwood", kind: "battle", name: "Aspect of Heartwood", source: "Aspect of the Deepwoods (Scourge of Aqshy)", timing: "Reaction: you declared Endless Growth", effect: "If this unit is wholly within the creeping overgrowth, pick one for each target wholly within 12\" of it: roll a D6 instead of a D3 (or Heal (6) if it would Heal (3) without rolling), or, if it is KURNOTHI, return 1 slain model instead of rolling." }
      ]
    },
    {
      name: "Scourge of Ghyran",
      hint: "Not current: these rules were for the General's Handbook 2025-26 season. The Scourge of Ghyran battle formations are in the list above.",
      items: [
        { id: "acorn", name: "Acorn of the Ages", source: "Artefact (Scourge of Ghyran)", timing: "Passive", effect: "Friendly Awakened Wyldwoods wholly within 12\" of the bearer have WARD (5+)." },
        { id: "lamentiri", kind: "turn", name: "Ranu's Lamentiri", source: "Artefact (Scourge of Ghyran)", timing: "Reaction: opponent declared a SPELL ability for a unit within 30\" of the bearer", effect: "Make an unbinding roll of 2D6. If it beats the casting roll, the spell is unbound. Then inflict mortal damage on the caster equal to the difference, up to 6." }
      ]
    }
  ],

  // Spell, prayer and manifestation lores, shown for reference.
  lores: [
    {
      name: "Lore of the Deepwood",
      items: [
        { id: "l-thorns", name: "Jade Thorns", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly SYLVANETH unit wholly within 12\" of the caster. Add 1 to wound rolls for its combat attacks this turn, Companion weapons included." },
        { id: "l-rush", name: "Zephyrspite Rush", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly SYLVANETH unit wholly within 12\" of the caster. It can charge this turn even if it used a RUN ability." },
        { id: "l-roots", name: "Grasping Roots", source: "Spell · casting value 5", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Until the start of your next turn, it can't use RUN abilities and you subtract 1 from its charge rolls." }
      ]
    },
    {
      name: "Lore of the Spirit-Song",
      items: [
        { id: "l-lost", name: "Song of the Lost", source: "Prayer · chanting value 4, unlimited", timing: "Your hero phase", effect: "Pick a friendly SYLVANETH unit wholly within the creeping overgrowth, or visible and wholly within 12\" of the chanter. Until the start of your next turn, subtract 1 from wound rolls for attacks that target it. On a chanting roll of 8+, also pick one: Heal (3) it, or, if it is not a MONSTER, ignore all modifiers to its save rolls until the start of your next turn.", updates: [{ page: 80 }] },
        { id: "l-war", name: "Song of War", source: "Prayer · chanting value 5", timing: "Your hero phase", effect: "Pick a friendly SYLVANETH unit wholly within the creeping overgrowth, or visible and wholly within 12\" of the chanter. Add 1 to the Rend of its melee weapons until the start of your next turn. On a chanting roll of 10+, pick a second unit." },
        { id: "l-dread", name: "Song of Dread", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick an enemy unit wholly within the creeping overgrowth, or visible and within 18\" of the chanter. Until the start of your next turn, each time it uses a MOVE ability and ends within the creeping overgrowth, it suffers D3 mortal damage. On a chanting roll of 8+, pick a second unit." }
      ]
    },
    {
      name: "Manifestations of the Deepwood",
      items: [
        { id: "l-gladewyrm", name: "Summon Gladewyrm", source: "Manifestation · casting value 6", timing: "Your hero phase", effect: "If you have no Gladewyrm on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." },
        { id: "l-skullroot", name: "Summon Vengeful Skullroot", source: "Manifestation · casting value 6", timing: "Your hero phase", effect: "If you have no Vengeful Skullroot on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." },
        { id: "l-hive", name: "Summon Spiteswarm Hive", source: "Manifestation · casting value 6", timing: "Your hero phase", effect: "If you have no Spiteswarm Hive on the battlefield, set one up wholly within 12\" of the caster, visible to them." }
      ]
    }
  ],

  // Armies of Renown. kind: "passive", "turn", "battle" or "other".
  armies: [
    {
      id: "lords",
      name: "Lords of the Clan",
      short: "Lords of the Clan",
      requirement: "The Lady of Vines, non-UNIQUE Forest Elders and KURNOTHI INFANTRY only. No Regiments of Renown.",
      overgrowth: "Our Reach Is Long sets the creeping overgrowth: 6\" from terrain with a friendly overgrown token, plus 1\" for each friendly LORDS OF THE CLAN unit wholly outside friendly territory.",
      abilities: [
        { id: "dormant", name: "Dormant Heroes", kind: "other", timing: "Deployment phase", effect: "If more friendly LORDS OF THE CLAN units are on the battlefield than in reserve, pick an undeployed friendly LORDS OF THE CLAN MONSTER and set it up in reserve as a dormant forest spirit." },
        { id: "elder", name: "Elder Authority", kind: "battle", timing: "Deployment phase", effect: "If a friendly Awakened Wyldwood is on the battlefield, set up to 2 more: each more than 3\" from all units, objectives and terrain, and the second wholly outside enemy territory." },
        { id: "reach", name: "Our Reach Is Long", kind: "passive", timing: "Passive", effect: "The creeping overgrowth extends 6\" from each terrain feature with a friendly overgrown token, plus 1\" for each friendly LORDS OF THE CLAN unit wholly outside friendly territory." },
        { id: "roused", name: "Roused to Fury", kind: "other", timing: "Enemy movement phase, 1 command point", effect: "Pick an enemy unit within 9\" of a friendly Awakened Wyldwood. Set up a dormant LORDS OF THE CLAN unit from reserve, or a replacement for a destroyed LORDS OF THE CLAN MONSTER (which starts with 6 damage points), within 9\" of that enemy unit, wholly within 6\" of the Wyldwood and not in combat. Then remove that Wyldwood." },
        { id: "might", name: "Ancient Might", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "This HERO can use CHARGE abilities while in combat. If the charge roll is 3 or less, it doesn't count as having charged." },
        { id: "companions", name: "Rejuvenating Companions", kind: "other", optional: true, source: "Artefact", timing: "End of any turn", effect: "Heal (3) the bearer." },
        { id: "lc-forest", name: "Call Forth the Forest", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "If you have fewer than 9 friendly Awakened Wyldwoods, set one up wholly within 24\" of the caster, more than 3\" from all objectives and more than 1\" from all enemy units and other terrain. If you have 9, Heal (3) each of them instead." },
        { id: "lc-persistence", name: "Song of Persistence", kind: "other", source: "Prayer, chanting value 3, unlimited", timing: "Your hero phase", effect: "Pick a friendly LORDS OF THE CLAN MONSTER wholly within the creeping overgrowth, or visible and wholly within 12\" of the chanter. Until the start of your next turn, ignore Battle Damaged on it. On a chanting roll of 6+, it also has WARD (6+)." },
        { id: "lc-winds", name: "Jade Winds", kind: "other", source: "Manifestation lore, casting value 6", timing: "Your hero phase", effect: "Pick one that isn't on the battlefield and set it up wholly within 12\" of the caster and visible to them: a Gladewyrm or Vengeful Skullroot (also more than 9\" from all enemy units) or a Spiteswarm Hive." }
      ]
    },
    {
      id: "soulpod",
      name: "Soulpod Guardians",
      short: "Soulpod Guardians",
      requirement: "Grove Guardian, Branchwych and REVENANT units only. No Regiments of Renown.",
      overgrowth: "Jade Haven sets the creeping overgrowth: it extends 12\" from your Soulpod Grove.",
      abilities: [
        { id: "groves", name: "The Sacred Groves", kind: "battle", timing: "Deployment phase", effect: "You must set up 3 Awakened Wyldwoods wholly within friendly territory, more than 1\" from other terrain and more than 3\" from objectives, touching to form a circle. Together they are one Soulpod Grove terrain feature, which counts as a single Awakened Wyldwood.", updates: [{ page: 81, faq: true }] },
        { id: "haven", name: "Jade Haven", kind: "passive", timing: "Passive", effect: "Your Soulpod Grove has a Health characteristic of 18, and the creeping overgrowth extends 12\" from it." },
        { id: "vengeance", name: "Vengeance for the Lost", kind: "passive", timing: "Passive", effect: "If your Soulpod Grove has been demolished this battle, add 2 to the Attacks of friendly SOULPOD GUARDIANS units' melee weapons.", updates: [{ page: 80 }] },
        { id: "heart", name: "Heart of the Forest", kind: "passive", timing: "Passive", effect: "A friendly SOULPOD GUARDIANS unit wholly within 12\" of your Soulpod Grove can't be allocated more than 10 damage points each phase." },
        { id: "protector", name: "Devoted Protector", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "If this HERO is destroyed within 12\" of your Soulpod Grove, Heal (10) the grove before removing the HERO." },
        { id: "clarionbuds", name: "Clarionbuds", kind: "battle", optional: true, source: "Artefact", timing: "Your movement phase", effect: "If an enemy unit is wholly within 12\" of your Soulpod Grove, pick up to 3 friendly SOULPOD GUARDIANS units and set them up again within 12\" of the grove and more than 6\" from all enemy units." },
        { id: "sp-vines", name: "Cradling Vines", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Pick an objective within 18\" of the caster that this spell hasn't targeted this turn. Until the start of your next turn, add 5 to the control scores of friendly units while they are contesting it." },
        { id: "sp-song", name: "Song of Vengeance", kind: "other", source: "Prayer, chanting value 3, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly SOULPOD GUARDIANS unit that is either wholly within 12\" of the chanter and not in combat, or wholly within 12\" of your Soulpod Grove. It can move up to 5\" and can end in combat. On a chanting roll of 8+, pick a second unit." },
        { id: "sp-winds", name: "Jade Winds", kind: "other", source: "Manifestation lore, casting value 6", timing: "Your hero phase", effect: "Pick one that isn't on the battlefield and set it up wholly within 12\" of the caster and visible to them: a Gladewyrm or Vengeful Skullroot (also more than 9\" from all enemy units) or a Spiteswarm Hive." }
      ]
    },
    {
      id: "evergreen",
      name: "The Evergreen Hunt",
      short: "Evergreen Hunt",
      requirement: "Belthanos, First Thorn of Kurnoth must be your general. Otherwise only Kurnoth Hunters, Arch-Revenants, Revenant Seekers and Spiterider Lancers. No Regiments of Renown.",
      overgrowth: "There's no token-based overgrowth: Nature Aetheric and Questing Tendrils say where your units count as wholly within it.",
      widget: "chords",
      abilities: [
        { id: "aetheric", name: "Nature Aetheric", kind: "battle", timing: "Deployment phase", effect: "Pick a terrain feature in friendly territory. For the rest of the battle, friendly units count as wholly within the creeping overgrowth while wholly within 6\" of it." },
        { id: "horn-blast", name: "Opening Horn Blast", kind: "other", timing: "Start of each battle round (must use)", effect: "Reset your chords to 0. Then gain 1 chord if Belthanos is on the battlefield, 1 for each friendly EVERGREEN HUNT unit wholly within the same large quarter as the quarry, and 1 for each quarry destroyed so far." },
        { id: "rhythm", name: "Rhythm of the Chase", kind: "other", timing: "Start of each battle round", effect: "If there is no quarry, pick an enemy unit. It is the quarry for the rest of the battle." },
        { id: "tendrils", name: "Questing Tendrils", kind: "turn", timing: "Start of any turn", effect: "Pick the terrain feature closest to the quarry. This turn, friendly units count as wholly within the creeping overgrowth while wholly within 6\" of it." },
        { id: "abundant", name: "Abundant Growth", kind: "turn", timing: "Your hero phase", effect: "Heal (1) each friendly EVERGREEN HUNT unit wholly within 3\" of a terrain feature." },
        { id: "prize", name: "A Prize Quarry is Sighted", kind: "battle", timing: "Your hero phase, 1 command point", effect: "Pick an enemy unit within 9\" of a friendly EVERGREEN HUNT unit. It becomes the quarry for the rest of the battle, replacing any other quarry." },
        { id: "merciful", name: "Merciful Strike", kind: "turn", timing: "Any combat phase", effect: "Pick a friendly EVERGREEN HUNT MONSTER that hasn't used a RAMPAGE ability this turn and an enemy unit in combat with it. Roll a dice and add the target's damage points: if the total is more than its Health, 1 model in it is slain." },
        { id: "song", name: "Song of the Hunt", kind: "passive", timing: "Passive", effect: "Cumulative bonuses for your chords: see the chord counter." },
        { id: "sapwood", name: "Sapwood Leader", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "When Abundant Growth picks this HERO, Heal (3) it instead of Heal (1)." },
        { id: "hunting-horn", name: "Heartwood Hunting Horn", kind: "battle", optional: true, source: "Artefact", timing: "Any hero phase", effect: "Gain 1 chord." }
      ]
    }
  ],

  // Song of the Hunt for the Evergreen Hunt (cumulative).
  evergreenSong: [
    { at: 1, name: "Simple", effect: "Add 1 to run and charge rolls for friendly units wholly within the same large quarter as the quarry." },
    { at: 2, name: "Tuneful", effect: "Add 1 to hit and wound rolls for friendly combat attacks that target enemy units wholly within the quarry's large quarter." },
    { at: 3, name: "Melodic", effect: "Add 1 to the Attacks of friendly melee weapons while in combat with the quarry." },
    { at: 6, name: "Mellifluous", effect: "While a friendly unit is in combat with the quarry, the quarry has STRIKE-LAST." }
  ],

  // Spearheads. Spearhead battles last 4 battle rounds.
  spearheads: {
    bitterbark: {
      name: "Bitterbark Copse",
      perTurn: [
        { id: "ley", name: "Ley Lines", source: "Battle trait", timing: "End of any turn", effect: "Heal (1) each friendly unit within 3\" of any terrain feature." },
        { id: "fade", name: "Strike and Fade", source: "Battle trait", timing: "End of any turn", effect: "Pick a friendly unit that used a FIGHT ability this turn and is within 3\" of terrain, then roll a dice. On a 2+, set it up again with every model within 3\" of terrain and more than 6\" from all enemy units." }
      ],
      regiment: [
        { id: "vengeful", kind: "turn", name: "Vengeful Spirits of the Land", source: "Regiment ability", timing: "End of any turn", effect: "Pick an enemy unit contesting an objective and roll a dice. On a 4+, inflict D3 mortal damage on it." },
        { id: "walkers", kind: "turn", name: "Walkers of the Hidden Paths", source: "Regiment ability", timing: "Your movement phase", effect: "Pick a friendly unit within 3\" of terrain and not in combat. Set it up again more than 6\" from all enemy units. It can't use MOVE abilities for the rest of the phase." }
      ],
      enhancements: [
        { id: "regrowth", kind: "passive", name: "Regrowth", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 18\" of your general and make a casting roll of 2D6. On a 5+, Heal (D6) it." },
        { id: "gnarled", kind: "passive", name: "Gnarled Warrior", source: "Enhancement", timing: "Passive", effect: "Ignore negative modifiers to your general's save rolls." },
        { id: "treesong", kind: "passive", name: "Treesong", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of your general and make a casting roll of 2D6. On a 7+, add 1 to the Rend of its melee weapons until the start of your next turn." },
        { id: "seed", kind: "battle", name: "Seed of Rebirth", source: "Enhancement", timing: "When your general would be destroyed", effect: "Roll a dice. On a 3+, your general isn't destroyed and any remaining damage points have no effect. Then Heal (1) your general. Only once per battle.", updates: [{ page: 15 }] }
      ]
    },
    spitewing: {
      name: "Spitewing Flight",
      roundStart: [
        { id: "vengeance", name: "Target of Vengeance", source: "Battle trait", timing: "Start of each battle round", effect: "If there is no enemy quarry on the battlefield, pick an enemy unit. It is the quarry for the rest of the battle." }
      ],
      perTurn: [],
      regiment: [
        { id: "leaves", kind: "battle", name: "Leaves on the Wind", source: "Regiment ability", timing: "End of any turn", effect: "Pick a friendly unit in combat. It can Retreat as if it were your movement phase, and suffers no mortal damage for doing so." },
        { id: "lifebringers", kind: "turn", name: "Lifebringers", source: "Regiment ability", timing: "End of any turn", effect: "Heal (D3) each friendly unit." }
      ],
      enhancements: [
        { id: "head", kind: "passive", name: "Head of the Hunt", source: "Enhancement", timing: "Passive", effect: "Add 1 to the Rend of your general's melee weapons while the quarry is within 9\" of and visible to them." },
        { id: "zephyrkin", kind: "passive", name: "Zephyrkin", source: "Enhancement", timing: "Reaction: you declared a FIGHT ability for your general", effect: "If your general charged this turn, they can move up to 2D6\" after the fight, but can't end that move in combat." },
        { id: "bold", kind: "battle", name: "Bold Spirit", source: "Enhancement", timing: "Any hero phase", effect: "For the rest of the turn, add 1 to wound rolls for friendly units' combat attacks while they are within your general's combat range." },
        { id: "pursuer", kind: "passive", name: "Cunning Pursuer", source: "Enhancement", timing: "Passive", effect: "While your general is in combat, add 1 to charge rolls for friendly units wholly within 12\" of them, or 2 while your general is in combat with the quarry." }
      ],
      // Song of the Hunt: gain 1 chord each time a quarry is destroyed.
      // Cumulative, for friendly units within 9" of the quarry.
      song: [
        { at: 1, name: "Simple", effect: "Add 1 to run and charge rolls for friendly units within 9\" of the quarry." },
        { at: 2, name: "Tuneful", effect: "Add 1 to hit rolls for friendly units' attacks while they are within 9\" of the quarry." },
        { at: 3, name: "Melodic", effect: "Add 1 to wound rolls for friendly units' attacks while they are within 9\" of the quarry." }
      ],
      songHint: "Gain 1 chord each time an enemy quarry is destroyed. The Arch-Revenant's Heartwood Hunting Horn can make a unit count as having 1 more chord until the start of your next turn."
    }
  }
};
