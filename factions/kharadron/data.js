// Rules data for Kharadron Overlords, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const SOA = "Scourge of Aqshy: Kharadron Overlords";
  const GHB = "General's Handbook 2026-27";
  const TRANSPORT_END = "Once the SKYVESSEL has moved, set each of them up again wholly within 6\" of it and not in combat. They can't use CHARGE abilities this turn, and can't be transported again this turn.";

  // The Flagship is also in `rules` below, for the extra Great Endrinwork.
  const FLAGSHIP = { name: "The Flagship", timing: "Deployment phase, once per battle", effect: "Pick a friendly SKYVESSEL, which can be in reserve. It is your FLAGSHIP for the rest of the battle. If it doesn't have a Great Endrinwork, give it one, at no points cost.", extraPicks: { count: 1, types: ["Great Endrinwork"] }, updates: [{ page: 54 }, { page: 12, faq: true }] };

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Kharadron Overlords (2025)", covers: "Battle traits, battle formations, heroic traits, artefacts, Great Endrinworks, the Zontari Endrin Dock and Auto-Endrins, and the Pioneer Outpost and Magnate's Crew Armies of Renown", where: "Printed book", for: ["battletome", "outpost", "magnate"] },
      { name: SOA, covers: "The Persistent Drillbill, Ejector Rig and Heat-seeking Auto-endrin artefacts, and the Artycle References", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Kharadron Overlords", covers: "The Spell in a Bottle, Combat Rig and Emberstone Flare artefacts, and three Great Endrinworks", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Rules of Renown: Armies of Renown", covers: "Grundstok Expeditionary Force", where: "Free download from Warhammer Community", download: true, for: ["expeditionary"] },
      { name: "White Dwarf 506", covers: "The Duardin Ascendant", where: "Magazine, November 2024. Grombrindal, who must lead this army, is now in Warhammer Legends", for: ["ascendant"] },
      { name: "Spearhead: Kharadron Overlords – Skyhammer Task Force", covers: "Skyhammer Task Force Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["skyhammer"] },
      { name: "Spearhead: Kharadron Overlords – Grundstok Trailblazers", covers: "Grundstok Trailblazers Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["trailblazers"] }
    ],

    // ---------- Battle traits ----------

    traits: {
      cover: { name: "Skyvessel Cover", timing: "Passive", effect: "Subtract 1 from hit rolls for attacks that target friendly KHARADRON OVERLORDS INFANTRY units while they are wholly within 6\" of a friendly Arkanaut Ironclad or Arkanaut Frigate. It doesn't work if the infantry unit or the vessel charged this turn.", updates: [{ page: 54 }] },
      flying: { name: "Flying High", timing: "Deployment phase, once per battle", effect: "Pick a friendly SKYVESSEL from a regiment that has no units deployed yet, and units from the same regiment up to its Transport Capacity. Set them all up in reserve in the clouds." },
      flagship: FLAGSHIP,
      descend: { name: "Descend from the Clouds", timing: "Your movement phase", effect: "Set up the SKYVESSEL in the clouds more than 9\" from all enemy units. Then set up the units that were in the clouds with it wholly within 6\" of it and more than 9\" from all enemy units." },
      transport: { name: "Transport Skyfarers", timing: "Your movement phase, reaction: you declared a non-CHARGE MOVE ability for a friendly SKYVESSEL", phase: "movement", effect: `Pick units up to its Transport Capacity that are wholly within 6" of it, not in combat, and haven't been transported this turn. ${TRANSPORT_END}` },
      slings: { name: "Long-line Slings", timing: "Passive", effect: "A Grundstok Gunhauler can pick units that are in combat when it uses Transport Skyfarers." }
    },

    // Battle traits that let the army take more enhancements than usual.
    rules: [FLAGSHIP],

    // ---------- The skyfleet ----------

    // `carries` is a SKYVESSEL's Transport Capacity. `size` is an INFANTRY
    // unit's models in the Battle Profiles; those of 1 can't be reinforced.
    units: [
      { name: "Arkanaut Ironclad", ship: true, carries: { units: 3, models: 22 } },
      { name: "Arkanaut Frigate", ship: true, carries: { units: 2, models: 12 } },
      { name: "Grundstok Gunhauler", ship: true, carries: { units: 1, models: 5 } },
      { name: "Scourge of Ghyran Grundstok Gunhauler", ship: true, carries: { units: 0, models: 0 } },
      { name: "Arkanaut Company", size: 10 }, { name: "Endrinriggers", size: 3 }, { name: "Grundstok Thunderers", size: 5 },
      { name: "Skywardens", size: 3 }, { name: "Vongrim Harpoon Crew", size: 5 }, { name: "Vongrim Salvagers", size: 5 },
      { name: "Aether-Khemist", size: 1 }, { name: "Aetheric Navigator", size: 1 }, { name: "Arkanaut Admiral", size: 1 },
      { name: "Brokk Grungsson", size: 1 }, { name: "Codewright", size: 1 }, { name: "Drekki Flynt", size: 1 },
      { name: "Endrinmaster with Dirigible Suit", size: 1 }, { name: "Endrinmaster with Endrinharness", size: 1 }, { name: "Null-Khemist", size: 1 }
    ],

    // ---------- Zontari Endrin Dock (faction terrain) and Auto-Endrins ----------

    dock: {
      release: { name: "Release the Auto-Endrins", timing: "Deployment phase", effect: "Set up one of each Auto-Endrin within friendly territory, wholly within 6\" of the Zontari Endrin Dock and more than 9\" from all enemy units." },
      outpost: { name: "Endrinworks Outpost", timing: "Your hero phase", effect: "Pick an Auto-Endrin that has been removed from the battlefield and roll a dice. Add 1 if a friendly Endrinmaster is within 3\" of the Zontari Endrin Dock. On a 4+, set up a replacement wholly within 6\" of the Dock and more than 3\" from all enemy units.", updates: [{ page: 54 }] },
      repair: { name: "Repair Routines", timing: "Your hero phase", effect: "Pick a friendly SKYVESSEL within 3\" of the Zontari Endrin Dock and roll a dice. Add 1 if a friendly Endrinmaster is within 3\" of the Dock. On a 4+, Heal (3) the SKYVESSEL." },
      expendable: { name: "Expendable Munitions", timing: "Passive", effect: "An Auto-Endrin has no control score, doesn't count as destroyed for other rules, and is ignored for battle tactics. Only CORE abilities, and abilities that name AUTO-ENDRINS, from other friendly units can affect it." }
    },
    outpostRoll: 4,
    endrins: [
      { id: "nullifier", name: "Nullifier Auto-Endrin", timing: "Any combat phase, once per turn", effect: "Make a banishment roll of 3D6 for each enemy MANIFESTATION in combat with it. If the roll at least equals the banishment value, the MANIFESTATION is banished. Then remove this Auto-Endrin.", updates: [{ page: 55 }] },
      { id: "stuncloud", name: "Stuncloud Auto-Endrin", timing: "Any combat phase, once per turn", effect: "Roll a dice for each enemy unit in combat with it. If the roll is no higher than that unit's Health characteristic, subtract 10 from its control score for the rest of the turn. Then remove this Auto-Endrin.", updates: [{ page: 55 }] },
      { id: "grudgeblast", name: "Grudgeblast Auto-Endrin", timing: "Any combat phase, once per turn", effect: "Roll a D3 for each enemy unit in combat with it. On a 2+, inflict that much mortal damage on that unit. Then remove this Auto-Endrin.", updates: [{ page: 55 }] }
    ],

    // ---------- Battle formations ----------

    // `carries` changes the Transport Capacity of the units it names.
    formations: [
      { id: "pioneers", name: "Pioneers and Scavengers", ability: { id: "f-gritty", name: "Gritty Fortune-hunters", source: "Pioneers and Scavengers", timing: "Passive", effect: "Friendly Vongrim Harpoon Crew and Vongrim Salvagers units have WARD (6+) while they are contesting an objective." } },
      { id: "veterans", name: "Veteran Ground Troops", perTurn: true, ability: { id: "f-entrenched", name: "Entrenched Crews", source: "Veteran Ground Troops", timing: "Start of battle round", effect: "Pick up to 3 friendly Arkanaut Company units. For the rest of the battle round, subtract 1 from the Rend of attacks that target each of them, as long as it wasn't set up this battle round and hasn't moved this turn." } },
      { id: "rapid", name: "Rapid Redeployment Squadron", carries: { "Grundstok Gunhauler": { units: 2, models: 6 } }, ability: { id: "f-rappel", name: "Extra Rappel Anchors", source: "Rapid Redeployment Squadron", timing: "Passive", effect: "Friendly Grundstok Gunhaulers can transport up to 2 KHARADRON OVERLORDS INFANTRY units instead of 1, with up to 6 models in total instead of 5.", updates: [{ page: 54 }] } },
      { id: "endrineers", name: "Endrineers Guild Expeditionary Force", ability: { id: "f-procurement", name: "Special Procurement", source: "Endrineers Guild Expeditionary Force", timing: "Deployment phase, once per battle", effect: "Pick a friendly non-UNIQUE KHARADRON OVERLORDS HERO without an artefact, who can be in reserve. Give them an artefact from the Inventions of the Sky-ports or the Ingenious Innovations, at no points cost. It can't be a Sparks of Aqshy artefact.", extraPicks: { count: 1, types: ["Artefact"] }, updates: [{ page: 54 }, { page: 12, faq: true }] } }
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
          { id: "opportunist", kind: "battle", name: "Shrewd Opportunist", source: "Heroic trait", timing: "Deployment phase", effect: "Pick this HERO and up to 2 other friendly non-HERO KHARADRON OVERLORDS INFANTRY units. Each can use Normal Move straight away, as if it were your movement phase." },
          { id: "brass", name: "Bold as Brass", source: "Heroic trait", timing: "Passive", effect: "Add 5 to this HERO's control score." },
          { id: "grafter", kind: "battle", name: "Combat Grafter", source: "Heroic trait", timing: "Any combat phase", effect: "This HERO can use 2 FIGHT abilities this phase. After the first, they have STRIKE-LAST for the rest of the phase." },
          { id: "orb", kind: "battle", name: "Voidstone Orb", source: "Artefact", timing: "Reaction: opponent declared a SPELL ability for a WIZARD within 30\" of the bearer", effect: "That spell is unbound." },
          { id: "grenade", kind: "battle", name: "Celestium Burst Grenade", source: "Artefact", timing: "Your shooting phase", effect: "Pick a visible enemy unit within 12\" of the bearer. No ward rolls can be made for it for the rest of the turn.", updates: [{ page: 54 }] },
          { id: "flakgun", kind: "turn", name: "Blazebeard and Sons Bamboozling Flakgun", source: "Artefact", timing: "Reaction: opponent declared a CHARGE ability for a unit within 12\" of the bearer", effect: "Pick 1 dice in the charge roll, then roll a D6. If your roll at least equals that dice, remove it from the charge roll. If your opponent then uses Forward to Victory, they only re-roll the dice that are left.", updates: [{ page: 55, faq: true }] }
        ]
      },
      {
        name: "Great Endrinworks",
        hint: "SKYVESSELS only. Your army takes one, and The Flagship gives your FLAGSHIP one more if it has none.",
        items: [
          { id: "hullplates", name: "Hegsson Solutions 'Old Reliable' Hullplates", source: "Great Endrinwork", timing: "Passive", effect: "This SKYVESSEL has WARD (5+) against damage inflicted by SHOOT abilities." },
          { id: "cylinders", name: "Gruksson Wide-bore Cylinders", source: "Great Endrinwork", timing: "Passive", effect: "This SKYVESSEL has +2\" Move." },
          { id: "bombrack", name: "Coalbeard's Collapsible Bombrack", source: "Great Endrinwork", timing: "Passive", effect: "Add 1 to each dice rolled for this SKYVESSEL's Heavy, Medium or Light Bomb Racks." },
          { id: "tracer", name: "Tracer-fire Rounds", source: "Great Endrinwork", timing: "Your shooting phase, reaction: you declared a SHOOT ability for this SKYVESSEL", phase: "shooting", effect: "If all of the attacks target the same enemy unit, ignore negative modifiers to their hit rolls." },
          { id: "fuselage", name: "Grandiose Fuselage", source: "Great Endrinwork", timing: "Passive", effect: "Add 5 to this SKYVESSEL's Control characteristic." },
          { id: "galvanisation", kind: "turn", name: "Nullstone Galvanisation", source: "Great Endrinwork", timing: "End of any turn", effect: "Inflict D6 mortal damage on each enemy MANIFESTATION within this SKYVESSEL's combat range." }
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
        hint: { Artefact: "HEROES only.", "Artycle Reference": "For non-HERO KHARADRON OVERLORDS INFANTRY units." },
        items: [
          { id: "soa-drillbill", kind: "turn", name: "Persistent Drillbill", source: "Artefact (Scourge of Aqshy)", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the bearer and roll a D3. On a 2+, inflict that much mortal damage on it. If its starting size was 1, also subtract 1 from hit rolls for its attacks until the start of your next turn." },
          { id: "soa-ejector", kind: "battle", name: "Experimental Aether-Powered Ejector Rig", source: "Artefact (Scourge of Aqshy)", timing: "Any combat phase", effect: "Set up the bearer again wholly within 3\" of a friendly SKYVESSEL or Zontari Endrin Dock and more than 9\" from all enemy units." },
          { id: "soa-heatseeking", kind: "turn", name: "Heat-seeking Auto-endrin", source: "Artefact (Scourge of Aqshy)", timing: "Your movement phase", effect: "Pick a visible enemy unit within 18\" of the bearer. Until the start of your next turn, subtract your opponent's fury level from its control score. Use the fury level at the time the control score is worked out." },
          { id: "soa-artycle15", name: "Artycle 15, Point 4", source: "Artycle Reference (Scourge of Aqshy)", timing: "Passive", effect: "For this unit's combat attacks, add 1 to hit rolls against enemy units with FLY, and add 1 to wound rolls against enemy units without FLY." },
          { id: "soa-artycle20", kind: "battle", name: "Artycle 20, Amendment 2", source: "Artycle Reference (Scourge of Aqshy)", timing: "Enemy charge phase", effect: "If this unit hasn't charged this turn, pick an enemy unit that charged this turn and is in combat with it. That unit's attacks can't score critical hits for the rest of the turn." },
          { id: "soa-artycle25", name: "Artycle 25, Point 6", source: "Artycle Reference (Scourge of Aqshy)", timing: "Passive", effect: "Friendly KHARADRON OVERLORDS HEROES have WARD (5+) while they are within this unit's combat range." }
        ]
      },
      {
        name: "Scourge of Ghyran",
        hint: { Artefact: "HEROES only.", "Great Endrinwork": "SKYVESSELS only." },
        items: [
          { id: "sog-bottle", kind: "battle", name: "Spell in a Bottle", source: "Artefact (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "The bearer can use a SUMMON ability from your manifestation lore as if they had WIZARD (1). The casting roll counts as 7 and can't be modified, and the spell can't be unbound." },
          { id: "sog-rig", name: "Karst-Bana Aether-powered Combat Rig", source: "Artefact (Scourge of Ghyran, not current)", timing: "Passive", effect: "The bearer has WARD (5+), and their melee weapons have +1 Attacks." },
          { id: "sog-flare", kind: "battle", name: "Emberstone Flare", source: "Artefact (Scourge of Ghyran, not current)", timing: "Your movement phase", effect: "Pick a friendly KHARADRON OVERLORDS unit that has FLY and isn't in combat. Set it up again wholly within 9\" of the bearer and more than 9\" from all enemy units." },
          { id: "sog-vents", name: "Voidstone Repulser Vents", source: "Great Endrinwork (Scourge of Ghyran, not current)", timing: "Reaction: an enemy SPELL ability picked a friendly unit within 12\" of this SKYVESSEL", effect: "Roll a dice. On a 4+, ignore the spell's effect on that friendly unit and inflict D3 mortal damage on the caster. You can use this more than once per phase, but only once for each friendly unit per spell." },
          { id: "sog-pod", kind: "battle", name: "Blazebeard and Sons Ejector Pod", source: "Great Endrinwork (Scourge of Ghyran, not current)", timing: "Any combat phase", effect: "If this SKYVESSEL is in combat, pick a visible friendly KHARADRON OVERLORDS HERO wholly within 6\" of it. Set them up again wholly within 18\" of it and more than 9\" from all enemy units." },
          { id: "sog-ram", kind: "turn", name: "Zonbarcorp 'Dealbreaker' Battle Ram", source: "Great Endrinwork (Scourge of Ghyran, not current)", timing: "Any charge phase", effect: "If this SKYVESSEL charged this phase, pick an enemy unit in combat with it. Roll as many dice as the unmodified charge roll. Each 4+ inflicts 1 mortal damage on that unit." }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `widget` is a panel in
    // faction.js. `code` marks the CODE abilities, and says when you can use
    // each one. `units` are the names from `units` above that the army can take.
    armies: [
      {
        id: "expeditionary",
        name: "Grundstok Expeditionary Force",
        short: "Expeditionary Force",
        requirement: "Arkanaut Admirals, Aetheric Navigators, both kinds of Endrinmaster, Codewrights, Aether-Khemists, Grundstok Thunderers and Grundstok Gunhaulers. No Regiments of Renown.",
        widget: "expedition",
        units: ["Grundstok Gunhauler", "Grundstok Thunderers", "Aether-Khemist", "Aetheric Navigator", "Arkanaut Admiral", "Codewright", "Endrinmaster with Dirigible Suit", "Endrinmaster with Endrinharness"],
        abilities: [
          { id: "transport", name: "Transport Skyfarers", kind: "other", timing: "Your movement phase, reaction: you declared a non-CHARGE MOVE ability for a friendly SKYVESSEL", phase: "movement", effect: `Pick units up to its Transport Capacity that are wholly within 6" of it and haven't been transported this turn. ${TRANSPORT_END}` },
          { id: "lowblow", name: "Gun Butt Low Blow", kind: "passive", timing: "Passive", effect: "While a friendly EXPEDITIONARY FORCE INFANTRY unit is contesting an objective you control, its melee weapons have Crit (Mortal)." },
          { id: "haven", name: "No Safe Haven", kind: "other", timing: "End of any turn", effect: "Pick an enemy unit. Subtract 1 from its control score for each damage point allocated to it this turn by shooting attacks from friendly EXPEDITIONARY FORCE units, to a maximum of 10." },
          { id: "grudgefire", name: "Grudgefire Rounds", kind: "turn", timing: "Any shooting phase", effect: "Pick a friendly EXPEDITIONARY FORCE INFANTRY unit and roll a dice. On a 3+, one of its ranged weapons has +1 Attacks for the rest of the phase." },
          { id: "entrenchment", name: "Entrenchment Expert", kind: "other", optional: true, source: "Heroic trait", timing: "Reaction: you declared All-out Defence for a friendly unit wholly within 12\" of this HERO", effect: "That unit has WARD (5+) for the rest of the turn." },
          { id: "aetheric-nullifier", name: "Aetheric Nullifier", kind: "other", optional: true, source: "Artefact", timing: "Reaction: opponent declared a SHOOT or FIGHT ability for a MANIFESTATION within 9\" of the bearer", effect: "Roll 2D6. If the roll at least equals the MANIFESTATION's banishment value, it is banished. You can only pick the same MANIFESTATION once per phase." }
        ]
      },
      {
        id: "outpost",
        name: "Pioneer Outpost",
        short: "Pioneer Outpost",
        requirement: "Arkanaut Admirals, Aetheric Navigators, Endrinmasters with Endrinharness, non-HERO KHARADRON OVERLORDS INFANTRY units and Grundstok Gunhaulers. No Regiments of Renown. The rules are designed for a Zontari Endrin Dock.",
        widget: "outpost",
        abilities: [
          { id: "investment", name: "Initial Investment", kind: "turn", timing: "Any hero phase", effect: "Each friendly AUTO-ENDRIN can move 2D6\", but can't end the move in combat." },
          { id: "acquisitions", code: "You have a PIONEER unit in each large quarter of the battlefield, each out of combat and more than 6\" from all other large quarters.", name: "Aggressive Acquisitions", kind: "other", timing: "End of any turn", effect: "For the rest of the battle, enemy units can't be set up in your territory or within 9\" of an objective you control." },
          { id: "secure", code: "An enemy unit that was within 3\" of your Zontari Endrin Dock this turn was destroyed this turn.", name: "Secure Investments", kind: "other", timing: "End of any turn", effect: "For the rest of the battle, ignore the Rend of combat attacks that target friendly non-INFANTRY PIONEER units or friendly faction terrain." },
          { id: "settling", code: "An enemy unit destroyed a friendly AUTO-ENDRIN this turn.", name: "Settling Accounts", kind: "other", timing: "End of any turn", effect: "For the rest of the battle, each time a friendly AUTO-ENDRIN is removed from the battlefield, first inflict D3 mortal damage on each enemy unit within 3\" of it." },
          { id: "dominance", code: "You control every objective that isn't wholly within enemy territory.", name: "Market Dominance", kind: "other", timing: "End of any turn", effect: "For the rest of the battle, Endrinworks Outpost sets up a replacement AUTO-ENDRIN on a 3+ instead of a 4+." },
          { id: "takeover", code: "An enemy HERO was destroyed this turn by shooting attacks from a friendly PIONEER unit.", name: "Hostile Takeover", kind: "other", timing: "End of any turn", effect: "For the rest of the battle, subtract 1 from hit rolls for shooting attacks that target friendly PIONEER units or friendly faction terrain." },
          { id: "trailblazer", name: "Territorial Trailblazer", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Subtract 3 from the control scores of enemy units while they are in combat with this HERO." },
          { id: "copper", name: "Copper Fingers", kind: "battle", optional: true, source: "Heroic trait", timing: "Your hero phase, reaction: you declared Endrinworks Outpost", phase: "hero", effect: "If this HERO is wholly within 9\" of the Zontari Endrin Dock, don't roll. Set up a replacement AUTO-ENDRIN wholly within 6\" of the Dock and more than 3\" from all enemy units." },
          { id: "actuator", name: "Thorgsson's Universal Automaton Actuator", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Friendly AUTO-ENDRINS have +6\" Move while they are wholly within 6\" of the bearer." },
          { id: "rockbuster", name: "Rockbuster Charges", kind: "turn", optional: true, source: "Artefact", timing: "Your movement phase", effect: "Pick a terrain feature the bearer passed across this turn. Inflict D3 mortal damage on each enemy unit within 1\" of it." }
        ]
      },
      {
        id: "magnate",
        name: "The Magnate's Crew",
        short: "Magnate's Crew",
        requirement: "Brokk Grungsson, Endrinmasters with Dirigible Suit, Null-Khemists, Arkanaut Ironclads and Frigates, Grundstok Gunhaulers, Vongrim Salvagers and Harpoon Crews, Skywardens and Endrinriggers. No Regiments of Renown or faction terrain. Without Brokk, an Arkanaut Ironclad can be your general; it becomes a HERO and can have any MAGNATE'S CREW units in its regiment.",
        widget: "debts",
        abilities: [
          { id: "loyalty", name: "Loyalty to the Magnate", kind: "passive", timing: "Passive", effect: "While Brokk Grungsson is wholly within the combat range of another friendly MAGNATE'S CREW INFANTRY unit, he and that unit have WARD (5+)." },
          { id: "debts", name: "Pay Your Debts", kind: "battle", timing: "Deployment phase", effect: "Pick an enemy unit, on the battlefield or in reserve, to be indebted. Add 1 to wound rolls for combat attacks by friendly MAGNATE'S CREW units that target it." },
          { id: "boldmoves", name: "Bold Moves", kind: "battle", timing: "Your movement phase", effect: "Pick any number of friendly MAGNATE'S CREW INFANTRY units that are in combat and roll 3D6 for each. Each can move up to its roll and pass through enemy combat ranges, but can't end in combat with an enemy unit it wasn't in combat with at the start of the phase. They can't use CHARGE abilities this turn." },
          { id: "endrinpacks", name: "Cutting-edge Endrinpacks", kind: "turn", timing: "Your movement phase", effect: "Pick up to 2 friendly MAGNATE'S CREW INFANTRY units wholly within 9\" of a friendly MAGNATE'S CREW SKYVESSEL. They can use CHARGE abilities this turn even if they used a RUN ability.", updates: [{ page: 55 }] },
          { id: "invictunite", name: "Invictunite-lined Hull", kind: "battle", timing: "Enemy hero phase", effect: "Pick a friendly MAGNATE'S CREW SKYVESSEL and roll a D3. For the rest of the turn, subtract the roll from the Rend of attacks that target it.", updates: [{ page: 55 }] },
          { id: "barrage", name: "Constant Barrage", kind: "turn", timing: "Your shooting phase", effect: "Pick an enemy unit that was damaged this phase by a friendly MAGNATE'S CREW unit's attacks. Until the start of your next turn, each time it ends a move within 10\" of any friendly MAGNATE'S CREW units, roll a D3. On a 2+, inflict that much mortal damage on it." },
          { id: "discipline", name: "Master of Discipline", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Each time a friendly MAGNATE'S CREW INFANTRY unit wholly within 12\" of this HERO uses Redeploy, you can re-roll the dice." },
          { id: "flanking", name: "Flanking Fire", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Add 1 to hit rolls for shooting attacks by friendly MAGNATE'S CREW SKYVESSELS that target an enemy unit in combat with this HERO." },
          { id: "aerodynamism", name: "Aerodynamism", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "If the bearer moved this turn, subtract 1 from hit rolls for attacks that target them for the rest of the turn." },
          { id: "occasions", name: "Guns for All Occasions", kind: "turn", optional: true, source: "Artefact", timing: "End of your turn", effect: "Pick an enemy unit in combat with the bearer. Inflict D3 mortal damage on it." }
        ]
      },
      {
        id: "ascendant",
        name: "The Duardin Ascendant",
        short: "Duardin Ascendant",
        legends: true,
        requirement: "Grombrindal, who must be your general, and any ORDER DUARDIN units. No Regiments of Renown, MANIFESTATIONS or faction terrain.",
        abilities: [
          { id: "duardrazhal", name: "Duardrazhal", kind: "passive", timing: "Passive", effect: "Friendly DUARDIN ASCENDANT units are unified while wholly within 12\" of at least 1 KHAZALITE HOLDS unit, 1 KHARADRON OVERLORDS unit and 1 CITIES OF SIGMAR DUARDIN unit." },
          { id: "ancestors", name: "As the Ancestors Intended!", kind: "turn", timing: "Your hero phase", effect: "Pick a friendly unified PRIEST. Add 1 to their chanting rolls for the rest of the turn." },
          { id: "shot", name: "Pah! Now This Is a Shot...", kind: "turn", timing: "Your shooting phase", effect: "Pick a friendly unified INFANTRY unit. Its ranged weapons have +1 Attacks for the rest of the turn." },
          { id: "kinfolk", name: "As One, Kinfolk!", kind: "turn", timing: "Your charge phase", effect: "Pick up to 3 friendly unified INFANTRY units. For the rest of the turn, roll 1 more dice for their charge rolls, to a maximum of 3." },
          { id: "khazuk", name: "Settle Every Grudge! Khazuk!", kind: "turn", timing: "Any combat phase", effect: "Pick a friendly unified INFANTRY unit. Its melee weapons have +1 Attacks for the rest of the turn." },
          { id: "spirit", name: "Spirit of the White Dwarf", kind: "other", source: "Prayer, chanting value 4, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly DUARDIN ASCENDANT unit within 18\" of the chanter. It is unified until the start of your next turn. On an 8+, you can pick 2 units instead." },
          { id: "oath", name: "Oath of Restoration", kind: "other", source: "Prayer, chanting value 4", timing: "Your hero phase", effect: "Pick a visible objective within 18\" of the chanter that 2 or more friendly unified units are contesting. Until the start of your next turn, friendly DUARDIN ASCENDANT units have WARD (6+) while contesting it, or WARD (5+) if the chanting roll was 7+." },
          { id: "tireless", name: "Tireless Purpose", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Each time a friendly DUARDIN ASCENDANT INFANTRY unit wholly within 12\" of this HERO uses Normal Move, it can move an extra 2\"." },
          { id: "hearthbanner", name: "Valayan Hearth-banner", kind: "battle", optional: true, source: "Artefact", timing: "Your hero phase", effect: "Heal (D3) each friendly unified DUARDIN ASCENDANT unit on the battlefield." }
        ]
      }
    ],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds. `widget` is a panel in
    // faction.js. `warscrolls` are the once-per-battle abilities of units.
    spearheads: {
      skyhammer: {
        name: "Skyhammer Task Force",
        widget: "ride",
        units: ["Arkanaut Admiral", "Arkanaut Company (Skypike)", "Arkanaut Company (Light Skyhook)", "Skywardens"],
        assault: "sh-assault",
        traits: [
          { id: "t-ply", kind: "passive", name: "Ply the Skies", source: "Battle trait", timing: "Reaction: you declared a non-CHARGE MOVE ability for the Arkanaut Frigate", phase: "movement", effect: "Pick a friendly INFANTRY unit wholly within the Frigate's combat range and not in combat. Once the Frigate has moved, set the unit up again wholly within the Frigate's combat range and not in combat. It can't use CHARGE abilities this turn." }
        ],
        warscrolls: [
          { id: "w-bombs", kind: "battle", name: "Bomb Racks", source: "Arkanaut Frigate", timing: "Your movement phase", effect: "Pick an enemy unit the Frigate passed across this phase. Inflict D3+1 mortal damage on it.", updates: [{ page: 15 }] }
        ],
        regiment: [
          { id: "sh-assault", kind: "battle", name: "Assault Boat", source: "Regiment ability", timing: "Your movement phase", effect: "Pick a friendly unit that was transported this turn. It can still use CHARGE abilities this turn." },
          { id: "sh-disengage", kind: "battle", name: "Disengage", source: "Regiment ability", timing: "Your movement phase", effect: "Pick your Arkanaut Frigate. If it uses a RETREAT ability this phase, it suffers no mortal damage from it and can still use SHOOT abilities this turn." }
        ],
        enhancements: [
          { id: "e-armour", kind: "passive", name: "Masterwrought Armour", source: "Enhancement", timing: "Passive", effect: "Your general has WARD (6+)." },
          { id: "e-risk", kind: "battle", name: "There's No Reward Without Risk", source: "Enhancement", timing: "Reaction: you declared a CHARGE ability for a unit wholly within 12\" of your general", phase: "charge", effect: "You can re-roll the charge roll." },
          { id: "e-gorogna", kind: "battle", name: "Flask of Vintage Gorogna", source: "Enhancement", timing: "Any hero phase", effect: "Heal (D6) your general." },
          { id: "e-behind", kind: "battle", name: "Leave No Duardin Behind", source: "Enhancement", timing: "Your hero phase", effect: "Pick a friendly Arkanaut Company unit wholly within 12\" of your general. Roll a dice for each slain model from it. Each 4+ returns 1 slain model to the unit." }
        ]
      },
      trailblazers: {
        name: "Grundstok Trailblazers",
        traits: [
          { id: "t-escort", kind: "passive", name: "Gunhauler Escort", source: "Battle trait", timing: "Passive", effect: "Subtract 1 from hit rolls for attacks that target friendly INFANTRY units while they are wholly within 6\" of your Grundstok Gunhauler." }
        ],
        warscrolls: [
          { id: "w-bewilder", kind: "battle", name: "Bewilderblast Rounds", source: "Grundstok Thunderers", timing: "Any shooting phase", effect: "Pick an enemy unit that the Thunderers' shooting attacks damaged this phase. Subtract D6 from its control score for the rest of the turn." }
        ],
        regiment: [
          { id: "sh-relocation", kind: "battle", name: "Rapid Relocation", source: "Regiment ability", timing: "Your movement phase", effect: "Pick a friendly unit with FLY. Set it up again more than 6\" from all enemy units. It can't use CHARGE abilities this turn." },
          { id: "sh-downdraught", kind: "passive", name: "Propeller Downdraught", source: "Regiment ability", timing: "Passive", effect: "Subtract 1 from charge rolls for enemy units while they are within 9\" of your Grundstok Gunhauler." }
        ],
        enhancements: [
          { id: "e-pods", kind: "battle", name: "Emergency Fuel Injection Pods", source: "Enhancement", timing: "Any combat phase", effect: "Your general has STRIKE-FIRST for the rest of the turn." },
          { id: "e-bomblets", kind: "turn", name: "Celestium-burst Bomblets", source: "Enhancement", timing: "Any combat phase", effect: "Pick an enemy unit in combat with your general and roll a dice. On a 3+, no ward rolls can be made for it for the rest of the turn." },
          { id: "e-prospector", kind: "passive", name: "Prospector and Pioneer", source: "Enhancement", timing: "Passive", effect: "Add 2 to your general's control score." },
          { id: "e-failsafes", kind: "passive", name: "Extraction Fail-safes", source: "Enhancement", timing: "Passive", effect: "Subtract 1 from the damage points your general suffers when they use a RETREAT ability." }
        ]
      }
    }
  };
})();
