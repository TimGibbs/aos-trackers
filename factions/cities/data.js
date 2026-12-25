// Rules data for Cities of Sigmar, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const SOA = "Scourge of Aqshy: Cities of Sigmar";
  const SOG = "Scourge of Ghyran: Cities of Sigmar";
  const SUPPLEMENT = "Battletome Supplement: Cities of Sigmar";
  const GHB = "General's Handbook 2026-27";
  const FULL_THROTTLE = "This unit's Move is 10\" for the rest of the turn.";
  const RETREAT_SHOOT = "This unit can shoot this turn even if it used a RETREAT ability.";
  const SAFETIES = "This unit's Realmscorcher Flame Cannon has 22 Attacks for the rest of the turn.";
  const GO_GO_GO = "Roll 1 more dice for this unit's charge rolls this turn (to a maximum of 3), then remove 1 dice of your choice.";
  const GET_IN = "This unit's Crushing Iron Feet have Charge (+1 Damage) for the rest of the turn.";
  const CONTROL_ONE = "Pick a visible friendly unit wholly within 12\" of the chanter, or 2 on a 10+. Until the start of your next turn, enemy units have a maximum control score of 1 while in combat with any of them.";

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Cities of Sigmar (2026)", covers: "Battle traits, battle formations, heroic traits, artefacts, Ironweld Innovations, lores, the Dawner's Triumph, the Cogforts, and the Allies of the Free Cities and Iron March Armies of Renown", where: "Printed book", for: ["battletome", "allies", "ironmarch"] },
      { name: SUPPLEMENT, covers: "The Thrall Warhost and Grudgebound War Throng battle formations, and older units. All of it moves to Warhammer Legends on 1 June 2027", where: "Free download from Warhammer Community", download: true, for: ["battletome", "allies"] },
      { name: SOA, covers: "The Pious Veteran, Bristling Attitude and Cosmopolitan Leader heroic traits, and the Decorations for Valour", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: SOG, covers: "Veteran Cannoneers and Fearless Exemplars battle formations, and the Castelite Veterans heroic traits", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Spearhead: Cities of Sigmar – Castelite Company", covers: "Castelite Company Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["castelite"] },
      { name: "Spearhead: Cities of Sigmar – Fusil-Platoon", covers: "Fusil-Platoon Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["fusil"] },
      { name: "Spearhead: City of Ash", covers: "Sentinels of Embergard Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["embergard"] },
      { name: "Spearhead: Cities of Sigmar – Zenestra's Zealots", covers: "Zenestra's Zealots Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["zealots"] }
    ],

    // ---------- Battle traits ----------

    formUp: { name: "Form Up!", timing: "Start of battle round", effect: "Pick 3 friendly CITIES OF SIGMAR units, with 2 of them visible to the third and wholly within 12\" of it. None can already be under orders, and each must have a different warscroll. All 3 are under orders for the rest of the battle round." },

    // Once per turn each, for units under orders.
    orders: [
      { id: "take-aim", name: "Take Aim!", timing: "Your shooting phase", effect: "Pick a friendly unit under orders and one of its ranged weapons. Add 1 to hit rolls for shooting attacks with that weapon for the rest of the turn." },
      { id: "sound-attack", name: "Sound the Attack!", phase: "charge", timing: "Reaction: you declared a CHARGE ability for a unit under orders", effect: "You can change the lowest dice in that charge roll to match the highest." },
      { id: "into-them", name: "Into Them, You Dogs!", timing: "Any combat phase", effect: "Pick a friendly HERO under orders, then 2 other visible friendly non-HERO units under orders wholly within 12\" of them. The first time the HERO fights this turn, one of those units that hasn't fought yet can fight straight after them, and then the other can, if it hasn't fought." },
      { id: "hurl-back", name: "Hurl Them Back!", timing: "Any combat phase", effect: "Pick a friendly unit under orders that is in combat with an enemy unit that charged this turn. Its melee weapons have +1 Rend for the rest of the turn." }
    ],

    // ---------- Dawner's Triumph (faction terrain) ----------

    triumph: {
      hauled: { id: "hauled", name: "Hauled to War", source: "Dawner's Triumph", phase: "movement", timing: "Reaction: you declared Normal Move for a CITIES OF SIGMAR INFANTRY unit within 3\" of the Dawner's Triumph", effect: "After the move, pick a point within 1\" of that unit and within 6\" of the Dawner's Triumph. Set the Dawner's Triumph up again within 1\" of that point and more than 3\" from all enemy units." },
      fury: { name: "Fury of the Faithful", timing: "Any combat phase", effect: "Pick a visible enemy unit within 6\" of the Dawner's Triumph. If the Dawner's Triumph isn't in combat, roll a dice and carry on only on a 3+. For the rest of the turn, melee weapons of friendly CITIES OF SIGMAR INFANTRY and CAVALRY units have Crit (Auto-wound) against that unit." },
      terrain: { name: "Dawner's Triumph", timing: "Passive", effect: "It has the Cover and Impassable terrain abilities, and WARD (6+).", updates: [{ page: 38 }] }
    },

    // ---------- Units ----------

    // For the list of units. `kin` is Sigmarite, Aelf or Duardin. `foot` marks
    // Sigmarite INFANTRY, which can ride in a Cogfort. `unique` units can't join
    // the Allies of the Free Cities, and `allies` units can't join anyone else.
    // `march` units can join The Iron March, and with `march: "only"` nothing
    // else.
    units: [
      { name: "Cannonade Cogfort", kin: "Sigmarite", hero: true, march: true },
      { name: "Conqueror Cogfort", kin: "Sigmarite", hero: true, march: true },
      { name: "Immolator Cogfort", kin: "Sigmarite", hero: true, march: "only" },
      { name: "Linebreaker Cogfort", kin: "Sigmarite", hero: true, march: "only" },
      { name: "Alchemite Warforger", kin: "Sigmarite", hero: true, foot: true },
      { name: "Alchemite Warforger (Scourge of Aqshy)", kin: "Sigmarite", hero: true, foot: true },
      { name: "Amethyst Knellmage", kin: "Sigmarite", hero: true, foot: true },
      { name: "Aqshian Pyrocaster", kin: "Sigmarite", hero: true, foot: true },
      { name: "Assassin", kin: "Aelf", hero: true },
      { name: "Auric Hearthguard", kin: "Duardin", allies: true },
      { name: "Battlemage", kin: "Sigmarite", hero: true, foot: true },
      { name: "Battlemage on Celestial Hurricanum", kin: "Sigmarite", hero: true },
      { name: "Battlemage on Griffon", kin: "Sigmarite", hero: true },
      { name: "Battlemage on Luminark of Hysh", kin: "Sigmarite", hero: true },
      { name: "Black Ark Corsairs", kin: "Aelf" },
      { name: "Black Ark Fleetmaster", kin: "Aelf", hero: true },
      { name: "Black Guard", kin: "Aelf" },
      { name: "Bleakswords", kin: "Aelf" },
      { name: "Callis and Toll", kin: "Sigmarite", hero: true, foot: true, unique: true },
      { name: "Celestial Hurricanum", kin: "Sigmarite" },
      { name: "Cogsmith", kin: "Duardin", hero: true },
      { name: "Dark Riders", kin: "Aelf" },
      { name: "Darkshards", kin: "Aelf" },
      { name: "Drakespawn Chariot", kin: "Aelf" },
      { name: "Drakespawn Knights", kin: "Aelf" },
      { name: "Dreadlord on Black Dragon", kin: "Aelf", hero: true },
      { name: "Dreadspears", kin: "Aelf" },
      { name: "Erasmus Zonn", kin: "Sigmarite", hero: true, unique: true },
      { name: "Executioners", kin: "Aelf" },
      { name: "Flagellants", kin: "Sigmarite", foot: true },
      { name: "Freeguild Cavalier-Marshal", kin: "Sigmarite", hero: true },
      { name: "Freeguild Cavaliers", kin: "Sigmarite" },
      { name: "Freeguild Command Corps Adjutants", kin: "Sigmarite", foot: true },
      { name: "Freeguild Command Corps Auxiliaries", kin: "Sigmarite", foot: true },
      { name: "Freeguild Command Corps Whisperblade", kin: "Sigmarite", foot: true },
      { name: "Freeguild Fusiliers", kin: "Sigmarite", foot: true },
      { name: "Freeguild Gallants", kin: "Sigmarite", foot: true, march: true },
      { name: "Freeguild Grenadiers", kin: "Sigmarite", foot: true },
      { name: "Freeguild Marshal and Relic Envoy", kin: "Sigmarite", hero: true, foot: true },
      { name: "Freeguild Marshal on Griffon", kin: "Sigmarite", hero: true },
      { name: "Freeguild Steelhelms", kin: "Sigmarite", foot: true },
      { name: "Fusil-Major on Ogor Warhulk", kin: "Sigmarite", hero: true, foot: true },
      { name: "Galen and Doralia ven Denst", kin: "Sigmarite", hero: true, foot: true, unique: true },
      { name: "Gyrobomber", kin: "Duardin" },
      { name: "Gyrocopter", kin: "Duardin" },
      { name: "Hammerers", kin: "Duardin" },
      { name: "Ironbreakers", kin: "Duardin" },
      { name: "Irondrakes", kin: "Duardin" },
      { name: "Ironweld Great Cannon", kin: "Sigmarite" },
      { name: "Jorvan Kreel", kin: "Sigmarite", hero: true, foot: true, unique: true },
      { name: "Longbeards", kin: "Duardin" },
      { name: "Luminark of Hysh", kin: "Sigmarite" },
      { name: "Mallus Forgepriest", kin: "Sigmarite", hero: true, foot: true, march: true },
      { name: "Pontifex Zenestra", kin: "Sigmarite", hero: true, foot: true, unique: true },
      { name: "Runelord", kin: "Duardin", hero: true },
      { name: "Scourgerunner Chariot", kin: "Aelf" },
      { name: "Sorceress", kin: "Aelf", hero: true },
      { name: "Sorceress on Black Dragon", kin: "Aelf", hero: true },
      { name: "Steam Tank", kin: "Sigmarite" },
      { name: "Steam Tank Commander", kin: "Sigmarite", hero: true },
      { name: "Tahlia Vedra", kin: "Sigmarite", hero: true, unique: true },
      { name: "Toll's Companions", kin: "Sigmarite", foot: true, unique: true },
      { name: "Vanari Auralan Sentinels", kin: "Aelf", allies: true },
      { name: "Vanari Auralan Wardens", kin: "Aelf", allies: true },
      { name: "Vulkyn Flameseekers", kin: "Duardin", allies: true },
      { name: "Warden King", kin: "Duardin", hero: true },
      { name: "Wildercorps Hunters", kin: "Sigmarite", foot: true },
      { name: "Another unit" }
    ],

    // ---------- Cogforts ----------

    // `effects` can be combined, and each adds `heat` tokens. `carry` is the
    // ability that takes passengers, and `sally` the one that lets them out.
    overheating: { name: "Overheating", timing: "Straight after the Cogfort's heat ability", effect: "Roll a dice for each heat token the Cogfort has. For each 5+, allocate 1 damage point to it, with no ward rolls, and remove 1 heat token.", updates: [{ page: 39, faq: true }] },
    cogforts: {
      "Cannonade Cogfort": {
        power: "Full Power!",
        effects: [
          { id: "counter", heat: 1, name: "Launch Countermeasures!", effect: "Until the start of your next turn, subtract 1 from hit rolls for shooting attacks that target other friendly SIGMARITE units under orders and wholly within 12\" of this unit." },
          { id: "throttle", heat: 2, name: "Full Throttle!", effect: FULL_THROTTLE },
          { id: "firing", heat: 3, name: "Calculate Firing Solution!", effect: "Each time this unit shoots this turn, you can re-roll 1 hit roll and 1 wound roll for its Godbreaker Cannon." },
          { id: "getout", heat: 6, name: "Get Us Out of Here!", effect: RETREAT_SHOOT }
        ]
      },
      "Conqueror Cogfort": {
        power: "Full Charge!",
        carry: "All Aboard!",
        sally: "Sally Forth",
        effects: [
          { id: "breach", heat: 1, name: "Breaching Assist!", effect: "If this unit uses Sally Forth this turn, its passengers' melee weapons have Charge (+1 Damage) for the rest of the turn." },
          { id: "throttle", heat: 2, name: "Full Throttle!", effect: FULL_THROTTLE },
          { id: "repel", heat: 3, name: "Repel Boarders!", effect: "This unit's Crew's Leadshotters and Crushing Iron Feet have +2 Attacks for the rest of the turn." },
          { id: "safeties", heat: 4, name: "Disengage Safeties!", effect: SAFETIES },
          { id: "getout", heat: 6, name: "Get Us Out of Here!", effect: RETREAT_SHOOT }
        ]
      },
      "Immolator Cogfort": {
        power: "Power to Maximum!",
        effects: [
          { id: "triple", heat: 1, name: "Load Triple Shot!", effect: "This unit's Breacher Cannon has Crit (2 Hits) for the rest of the turn." },
          { id: "gogogo", heat: 1, name: "Go, Go, Go!", effect: GO_GO_GO },
          { id: "getin", heat: 2, name: "Get Us In There!", effect: GET_IN },
          { id: "chain", heat: 3, name: "Load Chain Shot!", effect: "Each time this unit shoots this turn, inflict 1 mortal damage on an enemy unit for each of its models slain by the Breacher Cannon, once the shooting is resolved." },
          { id: "safeties", heat: 4, name: "Disengage Safeties!", effect: SAFETIES }
        ]
      },
      "Linebreaker Cogfort": {
        power: "Output to Maximum!",
        carry: "Ride to Glory",
        sally: "Venture Forth",
        effects: [
          { id: "trample", heat: 1, name: "Trample Them to Dust!", effect: "This unit's Crushing Iron Feet have Anti-MONSTER (+1 Rend) for the rest of the turn." },
          { id: "gogogo", heat: 1, name: "Go, Go, Go!", effect: GO_GO_GO },
          { id: "getin", heat: 2, name: "Get Us In There!", effect: GET_IN },
          { id: "heavy", heat: 2, name: "Load Heavy Shot!", effect: "This unit's Godbreaker Cannon has +1 Rend this turn, but all its attacks with it must target the same enemy unit." },
          { id: "throttle", heat: 2, name: "Full Throttle!", effect: FULL_THROTTLE }
        ]
      }
    },
    carry: { timing: "Deployment phase", effect: "Pick up to 1 friendly SIGMARITE INFANTRY HERO and up to 1 friendly non-HERO SIGMARITE INFANTRY unit that haven't been deployed. They are set up in reserve as this Cogfort's passengers." },
    sally: { timing: "Any charge phase, once per battle", effect: "If this Cogfort hasn't used a RUN ability this turn, set up each passenger wholly within 6\" of it, either not in combat or within ½\" of an enemy unit. One set up in combat counts as having charged. Then, if the Cogfort isn't under orders, it and the passengers are under orders for the rest of the battle round." },

    // ---------- Battle formations ----------

    // `start` abilities are used at the start of the battle round, so they
    // only show in the first turn of it.
    formations: [
      { id: "stalwart", name: "Stalwart Guardians", ability: { id: "f-last", name: "To the Last", source: "Stalwart Guardians", timing: "Passive", effect: "Each time a friendly unit under orders uses Rally, you can make 3 more rally rolls." } },
      { id: "collegiate", name: "Collegiate Exemplars", ability: { id: "f-arcane", name: "Masters of the Arcane", source: "Collegiate Exemplars", timing: "Passive", effect: "Add 1 to arcane manipulation rolls and banishment rolls for friendly WIZARDS under orders." } },
      { id: "zealous", name: "Zealous Hordes", perTurn: true, ability: { id: "f-throngs", name: "Throngs of the Faithful", source: "Zealous Hordes", timing: "Reaction: opponent declared a FIGHT ability", effect: "For the rest of the turn, add 1 to wound rolls for friendly SIGMARITE units' combat attacks that target the enemy unit that is fighting." } },
      { id: "swift", name: "Swift Reinforcements", perTurn: true, ability: { id: "f-crusade", name: "Dawnbringer Crusade", source: "Swift Reinforcements", timing: "Your hero phase", effect: "Pick a friendly non-HERO CITIES OF SIGMAR INFANTRY unit wholly within friendly territory. It can move 6\". If it isn't in combat, it can't move into combat. If it is, it can pass through enemy combat ranges, but can only end in combat with units it started in combat with." } },
      { id: "thrall", name: "Thrall Warhost", perTurn: true, start: true, ability: { id: "f-mercy", name: "Have No Mercy", source: "Thrall Warhost", timing: "Start of battle round", effect: "Pick a visible enemy unit. Until the start of the next battle round, add 1 to wound rolls for friendly CITIES OF SIGMAR AELF units' combat attacks that target it while it is damaged or has had any models slain that turn.", page: SUPPLEMENT, updates: [{ page: 29 }] } },
      { id: "grudgebound", name: "Grudgebound War Throng", perTurn: true, ability: { id: "f-seen-worse", name: "I've Seen Worse and Killed Better", source: "Grudgebound War Throng", timing: "Enemy combat phase", effect: "Pick an enemy unit that charged this turn and is in combat with a friendly CITIES OF SIGMAR DUARDIN unit that didn't. Roll a dice. On a 4+, its weapon abilities, other than Companion, have no effect for its combat attacks for the rest of the turn.", page: SUPPLEMENT, updates: [{ page: 29 }] } },
      { id: "cannoneers", name: "Veteran Cannoneers", perTurn: true, ability: { id: "f-canny", name: "Canny Crews", source: "Veteran Cannoneers (Scourge of Ghyran, not current)", timing: "Your shooting phase", effect: "Pick up to 3 friendly Ironweld Great Cannons. Each time one shoots this turn, you can re-roll 1 hit roll, 1 wound roll or 1 roll for a random Damage characteristic." } },
      { id: "fearless", name: "Fearless Exemplars", perTurn: true, ability: { id: "f-frontline", name: "Front-line Leader", source: "Fearless Exemplars (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "Pick a friendly CITIES OF SIGMAR HUMAN INFANTRY HERO, then up to 1 friendly non-HERO HUMAN INFANTRY unit and up to 1 friendly HUMAN WAR MACHINE wholly within 12\" of them. Until the start of your next turn, while wholly within 12\" of that HERO, the INFANTRY unit's melee weapons and the WAR MACHINE's ranged weapons have +1 Rend." } }
    ],

    // ---------- Enhancements ----------

    // Options ticked under Your army. Ticked ones show as cards. Those with
    // kind "battle" or "turn" also join the once-per-battle or once-per-turn
    // list.
    options: [
      {
        name: "Heroic traits and artefacts",
        hint: "HEROES only, but not Cogforts.",
        items: [
          { id: "stentorian", name: "Stentorian General", source: "Heroic trait", timing: "Passive", effect: "Subtract 1 from ward rolls for enemy units in combat with any visible friendly units that are under orders and wholly within 12\" of this HERO." },
          { id: "beloved", name: "Beloved Leader", source: "Heroic trait", timing: "Passive", effect: "Visible friendly units under orders and wholly within 12\" of this HERO ignore negative modifiers from enemy abilities to their hit rolls and wound rolls." },
          { id: "drillmaster", name: "Grizzled Drillmaster", source: "Heroic trait", timing: "Passive", effect: "Other visible friendly units have WARD (6+) while they are under orders and wholly within 12\" of this HERO." },
          { id: "last-blade", name: "The Last Blade of Embergard", source: "Artefact", timing: "Deployment phase", effect: "Pick one of the bearer's melee weapons that isn't a Companion weapon. It has +2 Attacks and +2 Rend for the rest of the battle. The bearer can use this while in reserve." },
          { id: "ignifus", name: "Bones of Saint Ignifus", source: "Artefact", timing: "Reaction: you declared a SPELL or PRAYER ability", effect: "Use this for a visible unit that is under orders and wholly within 12\" of the bearer. Add 1 to that casting roll or chanting roll." },
          { id: "sphere", kind: "turn", name: "The Sphere Celestial", source: "Artefact", timing: "Your hero phase", effect: "If the bearer isn't in combat, pick a point within 1\" of them and more than 3\" from all other units and terrain features. Then pick another visible friendly CITIES OF SIGMAR INFANTRY or CAVALRY HERO wholly within 18\" that isn't in combat. Set the bearer up again within 1\" of that HERO, then set that HERO up again within 1\" of the point, neither in combat. Both can still move in the following movement phase.", updates: [{ page: 38 }, { page: 39, faq: true }] }
        ]
      },
      {
        name: "Ironweld Innovations",
        hint: "For a Cannonade Cogfort or Conqueror Cogfort.",
        items: [
          { id: "uninhibitor", kind: "battle", name: "Prototype Arco-combustor Uninhibitor", source: "Ironweld Innovation", timing: "Your movement phase", effect: "For the rest of the turn, this Cogfort has +3\" Move, can shoot even if it used a RETREAT ability, and suffers no mortal damage from RETREAT abilities." },
          { id: "bellows", kind: "turn", name: "Emergency Bellows", source: "Ironweld Innovation", timing: "End of any turn", effect: "Remove 1 of this Cogfort's heat tokens." },
          { id: "grapple", kind: "battle", name: "Grapple-net Launcher", source: "Ironweld Innovation", timing: "Enemy combat phase", effect: "If this Cogfort didn't charge this turn, pick an enemy unit in combat with it that did. That unit's melee weapons have -1 Attacks for the rest of the turn." }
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
        hint: { "Heroic trait": "HEROES only, but not Cogforts.", "Decoration for Valour": "For a CITIES OF SIGMAR unit with a CHAMPION." },
        items: [
          { id: "soa-pious", name: "Pious Veteran", source: "Heroic trait (Scourge of Aqshy)", timing: "Passive", effect: "Each time a friendly CITIES OF SIGMAR PRIEST uses a PRAYER ability, you can pick this HERO as an extra target if they are eligible." },
          { id: "soa-bristling", name: "Bristling Attitude", source: "Heroic trait (Scourge of Aqshy)", timing: "Reaction: opponent declared a CHARGE ability for a visible unit within 12\"", effect: "Spend any number of rage dice, and roll that many dice. For each 3+, subtract 1 from the charge roll. If your opponent's fury level is lower than yours, it goes up by 1 (to a maximum of 7)." },
          { id: "soa-cosmopolitan", kind: "turn", name: "Cosmopolitan Leader", source: "Heroic trait (Scourge of Aqshy)", timing: "Your hero phase", effect: "Pick up to 3 visible friendly non-WAR MACHINE SIGMARITE units wholly within 12\" of this HERO, and spend 1 rage dice for each. Add 1 to wound rolls for their combat attacks until the start of your next turn. If your opponent's fury level is lower than yours, it goes up by 1 (to a maximum of 7)." },
          { id: "soa-comet", name: "Twin-tailed Comet of Honour", source: "Decoration for Valour (Scourge of Aqshy)", timing: "Passive", effect: "While this unit has any champions, add 5 to its control score." },
          { id: "soa-cross", name: "The Living City Cross", source: "Decoration for Valour (Scourge of Aqshy)", timing: "Passive", effect: "While this unit has any champions, subtract 1 from hit rolls for shooting attacks that target it." },
          { id: "soa-merit", name: "Aqshian Order of Merit", source: "Decoration for Valour (Scourge of Aqshy)", timing: "Passive", effect: "While this unit has any champions, when an enemy unit in combat with it uses Eruption of Fury, unmodified hit rolls of 6 don't inflict the extra D3 mortal damage on each unit in combat with that enemy." }
        ]
      },
      {
        name: "Scourge of Ghyran",
        hint: "HEROES only.",
        items: [
          { id: "sog-tactician", kind: "turn", name: "Astute Tactician", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "Pick a friendly CITIES OF SIGMAR unit wholly within 12\" of this HERO. For the rest of the turn, add 1 to its charge rolls and 2 to its run rolls." },
          { id: "sog-steel", kind: "turn", name: "Draw Steel!", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Any combat phase", effect: "If this HERO charged this turn, pick a friendly CITIES OF SIGMAR HUMAN unit that also charged and is wholly within 12\" of them. Its melee weapons have +1 Attacks for the rest of the turn." },
          { id: "sog-cosmopolitan", kind: "turn", name: "Cosmopolitan Leader", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "Pick a friendly CITIES OF SIGMAR INFANTRY or CAVALRY unit wholly within 12\" of this HERO, or up to 3 if this HERO is HUMAN. Roll a dice. On a 3+, until the start of your next turn, HUMAN targets add 1 to wound rolls for combat attacks, DUARDIN targets add 1 to charge rolls and AELF targets add 3 to their control scores." }
        ]
      }
    ],

    // ---------- Lores ----------

    lores: [
      {
        name: "Spells of the Collegiate Arcane",
        items: [
          { id: "l-comet", name: "Speed of the Twin-tailed Comet", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "For the rest of the turn, friendly non-WAR MACHINE CITIES OF SIGMAR units have +3\" Move while they are wholly within 12\" of the caster and visible to them." },
          { id: "l-scorched", name: "Curse of Scorched Metal", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Until the start of your next turn, the first time it uses an ATTACK ability, each unmodified hit roll of 1 inflicts 1 mortal damage on it once the ability is resolved." },
          { id: "l-highstar", name: "High Star's Light", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly CITIES OF SIGMAR unit wholly within 12\" of the caster. Its melee weapons have +1 Attacks for the rest of the turn." }
        ]
      },
      {
        name: "Scriptures of Sigmar",
        items: [
          { id: "l-aegis", name: "Holy Aegis", source: "Prayer · chanting value 3, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly CITIES OF SIGMAR unit wholly within 12\" of the chanter, or 2 on a 7+. Until the start of your next turn, ignore the first damage point that would be allocated to each of them in each phase." },
          { id: "l-reckoning", name: "Reckoning of Sinners", source: "Prayer · chanting value 5", timing: "Your hero phase", effect: CONTROL_ONE },
          { id: "l-benediction", name: "Benediction of the High Heavens", source: "Prayer · chanting value 3", timing: "Your hero phase", effect: "Pick another visible friendly CITIES OF SIGMAR unit wholly within 12\" of the chanter. Heal D3 on it and on the chanter. On a 7+, instead heal D3 on each visible friendly CITIES OF SIGMAR unit wholly within 12\" of the chanter." }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `group` is how many units
    // Form Up! takes: [fewest, most].
    armies: [
      {
        id: "allies",
        name: "Allies of the Free Cities",
        short: "Allies",
        requirement: "Non-UNIQUE SIGMARITE units. For each one, up to 1 CITIES OF SIGMAR DUARDIN unit and up to 1 CITIES OF SIGMAR AELF unit. No Regiments of Renown. (Errata: Rules Updates, December 2026, p. 38)",
        group: [3, 3],
        formUp: { name: "Form Up, Allies!", timing: "Start of battle round", effect: "Pick 3 friendly ALLIES OF THE FREE CITIES units, with 2 of them visible to the third and wholly within 12\" of it. None can already be under orders, and each must have a different warscroll. All 3 are under orders for the rest of the battle round." },
        abilities: [
          { id: "forces", name: "Forces of Order", kind: "passive", timing: "Passive", effect: "While 3 friendly units, 1 AELF, 1 DUARDIN and 1 SIGMARITE, are all wholly within 12\" of each other, they have WARD (5+) against shooting attacks, +3 to their control scores and +1 to wound rolls for their combat attacks." },
          { id: "realms", name: "These Realms Are Ours", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Pick an objective within 18\" of the caster. For the rest of the turn, friendly units' melee weapons have Charge (+1 Damage) against enemy units contesting it." },
          { id: "mandate", name: "Divine Mandate", kind: "other", source: "Prayer, chanting value 5, unlimited", timing: "Your hero phase", effect: CONTROL_ONE },
          { id: "respected", name: "Respected Commander", kind: "other", optional: true, source: "Heroic trait", timing: "Reaction: you declared Redeploy for a visible friendly unit wholly within 18\" of this HERO", effect: "If you roll a 1-3 for how far that unit can move, you can use a 4 instead." },
          { id: "signet", name: "Signet of the City", kind: "battle", optional: true, source: "Artefact", timing: "Any hero phase", effect: "For the rest of the turn, the bearer and each visible friendly unit wholly within 18\" of them are under orders and have WARD (6+), but have a maximum control score of 1." }
        ]
      },
      {
        id: "ironmarch",
        name: "The Iron March",
        short: "Iron March",
        requirement: "Cannonade, Immolator, Conqueror and Linebreaker Cogforts. For each Conqueror or Linebreaker, up to 1 Mallus Forgepriest and up to 1 unit of Freeguild Gallants. No Regiments of Renown or faction terrain.",
        group: [2, 3],
        formUp: { name: "Form Up, Iron March!", timing: "Start of battle round", effect: "Pick 2 or 3 friendly IRON MARCH units, with the others visible to one of them and wholly within 12\" of it. None can already be under orders, and each must have a different warscroll. All of them are under orders for the rest of the battle round." },
        abilities: [
          { id: "chant", name: "The Chant of Iron", kind: "other", source: "Prayer, chanting value 4", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the chanter, or 2 on an 8+: each has -2\" Move until the start of your next turn. Or pick a visible friendly unit wholly within 12\" that this prayer hasn't targeted this turn: heal D3 on it and on the chanter. On an 8+, instead heal D3 on each visible friendly unit wholly within 12\" that this prayer hasn't healed this turn." },
          { id: "philsin", name: "Castellan-Captain Vyan Philsin", kind: "passive", optional: true, source: "Commander of the Iron March", timing: "Passive", effect: "Add 1 to wound rolls for combat attacks by friendly IRON MARCH INFANTRY units while they are under orders and wholly within 12\" of this Cogfort." },
          { id: "degracon", name: "Commodore de Graçon", kind: "other", optional: true, source: "Commander of the Iron March", timing: "Deployment phase", effect: "This Cogfort and up to 1 other friendly WAR MACHINE within its combat range can use Normal Move as if it were your movement phase." },
          { id: "vandercloud", name: "Castellan-Captain Regan Vandercloud", kind: "turn", optional: true, source: "Commander of the Iron March", timing: "Any charge phase", effect: "If this Cogfort charged this turn, pick a visible enemy unit within 1\" of it and roll a D3. On a 2+, inflict that much mortal damage on it, and it has a maximum control score of 1 for the rest of the turn." },
          { id: "loudren", name: "Engineer Kirsta Loudren", kind: "passive", optional: true, source: "Engineer of the Iron March", timing: "Passive", whenDead: "Resolve this before removing the Cogfort.", effect: "If this Cogfort is destroyed, before removing it, roll a dice for each visible unit within its combat range, yours and theirs. On a 3+, inflict that much mortal damage on that unit." },
          { id: "ashbrow", name: "Engineer Gurren Ashbrow", kind: "passive", optional: true, source: "Engineer of the Iron March", timing: "Passive", effect: "Each time this Cogfort uses Rally, you can make 3 more rally rolls." },
          { id: "holst", name: "Engineer Bartel Holst", kind: "passive", optional: true, source: "Engineer of the Iron March", timing: "Passive", effect: "This Cogfort has WARD (6+) and STRIKE-LAST." },
          { id: "whyl", name: "Battle-Priest Solantra Whyl", kind: "passive", optional: true, source: "Iron March Auxiliary", timing: "Passive", effect: "This Cogfort has PRIEST (1)." },
          { id: "broadmoore", name: "Broadmoore and Louse", kind: "passive", optional: true, source: "Iron March Auxiliary", timing: "Passive", whenDead: "Roll before removing the Cogfort. On a 3+, add the Marshal to your units.", effect: "This Cogfort's Crew's Leadshotters have +2 Attacks. If it is destroyed, before removing it, roll a dice. On a 3+, you can set up a Freeguild Marshal and Relic Envoy wholly within 6\" of it and not in combat, as an IRON MARCH unit." },
          { id: "fiske", name: "Master Sapper Gavelock Fiske", kind: "passive", optional: true, source: "Iron March Auxiliary", timing: "Passive", effect: "This Cogfort's ranged weapons have Anti-FACTION TERRAIN (+1 Rend) and Anti-WAR MACHINE (+1 Rend)." }
        ]
      }
    ],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds. `widget` is a panel in
    // faction.js.
    spearheads: {
      castelite: {
        name: "Castelite Company",
        widget: "card",
        order: { name: "The Officar's Order", timing: "Start of battle round, once per battle round", effect: "Set a battle tactic card from your hand aside, face down but clearly apart. If you use its command, it returns to your hand instead of being discarded, but you can't use that command again in the same phase. You can still score its battle tactic at the end of your turn, and then it is discarded. If you do neither, it returns to your hand at the end of your turn.", updates: [{ page: 16 }] },
        traits: [],
        regiment: [
          { id: "sh-charge", kind: "passive", name: "For Sigmar, Charge!", source: "Regiment ability", timing: "Passive", effect: "Friendly CAVALRY units have STRIKE-FIRST if they charged in the same turn.", updates: [{ page: 16 }] },
          { id: "sh-discipline", kind: "turn", name: "Ironweld Discipline", source: "Regiment ability", timing: "Enemy shooting phase", effect: "Roll a dice. On a 3+, your Ironweld Great Cannon can use Shoot as if it were your shooting phase.", updates: [{ page: 16 }] }
        ],
        enhancements: [
          { id: "e-flask", kind: "battle", name: "Flask of Lethisian Darkwater", source: "Enhancement", timing: "Start of any turn", effect: "Heal D6 on your general." },
          { id: "e-brazier", kind: "turn", name: "Brazier of Holy Flame", source: "Enhancement", timing: "End of any turn", effect: "Pick a friendly Freeguild Steelhelms unit within your general's combat range. You can return up to D3 slain models to it." },
          { id: "e-heirloom", kind: "passive", name: "Heirloom Blade", source: "Enhancement", timing: "Passive", effect: "Your general's Master-forged Longsword has +1 Rend." },
          { id: "e-glimmering", kind: "passive", name: "Glimmering", source: "Enhancement", timing: "Passive", effect: "In each phase, you can re-roll 1 hit roll, 1 wound roll or 1 save roll for your general." }
        ]
      },
      fusil: {
        name: "Fusil-Platoon",
        widget: "squire",
        squire: { name: "Blackpowder Squire", timing: "Passive", effect: "While a Freeguild Fusiliers unit has the Blackpowder Squire, its ranged weapons have Shoot in Combat." },
        traits: [
          { id: "t-cantstop", kind: "turn", name: "Can't Stop!", source: "Freeguild Fusiliers", timing: "Your shooting phase", effect: "Move the Blackpowder Squire from one Freeguild Fusiliers unit to another." }
        ],
        passive: { name: "Fortify Position", timing: "Passive", effect: "Weapons used for attacks that target friendly CASTELITE units have -1 Rend, if that unit hasn't used a MOVE ability in the same turn." },
        regiment: [
          { id: "sh-provisioned", kind: "turn", name: "Well Provisioned", source: "Regiment ability", timing: "Your shooting phase", effect: "Pick a friendly non-HERO unit and roll a dice. On a 3+, add 1 to wound rolls for its shooting attacks for the rest of the phase.", updates: [{ page: 18 }] },
          { id: "sh-respected", kind: "passive", name: "Respected Leader", source: "Regiment ability", timing: "Deployment phase", effect: "Friendly Wildercorps Hunters units gain the REINFORCEMENTS keyword." }
        ],
        enhancements: [
          { id: "e-adept", kind: "battle", name: "Adept Tactician", source: "Enhancement", timing: "Your movement phase", effect: "Pick 2 friendly Freeguild Fusiliers units that have been destroyed and not yet replaced. Set up a single replacement unit of 10 models more than 6\" from all enemy units.", updates: [{ page: 18 }] },
          { id: "e-brace", kind: "passive", name: "Brace!", source: "Enhancement", timing: "Passive", effect: "Your general has WARD (5+).", updates: [{ page: 18 }] },
          { id: "e-bash", kind: "turn", name: "Shield Bash", source: "Enhancement", timing: "Your movement phase", effect: "Pick an enemy INFANTRY, CAVALRY or WAR MACHINE unit in combat with your general and roll a dice. On a 3+, it must use Retreat at once, as if it were the enemy movement phase." },
          { id: "e-volley", kind: "turn", name: "Point-Blank Volley", source: "Enhancement", timing: "Enemy combat phase", effect: "Pick an enemy unit in combat with your general and roll a D3. On a 2+, inflict that much mortal damage on it." }
        ]
      },
      embergard: {
        name: "Sentinels of Embergard",
        widget: "thexa",
        thexa: { name: "Prowling Ash Panther", timing: "End of any turn", effect: "If Jorvan Kreel has the Thexa token, give it to an enemy unit within 6\" of him. If an enemy unit has it, inflict D3 mortal damage on that unit, then give the token back to Kreel." },
        traits: [
          { id: "t-ranger", kind: "turn", name: "Ranger Doctrines", source: "Battle trait", phase: "combat", timing: "Reaction: you declared a FIGHT ability for your general, or a friendly non-HERO unit wholly within 12\" of them", effect: "Straight after that unit has fought, pick a point within 6\" of your general. Set the unit up again within 1\" of that point and not in combat." }
        ],
        regiment: [
          { id: "sh-drill", kind: "passive", name: "Close-Quarters Drill", source: "Regiment ability", timing: "Passive", effect: "Friendly units' ranged weapons have Shoot in Combat, but subtract 1 from hit rolls for their shooting attacks while they are in combat." },
          { id: "sh-blaggards", kind: "passive", name: "Come and Take It, Blaggards!", source: "Regiment ability", timing: "Passive", effect: "Add 5 to the control scores of friendly non-HERO units while they are in combat with any enemy units that have 6 or more models or a Health of 3 or more." }
        ],
        enhancements: [
          { id: "e-knives", kind: "turn", name: "Throwing Knives", source: "Enhancement", timing: "Any shooting phase", effect: "Pick a visible enemy unit within 10\" of your general and roll a dice. On a 3+, inflict 1 mortal damage on it." },
          { id: "e-endurance", kind: "passive", name: "Hot-Blooded Endurance", source: "Enhancement", timing: "Passive", effect: "Your general can charge even if they ran or retreated in the same turn, and suffers no mortal damage from RETREAT abilities." },
          { id: "e-ranger", kind: "battle", name: "Trained Ranger", source: "Enhancement", timing: "Your movement phase", effect: "Pick a friendly unit wholly within 6\" of a battlefield edge. Set it up again wholly within 3\" of a battlefield edge and more than 6\" from all enemy units." },
          { id: "e-kraken", kind: "battle", name: "Blade of the Kraken", source: "Enhancement", timing: "Any combat phase", effect: "Double the Attacks of your general's melee weapons for the rest of the turn." }
        ]
      },
      zealots: {
        name: "Zenestra's Zealots",
        widget: "zealots",
        ambush: { name: "Sudden Ambush", timing: "Your movement phase", effect: "Set up your Whisperblade within 6\" of an enemy unit and not in combat." },
        firstRound: 2,
        envoy: { name: "Marshal's Orders", timing: "Your hero phase", effect: "Give the Relic Envoy to a visible friendly unit wholly within 12\" of your general. While another friendly unit has the Relic Envoy, add 1 to wound rolls for its combat attacks. If your general is destroyed, remove the Relic Envoy." },
        // Units that can be given the Relic Envoy.
        units: ["Pontifex Zenestra", "Whisperblade", "Arch-Knight and Retinue", "Steelhelms 1", "Steelhelms 2"],
        traits: [],
        passive: { name: "Lady of the Wheel", timing: "Passive", effect: "Each time a friendly model is slain by a combat attack, roll a number of dice equal to its Health. Each 5+ inflicts 1 mortal damage on the attacking unit after it has fought." },
        regiment: [
          { id: "sh-fervent", kind: "turn", name: "Fervent Rush", source: "Regiment ability", timing: "Your movement phase", effect: "Pick a friendly unit. It can charge this turn even if it ran." },
          { id: "sh-fierce", kind: "passive", name: "Fierce Zealots", source: "Regiment ability", timing: "Passive", effect: "Add 3 to the control scores of friendly Freeguild Steelhelms units." }
        ],
        enhancements: [
          { id: "e-devout", kind: "passive", name: "Devout Commander", source: "Enhancement", timing: "Passive", effect: "Your general's Master-forged Weapon has +1 Attacks and +1 Rend." },
          { id: "e-standfast", kind: "battle", name: "Stand Fast, Comrades", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly non-HERO unit wholly within 12\" of your general. It has WARD (4+) until the start of the next battle round." },
          { id: "e-step", kind: "turn", name: "Step to It!", source: "Enhancement", phase: "movement", timing: "Reaction: you declared a RUN ability for a non-HERO unit wholly within 12\" of your general", effect: "Don't make a run roll. That unit can move its Move characteristic plus 6\" instead." },
          { id: "e-ardent", kind: "turn", name: "Ardent Demand", source: "Enhancement", timing: "Any combat phase", effect: "Pick a visible friendly non-HERO unit wholly within 12\" of your general. Add 1 to hit rolls for its combat attacks for the rest of the turn." }
        ]
      }
    }
  };
})();
