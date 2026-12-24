// Rules data for Slaves to Darkness, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const SIGIL = "If you have no Eightfold Doom-sigil on the battlefield, set one up wholly within 12\" of the caster and visible to them.";

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "November 2026",

    sources: [
      { name: "Battletome: Slaves to Darkness (2024)", covers: "Battle traits, battle formations, heroic traits, artefacts, Ensorcelled Banners, lores, the Nexus Chaotica and the Legion of the First Prince Army of Renown", where: "Printed book", for: ["battletome", "first-prince"] },
      { name: "Scourge of Aqshy: Slaves to Darkness", covers: "Aelfskin Scroll, Darkflame Pendant and Rune of Murder artefacts, and the Brands of the Dark Gods", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Slaves to Darkness", covers: "Chaos Horde and Champions of Chaos battle formations, and the Fell Artefacts", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: "General's Handbook 2026-27", covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Rules of Renown: Armies of Renown", covers: "The Swords of Chaos and Tribes of the Snow Peaks", where: "Free download from Warhammer Community", download: true, for: ["swords", "snow-peaks"] },
      { name: "Spearhead: Bloodwind Legion", covers: "Bloodwind Legion Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["bloodwind"] },
      { name: "Spearhead: Darkoath Raiders", covers: "Darkoath Raiders Spearhead rules", where: "Printed in Battletome: Slaves to Darkness (2024)", for: ["raiders"] }
    ],

    // ---------- Battle traits ----------

    traits: {
      eye: { name: "Eye of the Gods", source: "Battle trait", timing: "Once per battle, deployment phase", effect: "Pick a friendly non-UNIQUE WARRIORS OF CHAOS or DARKOATH HERO as your champion. It gains D3 Dark Apotheosis points each time it uses a FIGHT ability, and D3 at the end of each of your turns if it is contesting an objective wholly outside your territory." },
      apotheosis: { name: "Dark Apotheosis", source: "Battle trait", timing: "Once per battle, any hero phase", effect: "Pick a friendly unit with 8 or more Dark Apotheosis points, then pick Aura of Chaos or Daemonhood.", updates: [{ page: 69 }, { page: 71, faq: true }] },
      aura: { id: "aura", name: "Aura of Chaos", source: "Dark Apotheosis", timing: "Any hero phase", effect: "Heal all the damage on the champion. It has WARD (5+) for the rest of the battle." },
      prince: { id: "prince", name: "Daemonhood", source: "Dark Apotheosis", timing: "Any hero phase", effect: "Set up a Daemon Prince within 1\" of the champion, then remove the champion. The Daemon Prince keeps its enhancements, its Pledge to Chaos keyword and its place as your general, or picks a keyword if it had none. It costs no points and doesn't need to be on your roster. Manifestations the champion summoned are removed from play." },
      pledge: { name: "Pledge to Chaos", source: "Battle trait", timing: "Once per turn, your hero phase", effect: "Pick a friendly non-UNIQUE SLAVES TO DARKNESS unit on the battlefield with no Pledge to Chaos keyword. It gains one of the 4 keywords for the rest of the battle.", updates: [{ page: 71, faq: true }] }
    },

    // The Pledge to Chaos keywords. `perTurn` ones join the once-per-turn list.
    gods: [
      { id: "khorne", name: "Khorne", rule: { id: "g-khorne", name: "Pledged to Khorne", source: "Battle trait", timing: "Passive", effect: "Add 1 to the Attacks of melee weapons used by friendly PLEDGED TO KHORNE units." } },
      { id: "tzeentch", name: "Tzeentch", perTurn: true, rule: { id: "g-tzeentch", name: "Pledged to Tzeentch", source: "Battle trait", timing: "Your movement phase", effect: "Pick a friendly PLEDGED TO TZEENTCH unit and roll 2D6. Pick a point within that many inches of it, then set the unit up again wholly within 6\" of that point and more than 9\" from all enemy units." } },
      { id: "nurgle", name: "Nurgle", rule: { id: "g-nurgle", name: "Pledged to Nurgle", source: "Battle trait", timing: "Passive", effect: "Friendly PLEDGED TO NURGLE units have WARD (6+), or WARD (5+) if they already had WARD (6+)." } },
      { id: "slaanesh", name: "Slaanesh", rule: { id: "g-slaanesh", name: "Pledged to Slaanesh", source: "Battle trait", timing: "Your charge phase", effect: "This turn, you can roll 1 extra dice for charge rolls for friendly PLEDGED TO SLAANESH units (up to 3 dice), then discard one of your choice.", updates: [{ page: 69 }] } }
    ],

    // HEROES that can be picked for Eye of the Gods.
    champions: ["Chaos Lord", "Chaos Lord on Daemonic Mount", "Chaos Lord on Karkadrak", "Chaos Sorcerer Lord", "Exalted Hero of Chaos", "Darkoath Chieftain", "Darkoath Chieftain on Warsteed", "Darkoath Warqueen", "Another HERO"],

    // Other non-UNIQUE units that can take a Pledge to Chaos keyword.
    // The Daemon Prince is the only one that can have a keyword before the
    // battle, picked during army composition.
    prince: "Daemon Prince",
    units: ["Centaurion Marshal", "Chaos Chariot", "Chaos Chosen", "Chaos Furies", "Chaos Knights", "Chaos Legionnaires", "Chaos Spawn", "Chaos Warriors", "Darkoath Fellriders", "Darkoath Marauders", "Darkoath Savagers", "Darkoath Wilderfiend", "Fomoroid Crusher", "Gaunt Summoner", "Gaunt Summoner on Disc of Tzeentch", "Gorebeast Chariot", "Mindstealer Sphiranx", "Mutalith Vortex Beast", "Ogroid Myrmidon", "Ogroid Theridons", "Raptoryx", "Slaughterbrute", "Varanguard", "Another unit"],

    // ---------- Battle formations ----------

    formations: [
      { id: "legion", name: "Legion of Chaos", ability: { id: "f-united", name: "United in Darkness", source: "Legion of Chaos", timing: "Passive", effect: "While you have a WARRIORS OF CHAOS HERO and another DAEMON HERO or DARKOATH HERO on the battlefield, add 2 to the control scores of friendly SLAVES TO DARKNESS units contesting an objective wholly outside your territory." } },
      { id: "despoilers", name: "Despoilers", perTurn: true, ability: { id: "f-serve", name: "You Will Serve!", source: "Despoilers", timing: "End of your turn", effect: "Pick a friendly Daemon Prince and a visible friendly non-DAEMON, non-UNIQUE SLAVES TO DARKNESS unit wholly within 12\" of it that has no Ensorcelled Banner. That unit loses its Pledge to Chaos keywords and gains the Daemon Prince's.", updates: [{ page: 69 }] } },
      { id: "godswrath", name: "Godswrath Warband", perTurn: true, ability: { id: "f-onslaught", name: "Ironclad Onslaught", source: "Godswrath Warband", timing: "End of your turn", effect: "Pick an objective contested by any friendly units and put a defiled token next to it. Then roll a D3 for each enemy unit contesting an objective with one of your defiled tokens. On a 2+, it suffers that much mortal damage.", updates: [{ page: 69 }] } },
      { id: "horde", name: "Darkoath Horde", perTurn: true, ability: { id: "f-rally", name: "Rally the Tribes", source: "Darkoath Horde", timing: "Your movement phase, 1 command point", effect: "If you have a DARKOATH HERO on the battlefield, pick a destroyed friendly non-HERO, non-UNIQUE DARKOATH unit. Set up a replacement with half its models (rounding up) wholly within 6\" of a battlefield edge and more than 3\" from all enemy units.", updates: [{ page: 69 }] } },
      { id: "chaos-horde", name: "Chaos Horde", perTurn: true, ability: { id: "f-devotees", name: "Devotees of Ruin", source: "Chaos Horde (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "Pick a friendly WARRIORS OF CHAOS unit, then up to 2 visible friendly DARKOATH units with no Pledge to Chaos keyword wholly within 12\" of it. They have the same keyword as it until the start of your next turn." } },
      { id: "champions", name: "Champions of Chaos", ability: { id: "f-paragons", name: "Paragons of Darkness", source: "Champions of Chaos (Scourge of Ghyran, not current)", timing: "Passive", effect: "Add 2 to the Attacks of melee weapons used by friendly non-MONSTER SLAVES TO DARKNESS HEROES." } }
    ],

    // ---------- Enhancements ----------

    // Options ticked under Your army. Ticked ones show as cards. Those with
    // kind "battle" or "turn" also join the once-per-battle or once-per-turn
    // list. A `god` gives the holder that Pledge to Chaos keyword.
    options: [
      {
        name: "Heroic traits and artefacts",
        hint: "From the battletome and the General's Handbook. HEROES only.",
        items: [
          { id: "favoured", name: "Favoured of the Pantheon", source: "Heroic trait", timing: "Passive", effect: "If this HERO is picked for Eye of the Gods, it gains 3 Dark Apotheosis points.", updates: [{ page: 69 }] },
          { id: "deathmonger", kind: "battle", name: "Deathmonger", source: "Heroic trait", timing: "Any combat phase", effect: "This HERO can use 2 FIGHT abilities this phase. After the first, it has STRIKE-LAST for the rest of the turn." },
          { id: "radiance", kind: "turn", name: "Radiance of Dark Glory", source: "Heroic trait", timing: "Any hero phase", effect: "Roll a dice for each damaged friendly unit wholly within 12\" of this HERO. On a 3+, Heal (1) it, or Heal (3) if it is a MONSTER." },
          { id: "puppet", kind: "battle", name: "Infernal Puppet", source: "Artefact", timing: "Start of any turn", effect: "Pick a visible enemy WIZARD within 24\" of the bearer. For the rest of the turn, each time it is picked to use a SPELL ability, it suffers D3 mortal damage first. If that destroys it, the spell has no effect." },
          { id: "crown", name: "The Conqueror's Crown", source: "Artefact", timing: "Passive", effect: "Subtract 5 from the control scores of enemy INFANTRY units in combat with the bearer." },
          { id: "twist-rune", kind: "battle", name: "Realmwarper's Twist-rune", source: "Artefact", timing: "Your hero phase", effect: "Pick a terrain feature within 12\" of the bearer. It is Obscuring until the start of your next turn. Then roll a dice for each model, yours and theirs, within 1\" of it. Each 5+ inflicts 1 mortal damage on that model's unit." },
          { id: "magmamap", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: "General's Handbook 2026-27" },
          { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: "General's Handbook 2026-27" },
          { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: "General's Handbook 2026-27" }
        ]
      },
      {
        name: "Ensorcelled Banner",
        hint: "For an INFANTRY or CAVALRY unit with a standard bearer. The keyword lasts all battle; the rest works while the unit has a standard bearer.",
        items: [
          { id: "b-dread", name: "The Dread Banner", source: "Ensorcelled Banner", timing: "Passive", effect: "Enemy units can't use commands while they are in combat with this unit." },
          { id: "b-rage", god: "khorne", name: "The Banner of Rage", source: "Ensorcelled Banner", timing: "Passive", effect: "This unit is PLEDGED TO KHORNE. Add 1 to wound rolls for its combat attacks." },
          { id: "b-blasted", god: "tzeentch", name: "The Blasted Standard", source: "Ensorcelled Banner", timing: "Passive", effect: "This unit is PLEDGED TO TZEENTCH. It has WARD (4+) against damage from shooting attacks." },
          { id: "b-eroding", god: "nurgle", name: "The Eroding Icon", source: "Ensorcelled Banner", timing: "Passive", effect: "This unit is PLEDGED TO NURGLE. Attacks that target it can't score critical hits; treat them as normal hits." },
          { id: "b-flesh", god: "slaanesh", name: "The Banner of Screaming Flesh", source: "Ensorcelled Banner", timing: "Passive", effect: "This unit is PLEDGED TO SLAANESH. If it charged this turn, add 1 to the Attacks of its melee weapons for the rest of the turn.", updates: [{ page: 69 }] }
        ]
      },
      {
        name: "Scourge of Aqshy",
        hint: "Brands of the Dark Gods are for a non-HERO INFANTRY unit.",
        items: [
          { id: "soa-scroll", kind: "battle", name: "Aelfskin Scroll", source: "Artefact (Scourge of Aqshy)", timing: "Reaction: opponent declared a SPELL ability for a WIZARD within 18\" of the bearer", effect: "Pick a visible friendly SLAVES TO DARKNESS WIZARD within 18\" of the bearer. Once the enemy spell is resolved, that WIZARD can use a SPELL ability as if it were your hero phase, with the same casting roll as the enemy spell. It doesn't count towards the WIZARD's number of spells this phase." },
          { id: "soa-pendant", name: "Darkflame Pendant", source: "Artefact (Scourge of Aqshy)", timing: "Passive", effect: "Subtract 1 from the Damage of weapons used for attacks that target the bearer.", page: "Scourge of Aqshy: Slaves to Darkness, changed in the December 2026 update" },
          { id: "soa-murder", kind: "battle", name: "Rune of Murder", source: "Artefact (Scourge of Aqshy)", timing: "Any combat phase", effect: "Pick one of the bearer's melee weapons. Either inflict 3 mortal damage on the bearer and double the weapon's Attacks for the rest of the turn, or add D6 to its Attacks for the rest of the turn." },
          { id: "soa-bonds", kind: "battle", name: "Brand of Unbreakable Bonds", source: "Brand of the Dark Gods (Scourge of Aqshy)", timing: "Your movement phase", effect: "Remove this unit and set it up again wholly within 3\" of an objective you control and not in combat. It can't charge this turn." },
          { id: "soa-apoplexy", name: "Brand of Apoplexy", source: "Brand of the Dark Gods (Scourge of Aqshy)", timing: "Passive", effect: "While your fury level is 7, add 1 to the Damage of this unit's weapons." },
          { id: "soa-unaligned", name: "Brand of the Unaligned", source: "Brand of the Dark Gods (Scourge of Aqshy)", timing: "Your hero phase", effect: "This unit loses its Pledge to Chaos keywords, then gains one you haven't picked for it earlier in the battle. It can't use this if it has an Ensorcelled Banner.", updates: [{ page: 32 }] }
        ]
      },
      {
        name: "Fell Artefacts (Scourge of Ghyran)",
        hint: "Not current: these were for the General's Handbook 2025-26 season.",
        items: [
          { id: "sog-amulet", kind: "turn", name: "Amulet of Chaos", source: "Artefact (Scourge of Ghyran, not current)", timing: "End of any turn", effect: "Pick a visible enemy unit within 12\" of the bearer, and a friendly DARKOATH INFANTRY unit in combat with it if you like. Roll a D3. On a 2+, inflict that much mortal damage on the enemy unit and return that many slain models to the friendly one." },
          { id: "sog-shackle", name: "The Varanite Shackle", source: "Artefact (Scourge of Ghyran, not current)", timing: "Passive", effect: "Friendly SLAVES TO DARKNESS units that aren't WARRIORS OF CHAOS have WARD (6+) while they are wholly within 12\" of the bearer." },
          { id: "sog-head", name: "Head of the Unworthy", source: "Artefact (Scourge of Ghyran, not current)", timing: "Passive", effect: "If a friendly SLAVES TO DARKNESS HERO with any Dark Apotheosis points is destroyed, the bearer gains 8 Dark Apotheosis points." }
        ]
      },
      {
        name: "Faction terrain",
        items: [
          { id: "nexus", holder: false, name: "Nexus Chaotica", source: "Faction terrain", timing: "Your hero phase", effect: "Gathers power points to spend on casting rolls and mortal damage. Tick it to track them." }
        ]
      }
    ],

    // Nexus Chaotica power points.
    nexus: {
      max: 12,
      draw: { name: "Draw Power", source: "Nexus Chaotica", timing: "Your hero phase", effect: "Roll a dice. The Nexus Chaotica gains that many power points, to a maximum of 12." },
      spend: [
        { id: "n-sorcery", cost: 3, name: "Infernal Sorcery", source: "Nexus Chaotica", timing: "Your hero phase", effect: "Pick a friendly SLAVES TO DARKNESS WIZARD within 3\" of the Nexus Chaotica. Add 1 to its casting rolls this turn." },
        { id: "n-corrupt", cost: 9, name: "Corrupt the Realms", source: "Nexus Chaotica", timing: "Your hero phase", effect: "Pick an objective or terrain feature within 24\" of the Nexus Chaotica, then any number of enemy units within 3\" of it. Roll a D3 for each. On a 2+, it suffers that much mortal damage." }
      ]
    },

    // Spell and manifestation lores, shown for reference.
    lores: [
      {
        name: "Lore of the Damned",
        items: [
          { id: "l-curse", name: "Spite-tongue Curse", source: "Spell · casting value 5, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the caster and inflict 3 mortal damage on it. If the spell fails or is unbound, the caster suffers D3 mortal damage." },
          { id: "l-binding", name: "Binding Damnation", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the caster. It has STRIKE-LAST until the start of your next turn." },
          { id: "l-speed", name: "Daemonic Speed", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly SLAVES TO DARKNESS unit wholly within 12\" of the caster. This turn, roll 1 extra dice for its charge rolls (up to 3 dice)." }
        ]
      },
      {
        name: "Manifestations of Malevolence",
        items: [
          { id: "l-daemonrift", name: "Summon Darkfire Daemonrift", source: "Manifestation · casting value 7", timing: "Your hero phase", effect: "If you have no Darkfire Daemonrift on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." },
          { id: "l-sigil", name: "Summon Eightfold Doom-sigil", source: "Manifestation · casting value 7", timing: "Your hero phase", effect: SIGIL },
          { id: "l-rupture", name: "Summon Realmscourge Rupture", source: "Manifestation · casting value 7", timing: "Your hero phase", effect: "If you have no Realmscourge Rupture on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `widget` is a panel in
    // faction.js.
    armies: [
      {
        id: "first-prince",
        name: "Legion of the First Prince",
        short: "First Prince",
        requirement: "Be'lakor, Daemon Princes, Eternus, Varanguard, Chaos Sorcerer Lords, Chaos Legionnaires, Chaos Furies, Centaurion Marshals and LEGION OF THE FIRST PRINCE DAEMON units. Regiments of Renown are allowed.",
        abilities: [
          { id: "first-damned", name: "First-damned Prince", kind: "passive", timing: "Passive", effect: "Be'lakor has WARD (4+) while any friendly non-HERO LEGION OF THE FIRST PRINCE DAEMON units are in his combat range. Each time he makes a successful ward roll, allocate 1 damage point to one of those units, with no ward roll, after his damage sequence.", updates: [{ page: 70 }] },
          { id: "storm", name: "Storm of Blackened Blades", kind: "battle", timing: "Your combat phase", effect: "Pick a friendly Eternus in combat and up to 2 friendly non-HERO, non-DAEMON LEGION OF THE FIRST PRINCE units wholly within 12\" of it. Add 1 to the Attacks of the targets' melee weapons this turn." },
          { id: "reinforcements", name: "Daemonic Reinforcements", kind: "turn", timing: "Any movement phase, 1 command point", effect: "Pick a destroyed friendly non-HERO LEGION OF THE FIRST PRINCE DAEMON INFANTRY or CAVALRY unit. Set up a replacement with half its models (rounding up) wholly within 12\" of a friendly Be'lakor and more than 9\" from all enemy units." },
          { id: "favour", name: "Bestow Favour", kind: "turn", timing: "Your hero phase", effect: "If Be'lakor is on the battlefield, pick a non-HERO LEGION OF THE FIRST PRINCE unit. Until the start of your next turn, add 5 to its control score. A DAEMON unit also adds 1 to its save rolls; any other unit has WARD (6+)." },
          { id: "cantrip", name: "Dark Cantrip", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "Pick up to 3 visible enemy units within 18\" of the caster. Inflict 1 mortal damage on each." },
          { id: "shroud", name: "Shroud in Darkness", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly LEGION OF THE FIRST PRINCE unit wholly within 12\" of the caster and not in combat. It can move D6\", but not into combat. Until the start of your next turn, enemy units more than 12\" away can't see it." },
          { id: "a-sigil", name: "Summon Eightfold Doom-sigil", kind: "other", source: "Manifestation lore, casting value 7", timing: "Your hero phase", effect: SIGIL },
          { id: "marshal", name: "Dread Marshal", kind: "turn", optional: true, source: "Heroic trait", timing: "Any charge phase", effect: "Pick up to 3 friendly units wholly within 12\" of this HERO. Add 1 to their charge rolls this turn." },
          { id: "dagger", name: "Black Ritual Dagger", kind: "turn", optional: true, source: "Artefact", timing: "Reaction: you declared a SPELL ability for a friendly unit wholly within 12\" of the bearer", effect: "Allocate 1 damage point to the bearer. Then you can re-roll the casting roll." }
        ]
      },
      {
        id: "swords",
        name: "The Swords of Chaos",
        short: "Swords of Chaos",
        requirement: "Archaon the Everchosen, Abraxia and Varanguard. No Regiments of Renown.",
        widget: "demands",
        // Demands of the Dark Gods: pick one each battle round.
        demands: [
          { id: "khorne", name: "Khorne", rule: { name: "Demand of Khorne", source: "Demands of the Dark Gods", timing: "This battle round", effect: "Add 1 to the Rend of melee weapons used by friendly SWORDS OF CHAOS units." } },
          { id: "tzeentch", name: "Tzeentch", rule: { name: "Demand of Tzeentch", source: "Demands of the Dark Gods", timing: "Now", effect: "Pick a visible enemy unit within 9\" of a friendly SWORDS OF CHAOS unit that is not in combat and roll a dice. On a 3+, inflict that much mortal damage on it." } },
          { id: "nurgle", name: "Nurgle", rule: { name: "Demand of Nurgle", source: "Demands of the Dark Gods", timing: "This battle round", effect: "Heal (D3) each friendly SWORDS OF CHAOS unit. Then pick one that healed any damage this turn: it has WARD (6+) until the start of the next battle round." } },
          { id: "slaanesh", name: "Slaanesh", rule: { name: "Demand of Slaanesh", source: "Demands of the Dark Gods", timing: "This battle round", effect: "Add 2\" to the Move of friendly SWORDS OF CHAOS units." } }
        ],
        abilities: [
          { id: "demands", name: "Demands of the Dark Gods", kind: "other", timing: "Start of each battle round", effect: "Pick one of the four Demands." },
          { id: "first-circle", name: "Knights of the First Circle", kind: "other", timing: "Deployment phase", effect: "If you have more SWORDS OF CHAOS units on the battlefield than in reserve, set up one that hasn't been deployed in reserve in the Ruinous Skies." },
          { id: "descent", name: "Descent from Ruinous Skies", kind: "other", timing: "Your movement phase", effect: "Set up a friendly unit from the Ruinous Skies anywhere on the battlefield more than 9\" from all enemy units." },
          { id: "titles", name: "First Circle Titles", kind: "passive", extraPicks: { count: 2, types: ["First Circle Title"] }, timing: "Army composition", effect: "Your army can have up to 3 First Circle Titles. They are for Varanguard units only, with no more than 1 each." },
          { id: "grimroot", name: "The Grimroot Order", kind: "passive", optional: true, source: "First Circle Title", timing: "Passive", effect: "Add 1 to this unit's Health." },
          { id: "tamers", name: "Tamers of Haradh's Torment", kind: "passive", optional: true, source: "First Circle Title", timing: "Passive", effect: "Add 1 to the Damage of this unit's Companion weapons." },
          { id: "hounds", name: "The Hounds Apocalyptus", kind: "passive", optional: true, source: "First Circle Title", timing: "Passive", effect: "While this unit is wholly within enemy territory, add 1 to the Attacks of its melee weapons." },
          { id: "blackstorm", name: "The Blackstorm Apostates", kind: "passive", optional: true, source: "First Circle Title", timing: "Passive", effect: "Add 3\" to this unit's Move." },
          { id: "betrayers", name: "Betrayers of the Anvilking", kind: "passive", optional: true, source: "First Circle Title", timing: "Passive", effect: "This unit has WARD (6+)." }
        ]
      },
      {
        id: "snow-peaks",
        name: "Tribes of the Snow Peaks",
        short: "Snow Peaks",
        requirement: "DARKOATH units only. No Regiments of Renown.",
        widget: "oaths",
        // OATH abilities, paid for with oath points. `repeat`: it can be used
        // in more than one phase of the same turn.
        oaths: [
          { id: "crow", cost: 1, name: "Speed of the Blood Crow", timing: "Your charge phase", effect: "Pick a friendly SNOW PEAKS unit. It can charge this turn even if it ran." },
          { id: "daemonfire", cost: 1, name: "Daemonfire Weapons", timing: "Your combat phase", effect: "Pick a friendly SNOW PEAKS unit. Add 1 to the Rend of its melee weapons this turn." },
          { id: "hunger", cost: 1, name: "Hunger of Shesh'shan", timing: "Your combat phase", effect: "Pick a friendly SNOW PEAKS unit. Add 1 to the Attacks of its melee weapons this turn." },
          { id: "arkhar", cost: 2, name: "Rage of Arkhar", timing: "Your combat phase", effect: "Pick a friendly SNOW PEAKS unit. It can use 2 FIGHT abilities this phase. After the first, it has STRIKE-LAST for the rest of the turn." },
          { id: "elk", cost: 1, repeat: true, name: "Shroud of the Pale Elk", timing: "Reaction: opponent declared an ATTACK ability", effect: "Used by a friendly SNOW PEAKS unit that the attack targets. It has WARD (4+) for the rest of the turn." },
          { id: "messengers", cost: 2, name: "Messengers of the Gods", timing: "End of any turn", effect: "Pick a destroyed friendly SNOW PEAKS Darkoath Marauders or Fellriders unit. Set up a replacement with half its models (rounding up) wholly within 6\" of a battlefield edge and more than 3\" from all enemy units." }
        ],
        abilities: [
          { id: "pledges", name: "Pledges to the Dark Gods", kind: "passive", timing: "Passive", effect: "Gain 1 oath point each time a friendly SNOW PEAKS unit uses Oath of Bloodshed, Murder, Supremacy, the Marauder, the Raider, Conquest or Dark Sacrifice and its effect is resolved. Spend them on OATH abilities: each once per phase, and one per unit each turn.", updates: [{ page: 30 }] },
          { id: "kinship", name: "Oath of Kinship", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "While this HERO is in the combat range of another friendly SNOW PEAKS unit, add 1 to hit rolls for its attacks." },
          { id: "offering", name: "Grand Offering", kind: "battle", optional: true, source: "Artefact", timing: "Any movement phase", effect: "Pick a friendly SNOW PEAKS Wilderfiend within 9\" of the bearer. It gains D6 sacrifice points." }
        ]
      }
    ],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds.
    spearheads: {
      bloodwind: {
        name: "Bloodwind Legion",
        widget: "eye",
        once: [
          { id: "arrival", name: "Dreaded Arrival", source: "Battle trait", timing: "Your movement phase, from battle round 2", effect: "Your Chaos Knights aren't set up in deployment. Set them up wholly within your territory, within 1\" of a battlefield edge and more than 6\" from all enemy units.", updates: [{ page: 16 }] }
        ],
        perTurn: [],
        reserve: { from: 2, waiting: "Your Chaos Knights start off the battlefield and can arrive from battle round 2.", ready: "Your Chaos Knights can arrive in your movement phase.", arrived: "Your Chaos Knights have arrived." },
        eyeHint: "Once per turn, at the end of any turn, pick a friendly unit that destroyed an enemy unit this turn, or that is out of combat and contesting an objective your opponent doesn't control. Roll on the table for it. It keeps what it gains, and the same ability twice has no extra effect.",
        // Units that can gain abilities. `holder` gives them the dead button.
        units: [
          { id: "u-lord", holder: true, name: "Chaos Lord" },
          { id: "u-warriors-1", holder: true, warriors: true, name: "Chaos Warriors 1" },
          { id: "u-warriors-2", holder: true, warriors: true, name: "Chaos Warriors 2" },
          { id: "u-knights", holder: true, name: "Chaos Knights" },
          { id: "u-chariot", holder: true, name: "Chaos Chariot" }
        ],
        // Why a unit gets to roll on the table.
        rolls: [
          { id: "r-eye", name: "Eye of the Gods", timing: "End of any turn" },
          { id: "r-lord", name: "Favoured of the Pantheon", timing: "Your hero phase", unit: "u-lord", need: "Roll a dice for the Chaos Lord first: it rolls on the table on a 4+." },
          { id: "r-banner", name: "The Dread Banner", timing: "Start of the first battle round", regiment: "sh-banner" }
        ],
        // The Eye of the Gods table. A 1 does nothing and a 6 picks any.
        gifts: [
          { id: "tzeentch", roll: 2, name: "Ward of Tzeentch", effect: "WARD (6+)" },
          { id: "slaanesh", roll: 3, name: "Grace of Slaanesh", effect: "+1 to run rolls" },
          { id: "nurgle", roll: 4, name: "Blessing of Nurgle", effect: "−1 to wound rolls against it" },
          { id: "khorne", roll: 5, name: "Fury of Khorne", effect: "+1 Rend on melee weapons" }
        ],
        regiment: [
          { id: "sh-conquerors", kind: "passive", name: "Fierce Conquerors", source: "Regiment ability", timing: "Passive", effect: "Add 3 to the control scores of friendly Chaos Warriors units." },
          { id: "sh-banner", kind: "other", name: "The Dread Banner", source: "Regiment ability", timing: "Once per battle, start of the first battle round", effect: "Pick a friendly Chaos Warriors unit and roll on the Eye of the Gods table for it.", updates: [{ page: 16 }] }
        ],
        enhancements: [
          { id: "m-khorne", kind: "passive", name: "Mark of Khorne", source: "Enhancement", timing: "Passive", effect: "Add 1 to the Rend of your general's melee weapons if they charged this turn." },
          { id: "m-nurgle", kind: "passive", name: "Mark of Nurgle", source: "Enhancement", timing: "Passive", effect: "Subtract 1 from wound rolls for combat attacks that target your general." },
          { id: "m-tzeentch", kind: "battle", name: "Mark of Tzeentch", source: "Enhancement", timing: "Your movement phase", effect: "Pick a friendly unit on the battlefield other than your general. Set it up again wholly within 6\" of your general and more than 6\" from all enemy units. It can't use MOVE abilities for the rest of the phase." },
          { id: "m-slaanesh", kind: "passive", name: "Mark of Slaanesh", source: "Enhancement", timing: "Passive", effect: "Your general has STRIKE-FIRST." }
        ]
      },
      raiders: {
        name: "Darkoath Raiders",
        widget: "oath",
        once: [],
        perTurn: [],
        oathHint: "Once per turn, in your hero phase, you can reveal a battle tactic card from your hand as your oath for the turn. If you score its battle tactic, set the card aside: you can still use its command later, and it doesn't count towards your 3 cards. If you use its command first, it is discarded as normal.",
        regiment: [
          { id: "sh-arkhar", kind: "turn", name: "Rage of Arkhar", source: "Regiment ability", timing: "Any combat phase", effect: "Pick a friendly unit in combat. Add 1 to the Attacks and Rend of its melee weapons this turn, but not its Companion weapons.", updates: [{ page: 70 }] },
          { id: "sh-invaders", kind: "turn", name: "Fearless Invaders", source: "Regiment ability", timing: "Your movement phase", effect: "Pick a friendly unit in combat. If it retreats this turn, it suffers no mortal damage and can still charge later in the turn." }
        ],
        enhancements: [
          { id: "e-blade", kind: "passive", name: "Bloodthirsty Blade", source: "Enhancement", timing: "Passive", effect: "Your general's Rune-etched Axe has Rend 2." },
          { id: "e-raids", kind: "turn", name: "Champion of Raids", source: "Enhancement", timing: "Your charge phase", effect: "Pick another friendly unit wholly within 12\" of your general. It can re-roll charge rolls this turn." },
          { id: "e-talisman", kind: "passive", name: "Godshadow Talisman", source: "Enhancement", timing: "Passive", effect: "Your general has WARD (4+)." },
          { id: "e-ritualist", kind: "passive", name: "Fell Ritualist", source: "Enhancement", timing: "Passive", effect: "Each time you draw battle tactic cards while your general is on the battlefield, you can draw 1 extra, then put 1 card from your hand on the bottom of your deck." }
        ]
      }
    }
  };
})();
