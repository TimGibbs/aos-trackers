// Delusion data for Flesh-eater Courts, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.

window.FEC_DATA = {
  // Rules Updates document the `updates` notes below were checked against.
  rulesUpdates: "December 2026",

  // Where the latest official rules are published. `for` lists the mode and
  // army ids each one covers.
  sources: [
    { name: "Battletome: Flesh-eater Courts (2025)", covers: "Battle traits, delusions, battle formations, heroic traits, artefacts, lores, warscrolls, and the Knights of New Summercourt and Equinox Feast Armies of Renown", where: "Printed book", for: ["matched", "knights", "equinox"] },
    { name: "Scourge of Aqshy: Flesh-eater Courts", covers: "Fool's Cap, Flayed Flags and Ring of Nightmarish Visions artefacts, and the Noble Pursuits", where: "Free download from Warhammer Community", download: true, for: ["matched"] },
    { name: "Scourge of Ghyran: Flesh-eater Courts", covers: "Impassioned Serfs and Questing Courtiers battle formations, Monstrous Traits, and Scourge of Ghyran warscrolls for the Abhorrant Ghoul King and Abhorrant Gorewarden", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["matched"] },
    { name: "General's Handbook 2026-27", covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["matched"] },
    { name: "Spearhead: Charnel Watch", covers: "Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["spearhead"] },
    { name: "Spearhead: Carrion Retainers", covers: "Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["retainers"] }
  ],

  // Battle formations. `perTurn` ones join the once-per-turn list. `was` is
  // the id of the tick that older saves used.
  formations: [
    { id: "echelon", name: "Knightly Echelon", ability: { id: "f-echelon", name: "Sound the Charge", source: "Knightly Echelon", timing: "Passive", effect: "Add 1 to the Rend of melee weapons used by friendly KNIGHTS units that charged this turn while they are wholly within 12\" of a friendly FEC HERO." } },
    { id: "hunt", name: "The Royal Hunt", perTurn: true, ability: { id: "f-hunt", name: "Like Snapping Hounds", source: "The Royal Hunt", timing: "End of any turn", effect: "Each friendly SERFS unit in combat makes a pile-in move. Then pick an enemy unit in combat with it and roll a D3: on a 2+, inflict that much mortal damage on the enemy unit." } },
    { id: "manor", name: "Lords of the Manor", ability: { id: "f-manor", name: "Raise the Banners", source: "Lords of the Manor", timing: "Passive", effect: "When another ability returns slain models to a friendly unit that is not in combat, a SERFS unit gets 1 more model back. A KNIGHTS unit gets 1 more on a 4+.", updates: [{ page: 44 }] } },
    { id: "menagerie", name: "Royal Menagerie", ability: { id: "f-menagerie", name: "Indulge, My Pretties", source: "Royal Menagerie", timing: "Passive", effect: "Applies to friendly non-HERO FEC MONSTERS and BEASTS wholly within 12\" of a friendly FEC HERO. They can use a RAMPAGE ability on their warscroll even if another friendly MONSTER has already used it this turn. If they charge with an unmodified charge roll of 9+, they have STRIKE-FIRST for the rest of the turn." } },
    { id: "serfs", was: "sog-serfs", name: "Impassioned Serfs", ability: { id: "f-serfs", name: "Overwhelming Hordes", source: "Impassioned Serfs (Scourge of Ghyran, not current)", timing: "Any combat phase, 1 command point", effect: "Pick a friendly SERFS unit that is in combat and did not charge this turn, and an enemy unit in combat with it. That enemy unit can't make pile-in moves for the rest of the turn." } },
    { id: "questing", was: "sog-courtiers", name: "Questing Courtiers", ability: { id: "f-questing", name: "The Blessing of the Chalice", source: "Questing Courtiers (Scourge of Ghyran, not current)", timing: "Passive", effect: "Friendly FEC HEROES that have destroyed a unit this battle have Ward (5+)." } }
  ],

  // Options ticked under Your army. Ticked ones show as cards. Those with kind
  // "battle" or "turn" also join the once-per-battle or once-per-turn list.
  options: [
    {
      name: "Heroic traits and artefacts",
      hint: "HEROES only.",
      items: [
        { id: "stronger", name: "Stronger in Madness", source: "Heroic trait", timing: "Passive", effect: "Ignore the first damage point allocated to this HERO each phase. Weapon abilities, other than Companion, have no effect for combat attacks that target them." },
        { id: "beyond-reason", name: "Savage Beyond Reason", source: "Heroic trait", timing: "Passive", effect: "Add 1 to the Attacks of this HERO's melee weapons, Companion weapons included, if they didn't use a FIGHT ability in the previous turn. Add 2 instead until they first use a FIGHT ability this battle." },
        { id: "taskmaster", name: "Cruel Taskmaster", source: "Heroic trait", timing: "Your charge phase", effect: "Pick a friendly non-HERO FEC unit wholly within 12\" of this HERO. You can re-roll its charge rolls this turn." },
        { id: "femur", name: "The Splintered Femur", source: "Artefact", timing: "End of your turn", effect: "Pick an enemy unit in combat with the bearer and roll a D3. On a 2+, pick one: inflict that much mortal damage on it; lower its power level by 1 (to a minimum of 0) until the start of your next turn; or, if it is a MANIFESTATION, banish it.", updates: [{ page: 44 }] },
        { id: "vestments", name: "Charnel Vestments", source: "Artefact", timing: "Passive", effect: "The bearer has PRIEST (1), or adds 1 to its chanting rolls if it is already a PRIEST. A WIZARD with this can't use SPELL and PRAYER abilities in the same phase." },
        { id: "pennant", name: "The Grisly Pennant", source: "Artefact", timing: "Any combat phase", effect: "If the bearer charged this turn, pick an enemy unit in combat with it and roll a dice. On a 6, or if you beat its Control characteristic, for the rest of the turn subtract 1 from its hit rolls for combat attacks and add 1 to hit rolls for friendly combat attacks that target it." },
        { id: "magmamap", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: "General's Handbook 2026-27" },
        { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: "General's Handbook 2026-27" },
        { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: "General's Handbook 2026-27" }
      ]
    },
    {
      name: "Scourge of Aqshy",
      hint: { "Noble Pursuit": "For a non-HERO INFANTRY or CAVALRY unit." },
      items: [
        { id: "soa-cap", name: "Fool's Cap", source: "Artefact (Scourge of Aqshy)", timing: "Any movement phase, 1 rage dice", effect: "Pick a visible enemy unit within 12\" of the bearer. If your opponent's fury level is lower than yours, theirs goes up by 1 (to a maximum of 7). For the rest of the turn, add 1 to the target's charge rolls, but it must end charges within 1/2\" of the bearer if it can. While it is in combat with the bearer, subtract 1 from hit rolls for its combat attacks that don't target the bearer." },
        { id: "soa-flags", name: "Flayed Flags", source: "Artefact (Scourge of Aqshy)", timing: "Your hero phase", effect: "Pick an objective you don't control within 18\" of the bearer. Until the start of your next turn, your opponent can't spend rage dice on Fight Through the Pain for units contesting it." },
        { id: "soa-ring", name: "Ring of Nightmarish Visions", source: "Artefact (Scourge of Aqshy)", timing: "Any combat phase", effect: "Pick an enemy unit in combat with the bearer and roll dice equal to your fury level, adding 1 to each if the bearer charged this turn. Each 4+ inflicts 1 mortal damage on it." },
        { id: "soa-homage", kind: "battle", name: "Homage and Fealty", source: "Noble Pursuit (Scourge of Aqshy)", timing: "Deployment phase", effect: "A KNIGHTS unit picks a friendly SERFS unit wholly within 12\" of it, or the other way round. For the rest of the battle, add 1 to save rolls for both units while they are within 3\" of and visible to each other." },
        { id: "soa-chivalry", name: "Defenders of Chivalry", source: "Noble Pursuit (Scourge of Aqshy)", timing: "Passive", effect: "While your fury level is 7, add 1 to the Rend of this unit's melee weapons." },
        { id: "soa-squires", name: "Loyal Squires", source: "Noble Pursuit (Scourge of Aqshy)", timing: "Any charge phase", effect: "Pick an enemy unit in combat with a friendly Varghulf Courtier. Add 2 to this unit's charge rolls this phase, but it must end any charge in combat with that enemy unit." }
      ]
    },
    {
      name: "Scourge of Ghyran",
      hint: "For MONSTERS.",
      items: [
        { id: "sog-revered", name: "Revered Monstrosity", source: "Monstrous Trait (Scourge of Ghyran)", timing: "Passive", effect: "Add 1 to hit rolls for combat attacks with Companion weapons made by other friendly non-UNIQUE FEC MONSTERS while they are wholly within 12\" of this unit." },
        { id: "sog-savage", name: "Savage Abomination", source: "Monstrous Trait (Scourge of Ghyran)", timing: "Passive", effect: "Add 1 to the Attacks of this unit's Companion melee weapons." },
        { id: "sog-resilient", name: "Horribly Resilient", source: "Monstrous Trait (Scourge of Ghyran)", timing: "End of any turn", effect: "Heal (D3) this unit, or Heal (2D3) if it is not a HERO." }
      ]
    }
  ],

  matched: {
    // Errata to the A Kingdom Deluded battle trait, shown with the delusion roll.
    kingdomDeluded: {
      updates: [{ page: 44 }]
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
        effect: "Pick a friendly FEC HERO in combat. Until the end of the turn, add 1 to the Attacks of melee weapons, Companion weapons included, used by friendly FEC units wholly within 12\" of that HERO."
      },
      {
        id: "nagash",
        name: "Supreme Lord of the Undead",
        holder: true,
        source: "Nagash",
        timing: "Your hero phase",
        effect: "Set up a replacement for a destroyed friendly non-HERO, non-UNIQUE DEATH unit wholly within 12\" of Nagash and more than 9\" from all enemy units."
      }
    ],
    // Once per turn (army) battle traits.
    perTurn: [
      { id: "royal-blood", name: "Royal Blood", source: "Battle trait", timing: "Your hero phase", effect: "Heal (D3) any number of friendly ABHORRANTS." },
      { id: "subjects", name: "Summon Loyal Subjects", source: "Battle trait", timing: "Your movement phase, 1 command point", effect: "Pick a friendly ABHORRANT and a destroyed friendly SERFS or KNIGHTS unit. Set up a replacement with half its models (rounding up) wholly within 6\" of a battlefield edge and more than 9\" from all enemy units." },
      { id: "muster", name: "Muster Guard", source: "Battle trait", timing: "Your movement phase", effect: "Each friendly NOBLES unit returns up to 3 slain models to a friendly SERFS unit, or 1 slain model to a friendly KNIGHTS unit, wholly within 12\" of it. The same unit can't get models back from this more than once per turn." }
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
        updates: [{ page: 44 }]
      }
    ]
  },

  // Spell, prayer and manifestation lores, shown for reference.
  lores: [
    {
      name: "Lore of Madness",
      items: [
        { id: "l-feast", name: "Charnel Feast", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster and inflict D3 mortal damage on it. You can also pick a friendly SERFS unit within 6\" of the target: return 1 slain model to it for each damage point allocated." },
        { id: "l-deranged", name: "Deranged Transformation", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly FEC INFANTRY or CAVALRY unit wholly within 12\" of the caster. Until the start of your next turn, add 2\" to its Move and add 1 to wound rolls for its combat attacks." },
        { id: "l-miasma", name: "Miasma of Madness", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Until the start of your next turn, it suffers 1 mortal damage for each unmodified hit roll of 1 it makes for combat attacks, once the fight is resolved." }
      ]
    },
    {
      name: "Rites of Delusion",
      items: [
        { id: "l-excom", name: "Excommunication!", source: "Prayer · chanting value 4, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the chanter. Until the start of your next turn, ignore positive modifiers to its save rolls. On a chanting roll of 10+, it can't make ward rolls either." },
        { id: "l-conviction", name: "Charnel Conviction", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible friendly FEC unit wholly within 12\" of the chanter. It has Ward (5+) until the start of your next turn. On a chanting roll of 10+, pick a second unit." },
        { id: "l-favour", name: "The Summerking's Favour", source: "Prayer · chanting value 5", timing: "Your hero phase", effect: "Pick a visible friendly FEC HERO, other than Nagash, wholly within 12\" of the chanter. Add 1 to the Damage of their melee weapons this turn. On a chanting roll of 10+, you can instead let them use 2 FIGHT abilities this turn: after the first, they have STRIKE-LAST for the rest of the turn." }
      ]
    },
    {
      name: "Manifested Insanity",
      items: [
        { id: "l-barricade", name: "Summon Cadaverous Barricade", source: "Manifestation · casting value 6", timing: "Your hero phase", effect: "If you have no Cadaverous Barricade on the battlefield, set one up wholly within 18\" of the caster, visible to them." },
        { id: "l-stampede", name: "Summon Corpsemare Stampede", source: "Manifestation · casting value 6", timing: "Your hero phase", effect: "If you have no Corpsemare Stampede on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." },
        { id: "l-chalice", name: "Summon Chalice of Ushoran", source: "Manifestation · casting value 6", timing: "Your hero phase", effect: "If you have no Chalice of Ushoran on the battlefield, set one up wholly within 12\" of the caster, visible to them." }
      ]
    }
  ],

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
        { id: "colours", name: "The Summerking's Colours", kind: "battle", timing: "Deployment phase", effect: "Pick a friendly NEW SUMMERCOURT unit with standard bearers. While it has any, add 10 to the control scores of friendly NEW SUMMERCOURT units wholly within 24\" of it. Once they are all slain, subtract 5 from the control scores of friendly NEW SUMMERCOURT units for the rest of the battle." },
        { id: "duel", name: "A Duel, Good Sir!", kind: "turn", timing: "Any combat phase", effect: "Challenge the enemy general (you must if Ushoran is fighting them). Your opponent picks: accept, and for the rest of the turn all of the attacks the two make when they use FIGHT abilities must target each other; or refuse, and their general has STRIKE-LAST for the rest of the turn." },
        { id: "shadow", name: "In Their Sire's Shadow", kind: "battle", timing: "Any charge phase", effect: "If Ushoran is not in combat and has not run or retreated this turn, pick up to 2 NEW SUMMERCOURT KNIGHTS units in his combat range that are also not in combat and have not run or retreated this turn. Roll 2D6: Ushoran moves up to that far and must end within half an inch of a visible enemy unit. If he does, he has charged, and those units can then each use the Charge ability, even in the enemy turn. They can use the same roll, and must end within 3\" of him.", updates: [{ page: 44 }] },
        { id: "vow", name: "The Knight's Vow", kind: "turn", timing: "Any combat phase", effect: "Roll a dice for each friendly NEW SUMMERCOURT unit that did not charge this turn, one at a time, and stop when you roll a 6. That unit can use 2 FIGHT abilities this phase. After the first, it has STRIKE-LAST for the rest of the turn." },
        { id: "nightmarish", name: "Nightmarish Charge", kind: "passive", timing: "Passive", effect: "Subtract 1 from hit rolls for attacks that target NEW SUMMERCOURT units that charged this turn." },
        { id: "errantry", name: "Red Errantry Hosts", kind: "turn", timing: "Your movement phase", effect: "Set up a replacement for a destroyed KNIGHTS unit with half its models (rounding up), wholly within friendly territory, wholly within 6\" of a battlefield edge and more than 9\" from all enemy units." },
        { id: "lance", name: "Tip of the King's Lance", kind: "other", optional: true, source: "Heroic trait", timing: "Any combat phase", effect: "If this HERO charged this turn, it can move up to 2D6\" through enemy models and must end in combat." },
        { id: "coronet", name: "Feted Coronet", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Ward (4+) for the bearer until a friendly NEW SUMMERCOURT unit is destroyed." },
        { id: "k-deranged", name: "Deranged Transformation", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly NEW SUMMERCOURT INFANTRY or CAVALRY unit wholly within 12\" of the caster. Until the start of your next turn, add 2\" to its Move and add 1 to wound rolls for its combat attacks." },
        { id: "k-miasma", name: "Miasma of Madness", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Until the start of your next turn, it suffers 1 mortal damage for each unmodified hit roll of 1 it makes for combat attacks, once the fight is resolved." },
        { id: "k-excom", name: "Excommunication!", kind: "other", source: "Prayer, chanting value 4, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the chanter. Until the start of your next turn, ignore positive modifiers to its save rolls. On a chanting roll of 10+, it can't make ward rolls either." },
        { id: "k-stampede", name: "Summon Corpsemare Stampede", kind: "other", source: "Manifestation lore, casting value 6", timing: "Your hero phase", effect: "If you have no Corpsemare Stampede on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." }
      ]
    },
    {
      id: "equinox",
      name: "The Equinox Feast",
      short: "Equinox Feast",
      requirement: "Must include High Falconer Felgryn. Can include non-UNIQUE, non-MONSTER HEROES and SERFS units. No Regiments of Renown.",
      abilities: [
        { id: "parade", name: "The Equinox Parade", kind: "passive", round: 1, timing: "Battle round 1", effect: "Add 1 to run rolls for friendly EQUINOX FEAST units for each other friendly EQUINOX FEAST unit that has already run this phase. They can move an extra D6\" when they retreat." },
        { id: "falconry", name: "A Display of Falconry", kind: "turn", round: 2, timing: "Battle round 2 · any charge phase", effect: "Roll a D3 for each enemy unit that charged this phase. On a 2+, it suffers mortal damage equal to the roll." },
        { id: "dance", name: "The Ritual Dance", kind: "passive", round: 3, timing: "Battle round 3", effect: "Friendly EQUINOX FEAST units can pile in 6\" instead of 3\" while in combat with an enemy unit that has any champions, musicians or standard bearers." },
        { id: "eat", name: "Eat Your Fill!", kind: "passive", round: 4, timing: "Battle round 4", effect: "After a friendly EQUINOX FEAST unit uses a FIGHT ability, Heal (D3) it if it is damaged. If it isn't, return up to 3 slain models to it." },
        { id: "merry", name: "Make Merry 'Til the Morn", kind: "passive", round: 5, timing: "Battle round 5", effect: "Friendly EQUINOX FEAST units have WARD (4+) while they are within 3\" of 2 or more other visible friendly EQUINOX FEAST units." },
        { id: "revelries", name: "Lord of Revelries", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Ignore the first damage point allocated to this HERO each phase." },
        { id: "sceptre", name: "Broken Sceptre of the Solstice", kind: "battle", optional: true, source: "Artefact", timing: "Your movement phase", effect: "Set up an identical replacement for a destroyed EQUINOX FEAST unit wholly within 6\" of a friendly EQUINOX FEAST unit and more than 9\" from all enemy units. The bearer can use this after being destroyed, but only to replace itself.", whenDead: "The bearer can still use this, but only to replace itself." },
        { id: "e-flares", name: "Solarite Flares", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a point visible to the caster and roll a dice for each unit, yours and theirs, within 3\" of it. On a 3+, subtract 1 from hit rolls for that unit's attacks until the start of your next turn." },
        { id: "e-mania", name: "A Midsummer Mania", kind: "other", source: "Prayer, chanting value 4, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of the chanter that this prayer hasn't targeted this turn. Return D3 slain models to it, or D3+3 on a chanting roll of 8+." },
        { id: "e-chalice", name: "Summon Chalice of Ushoran", kind: "other", source: "Manifestation lore, casting value 6", timing: "Your hero phase", effect: "If you have no Chalice of Ushoran on the battlefield, set one up wholly within 12\" of the caster and visible to them." }
      ]
    }
  ],

  spearhead: {
    // FAQ on the Delusions and Madness ability, shown with the delusion roll.
    madness: {
      updates: [{ page: 45, faq: true }]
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
    // Your general has one of these, or Almost Lucid, which is built in.
    enhancements: {
      name: "Enhancement",
      hint: "Your general can have one of these instead of Almost Lucid.",
      items: [
        { id: "challenge", kind: "battle", name: "A Worthy Challenge", source: "Enhancement", timing: "Any combat phase", effect: "Pick an enemy unit in combat with your general that started the battle with 3 or fewer models. Your opponent accepts, and this phase your general and that unit must aim all their attacks at each other, or refuses, and that unit has STRIKE-LAST for the rest of the phase." },
        { id: "companion", name: "Companion of the Hunt", source: "Enhancement", timing: "End of any turn", effect: "If your general is not in combat, they can move 3\", but not into combat." },
        { id: "choirmaster", kind: "battle", name: "Choirmaster", source: "Enhancement", timing: "Your shooting phase", effect: "Pick a visible enemy unit within 6\" of your general. For the rest of the turn, add 1 to the Damage of friendly units' ranged weapons for attacks that target it." }
      ]
    }
  },

  // Spearhead: Carrion Retainers. The core makes its page, and faction.js adds
  // the noble deeds points.
  retainers: {
    name: "Carrion Retainers",
    traits: [
      { id: "cr-frenzy", kind: "passive", name: "Feeding Frenzy", source: "Battle trait", timing: "Passive", effect: "Add 1 to the Attacks of melee weapons used by friendly units wholly within 12\" of a friendly HERO with 6 noble deeds points." }
    ],
    deeds: {
      max: 6,
      hint: "After a friendly HERO's FIGHT ability, give them 1 noble deeds point for each damage point it allocated, up to 6.",
      heroes: [
        { id: "archregent", name: "Abhorrant Archregent (general)" },
        { id: "varghulf", name: "Varghulf Courtier" }
      ],
      // Summon Loyal Subjects: what a HERO can spend points on.
      summon: { name: "Summon Loyal Subjects", timing: "Your movement phase", effect: "Spend any number of a HERO's noble deeds points to return slain models to units within 9\" of them: 1 point for each Cryptguard model, and 2 points for each Morbheg Knight." },
      spends: [
        { name: "1 Cryptguard", cost: 1 },
        { name: "1 Morbheg Knight", cost: 2 }
      ]
    },
    regiment: [
      { id: "cr-defenders", kind: "passive", name: "Defenders of the Realm", source: "Regiment ability", timing: "Passive", effect: "Add 1 to save rolls for friendly units that are contesting an objective you control." },
      { id: "cr-crusading", kind: "passive", name: "Crusading Army", source: "Regiment ability", timing: "Passive", effect: "Add 1 to run rolls and charge rolls for friendly units." }
    ],
    enhancements: [
      { id: "cr-chalice", kind: "battle", name: "Blood-river Chalice", source: "Enhancement", timing: "Your hero phase", effect: "Heal (2D3) your general." },
      { id: "cr-oration", kind: "turn", name: "Rousing Oration", source: "Enhancement", timing: "Your hero phase", effect: "Roll a dice for each other friendly unit wholly within 12\" of your general. For each 5+, give your general 1 noble deeds point." },
      { id: "cr-victuals", kind: "turn", name: "Crimson Victuals", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of your general and make a casting roll of 2D6. On a 6+, inflict D3 mortal damage on it. Then, if your Cryptguard are within 6\" of it, you can return 1 slain model to them for each damage point allocated." },
      { id: "cr-cloak", kind: "passive", name: "Ulguan Cloak", source: "Enhancement", timing: "Passive", effect: "Your general is not visible to enemy models more than 12\" away from them." }
    ]
  }
};
