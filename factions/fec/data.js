// Delusion data for Flesh-eater Courts, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.

window.FEC_DATA = {
  // Rules Updates document the `updates` notes below were checked against.
  rulesUpdates: "November 2026",

  // Where the latest official rules are published. `for` lists the mode and
  // army ids each one covers.
  sources: [
    { name: "Battletome: Flesh-eater Courts (2025)", covers: "Battle traits, delusions, warscrolls, and the Knights of New Summercourt and Equinox Feast Armies of Renown", where: "Printed book", for: ["matched", "knights", "equinox"] },
    { name: "Scourge of Ghyran: Flesh-eater Courts", covers: "Impassioned Serfs and Questing Courtiers battle formations, Monstrous Traits, and Scourge of Ghyran warscrolls for the Abhorrant Ghoul King and Abhorrant Gorewarden", where: "Free download from Warhammer Community", download: true, for: ["matched"] },
    { name: "General's Handbook 2026-27", covers: "Magma-Tunnel Map (Sparks of Aqshy)", where: "Printed book", for: ["matched"] },
    { name: "Spearhead: Charnel Watch", covers: "Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["spearhead"] }
  ],

  // Scourge of Ghyran: Flesh-eater Courts. Ticked under Your army and shown
  // as cards. Ids start "sog-" to keep clear of the once-per-battle ids.
  ghyran: {
    name: "Scourge of Ghyran",
    hint: "Extra battle formations, and Monstrous Traits for MONSTERS. Pick a formation from here or the battletome.",
    items: [
      { id: "sog-serfs", name: "Overwhelming Hordes", source: "Battle formation: Impassioned Serfs", timing: "Any combat phase", effect: "Pick a friendly SERFS unit that is in combat and did not charge this turn, and an enemy unit in combat with it. That enemy unit can't make pile-in moves for the rest of the turn." },
      { id: "sog-courtiers", name: "The Blessing of the Chalice", source: "Battle formation: Questing Courtiers", timing: "Passive", effect: "Friendly FEC HEROES that have destroyed a unit this battle have Ward (5+)." },
      { id: "sog-revered", name: "Revered Monstrosity", source: "Monstrous Trait", timing: "Passive", effect: "Add 1 to hit rolls for combat attacks with Companion weapons made by other friendly non-UNIQUE FEC MONSTERS while they are wholly within 12\" of this unit." },
      { id: "sog-savage", name: "Savage Abomination", source: "Monstrous Trait", timing: "Passive", effect: "Add 1 to the Attacks of this unit's Companion melee weapons." },
      { id: "sog-resilient", name: "Horribly Resilient", source: "Monstrous Trait", timing: "End of any turn", effect: "Heal (D3) this unit, or Heal (2D3) if it is not a HERO." }
    ]
  },

  matched: {
    // Errata to the A Kingdom Deluded battle trait, shown with the delusion roll.
    kingdomDeluded: {
      updates: [{ page: 43 }]
    },
    // Sources of delusions. "trait" sources are always available.
    sources: [
      { id: "trait", name: "Battle traits", always: true },
      { id: "ushoran", name: "Ushoran, Mortarch of Delusion", rollModifier: true },
      { id: "archregent", name: "Abhorrant Archregent" },
      { id: "cardinal", name: "Abhorrant Cardinal" },
      { id: "agk", name: "Abhorrant Ghoul King" },
      { id: "gorewarden", name: "Abhorrant Gorewarden", pickableInReserve: true },
      { id: "gormayne", name: "Grand Justice Gormayne" },
      { id: "felgryn", name: "High Falconer Felgryn" },
      { id: "terrorgheist", name: "Abhorrant Ghoul King on Royal Terrorgheist" },
      { id: "zombiedragon", name: "Abhorrant Ghoul King on Royal Zombie Dragon" }
    ],
    // Once-per-battle abilities. "always" ones are on for every FEC army;
    // the rest are switched on in the army setup.
    oncePerBattle: [
      {
        id: "frenzy",
        name: "Feeding Frenzy",
        source: "Battle trait",
        timing: "Any combat phase",
        always: true,
        effect: "Pick a friendly FEC HERO in combat. Until the end of the turn, add 1 to the Attacks of melee weapons used by friendly FEC units wholly within 12\" of that HERO."
      },
      {
        id: "magmamap",
        name: "Magma-Tunnel Map",
        source: "Artefact (Sparks of Aqshy)",
        page: "General's Handbook 2026-27",
        timing: "Your movement phase",
        effect: "The bearer, near a Place of Power, can move a nearby friendly unit that is not in combat to another Place of Power, away from enemy units."
      },
      {
        id: "nagash",
        name: "Supreme Lord of the Undead",
        source: "Nagash",
        timing: "Your hero phase",
        effect: "Set up a replacement for a destroyed friendly non-HERO, non-UNIQUE DEATH unit within 12\" of Nagash and more than 9\" from all enemy units."
      }
    ],
    delusions: [
      {
        id: "pageant",
        name: "A Splendid Pageant",
        source: "trait",
        effect: [
          "Friendly FEC units wholly within 12\" of a friendly FEC HERO that Run can treat a run roll of 1–3 as 4.",
          "A friendly FEC INFANTRY HERO in combat range of a friendly FEC INFANTRY unit of 5+ models can't be seen by enemy units more than 6\" away."
        ]
      },
      {
        id: "banquet",
        name: "A Glorious Banquet",
        source: "trait",
        effect: [
          "Add 1 to hit rolls for combat attacks made by friendly FEC units that charged this turn while they are wholly within 12\" of a friendly FEC HERO."
        ]
      },
      {
        id: "onetrueking",
        name: "The One True King",
        source: "ushoran",
        effect: [
          "Add 1 to run and charge rolls for friendly FEC units.",
          "Subtract 1 from run and charge rolls for enemy units.",
          "Friendly SERFS melee weapons have Anti-charge (+1 Rend) while wholly within friendly territory and they did not charge this turn."
        ]
      },
      {
        id: "musicians",
        name: "Musicians, Play!",
        source: "archregent",
        effect: [
          "Subtract 1 from hit rolls for shooting attacks that target friendly FEC units wholly within 12\" of a friendly FEC HERO."
        ]
      },
      {
        id: "liturgy",
        name: "Banishing Liturgy",
        source: "cardinal",
        effect: [
          "Add 2 to banishment rolls for friendly FEC units.",
          "Friendly FEC units have Ward (4+) against damage inflicted by SPELL, PRAYER and MANIFESTATION abilities."
        ]
      },
      {
        id: "honour",
        name: "Code of Honour",
        source: "agk",
        effect: [
          "Add 1 to the Damage characteristic of melee weapons used by friendly non-UNIQUE FEC HEROES when attacking an enemy HERO."
        ]
      },
      {
        id: "defenders",
        name: "Defenders of the Kingdom",
        source: "gorewarden",
        effect: [
          "While the Gorewarden is on the battlefield: add 1 to charge rolls for friendly FEC units wholly within 12\" of a friendly FEC HERO, or add 2 instead if that unit was set up this turn.",
          "Can be picked while the Gorewarden is patrolling the borders (in reserve)."
        ]
      },
      {
        id: "regicide",
        name: "Accusations of Regicide",
        source: "gormayne",
        effect: [
          "Add 1 to the Damage characteristic of melee weapons used by friendly SERFS and KNIGHTS units wholly within 12\" of a friendly FEC HERO that had damage points allocated to it this turn."
        ]
      },
      {
        id: "felgryn",
        name: "Sir Felgryn is Abroad!",
        source: "felgryn",
        effect: [
          "Subtract 10 from the control scores of enemy units in combat with friendly SERFS units or friendly non-HERO FEC MONSTER or BEAST units."
        ]
      },
      {
        id: "menagerie",
        name: "A Majestic Menagerie",
        source: "terrorgheist",
        effect: [
          "Add 1 to the Attacks characteristic of Companion melee weapons used by friendly FEC units wholly within 12\" of a friendly FEC HERO."
        ]
      },
      {
        id: "forthekingdom",
        name: "For the Kingdom!",
        source: "zombiedragon",
        effect: [
          "Add 1 to charge rolls for friendly KNIGHTS and friendly FEC MONSTERS wholly within 12\" of a friendly FEC HERO.",
          "Add 2 instead if they are wholly within 12\" of a friendly Abhorrant Ghoul King on Royal Zombie Dragon."
        ],
        updates: [{ page: 43 }]
      }
    ]
  },

  // Armies of Renown. Each replaces the FEC battle traits, so there are no
  // delusions. kind: "passive" | "turn" (once per turn) | "battle" (once per battle)
  // | "other". "optional" items are switched on in setup (heroic traits, artefacts).
  // "round" ties a trait to a single battle round.
  armies: [
    {
      id: "knights",
      name: "Knights of New Summercourt",
      short: "New Summercourt",
      requirement: "Must include Ushoran. Can include non-UNIQUE Abhorrants, Nobles, Varghulf Courtiers and KNIGHTS units. No Regiments of Renown.",
      abilities: [
        { id: "colours", name: "The Summerking's Colours", kind: "battle", timing: "Deployment phase", effect: "Pick a unit with standard bearers. While they live, nearby NEW SUMMERCOURT units get better control scores; once they are slain, those control scores go down instead." },
        { id: "duel", name: "A Duel, Good Sir!", kind: "turn", timing: "Any combat phase", effect: "Challenge the enemy general (you must if Ushoran is fighting them). Your opponent accepts, and the two must target each other, or refuses, and their general strikes last." },
        { id: "shadow", name: "In Their Sire's Shadow", kind: "battle", timing: "Any charge phase", effect: "If Ushoran is not in combat and has not run or retreated this turn, pick up to 2 NEW SUMMERCOURT KNIGHTS units in his combat range that are in the same position. Roll 2D6: Ushoran moves up to that far and must end within half an inch of a visible enemy unit. If he charged, those units can each charge using the same roll, ending within 3\" of him.", updates: [{ page: 43 }] },
        { id: "vow", name: "The Knight's Vow", kind: "turn", timing: "Any combat phase", effect: "Roll for your units that did not charge, one after another, until you roll a 6. That unit can use a second FIGHT ability this phase, then strikes last." },
        { id: "nightmarish", name: "Nightmarish Charge", kind: "passive", timing: "Passive", effect: "Subtract 1 from hit rolls for attacks that target NEW SUMMERCOURT units that charged this turn." },
        { id: "errantry", name: "Red Errantry Hosts", kind: "turn", timing: "Your movement phase", effect: "Set up a replacement for a destroyed KNIGHTS unit with half its models, wholly within friendly territory." },
        { id: "lance", name: "Tip of the King's Lance", kind: "other", optional: true, source: "Heroic trait", timing: "Any combat phase", effect: "If this HERO charged this turn, it can move up to 2D6\" through enemy models and must end in combat." },
        { id: "coronet", name: "Feted Coronet", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Ward (4+) for the bearer until a friendly NEW SUMMERCOURT unit is destroyed." }
      ]
    },
    {
      id: "equinox",
      name: "The Equinox Feast",
      short: "Equinox Feast",
      requirement: "Must include High Falconer Felgryn. Can include non-UNIQUE, non-MONSTER HEROES and SERFS units. No Regiments of Renown.",
      abilities: [
        { id: "parade", name: "The Equinox Parade", kind: "passive", round: 1, timing: "Battle round 1", effect: "Bonus to run rolls and extra distance when retreating." },
        { id: "falconry", name: "A Display of Falconry", kind: "turn", round: 2, timing: "Battle round 2 · any charge phase", effect: "Roll for each enemy unit that charged this phase: on a 2+ it suffers D3 mortal damage." },
        { id: "dance", name: "The Ritual Dance", kind: "passive", round: 3, timing: "Battle round 3", effect: "Larger pile-in moves when fighting units with champions, musicians or standard bearers." },
        { id: "eat", name: "Eat Your Fill!", kind: "passive", round: 4, timing: "Battle round 4", effect: "After a unit uses a FIGHT ability, heal it if damaged, otherwise return up to 3 slain models." },
        { id: "merry", name: "Make Merry 'Til the Morn", kind: "passive", round: 5, timing: "Battle round 5", effect: "Ward (4+) for units near two or more other friendly units." },
        { id: "revelries", name: "Lord of Revelries", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Ignore the first damage point allocated to this HERO each phase." },
        { id: "sceptre", name: "Broken Sceptre of the Solstice", kind: "battle", optional: true, source: "Artefact", timing: "Your movement phase", effect: "Set up a replacement for a destroyed EQUINOX FEAST unit near a friendly EQUINOX FEAST unit." }
      ]
    }
  ],

  spearhead: {
    // FAQ on the Delusions and Madness ability, shown with the delusion roll.
    madness: {
      updates: [{ page: 44, faq: true }]
    },
    // Charnel Watch Spearhead: Delusions and Madness.
    delusions: [
      {
        id: "greatfeast",
        name: "Delusion of the Great Feast",
        effect: [
          "When picked, every friendly unit on the battlefield gets Heal (1). SERFS units return D3 slain models instead."
        ]
      },
      {
        id: "knightlyhost",
        name: "Delusion of the Knightly Host",
        effect: [
          "If the unmodified charge roll for a friendly HERO or KNIGHTS unit is 8+, add 1 to hit rolls for that unit's combat attacks for the rest of the turn."
        ]
      },
      {
        id: "sentinel",
        name: "Delusion of the Sentinel",
        effect: [
          "Add 1 to ward rolls for friendly units while every model in the unit is contesting an objective."
        ]
      },
      {
        id: "hunter",
        name: "Delusion of the Hunter",
        effect: [
          "Add 1 to wound rolls for combat attacks made by friendly units that have no models contesting an objective."
        ]
      }
    ],
    defaultAvailable: ["greatfeast", "knightlyhost"],
    oncePerBattle: []
  }
};
