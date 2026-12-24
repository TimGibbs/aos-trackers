// Rules data for Sons of Behemat, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  // The effect every battle trait shares. More than one target can have it.
  const BASH = { id: "bash", name: "D3 mortal damage", repeat: true, effect: "Pick an enemy unit in combat with it and roll a D3. On a 2+, inflict that much mortal damage." };

  // Changed by the Rules Updates. Page numbers are left out because they were
  // checked against a listing of the December 2026 document, not the PDF.
  const ERRATA = [{}];

  const GHYRAN = "Scourge of Ghyran, not current";
  const IMPULSE = "Pick a friendly BIG unit that hasn't used a DESTRUCTIVE IMPULSE ability this turn. ";

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Sons of Behemat (2026)", covers: "Battle traits, battle formations, heroic traits, artefacts, Realm-shaking Rampages, lores, and the Matriarch's Mob and Stomper Tribe Armies of Renown", where: "Printed book", for: ["battletome", "matriarch", "stomper"] },
      { name: "Scourge of Aqshy: Sons of Behemat", covers: "Cracked Heels and the Brodd's Bellows prayer lore", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "General's Handbook 2026-27", covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Scourge of Ghyran: Sons of Behemat", covers: "Manskittle Mob and Big Toes battle formations, and the Grabby, Terrifying Hulk and Mega-grump heroic traits", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: "Rules of Renown: Armies of Renown", covers: "King Brodd's Stomp", where: "Free download from Warhammer Community", download: true, for: ["brodd"] },
      { name: "Spearhead: Wallsmasher Stomp", covers: "Wallsmasher Stomp Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["wallsmasher"] },
      { name: "Spearhead: Stone Lobbas", covers: "Stone Lobbas Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["lobbas"] }
    ],

    // ---------- Units ----------

    // `size` is the keyword the battle traits look for. Kragnos and the
    // Ancient Ghyrochs have neither, so only Wrathful Rampaging can pick them.
    units: [
      { id: "beast-smasher", name: "Beast-smasher Mega-Gargant", size: "BIG" },
      { id: "gatebreaker", name: "Gatebreaker Mega-Gargant", size: "BIG" },
      { id: "kraken-eater", name: "Kraken-eater Mega-Gargant", size: "BIG" },
      { id: "warstomper", name: "Warstomper Mega-Gargant", size: "BIG" },
      { id: "brodd", name: "King Brodd", size: "BIG", unique: true },
      { id: "mancrusher", name: "Mancrusher Gargant", size: "LITTLE" },
      { id: "boss-stompers", name: "Boss-stompers", size: "LITTLE" },
      { id: "rock-hurlers", name: "Rock-hurlers", size: "LITTLE" },
      { id: "maegran", name: "Ma Maegran", size: "LITTLE", unique: true },
      { id: "ghyrochs", name: "Ancient Ghyrochs", size: "", unique: true },
      { id: "kragnos", name: "Kragnos", size: "", unique: true }
    ],

    // ---------- Battle traits ----------

    // What a gargant can be in the middle of. All but "horizon" end with the
    // turn.
    states: {
      momentum: "Building momentum",
      ready: "Getting ready",
      first: "STRIKE-FIRST",
      prep: "Prepping the big one",
      horizon: "Beyond the horizon"
    },

    traitHint: "Pick any number of targets, then roll a dice and add the battle round number. If the total is lower than the number of targets, nothing happens. Otherwise, pick an effect for each target. Each must be different, except the D3 mortal damage.",

    // The four abilities that pick any number of targets, in the order they
    // are used in a turn. An effect with `needs` is only for a target in that
    // state, and `sets` puts the target in a new one. Effects with the same
    // `slot` count as the same effect. `anyUnit`: targets don't have to be BIG
    // or LITTLE.
    traits: [
      {
        id: "run", name: "Take a Run at It", short: "Movement", source: "Battle trait", timing: "Your movement phase", updates: ERRATA,
        effects: [
          BASH,
          { id: "momentum", name: "Build momentum", sets: "momentum", effect: "It is building momentum for the rest of the turn." },
          { id: "horizon", name: "Go beyond the horizon", sets: "horizon", effect: "If it is within 3\" of a battlefield edge, remove it and set it up in reserve beyond the horizon." },
          { id: "stride", name: "Stride over everything", effect: "For the rest of the phase, it can pass through enemy models and terrain features when it moves, as if it had FLY." }
        ]
      },
      {
        id: "argy", name: "Argy Bargy", short: "Charge", source: "Battle trait", timing: "Your charge phase", updates: ERRATA,
        effects: [
          BASH,
          { id: "ready", name: "Get ready", needs: "momentum", sets: "ready", effect: "It stops building momentum and is getting ready for the rest of the turn." },
          { id: "pile", name: "Pile in 3\" further", effect: "Add 3\" to its pile-in moves for the rest of the turn." }
        ]
      },
      {
        id: "wrath", name: "Wrathful Rampaging", short: "Combat", source: "Battle trait", timing: "Any combat phase", anyUnit: true, updates: ERRATA,
        effects: [
          BASH,
          { id: "little-first", name: "STRIKE-FIRST (LITTLE)", size: "LITTLE", slot: "little", needs: "ready", sets: "first", effect: "It is no longer getting ready. It has STRIKE-FIRST for the rest of the turn." },
          { id: "big-first", name: "STRIKE-FIRST (BIG)", size: "BIG", slot: "big", needs: "ready", sets: "first", effect: "It is no longer getting ready. It has STRIKE-FIRST for the rest of the turn." },
          { id: "big-prep", name: "Prep the big one (BIG)", size: "BIG", slot: "big", needs: "ready", sets: "prep", effect: "It is no longer getting ready. It is prepping the big one for the rest of the turn." }
        ]
      },
      {
        id: "big", name: "The Big One", short: "End of turn", source: "Battle trait", timing: "End of your turn", updates: ERRATA,
        effects: [
          BASH,
          { id: "slam", name: "The big one", needs: "prep", effect: "Pick an enemy unit in combat with it and roll any number of dice. If any of them is a 1, nothing happens and it is no longer prepping the big one. Otherwise, add them up and inflict that much mortal damage." }
        ]
      }
    ],

    haring: { name: "Haring Back", source: "Battle trait", timing: "End of your turn", effect: "You must set up the unit that is beyond the horizon within 1\" of a battlefield edge and more than 9\" from all enemy units. If you can't, it is destroyed." },

    // ---------- Battle formations ----------

    // `round`: the ability only matters in that battle round. `once`: it joins
    // the once-per-battle list.
    formations: [
      { id: "conquering", name: "Conquering Stomp", round: 1, ability: { id: "f-arrogant", name: "Arrogant Big 'Uns", source: "Conquering Stomp", timing: "Passive, battle round 1", effect: "In the first battle round, subtract 1 from hit rolls for combat attacks that target friendly BIG and LITTLE units that haven't charged this turn." } },
      { id: "louts", name: "Eager Louts", ability: { id: "f-strides", name: "Ten-league Strides", source: "Eager Louts", timing: "Passive", effect: "When a friendly BIG or LITTLE unit uses Redeploy or Run, you can treat a roll of 1 or 2 for the distance as a 3." } },
      { id: "heirs", name: "Heirs of the Old Ways", perTurn: true, ability: { id: "f-spirituality", name: "Brute Spirituality", source: "Heirs of the Old Ways", timing: "Your hero phase (RAMPAGE)", effect: "Pick a friendly BIG or LITTLE unit, then an enemy WIZARD or PRIEST within 18\" of it. Make a rampage roll of D6. If it equals or beats the target's Control characteristic, the target has a maximum power level of 1 until the start of your next turn, and all MANIFESTATIONS it summoned are banished." } },
      { id: "looting", name: "Looting Leviathans", ability: { id: "f-goods", name: "Get to the Goods", source: "Looting Leviathans", timing: "Passive", effect: "When a friendly BIG or LITTLE unit that charged this turn piles in, it can pass across enemy models in non-MONSTER units." } },
      { id: "manskittle", name: "Manskittle Mob", perTurn: true, ability: { id: "f-strike", name: "Strike! Hur Hur!", source: `Manskittle Mob (${GHYRAN})`, timing: "Your shooting phase", effect: "Pick up to 2 friendly MEGA-GARGANT units and any friendly GARGANT units, all within 3\" of terrain features. Double the Attacks of their ranged weapons this turn. For each one with no ranged weapons, pick an enemy unit within 12\" of it instead and roll a D3. On a 2+, inflict that much mortal damage." } },
      { id: "big-toes", name: "Big Toes", once: true, ability: { id: "f-lofty", name: "Lofty Louts", source: `Big Toes (${GHYRAN})`, timing: "Deployment phase", effect: "Pick a friendly Mancrusher Gargant. For the rest of the battle, add 1 to hit rolls for combat attacks by friendly GARGANT units while they are wholly within 12\" of it and not wholly within 12\" of any friendly MEGA-GARGANT units." } }
    ],

    // ---------- Enhancements ----------

    // Options ticked under Your army. Ticked ones show as cards. Those with
    // kind "battle" or "turn" also join the once-per-battle or once-per-turn
    // list. `counter` adds a counter for a bonus that builds up.
    options: [
      {
        name: "Heroic traits and artefacts",
        hint: "From the battletome and the General's Handbook. Non-UNIQUE HEROES only.",
        items: [
          { id: "brute", name: "Brute of Brutes", source: "Heroic trait", timing: "Passive", effect: "Ignore negative modifiers to hit and wound rolls for this unit's combat attacks." },
          { id: "chomper", name: "Spell-chomper", source: "Heroic trait", timing: "Passive", effect: "This unit can use UNBIND and BANISH abilities as if it had WIZARD (1). Each time an enemy MANIFESTATION in its combat range is banished, Heal (D3) it." },
          { id: "first-in", kind: "battle", name: "Always First In", source: "Heroic trait", timing: "Deployment phase", effect: "This unit can move 2D6\". It must end more than 9\" from all enemy units." },
          { id: "tyrant", kind: "turn", name: "Unreasonable Tyrant", source: "Heroic trait", timing: "Any charge phase", effect: "Pick another visible friendly SONS OF BEHEMAT MONSTER unit wholly within 12\" of this one. Add 1 to its charge rolls this turn." },
          { id: "thundering", kind: "turn", name: "Thundering Titan", source: "Heroic trait", timing: "Any charge phase (RAMPAGE)", effect: "If this unit charged this turn, pick a non-HERO enemy unit in combat with it. Make a rampage roll of D6. If it equals or beats the target's Control characteristic, the target can't pile in towards this unit while other friendly SONS OF BEHEMAT units are in combat with the target." },
          { id: "one-hit", kind: "battle", name: "One-hit Wonder", source: "Heroic trait", timing: "Any combat phase (RAMPAGE)", counter: { max: 4, label: "One-hit Wonder bonus", hint: "Add 1 for each battle round this unit was on the battlefield in both combat phases without using a FIGHT ability." }, effect: "Pick an enemy unit in combat with this unit. This unit can pile in. Then roll a dice, adding 1 for each battle round it was on the battlefield in both combat phases without using a FIGHT ability. On a 6+, inflict 4D6 mortal damage. This counts as a FIGHT ability." },
          { id: "lantern", kind: "battle", name: "Glowy Lantern", source: "Artefact", timing: "Deployment phase", effect: "If the bearer is a WIZARD or PRIEST, add 1 to its power level for the rest of the battle. Otherwise, it gains WIZARD (1) or PRIEST (1) for the rest of the battle; you pick which." },
          { id: "sandals", name: "Krakenskin Sandals", source: "Artefact", timing: "Passive", effect: "Add 1 to the Attacks, Rend and Damage of the bearer's Almighty Stomp." },
          { id: "portcullis", name: "Enchanted Portcullis", source: "Artefact", timing: "Passive", effect: "Ignore all modifiers, good and bad, to save rolls for shooting attacks that target the bearer." },
          { id: "sack", kind: "turn", name: "Massive Stuffin' Sack", source: "Artefact", timing: "Any combat phase", effect: "Pick an enemy unit in combat with the bearer and roll 3 dice. For each roll of at least double the target's Health characteristic, 1 of its models is slain." },
          { id: "mantle", name: "Mantle of the Wood-Kings", source: "Artefact", timing: "Passive", effect: "If the bearer charged this turn, add 1 to hit rolls for its combat attacks while it is in combat with 2 or more enemy units." },
          { id: "protecty", name: "Protecty Bits", source: "Artefact", timing: "Passive", effect: "Ignore the first damage point that would be allocated to the bearer in each phase." },
          { id: "magmamap", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: "General's Handbook 2026-27" },
          { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: "General's Handbook 2026-27" },
          { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: "General's Handbook 2026-27" }
        ]
      },
      {
        // Any number of units can have one, so each has its own `type`. The
        // same one still can't be taken twice.
        name: "Realm-shaking Rampages",
        hint: "For non-UNIQUE BIG units. Any number of units can have one, but only one each, and each can be taken once.",
        items: [
          { id: "r-hammer", kind: "turn", type: "Hammer Throw", name: "Hammer Throw", source: "Realm-shaking Rampage", timing: "Your shooting phase", updates: ERRATA, effect: "If this unit isn't in combat, pick a friendly Mancrusher Gargant in its combat range and roll 3D6. On a 4+, set the Mancrusher up again wholly within that many inches of this unit and visible to it. It can be in combat, but can't use CHARGE abilities this turn. If it is set up in combat, it suffers D3 mortal damage, each enemy unit in combat with it suffers 1, and it counts as having charged. This counts as a SHOOT ability." },
          { id: "r-roar", kind: "turn", type: "Earthshaking Roar", name: "Earthshaking Roar", source: "Realm-shaking Rampage", timing: "Any combat phase", updates: ERRATA, effect: "Pick an enemy unit in combat with this unit and make a rampage roll of D6. On a 3+, it can't use commands for the rest of the turn." },
          { id: "r-shrimp", kind: "turn", type: "Battered Shrimp", name: "Battered Shrimp", source: "Realm-shaking Rampage", timing: "Any combat phase", updates: ERRATA, effect: "Pick an enemy non-MONSTER HERO in combat with this unit. Roll off with your opponent, and keep going until you lose. Inflict 1 mortal damage on the target for each roll-off you won." },
          { id: "r-windmill", kind: "turn", type: "Windmill Walloping", name: "Windmill Walloping", source: "Realm-shaking Rampage", timing: "Any combat phase", updates: ERRATA, counter: { max: 9, label: "Windmill Walloping bonus", hint: "Add 1 for each consecutive turn the same target is picked. Set it back to 0 for a new target." }, effect: "Pick an enemy MONSTER or WAR MACHINE in combat with this unit. Roll as many dice as its Health characteristic, adding 1 to each for each consecutive turn it was picked for this. Each 6+ inflicts 1 mortal damage, with no ward rolls." },
          { id: "r-slam", kind: "turn", type: "Colossal Slam", name: "Colossal Slam", source: "Realm-shaking Rampage", timing: "Any combat phase", updates: ERRATA, effect: "Pick a single-model enemy MONSTER or WAR MACHINE in combat with this unit. Make a rampage roll of D6, subtracting 1 if its Health characteristic is higher than this unit's. On a 3+, or with no roll needed if 2 or more friendly BIG or LITTLE units are in combat with it, set it up again in combat with this unit and inflict D3 mortal damage on it." },
          { id: "r-flatulence", kind: "battle", type: "Rancid Flatulence", name: "Rancid Flatulence", source: "Realm-shaking Rampage", timing: "End of any turn", updates: ERRATA, effect: "For the rest of the turn, enemy units have a maximum control score of 1 while they are in combat with this unit." }
        ]
      },
      {
        name: "Cracked Heels",
        hint: "From Scourge of Aqshy. For a Mancrusher Gargant.",
        items: [
          { id: "c-barmy", kind: "turn", name: "That Boy's Not Right", source: "Cracked Heel (Scourge of Aqshy)", timing: "Your hero phase", effect: "Roll a dice. On a 5+, this unit can use a PRAYER ability from your prayer lore as if it had PRIEST (1). Its chanting roll is 5 and can't be modified." },
          { id: "c-upforit", name: "Up For It", source: "Cracked Heel (Scourge of Aqshy)", timing: "Passive", effect: "This unit's melee weapons have Charge (+1 Damage)." },
          { id: "c-guard", name: "Always on Guard", source: "Cracked Heel (Scourge of Aqshy)", timing: "Passive", updates: ERRATA, effect: "This unit has WARD (5+) while it is wholly within 12\" of a friendly BIG unit and visible to it." }
        ]
      },
      {
        name: "Heroic traits (Scourge of Ghyran)",
        hint: "Not current: these were for the General's Handbook 2025-26 season.",
        items: [
          { id: "sog-grabby", name: "Grabby", source: `Heroic trait (${GHYRAN})`, timing: "Passive", effect: "Add 1 to hit rolls for this unit's combat attacks that target an enemy unit contesting an objective you don't control." },
          { id: "sog-hulk", kind: "turn", name: "Terrifying Hulk", source: `Heroic trait (${GHYRAN})`, timing: "Reaction: opponent declared a CHARGE ability for a visible non-MONSTER unit within 12\" of this unit", effect: "If this unit isn't in combat, roll a dice. On a 3+, you can change one of the dice in that charge roll to a 1." },
          { id: "sog-grump", name: "Mega-grump", source: `Heroic trait (${GHYRAN})`, timing: "Passive", effect: "This unit has WARD (5+) while it has 25 or more damage points." }
        ]
      }
    ],

    // Spell and prayer lores, shown for reference.
    lores: [
      {
        name: "Lore of Behemat",
        items: [
          { id: "l-curse", name: "Pipsqueak Curse", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Subtract 1 from wound rolls for its attacks until the start of your next turn." },
          { id: "l-surge", name: "Energy Surge", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly SONS OF BEHEMAT MONSTER unit wholly within 12\" of the caster. Until the start of your next turn, add 1 to rampage rolls for a BIG unit, or let a LITTLE unit charge even if it ran in the same turn." },
          { id: "l-thornfang", name: "Thornfang's Wrath", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly SONS OF BEHEMAT MONSTER unit wholly within 12\" of the caster. Its melee weapons have Crit (Mortal) this turn." }
        ]
      },
      {
        name: "Prayers of the World Titan",
        items: [
          { id: "l-vengeance", name: "Behemat's Vengeance", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible friendly SONS OF BEHEMAT MONSTER unit wholly within 18\" of the chanter, or 2 if the chanting roll was 8+. Add 1 to the Attacks of their melee weapons this turn." },
          { id: "l-might", name: "Might of the Earth", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Heal (D3) each friendly SONS OF BEHEMAT unit on the battlefield, or Heal (3) if the chanting roll was 8+." },
          { id: "l-stride", name: "World Titan's Stride", source: "Prayer · chanting value 3, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly SONS OF BEHEMAT MONSTER unit wholly within 18\" of the chanter. This turn, add 3\" to its Move and it can pass across enemy models and terrain features as if it had FLY. If the chanting roll was 6+, each time it uses Normal Move or Run this turn, inflict D3 mortal damage on each enemy unit it passed across." }
        ]
      },
      {
        name: "Brodd's Bellows",
        hint: "From Scourge of Aqshy.",
        items: [
          { id: "l-rock", name: "Rock Bottom", source: "Prayer · chanting value 3, unlimited", timing: "Your hero phase", updates: ERRATA, effect: "Pick a visible friendly SONS OF BEHEMAT unit wholly within 12\" of the chanter, or 2 if the chanting roll was 6+. Until the start of your next turn, they ignore the effects of Battle Damaged and have WARD (5+)." },
          { id: "l-toes", name: "The Terrible Toes", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the chanter. Roll a dice for each of its models, adding 1 if the chanting roll was 8+. Each 6+ inflicts 1 mortal damage. If any models are slain, halve the unit's Move until the start of your next turn." },
          { id: "l-tectonics", name: "Vocal Tectonics", source: "Prayer · chanting value 4", timing: "Your hero phase", updates: ERRATA, effect: "Pick a visible enemy unit within 12\" of the chanter, or 2 if the chanting roll was 10+. They have STRIKE-LAST until the start of your next turn." }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other".
    armies: [
      {
        id: "brodd",
        name: "King Brodd's Stomp",
        short: "King Brodd's Stomp",
        requirement: "King Brodd as your general, any BIG units and any non-UNIQUE LITTLE units. No Regiments of Renown.",
        abilities: [
          { id: "timber", name: "Timberrrrr!", kind: "passive", timing: "Passive", updates: ERRATA, effect: "Each time a friendly BIG or LITTLE model is slain, roll off before removing it. The winner picks a point within 3\" of it. Inflict D3 mortal damage on each unit, yours and theirs, within 3\" of that point with a lower Health characteristic than the slain model." },
          { id: "prophet", name: "The World Titan's Prophet", kind: "passive", timing: "Passive", effect: "While any other friendly BRODD'S STOMP units are in King Brodd's combat range, he has WARD (5+). Each time he makes a successful ward roll, allocate 1 damage point to one of those units, with no ward roll, after his damage sequence." },
          { id: "wrath", name: "Wrath of Brodd", kind: "battle", timing: "Your charge phase (DESTRUCTIVE IMPULSE)", updates: ERRATA, effect: `${IMPULSE}If it charged this turn, roll a dice. On a 3+, it can move 3D6", passing through terrain features and enemy models as if it had FLY, but must end in combat.` },
          { id: "smash", name: "Smash It All to Bits", kind: "turn", timing: "Any shooting phase (DESTRUCTIVE IMPULSE)", updates: ERRATA, effect: `${IMPULSE}Pick a terrain feature in its combat range and a visible enemy unit within 18" of it. Roll a D3 for each unit, yours and theirs, on the terrain feature. On a 2+, inflict that much mortal damage on it. Then roll a dice. On a 3+, inflict that much mortal damage on the enemy unit you picked.` },
          { id: "double-stomp", name: "Double Stomp", kind: "turn", timing: "Any combat phase (DESTRUCTIVE IMPULSE)", updates: ERRATA, effect: `${IMPULSE}Roll a dice. On a 3+, add the roll to the Attacks of its Almighty Stomp for the rest of the turn.` },
          { id: "creepers", name: "Crafty Creepers", kind: "turn", timing: "Any combat phase (DESTRUCTIVE IMPULSE)", updates: ERRATA, effect: `${IMPULSE}Pick an enemy HERO with an artefact of power in combat with it and roll a dice. On a 3+, the HERO loses that artefact.` },
          { id: "watch", name: "Watch This!", kind: "turn", timing: "Any combat phase (DESTRUCTIVE IMPULSE)", updates: ERRATA, effect: `${IMPULSE}Pick an enemy unit in combat with it. Roll 6 dice if that is a HERO, BEAST, MONSTER or WAR MACHINE, or otherwise 1 for each of its models. Each roll that equals or beats its Save characteristic inflicts 1 mortal damage. Your unit has STRIKE-LAST for the rest of the turn.` },
          { id: "expectations", name: "High Expectations", kind: "other", source: "Prayer, chanting value 4", timing: "Your hero phase", effect: "Until the start of your next turn, add 1 to the Attacks of melee weapons used by friendly BRODD'S STOMP units while they are wholly within 12\" of the chanter, or 2 if the chanting roll was 9+." },
          { id: "better", name: "I Can Do That Better", kind: "battle", optional: true, source: "Heroic trait", timing: "Reaction: you declared Wrath of Brodd for a friendly unit", updates: ERRATA, effect: "This unit can use Wrath of Brodd straight after the other unit, even if it has used another DESTRUCTIVE IMPULSE ability this turn." },
          { id: "hat", name: "Lucky Shiny Hat", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "The bearer has WARD (4+) against damage from SPELL and PRAYER abilities and from abilities used by MANIFESTATIONS." }
        ]
      },
      {
        id: "matriarch",
        name: "Matriarch's Mob",
        short: "Matriarch's Mob",
        requirement: "Ma Maegran as your general, Ancient Ghyrochs and any LITTLE units. Mancrusher Gargants can lead regiments of LITTLE units as if they were HEROES. No Regiments of Renown.",
        // I've Heard She Can...: pick one each hero phase.
        heard: {
          name: "I've Heard She Can...",
          timing: "Once per turn, your hero phase",
          effects: [
            { id: "fire", name: "Shoot Fire From Her Eyes!", effect: "Inflict D3 mortal damage on each visible enemy unit within 12\" of Ma Maegran." },
            { id: "human", name: "Turn You Into a Human!", effect: "Pick a visible friendly unit wholly within 12\" of Ma Maegran. Until the start of your next turn, enemy units have a maximum control score of 1 while they are in combat with it." },
            { id: "strong", name: "Make Ya Big and Strong!", effect: "Pick another visible friendly unit wholly within 12\" of Ma Maegran. Add 1 to the Attacks of its weapons this turn." },
            { id: "bangers", name: "Whiz the Biggest Bangers!", effect: "Add 1 to Ma Maegran's casting rolls until the start of your next turn." }
          ]
        },
        abilities: [
          { id: "gerroff", name: "Oi! Gerroff!", kind: "battle", timing: "Any combat phase", effect: "If Ma Maegran is in combat and damaged, pick up to 3 friendly Mancrusher Gargants visible to her. They have STRIKE-FIRST for the rest of the turn." },
          { id: "herd", name: "Summon the Herd", kind: "battle", timing: "End of any turn", effect: "If Ma Maegran is on the battlefield, roll a number of dice equal to the battle round number for each enemy non-FLY, non-MONSTER unit visible to her. Each 4+ inflicts 1 mortal damage, with no ward rolls." },
          { id: "nuffin", name: "Don't Let Nuffin' Happen to Her!", kind: "passive", timing: "Passive", effect: "While Ma Maegran is in the combat range of another friendly LITTLE unit, she has WARD (5+), and that unit ignores negative modifiers to hit and wound rolls for its combat attacks. Each time she makes a successful ward roll, allocate 1 mortal damage to a friendly LITTLE unit in her combat range, with no ward roll, after her damage sequence." },
          { id: "shepherd", name: "A Shepherd's Watchful Eye", kind: "other", source: "Spell, casting value 6", timing: "Your hero phase", effect: "Until the start of your next turn, friendly MATRIARCH'S MOB units have WARD (6+) while they are wholly within 12\" of Ma Maegran and visible to her." },
          { id: "sic", name: "Sic 'Em!", kind: "other", source: "Spell, casting value 8", timing: "Your hero phase", effect: "Pick a visible friendly MATRIARCH'S MOB unit wholly within 12\" of Ma Maegran. Add 1 to the Damage of its melee weapons this turn, including Companion weapons." },
          { id: "mystical", name: "Mystical Demands", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly MATRIARCH'S MOB unit wholly within 18\" of Ma Maegran. It can use Retreat if it is in combat, or Normal Move if not, as if it were your movement phase. It must end no further from her than it started." },
          { id: "lash", name: "Butt of the Lash", kind: "turn", optional: true, source: "Mark of the Chooser's Chosen", timing: "Any combat phase", effect: "For a Mancrusher Gargant. If it is wholly within 12\" of Ma Maegran, set it up again within her combat range. It can only be in combat with enemy units that are in combat with her." },
          { id: "whirlstone", name: "Ghyranite Whirlstone", kind: "turn", optional: true, source: "Mark of the Chooser's Chosen", timing: "End of any turn", effect: "For a Mancrusher Gargant. Pick a visible friendly MATRIARCH'S MOB unit wholly within 12\" of it. Heal (D3) that unit." }
        ]
      },
      {
        id: "stomper",
        name: "Stomper Tribe",
        short: "Stomper Tribe",
        requirement: "1 Warstomper Mega-Gargant as your general and any non-UNIQUE LITTLE units. Mancrusher Gargants can lead regiments of LITTLE units as if they were HEROES. No Regiments of Renown.",
        abilities: [
          { id: "stompin", name: "Stompin' About", kind: "turn", timing: "Your movement phase", effect: "Pick a friendly LITTLE unit wholly within 12\" of a friendly BIG unit and visible to it. It can move D6+3\", passing through enemy combat ranges but not ending in combat. Then you can inflict D3 mortal damage on each enemy unit it passed across that has a lower Health characteristic." },
          { id: "rocks", name: "Grab Those Rocks and Chuck 'Em!", kind: "battle", timing: "Any shooting phase", effect: "Pick every friendly LITTLE unit that is out of combat, wholly within 18\" of a friendly BIG unit and visible to it. Add 1 to the Attacks of their ranged weapons this turn." },
          { id: "runts", name: "Get in There, You Runts!", kind: "turn", timing: "Any charge phase", effect: "Pick a friendly LITTLE unit that is out of combat, in a friendly BIG unit's combat range and visible to it. You can re-roll its charge rolls this turn, and it has FLY for the rest of the phase." },
          { id: "stomp4", name: "Stomp! Stomp! Stomp! Stomp!", kind: "turn", timing: "Any combat phase", effect: "Pick an enemy unit in combat with a friendly STOMPER TRIBE unit. Roll a dice, adding 1 for each friendly STOMPER TRIBE model in combat with it. On a 5+, it has STRIKE-LAST for the rest of the turn and suffers 3 mortal damage." },
          { id: "stuck-in", name: "Gettin' Stuck In", kind: "turn", timing: "Any combat phase", effect: "Pick a friendly STOMPER TRIBE unit in combat. If it is LITTLE, add 1 to the Damage of one model's melee weapons this turn. If it is BIG, add 1 to the Rend of its melee weapons this turn." },
          { id: "fuming", name: "Absolutely Fuming", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Add 2 to the Attacks of this unit's Almighty Stomp if it didn't use a FIGHT ability in the previous turn." },
          { id: "eager", name: "Eager for the Fight", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Roll 1 extra dice for this unit's charge rolls (up to 3 dice), then remove one of your choice." },
          { id: "sparky", name: "Sparky Shield", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Friendly STOMPER TRIBE units have WARD (6+) against damage from shooting attacks while they are wholly within 12\" of the bearer and visible to it." },
          { id: "oak", name: "Club of the First Oak", kind: "turn", optional: true, source: "Artefact", timing: "End of your turn", effect: "Heal (D3) the bearer." },
          { id: "future", name: "Future Stomper", kind: "passive", optional: true, source: "Little Toe", timing: "Passive", effect: "For a Mancrusher Gargant. It can use Power Through even if it hasn't charged this turn." },
          { id: "watched", name: "Carefully Watched", kind: "turn", optional: true, source: "Little Toe", timing: "Reaction: you declared a FIGHT ability for this unit", effect: "For a Mancrusher Gargant. Pick a friendly BIG unit wholly within 12\" of it that hasn't used a FIGHT ability this turn. That unit can fight straight after this one. Add 1 to hit rolls for both units' attacks this turn." },
          { id: "hopper", name: "Little Hopper", kind: "passive", optional: true, source: "Little Toe", timing: "Passive", effect: "For a Mancrusher Gargant. It can be picked for Stompin' About even if it isn't wholly within 12\" of a friendly BIG unit and visible to it." },
          { id: "keen", name: "Keen Bean", kind: "passive", optional: true, source: "Little Toe", timing: "Passive", effect: "For a Mancrusher Gargant. While it is wholly within 12\" of a friendly BIG unit and visible to it, it can charge even if it ran in the same turn." }
        ]
      }
    ],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds. `general: true` marks what your
    // general holds; the enhancements are all theirs too. `eachUnit` is an
    // ability every unit can use once per turn.
    spearheads: {
      wallsmasher: {
        name: "Wallsmasher Stomp",
        units: [
          { id: "u-general", holder: true, general: true, name: "Bullstomper (general)" },
          { id: "u-mancrusher-1", holder: true, name: "Mancrusher Gargant 1" },
          { id: "u-mancrusher-2", holder: true, name: "Mancrusher Gargant 2" }
        ],
        eachUnit: { id: "roar", name: "Bellowing Roar", short: "Roar", source: "Battle trait", timing: "Any combat phase", effect: "Each of your gargants can use this. Pick an enemy unit in combat with it and roll a dice. On a 2+, subtract 1 from hit rolls for that unit's attacks this phase." },
        perTurn: [
          { id: "chuck", holder: true, general: true, name: "Grab Those Rocks and Chuck 'Em!", source: "Battle trait", timing: "Your hero phase", effect: "Pick another friendly unit wholly within 12\" of your general. Add 1 to the Attacks of its Throwin' Rocks this turn." }
        ],
        regiment: [
          { id: "sh-chompers", kind: "passive", name: "Foe-chompers", source: "Regiment ability", timing: "Passive", effect: "Each time a friendly unit's Stuff 'Em In Me Bag ability slays an enemy model, Heal (D3) that unit." },
          { id: "sh-charge", kind: "turn", name: "Earth-shaking Charge", source: "Regiment ability", timing: "Any charge phase", effect: "Pick a friendly unit that charged this phase and roll a dice for each enemy unit in combat with it. On a 3+, that enemy unit has STRIKE-LAST this turn." }
        ],
        enhancements: [
          { id: "e-tough", kind: "passive", name: "Monstrously Tough", source: "Enhancement", timing: "Passive", effect: "Your general has a Health characteristic of 15 instead of 12." },
          { id: "e-lanky", kind: "passive", name: "Lanky Git", source: "Enhancement", timing: "Passive", effect: "Roll 3D6 instead of 2D6 for your general's charge rolls." },
          { id: "e-bag", kind: "passive", name: "Extra-big Bag", source: "Enhancement", timing: "Passive", effect: "When your general uses Stuff 'Em In Me Bag, you can pick 2 enemy units instead of 1. Roll for each." },
          { id: "e-territorial", kind: "passive", name: "Furiously Territorial", source: "Enhancement", timing: "Passive", effect: "Add 1 to hit rolls for your general's attacks that target an enemy unit contesting an objective you don't control." }
        ]
      },
      lobbas: {
        name: "Stone Lobbas",
        perTurn: [
          { id: "one-eye", holder: true, general: true, name: "Close One Eye", source: "Battle trait", timing: "Your hero phase", effect: "Pick another friendly unit wholly within 12\" of your general. Add 1 to hit rolls for its shooting attacks this turn." },
          { id: "bowled", name: "Bowled Over", source: "Battle trait", timing: "Your shooting phase", effect: "Pick an enemy unit that was allocated any damage points by your shooting attacks this turn and roll a dice. On a 3+, until the start of your next turn, your opponent must change the highest dice in its charge rolls to match the lowest." }
        ],
        regiment: [
          { id: "sh-surly", kind: "battle", name: "Surly Sorts", source: "Regiment ability", timing: "Any combat phase", effect: "Pick a friendly unit in combat. Add 1 to the Attacks of its melee weapons this turn." },
          { id: "sh-greedy", kind: "passive", name: "Greedy and Grabby", source: "Regiment ability", timing: "Passive", effect: "Add 5 to the control scores of friendly units." }
        ],
        enhancements: [
          { id: "e-ead", kind: "battle", name: "'Ard 'Ead", source: "Enhancement", timing: "Any combat phase", effect: "Add 1 to hit rolls for combat attacks with your general's 'Eadbutt this turn." },
          { id: "e-strides", kind: "passive", name: "Humongous Strides", source: "Enhancement", timing: "Passive", effect: "Add 1 to your general's charge rolls." },
          { id: "e-lucky", kind: "battle", name: "Lucky Rock", source: "Enhancement", timing: "Your shooting phase", effect: "Add 1 to the Attacks of your general's Hurlin' Rocks this turn." },
          { id: "e-gobbler", kind: "turn", name: "Hungry Gobbler", source: "Enhancement", timing: "End of any turn", effect: "If your general's combat attacks slew any enemy models this turn, Heal (D3) your general." }
        ]
      }
    }
  };
})();
