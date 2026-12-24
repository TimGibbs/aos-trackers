// Rules data for Hedonites of Slaanesh, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const SOA = "Scourge of Aqshy: Hedonites of Slaanesh";
  const GHB = "General's Handbook 2026-27";
  const SUMMON = "Pick a Dreadful Visage, Mesmerising Mirror or Wheels of Excruciation that you don't have on the battlefield and that wasn't removed from play this turn. Set it up wholly within 12\" of the caster and visible to them. A Dreadful Visage or Wheels of Excruciation must also be more than 9\" from all enemy units.";

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Hedonites of Slaanesh (2026)", covers: "Battle traits, battle formations, heroic traits, artefacts, lores, the Fane of Slaanesh, and the Court of the Godlings and Decadent Host Armies of Renown", where: "Printed book", for: ["battletome", "godlings", "decadent"] },
      { name: SOA, covers: "The Agonisingly Elusive, Incensed and Arcane Magnetism heroic traits, and the All-consuming Obsessions", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Hedonites of Slaanesh", covers: "Pretenders and Invaders battle formations, and the Hedonistic Obsessions heroic traits", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Spearhead: Blades of the Lurid Dream", covers: "Blades of the Lurid Dream Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["luriddream"] },
      { name: "Spearhead: Epicurean Revellers", covers: "Epicurean Revellers Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["epicurean"] }
    ],

    // ---------- Battle traits ----------

    traits: {
      paragons: { name: "Paragons of Slaanesh", timing: "Start of your turn", effect: "If you have fewer than 3 PARAGONS on the battlefield, pick a HEDONITES OF SLAANESH unit that hasn't been a PARAGON this battle. It becomes one. Units with PARAGON on their warscroll count towards the 3. If you ever have more than 3, remove PARAGONS from the battlefield until you have 3." },
      fall: { name: "Fall from Grace", timing: "Passive", effect: [
        "A non-UNIQUE PARAGON stops being one if a single use of a non-ATTACK ability allocates 3 or more damage points to it,",
        "or if it charges on an unmodified charge roll of 5 or less (after re-rolls),",
        "or if a spell it casts is miscast (after re-rolls)."
      ] }
    },

    // Each can be used once per turn, and a unit can only use one TEMPTATION
    // ability per turn. `user` says who can use it: "paragon" (a non-UNIQUE
    // PARAGON) or "hero". With `choices`, one of them applies: you pick it if
    // the user is a PARAGON, and your opponent does if not. An `aura` lasts
    // until your next turn starts.
    temptations: [
      { id: "arcana", name: "Sensuous Arcana", user: "paragon", timing: "Your hero phase", needs: "It must have cast a spell this turn.", aura: "+1 to casting rolls", effect: "Until the start of your next turn, while the user is a PARAGON, add 1 to casting rolls for visible friendly HEDONITES OF SLAANESH units wholly within 12\" of it." },
      { id: "barbs", name: "Cutting Barbs", user: "hero", timing: "Any movement phase", effect: "Pick an enemy unit in combat with the HERO.", choices: [
        { id: "rise", name: "Rise to the Insults", effect: "Its control score can't be higher than 1 this turn." },
        { id: "turnaside", name: "Turn Aside", effect: "Add 1 to hit rolls for friendly HEDONITES OF SLAANESH attacks that target it this turn." }
      ] },
      { id: "glance", name: "Beguiling Glance", user: "hero", timing: "Any shooting phase", effect: "Pick a visible enemy unit within 12\" of the HERO.", choices: [
        { id: "succumb", name: "Succumb", effect: "If it charges this turn, it can't end that move further from the HERO." },
        { id: "resist", name: "Resist", effect: "Subtract 2 from its charge rolls this turn." }
      ] },
      { id: "revels", name: "Chief of Revels", user: "paragon", timing: "Your charge phase", needs: "It must have charged this turn.", aura: "+2 to charge rolls", effect: "Until the start of your next turn, while the user is a PARAGON, add 2 to charge rolls for friendly HEDONITES OF SLAANESH units wholly within 12\" of it." },
      { id: "vanity", name: "Enthralling Vanity", user: "hero", timing: "Any combat phase", effect: "Pick a visible enemy unit within 12\" of the HERO.", choices: [
        { id: "mesmerised", name: "Mesmerised", effect: "Friendly HEDONITES OF SLAANESH weapons, Companion ones too, have Crit (2 Hits) against it this turn." },
        { id: "gaze", name: "Break their Gaze", effect: "Weapon abilities have no effect for its combat attacks this turn, except Companion." }
      ] },
      { id: "agility", name: "Excess of Agility", user: "paragon", timing: "Any combat phase", effect: "This turn, while the user is a PARAGON and in combat, subtract 1 from hit rolls for attacks that target visible friendly HEDONITES OF SLAANESH units wholly within 12\" of it." }
    ],

    // `hero` and `unique` decide which TEMPTATION abilities a unit can use.
    // `paragon` is on its warscroll. `temptation` is a TEMPTATION ability on
    // its warscroll, which counts as its one for the turn.
    units: [
      { name: "Bladebringer on Exalted Chariot", hero: true }, { name: "Contorted Epitome", hero: true },
      { name: "Dexcessa", hero: true, unique: true }, { name: "Glutos Orscollion", hero: true, unique: true, paragon: true },
      { name: "Infernal Enrapturess", hero: true }, { name: "Keeper of Secrets", hero: true },
      { name: "Lord of Hubris", hero: true, temptation: { name: "You First, I Insist", timing: "Any combat phase" } },
      { name: "Lord of Hysteria", hero: true, temptation: { name: "Master of the Revels", timing: "Your hero phase" } },
      { name: "Lord of Pain", hero: true }, { name: "Shalaxi Helbane", hero: true, unique: true, paragon: true },
      { name: "Shardspeaker of Slaanesh", hero: true },
      { name: "Sigvald", hero: true, unique: true, paragon: true, temptation: { name: "Gaze Upon My Magnificence and Weep", timing: "Any combat phase" } },
      { name: "Syll'Esske", hero: true, unique: true }, { name: "Synessa", hero: true, unique: true },
      { name: "The Masque", hero: true, unique: true }, { name: "Thricefold Discord", hero: true },
      { name: "Blissbarb Archers" }, { name: "Blissbarb Seekers" }, { name: "Daemonettes" }, { name: "Fiends" }, { name: "Hellflayer" },
      { name: "Hellstriders" }, { name: "Myrmidesh Painbringers" }, { name: "Seeker Chariot" }, { name: "Seekers" },
      { name: "Slaangor Fiendbloods" }, { name: "Slickblade Seekers" }, { name: "Symbaresh Twinsouls" },
      { name: "Another HERO", hero: true }, { name: "Another unit" }
    ],

    // ---------- Battle formations ----------

    formations: [
      { id: "carnival", name: "Depraved Carnival", perTurn: true, ability: { id: "f-sin", name: "In Search of Sin", source: "Depraved Carnival", timing: "End of any turn", effect: "Pick up to 3 friendly HEDONITES OF SLAANESH INFANTRY units. Each can move D6\". They can only end that move in combat with units they were already in combat with." } },
      { id: "artisans", name: "Artisans of Torment", perTurn: true, ability: { id: "f-sadistic", name: "Sadistic Tendencies", source: "Artisans of Torment", timing: "Your combat phase, 1 command point", effect: "Pick a friendly HEDONITES OF SLAANESH unit and an enemy unit in combat with it that was allocated any damage points this turn. For the rest of the turn, all the friendly unit's combat attacks must target that enemy unit, and its melee weapons have +1 Attacks." } },
      { id: "cavalcade", name: "Godseeker Cavalcade", ability: { id: "f-spoor", name: "Godly Spoor", source: "Godseeker Cavalcade", timing: "Passive", effect: "Friendly HEDONITES OF SLAANESH units can charge in the same turn they ran, while they are wholly within 9\" of a battlefield edge." } },
      { id: "dreamers", name: "Lurid Dreamers", perTurn: true, ability: { id: "f-phantasmagoria", name: "Amidst the Phantasmagoria", source: "Lurid Dreamers", timing: "Enemy shooting phase", effect: "Pick a friendly HEDONITES OF SLAANESH unit that was allocated any damage points by an enemy ability this turn. Set it up again more than 9\" from all enemy units." } },
      { id: "pretenders", name: "Pretenders", ability: { id: "f-prodigy", name: "Prodigy of Excess", source: "Pretenders (Scourge of Ghyran, not current)", extraPicks: { count: 1, types: ["Heroic trait"] }, timing: "Deployment phase", effect: "Once per battle, give a friendly HEDONITES OF SLAANESH HERO that has an artefact a heroic trait from the battletome or the Hedonistic Obsessions table." } },
      { id: "invaders", name: "Invaders", ability: { id: "f-revellers", name: "Ecstatic Revellers", source: "Invaders (Scourge of Ghyran, not current)", timing: "Passive", effect: "Friendly SYBARITE INFANTRY units' melee weapons have +1 Rend while the units are wholly outside friendly territory." } }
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
          { id: "centre", kind: "turn", name: "Centre of Attention", source: "Heroic trait", timing: "Any hero phase", effect: "Pick a visible enemy unit within 12\" and roll a dice. On a 3+, both of these apply for the rest of the turn while this HERO is wholly within 12\" of the centre of the battlefield and visible to that unit. Subtract 1 from hit rolls for its attacks that target your other HEDONITES OF SLAANESH units. Add 1 to hit rolls for those units' combat attacks that target it." },
          { id: "dilettante", kind: "battle", name: "Dilettante", source: "Heroic trait", timing: "Your movement phase", effect: "Set up this HERO again more than 9\" from all enemy units." },
          { id: "vitality", kind: "turn", name: "Unseemly Vitality", source: "Heroic trait", timing: "End of any turn", effect: "Heal D3 on this HERO." },
          { id: "visage", name: "Bashful Visage", source: "Artefact", timing: "Passive", effect: "Friendly non-MONSTER, non-WAR MACHINE HEDONITES OF SLAANESH units wholly within 6\" of the bearer can't be seen by enemy units more than 12\" from them." },
          { id: "crown", kind: "battle", name: "Crown of the Ur-Slaanesh", source: "Artefact", timing: "Your movement phase, 1 command point", effect: "Pick a friendly non-HERO HEDONITES OF SLAANESH INFANTRY unit that has been destroyed. Set up a replacement with half its models (rounding up) wholly within 12\" of the bearer and more than 9\" from all enemy units." },
          { id: "misrule", kind: "turn", name: "The Rod of Misrule", source: "Artefact", timing: "End of any turn", effect: "Pick another visible friendly HEDONITES OF SLAANESH unit wholly within 12\" of the bearer. When it uses Power Through this turn, it can target an enemy unit even if that unit's Health isn't lower than its own." },
          { id: "magmamap", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: GHB },
          { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: GHB },
          { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: GHB }
        ]
      },
      {
        name: "Scourge of Aqshy",
        hint: { "Heroic trait": "HEROES only.", "All-consuming Obsession": "For non-HERO HEDONITES OF SLAANESH INFANTRY or CAVALRY units." },
        items: [
          { id: "soa-elusive", kind: "turn", name: "Agonisingly Elusive", source: "Heroic trait (Scourge of Aqshy)", timing: "Any movement phase", effect: "Pick an enemy unit in combat with this HERO. In your opponent's turn, first roll a dice: nothing happens unless you roll a 3+. Inflict D3 mortal damage on the unit. Then this HERO must move up to their Move characteristic. They can pass through enemy combat ranges but can't end in combat. This is a CORE ability." },
          { id: "soa-incensed", kind: "turn", name: "Incensed", source: "Heroic trait (Scourge of Aqshy)", timing: "Your hero phase, 1 command point", effect: "Pick an objective within 6\" of this HERO. Until the start of your next turn, enemy units more than 9\" away can't see a friendly HEDONITES OF SLAANESH unit while all its models are contesting that objective." },
          { id: "soa-magnetism", kind: "turn", name: "Arcane Magnetism", source: "Heroic trait (Scourge of Aqshy)", timing: "Any combat phase", effect: "If this HERO has 3 or more damage points, they can use a SPELL ability as if it were your hero phase, the spell were UNLIMITED and they were a WIZARD (1)." },
          { id: "soa-control", name: "Obsession with Control", source: "All-consuming Obsession (Scourge of Aqshy)", timing: "Deployment phase", effect: "Pick an objective. For the rest of the battle, while this unit is contesting it, the unit has WARD (5+) and adds 5 to its control score." },
          { id: "soa-form", name: "Obsession with Form", source: "All-consuming Obsession (Scourge of Aqshy)", timing: "Reaction: you declared Run for this unit", effect: "Subtract 1 from hit rolls for attacks that target this unit for the rest of the turn." },
          { id: "soa-pain", kind: "turn", name: "Obsession with Pain", source: "All-consuming Obsession (Scourge of Aqshy)", timing: "Any combat phase, 1 rage dice", effect: "Use this if the unit is damaged. If your opponent's fury level is lower than yours, they raise it by 1 (to a maximum of 7). Then this unit's melee weapons, except Companion ones, have +1 Rend for the rest of the turn." }
        ]
      },
      {
        name: "Scourge of Ghyran",
        hint: "HEROES only.",
        items: [
          { id: "sog-warlord", kind: "battle", name: "Celebrity Warlord", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Your movement phase, 1 command point", effect: "Pick a friendly non-HERO SYBARITE unit that has been destroyed. Set up a replacement with half its models (rounding up) wholly within 12\" of this HERO and more than 9\" from all enemy units." },
          { id: "sog-temptation", kind: "turn", name: "Master of Temptation", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Enemy hero phase", effect: "Only works if your opponent has temptation dice, which the 2026 battle traits don't give them. Pick a visible enemy unit within 18\" of this HERO. For the rest of the turn, until your opponent uses a temptation dice to replace a roll for it, it can only use CORE abilities. Its passive abilities still work." },
          { id: "sog-perfection", name: "The Need for Perfection", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Passive", effect: "The first time each turn that a friendly non-EUPHORIC unit wholly within 12\" of this HERO makes an unmodified charge, casting, unbinding or banishment roll of 5 or less, it is EUPHORIC for the rest of the turn. The 2026 battle traits don't use EUPHORIC." }
        ]
      },
      {
        name: "Faction terrain",
        hint: "Tick it to track it.",
        items: [
          { id: "fane", holder: false, name: "Fane of Slaanesh", source: "Faction terrain", timing: "Your hero phase", effect: "Can give an enemy unit's weapons the Companion ability. The range grows each battle round." }
        ]
      }
    ],

    // ---------- Faction terrain ----------

    // The enemy has Companion weapons within `base`", plus `step`" for each
    // battle round after the first.
    conduit: { base: 9, step: 3, id: "conduit", name: "Damned Conduit", source: "Fane of Slaanesh", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the Fane and roll a dice. On a 3+, until the start of your next turn, its weapons have the Companion ability while it is within {n}\" of the Fane (this battle round's range; it grows by 3\" each battle round)." },

    // ---------- Lores ----------

    lores: [
      {
        name: "Lore of Extravagance",
        items: [
          { id: "l-frenzy", name: "Hysterical Frenzy", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly HEDONITES OF SLAANESH unit wholly within 12\" of the caster. Add 1 to wound rolls for its combat attacks until the start of your next turn." },
          { id: "l-ecstasy", name: "Last Ecstasy", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly HEDONITES OF SLAANESH unit wholly within 12\" of the caster. Until the start of your next turn, roll a dice each time one of its models is slain by a combat attack while in combat with the attacking unit, or 10 dice if it is a MONSTER. Each 4+ inflicts 1 mortal damage on the attacking unit after it has fought." },
          { id: "l-acquiescence", name: "Overwhelming Acquiescence", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Until the start of your next turn, friendly HEDONITES OF SLAANESH weapons, Companion ones too, have Crit (2 Hits) for attacks that target it." }
        ]
      },
      {
        name: "Manifestations of Depravity",
        items: [
          { id: "l-visage", name: "Summon Dreadful Visage", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: "Set it up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." },
          { id: "l-mirror", name: "Summon Mesmerising Mirror", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: "Set it up wholly within 12\" of the caster and visible to them." },
          { id: "l-wheels", name: "Summon Wheels of Excruciation", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: "Set it up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `widget` is a panel in
    // faction.js.
    armies: [
      {
        id: "godlings",
        name: "Court of the Godlings",
        short: "Godlings",
        requirement: "Dexcessa and Synessa, who can't be in the same regiment, and non-UNIQUE HEDONITES OF SLAANESH DAEMON units only. No Regiments of Renown.",
        widget: "twins",
        abilities: [
          { id: "voice", name: "The Voice and the Talon", kind: "passive", timing: "Passive", effect: "Your Synessa and Dexcessa are TWINS." },
          { id: "slaughter", name: "The More Glorious Slaughter", kind: "turn", timing: "Start of any turn", effect: "If one TWIN destroyed an enemy unit last turn and the other didn't, pick the one that didn't. Units in their regiment add 1 to hit rolls for combat attacks this turn." },
          { id: "shadow", name: "The Longer Shadow", kind: "turn", timing: "Your hero phase", effect: "If one TWIN is contesting an objective you control and the other isn't, pick the one that isn't. Until the start of your next turn, while that TWIN is contesting an objective you control, add 5 to the control scores of units in their regiment." },
          { id: "grander", name: "The Grander Visage", kind: "turn", timing: "Any hero phase", effect: "If either TWIN is damaged, pick the one with fewer damage points, or none. They have WARD (4+) for the rest of the turn." },
          { id: "surge", name: "The Swifter Surge", kind: "turn", timing: "Any charge phase", effect: "If one TWIN charged last turn and the other didn't, pick the one that didn't. This phase, roll 1 more dice for charge rolls for units in their regiment (to a maximum of 3), then remove 1 dice of your choice." },
          { id: "ruse", name: "The More Cunning Ruse", kind: "turn", timing: "End of any turn", effect: "If the TWINS are within 12\" of each other and visible to each other, pick one. Set them up again more than 9\" from all enemy units." },
          { id: "transfusion", name: "Essence Transfusion", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly TWIN to be the donor, and another to heal. Allocate any number of damage points to the donor, with no ward rolls. Heal the other TWIN by twice that number." },
          { id: "whispers", name: "Sibilant Whispers", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Until the start of your next turn, halve its Move while it can see a friendly TWIN. While it can see both, your opponent also rolls 1 fewer dice for its charge rolls (to a minimum of 1)." },
          { id: "furore", name: "Ecstatic Furore", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly TWIN wholly within 12\" of the caster. Until the start of your next turn, add 1 to wound rolls for combat attacks by friendly COURT OF THE GODLINGS units that are wholly within 12\" of that TWIN and visible to them." },
          { id: "summon", name: "Summon Manifestations of Depravity", kind: "other", source: "Spell, casting value 6, summon", timing: "Your hero phase", effect: SUMMON },
          { id: "tethered", name: "Tethered to the Twins", kind: "battle", optional: true, source: "Heroic trait", timing: "Your hero phase", effect: "Pick a friendly TWIN that has been destroyed. Set up an identical replacement within 12\" of this HERO and more than 9\" from all enemy units." },
          { id: "trinket", name: "The Triplet Trinket", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "While a friendly TWIN is within 3\" of the bearer and visible to them, subtract 1 from hit rolls for attacks that target that TWIN or the bearer. While both TWINS are, subtract 1 from hit rolls and wound rolls for attacks that target any of the three." }
        ]
      },
      {
        id: "decadent",
        name: "The Decadent Host",
        short: "Decadent Host",
        requirement: "Sigvald and non-WAR MACHINE SYBARITE units, plus up to 1 Daemonettes unit and up to 1 Contorted Epitome. No Regiments of Renown.",
        widget: "sigvald",
        abilities: [
          { id: "perfection", name: "Perfection Made Manifest", kind: "turn", timing: "Any hero phase", effect: "Pick a visible unit within 3\" of Sigvald, yours or the enemy's, and inflict D3 mortal damage on it. For each model this slays, his melee weapons have +2 Attacks for the rest of the turn." },
          { id: "mirror", name: "The Prince in the Mirror", kind: "other", timing: "Your movement phase", effect: "If Sigvald has been destroyed, set up an identical replacement wholly within 6\" of a friendly Contorted Epitome and not in combat. He can be replaced even if he is already a replacement.", updates: [{ page: 49 }] },
          { id: "wrath", name: "Petulant Wrath", kind: "turn", timing: "Any combat phase", effect: "If Sigvald isn't in combat and didn't charge this turn, pick another friendly DECADENT HOST unit within 1\" of him. Inflict D6 mortal damage on it. Before you remove any slain models, set him up again within 1\" of that unit." },
          { id: "handmaidens", name: "Infernal Handmaidens", kind: "passive", timing: "Passive", effect: "Friendly DECADENT HOST DAEMON units add 1 to wound rolls for combat attacks while Sigvald is within 3\" of them and visible to them." },
          { id: "allfor", name: "All for the Prince", kind: "passive", timing: "Passive", effect: "While Sigvald is within the combat range of another friendly DECADENT HOST SYBARITE unit, he has WARD (2+). For each successful ward roll, allocate 1 damage point to another friendly DECADENT HOST unit within his combat range once his own damage is resolved, with no ward rolls." },
          { id: "important", name: "Important People Have Important Places to Be", kind: "turn", timing: "End of any turn", effect: "If Sigvald isn't contesting an objective, he can move 2D6\", but must end the move contesting one. He can pass through enemy combat ranges but can't end in combat." },
          { id: "diverting", name: "Diverting Excruciation", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "Heal D3 on a visible friendly Sigvald wholly within 12\" of the caster." },
          { id: "visions", name: "Visions of Eternal Bliss", kind: "other", source: "Spell, casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly Sigvald wholly within 12\" of the caster. Until the start of your next turn, he scores critical hits on unmodified hit rolls of 5+." },
          { id: "summon", name: "Summon Manifestations of Depravity", kind: "other", source: "Spell, casting value 6, summon", timing: "Your hero phase", effect: SUMMON },
          { id: "protege", name: "Protégé", kind: "battle", optional: true, source: "Heroic trait", timing: "Reaction: you declared The Prince in the Mirror", effect: "You can set up the replacement Sigvald within 1\" of this HERO instead of near a Contorted Epitome. If you do, this HERO is then destroyed." },
          { id: "mirrorplate", name: "Mirror-plate", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "The bearer's weapons can't have more than 1 Attack. While the bearer is within 3\" of Sigvald and visible to him, add 20 to his control score." }
        ]
      }
    ],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds. `widget` is a panel in
    // faction.js.
    spearheads: {
      luriddream: {
        name: "Blades of the Lurid Dream",
        widget: "depravity",
        traits: [],
        temptations: { name: "Temptations of Slaanesh", updates: [{ page: 15 }] },
        dice: 6, // temptation dice each battle round
        // Cumulative abilities, by depravity points.
        levels: [
          { from: 12, name: "Tantalising Torment", effect: "Friendly units can charge in the same turn they ran." },
          { from: 18, name: "Sadistic Spite", effect: "Friendly units' melee weapons have Crit (Mortal)." },
          { from: 24, name: "Oblivious Indulgence", effect: "Friendly units have WARD (5+)." }
        ],
        regiment: [
          { id: "sh-speed", kind: "battle", name: "Unparalleled Speed", source: "Regiment ability", timing: "Any combat phase", effect: "Pick a friendly unit. It has STRIKE-FIRST this phase." },
          { id: "sh-diversion", kind: "turn", name: "Locus of Diversion", source: "Regiment ability", timing: "Your movement phase", effect: "Pick a friendly unit. This turn, it can retreat and still shoot or charge, or both.", updates: [{ page: 15 }] }
        ],
        enhancements: [
          { id: "e-sceptre", kind: "turn", name: "Sceptre of Domination", source: "Enhancement", timing: "Any combat phase", effect: "Roll a dice for each enemy unit in combat with your general. On a 5+, it has STRIKE-LAST this phase." },
          { id: "e-choir", kind: "turn", name: "Cacophonic Choir", source: "Enhancement", timing: "Your hero phase", effect: "Make a 2D6 casting roll. On a 6+, roll a dice. Each enemy unit within 6\" of your general with a Control characteristic lower than that roll suffers D3 mortal damage. Roll the damage for each unit." },
          { id: "e-mirror", kind: "turn", name: "Twisted Mirror", source: "Enhancement", timing: "Your shooting phase", effect: "Pick an enemy unit within 9\" of your general and roll a dice. On a 4+, subtract 1 from its save rolls until the start of your next turn." },
          { id: "e-pendant", kind: "turn", name: "Pendant of Slaanesh", source: "Enhancement", timing: "Your hero phase", effect: "Heal D3 on your general." }
        ]
      },
      epicurean: {
        name: "Epicurean Revellers",
        widget: "favour",
        traits: [],
        // Favour Most Fickle, by the number of friendly units on the
        // battlefield. Only one applies. The Thricefold Discord counts as a
        // unit for each of its 3 models.
        start: 7,
        favour: [
          { from: 5, name: "5 or more units", effect: "Friendly units have +2 Control." },
          { from: 4, name: "4 units", effect: "Add 1 to hit rolls and wound rolls for friendly units' combat attacks, with Companion weapons too." },
          { from: 3, name: "3 units", effect: "Add 1 to run rolls and charge rolls for friendly units." },
          { from: 2, name: "2 units", effect: "Friendly units have WARD (5+)." },
          { from: 1, name: "1 unit", effect: "Friendly units' melee weapons, Companion ones too, have +2 Attacks." }
        ],
        regiment: [
          { id: "sh-degradation", kind: "passive", name: "Bringers of Degradation", source: "Regiment ability", timing: "Passive", effect: "When it is your turn to pick a unit to fight, you can pick 2 friendly Daemonettes units instead of 1 unit. The second fights immediately after the first." },
          { id: "sh-onslaught", kind: "battle", name: "Daemonic Onslaught", source: "Regiment ability", timing: "Deployment phase", effect: "Pick a friendly Seekers or Fiends unit wholly within 12\" of your general. It can use Normal Move as if it were your movement phase." }
        ],
        enhancements: [
          { id: "e-grace", kind: "passive", name: "Twisted Grace", source: "Enhancement", timing: "Passive", effect: "When your general piles in during a turn they charged, add D6\" to the distance they can move." },
          { id: "e-violence", kind: "battle", name: "Excess of Violence", source: "Enhancement", timing: "Any combat phase", effect: "Pick a visible friendly unit wholly within 12\" of your general. Its melee weapons, Companion ones too, have Crit (2 Hits) until the start of your next turn." },
          { id: "e-courtiers", kind: "passive", name: "High Courtiers", source: "Enhancement", timing: "Passive", effect: "While your general is wholly within the combat range of a friendly Daemonettes unit, both units have WARD (5+)." },
          { id: "e-musk", kind: "battle", name: "Irresistible Soul-musk", source: "Enhancement", timing: "Your movement phase", effect: "Pick a visible friendly Seekers or Fiends unit wholly within 12\" of your general. Set it up again more than 6\" from all enemy units." }
        ]
      }
    }
  };
})();
