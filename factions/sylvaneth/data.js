// Rules data for Sylvaneth, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
window.FACTION_DATA = {
  // Rules Updates document the `updates` notes below were checked against.
  rulesUpdates: "November 2026",

  sources: [
    { name: "Battletome: Sylvaneth (2026)", covers: "Battle traits, the creeping overgrowth, battle formations, heroic traits, artefacts, and the Lords of the Clan, Soulpod Guardians and Evergreen Hunt Armies of Renown", where: "Printed book", for: ["battletome", "lords", "soulpod", "evergreen"] },
    { name: "Scourge of Ghyran: Sylvaneth", covers: "Wargrove of the Burgeoning and Wargrove of Everdusk battle formations, and the Treasures of the Warglade artefacts", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
    { name: "General's Handbook 2026-27", covers: "Magma-Tunnel Map (Sparks of Aqshy)", where: "Printed book", for: ["battletome"] },
    { name: "Spearhead: Bitterbark Copse", covers: "Bitterbark Copse Spearhead rules (also printed in Spearhead: Fire and Jade)", where: "Free download from Warhammer Community", download: true, for: ["bitterbark"] },
    { name: "Spearhead: Spitewing Flight", covers: "Spitewing Flight Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["spitewing"] }
  ],

  // The Creeping Overgrowth (passive battle trait). The range is measured
  // from each terrain feature with a friendly overgrown token, and depends on
  // how many friendly overgrown tokens are on the battlefield.
  overgrowth: {
    name: "The Creeping Overgrowth",
    hint: "Measured from each terrain feature with a friendly overgrown token. A unit wholly within overlapping ranges of several overgrown terrain features counts as wholly within the overgrowth.",
    updates: [{ page: 77, faq: true }],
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
    { id: "fury", name: "Fury of the Forest", source: "Battle trait · 1 command point", timing: "Enemy combat phase", effect: "Pick a friendly SYLVANETH unit wholly within the creeping overgrowth that is in combat with only one enemy unit. It has STRIKE-FIRST this turn.", updates: [{ page: 77, faq: true }] },
    { id: "land", name: "The Land Awakens", source: "Battle trait · 1 command point", timing: "End of your turn", effect: "Set up a replacement for a destroyed friendly non-HERO REVENANT INFANTRY or DRYADS unit with half its models (rounding up), wholly within the creeping overgrowth and more than 9\" from all enemy units." }
  ],

  // Battle formations. `perTurn` ones join the once-per-turn list.
  formations: [
    { id: "outcasts", name: "Outcasts", ability: { id: "f-deepwoods", name: "Fear of the Deepwoods", source: "Outcasts", timing: "Passive", effect: "Creeping Dread works while the enemy unit is not wholly within 6\" of one of their HEROES, instead of 12\"." } },
    { id: "kurnoth", name: "Followers of Kurnoth", perTurn: true, ability: { id: "f-quarry", name: "Sacred Quarry", source: "Followers of Kurnoth", timing: "Your hero phase", effect: "Pick a friendly SYLVANETH unit. Until the start of your next turn, add 1 to its hit rolls while it is wholly within 12\" of the enemy general or an enemy WARMASTER." } },
    { id: "clan", name: "Lords of the Clan", ability: { id: "f-titans", name: "Nature's Titans", source: "Lords of the Clan", timing: "Passive", effect: "When Endless Growth picks a friendly MONSTER, Heal (3) it instead of rolling." } },
    { id: "glade", name: "Glade Defenders", perTurn: true, ability: { id: "f-memories", name: "Memories of the Fallen", source: "Glade Defenders", timing: "Any hero phase", effect: "For each friendly SYLVANETH unit or Awakened Wyldwood destroyed in the previous turn, pick a friendly SYLVANETH unit. Add 1 to the Attacks of its melee weapons for the rest of the turn." } },
    { id: "burgeoning", name: "Wargrove of the Burgeoning", perTurn: true, ability: { id: "f-paths", name: "Walk the Hidden Paths", source: "Wargrove of the Burgeoning", timing: "End of your turn", effect: "Pick a friendly SYLVANETH unit wholly within 12\" of a friendly Awakened Wyldwood. Set it up again wholly within 12\" of another friendly Awakened Wyldwood and more than 9\" from all enemy units." } },
    { id: "everdusk", name: "Wargrove of Everdusk", ability: { id: "f-dusk", name: "Spiteful Dusk", source: "Wargrove of Everdusk", timing: "Passive", effect: "The first time each phase an enemy unit within the creeping overgrowth uses a command, it suffers D3 mortal damage once the command has resolved (or, for a reaction, once the ability it reacted to has resolved)." } }
  ],

  // Treasures of the Warglade (Scourge of Ghyran). You can take one of these
  // instead of an artefact from the battletome. Ticked under Your army.
  // kind: "passive" or "turn" (joins the once-per-turn list).
  warglade: {
    name: "Treasures of the Warglade",
    hint: "Scourge of Ghyran artefacts, HEROES only. You can take one instead of a battletome artefact.",
    items: [
      { id: "glamourweave", kind: "passive", name: "Glamourweave", source: "Artefact (Scourge of Ghyran)", timing: "Passive", effect: "Each phase, you can re-roll 1 hit roll, 1 wound roll and 1 save roll for the bearer." },
      { id: "acorn", kind: "passive", name: "Acorn of the Ages", source: "Artefact (Scourge of Ghyran)", timing: "Passive", effect: "Friendly Awakened Wyldwoods wholly within 12\" of the bearer have WARD (5+)." },
      { id: "lamentiri", kind: "turn", name: "Ranu's Lamentiri", source: "Artefact (Scourge of Ghyran)", timing: "Reaction: opponent declared a SPELL ability for a unit within 30\" of the bearer", effect: "Make an unbinding roll of 2D6. If it beats the casting roll, the spell is unbound. Then inflict mortal damage on the caster equal to the difference, up to 6." }
    ]
  },

  // `always: true` is on for every army. The rest are ticked under Your army.
  oncePerBattle: [
    { id: "dark-forest", name: "Spirit of the Dark Forest", source: "Heroic trait", timing: "Enemy hero phase", effect: "Pick a visible enemy HERO. Halve its Move characteristic for the rest of the turn." },
    { id: "realmroot", name: "Realmroot Guide", source: "Heroic trait", timing: "Your movement phase", effect: "While this HERO is wholly within the creeping overgrowth, pick it and up to 1 other friendly SYLVANETH unit in its combat range. Set them up again wholly within the creeping overgrowth and more than 9\" from all enemy units." },
    { id: "nectar", name: "Amberglade Nectar", source: "Artefact", timing: "Any combat phase", effect: "Pick a visible enemy unit within 6\" of the bearer. For the rest of the turn, add 1 to the Damage of friendly SYLVANETH Companion weapons for attacks that target it." },
    { id: "magmamap", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", page: "General's Handbook 2026-27", timing: "Your movement phase", effect: "The bearer, near a Place of Power, can move a nearby friendly unit that is not in combat to another Place of Power, away from enemy units." }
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
        { id: "companions", name: "Rejuvenating Companions", kind: "other", optional: true, source: "Artefact", timing: "End of any turn", effect: "Heal (3) the bearer." }
      ]
    },
    {
      id: "soulpod",
      name: "Soulpod Guardians",
      short: "Soulpod Guardians",
      requirement: "Grove Guardian, Branchwych and REVENANT units only. No Regiments of Renown.",
      overgrowth: "Jade Haven sets the creeping overgrowth: it extends 12\" from your Soulpod Grove.",
      abilities: [
        { id: "groves", name: "The Sacred Groves", kind: "battle", timing: "Deployment phase", effect: "You must set up 3 Awakened Wyldwoods wholly within friendly territory, more than 1\" from other terrain and more than 3\" from objectives, touching to form a circle. Together they are one Soulpod Grove terrain feature, which counts as a single Awakened Wyldwood.", updates: [{ page: 77, faq: true }] },
        { id: "haven", name: "Jade Haven", kind: "passive", timing: "Passive", effect: "Your Soulpod Grove has a Health characteristic of 18, and the creeping overgrowth extends 12\" from it." },
        { id: "vengeance", name: "Vengeance for the Lost", kind: "passive", timing: "Passive", effect: "If your Soulpod Grove has been demolished this battle, add 2 to the Attacks of friendly SOULPOD GUARDIANS units' melee weapons.", updates: [{ page: 76 }] },
        { id: "heart", name: "Heart of the Forest", kind: "passive", timing: "Passive", effect: "A friendly SOULPOD GUARDIANS unit wholly within 12\" of your Soulpod Grove can't be allocated more than 10 damage points each phase." },
        { id: "protector", name: "Devoted Protector", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "If this HERO is destroyed within 12\" of your Soulpod Grove, Heal (10) the grove before removing the HERO." },
        { id: "clarionbuds", name: "Clarionbuds", kind: "battle", optional: true, source: "Artefact", timing: "Your movement phase", effect: "If an enemy unit is wholly within 12\" of your Soulpod Grove, pick up to 3 friendly SOULPOD GUARDIANS units and set them up again within 12\" of the grove and more than 6\" from all enemy units." }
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
