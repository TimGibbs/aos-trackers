// Rules data for Nighthaunt, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const SOA = "Scourge of Aqshy: Nighthaunt";
  const GHB = "General's Handbook 2026-27";
  const TERMINEXUS = "If you don't have a Mortalis Terminexus on the battlefield, set one up wholly within 18\" of the caster and visible to them.";
  const VAULT = "If you don't have a Vault of Souls on the battlefield, set one up wholly within 18\" of the caster and visible to them.";
  const reaper = (range) => `If you don't have a Shyish Reaper on the battlefield, set one up wholly within ${range}" of the caster, visible to them and more than 9" from all enemy units.`;
  const REFASHIONING = "Pick a friendly Nexus of Grief, and up to 3 friendly NIGHTHAUNT units wholly within 12\" of it. Heal D3 on each damaged one. Each undamaged one gets back slain models with a combined Health of up to D3.";

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Nighthaunt (2025)", covers: "Battle traits, battle formations, heroic traits, artefacts, lores, the Nexus of Grief, and The Clattering Procession and The Eternal Nightmare Armies of Renown", where: "Printed book", for: ["battletome", "clattering", "nightmare"] },
      { name: SOA, covers: "The Relics of the Underworlds artefacts (Tome of the Restless Crypts, Ethereal Fetters and Urn of Despondency) and the Crimes of the Condemned", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Nighthaunt", covers: "Hungry Nexus and Deathrust Gheists battle formations, and the Relics of Dolorum artefacts", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Spearhead: Nighthaunt – Slasher Host", covers: "Slasher Host Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["slasher"] },
      { name: "Spearhead: Nighthaunt – Cursed Shacklehorde", covers: "Cursed Shacklehorde Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["shacklehorde"] }
    ],

    // ---------- Battle traits ----------

    traits: {
      ethereal: { name: "Ethereal", timing: "Passive", effect: "Ignore negative modifiers to save rolls for friendly NIGHTHAUNT units, except Nagash." },
      dread: { name: "Mounting Dread", timing: "Passive", effect: "Subtract the current battle round number from the control scores of enemy units while they are in combat with any friendly NIGHTHAUNT units." },
      apparitions: { name: "Sepulchral Apparitions", timing: "Deployment phase, once per battle", effect: "If you have a Nexus of Grief on the battlefield, set up to 2 more. Each must be wholly outside enemy territory, more than 3\" from all objectives and other terrain features, and more than 12\" from your other Nexuses of Grief." }
    },

    translocation: { id: "translocation", name: "Ethereal Translocation", timing: "Your movement phase, 1 command point", effect: "Pick a friendly NIGHTHAUNT unit that isn't in combat. Set it up again more than 9\" from all enemy units." },

    // ---------- Nexuses of Grief (faction terrain) ----------

    maxNexuses: 3,
    screams: { name: "Screams of the Penitent", timing: "Passive", effect: "Enemy units can't use commands while they are within 3\" of a Nexus of Grief." },
    // Once per turn, while there is a Nexus of Grief on the battlefield.
    nexusTurn: [
      { id: "crypts", name: "Hungry Crypts", timing: "Your movement phase", effect: "Set up a friendly Nexus of Grief again within 3\" of a friendly NIGHTHAUNT unit, more than 3\" from all objectives and enemy units, more than 1\" from all terrain features and more than 12\" from your other Nexuses of Grief.", updates: [{ page: 61 }] },
      { id: "refashioning", name: "Awful Refashioning", timing: "End of any turn", effect: REFASHIONING }
    ],

    // ---------- Battle formations ----------

    // `condemn` has its own control in faction.js, for the condemned enemy
    // unit. `nexus` needs a Nexus of Grief on the battlefield.
    formations: [
      { id: "quicksilver", name: "Quicksilver Gheists", perTurn: true, ability: { id: "f-vanish", name: "Vanish and Reappear", source: "Quicksilver Gheists", timing: "Your movement phase", effect: "Pick a friendly NIGHTHAUNT unit that is in combat and roll a dice. It can move up to its Move plus the roll, passing through models and enemy combat ranges, and can end the move in combat." } },
      { id: "shrieker", name: "Shrieker Host", perTurn: true, ability: { id: "f-petrify", name: "Petrify", source: "Shrieker Host", timing: "Enemy hero phase", effect: "Pick a friendly NIGHTHAUNT HERO. For the rest of the turn, enemy units can't use RETREAT abilities while they are in combat with that HERO." } },
      { id: "stalkers", name: "Death Stalkers", condemn: true, ability: { id: "f-escape", name: "There Is No Escape", source: "Death Stalkers", timing: "Any hero phase", effect: "Once per turn, if there isn't a condemned enemy unit on the battlefield, pick an enemy unit to be condemned. For the rest of the battle, friendly NIGHTHAUNT units' melee weapons have +1 Rend for attacks that target it.", updates: [{ page: 61 }] } },
      { id: "royal", name: "Royal Procession", perTurn: true, ability: { id: "f-rancour", name: "Lethal Rancour", source: "Royal Procession", timing: "Enemy hero phase", effect: "Pick up to 2 friendly NIGHTHAUNT units. Their melee weapons have Anti-charge (+1 Rend) for the rest of the turn." } },
      { id: "hungry", name: "Hungry Nexus", perTurn: true, nexus: true, ability: { id: "f-greedy", name: "Greedy for Souls", source: "Hungry Nexus (Scourge of Ghyran, not current)", timing: "End of enemy turn", phase: "end", effect: "Pick a friendly Nexus of Grief. It can move up to 3\", and can move into combat, but can't end the move on a terrain feature or within 3\" of an objective." } },
      { id: "deathrust", name: "Deathrust Gheists", perTurn: true, ability: { id: "f-rust", name: "Blades of Eternal Rust", source: "Deathrust Gheists (Scourge of Ghyran, not current)", timing: "Enemy hero phase", effect: "Pick an enemy unit in combat with any friendly NIGHTHAUNT units. Subtract 1 from its save rolls for the rest of the turn." } }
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
          { id: "ruler", kind: "turn", name: "Ruler of the Spectral Hosts", source: "Heroic trait", timing: "Your hero phase", effect: "Pick up to 3 friendly non-HERO NIGHTHAUNT units wholly within 12\" of this HERO and roll a D3 for each. On a 2+, heal that much on a damaged unit, or return slain models with a combined Health of up to the roll to an undamaged one." },
          { id: "possessor", kind: "turn", name: "Deathly Possessor", source: "Heroic trait", timing: "Any combat phase", effect: "Pick an enemy HERO in combat with this HERO, and another enemy unit in the enemy HERO's combat range. Roll a dice. On a 3+, pick one of the enemy HERO's melee weapons and resolve its combat attacks against the other unit." },
          { id: "aura", name: "Shadowy Aura", source: "Heroic trait", timing: "Passive", effect: "Friendly NIGHTHAUNT INFANTRY and CAVALRY units wholly within 6\" of this HERO aren't visible to enemy units more than 9\" from them.", updates: [{ page: 61 }] },
          { id: "brazier", name: "Brazier of Nagashizzar", source: "Artefact", timing: "Reaction: you declared Redeploy for a friendly NIGHTHAUNT INFANTRY unit", effect: "If that unit is wholly within 12\" of the bearer, you can count a roll of 1-3 for its move distance as a 4." },
          { id: "lightshard", kind: "battle", name: "Lightshard of the Harvest Moon", source: "Artefact", timing: "Any combat phase", effect: "If the bearer is in combat, friendly NIGHTHAUNT units' melee weapons have +1 Attacks while they are wholly within 12\" of the bearer, for the rest of the turn." },
          { id: "mirror", name: "Mirror of Echoing Failures", source: "Artefact", timing: "Reaction: opponent declared a SPELL or PRAYER ability for a WIZARD or PRIEST within 12\"", effect: "Roll a D3. On a 2+, for the rest of the phase, subtract 1 from casting and chanting rolls for each enemy WIZARD and PRIEST within 12\" of the bearer now, and each one suffers 1 mortal damage every time it fails to cast a spell or chant a prayer." }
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
        hint: { Artefact: "HEROES only.", "Crime of the Condemned": "For non-HERO NIGHTHAUNT INFANTRY or CAVALRY units." },
        items: [
          { id: "soa-tome", kind: "battle", name: "Tome of the Restless Crypts", source: "Artefact (Scourge of Aqshy)", timing: "Your movement phase", effect: "If you have fewer than 3 Nexuses of Grief on the battlefield, set one up within 3\" of a friendly NIGHTHAUNT unit, more than 3\" from all objectives and enemy units, more than 1\" from all other terrain features and more than 12\" from your other Nexuses of Grief." },
          { id: "soa-fetters", kind: "turn", name: "Ethereal Fetters", source: "Artefact (Scourge of Aqshy)", timing: "Any combat phase", effect: "Pick an enemy unit in combat with the bearer. For the rest of the turn, it must pick the bearer as the target of its pile-in moves if possible." },
          { id: "soa-urn", kind: "turn", name: "Urn of Despondency", source: "Artefact (Scourge of Aqshy)", timing: "Any combat phase", effect: "Spend up to 3 rage dice. If your opponent's fury level is lower than yours, it goes up by 1 (to a maximum of 7). Roll a D6 for each rage dice spent. The bearer can move up to the total, but must end in combat with an enemy unit that is damaged or has lost models." },
          { id: "soa-defamers", name: "Vociferous Defamers", source: "Crime of the Condemned (Scourge of Aqshy)", timing: "Passive", effect: "Add 1 to casting rolls for friendly NIGHTHAUNT WIZARDS while they are wholly within 12\" of this unit and visible to it. Add 2 instead while this unit is in combat with an enemy WIZARD or PRIEST." },
          { id: "soa-betrayers", name: "Backstabbing Betrayers", source: "Crime of the Condemned (Scourge of Aqshy)", timing: "Passive", effect: "This unit's melee weapons have +1 Attacks while it is more than 12\" from all other friendly NIGHTHAUNT units." },
          { id: "soa-cowards", name: "Cowards and Deserters", source: "Crime of the Condemned (Scourge of Aqshy)", timing: "Reaction: you declared a FIGHT ability for this unit", effect: "After it has fought, roll a dice. You can spend 1 rage dice to add 1 to the roll; if you do and your opponent's fury level is lower than yours, it goes up by 1 (to a maximum of 7). On a 3+, this unit can move up to its Move, passing through enemy combat ranges but not ending in combat." }
        ]
      },
      {
        name: "Scourge of Ghyran",
        hint: "HEROES only.",
        items: [
          { id: "sog-stave", name: "Stave of Suffering", source: "Artefact (Scourge of Ghyran, not current)", timing: "Passive", effect: "While the bearer is within 12\" of any enemy units that are damaged or have lost models, add 1 to casting rolls for friendly NIGHTHAUNT units wholly within 12\" of the bearer." },
          { id: "sog-tombstone", name: "Tombstone of the Penitent", source: "Artefact (Scourge of Ghyran, not current)", timing: "Passive", effect: "The bearer's melee weapons have +1 Attacks for each terrain feature, other than faction terrain, that friendly units are contesting, to a maximum of 8." },
          { id: "sog-amulet", kind: "turn", name: "Amulet of Waking Nightmares", source: "Artefact (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "Pick an enemy HERO within 18\" of the bearer and roll a dice. On a 3+, Guarded Hero and the Obscuring terrain ability don't affect them for the rest of the turn." }
        ]
      }
    ],

    // ---------- Lores ----------

    lores: [
      {
        name: "Lore of the Underworlds",
        items: [
          { id: "l-fell", name: "Fell Blades", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly NIGHTHAUNT unit wholly within 12\" of the caster. Until the start of your next turn, each time it fights and all its attacks target the same enemy unit, subtract 1 from that enemy unit's save rolls afterwards, for the rest of the turn." },
          { id: "l-wrench", name: "Wrench Souls", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly non-HERO NIGHTHAUNT INFANTRY unit wholly within 12\" of the caster. It can use Normal Move or Retreat as if it were your movement phase." },
          { id: "l-chains", name: "Chains of Death", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy HERO within 18\" of the caster. They have STRIKE-LAST for the rest of the turn.", updates: [{ page: 61 }] }
        ]
      },
      {
        name: "Infernal Sorceries",
        items: [
          { id: "l-reaper", name: "Summon Shyish Reaper", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: reaper(12), updates: [{ page: 61 }] },
          { id: "l-terminexus", name: "Summon Mortalis Terminexus", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: TERMINEXUS },
          { id: "l-vault", name: "Summon Vault of Souls", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: VAULT }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `round` marks a rule for
    // one battle round.
    armies: [
      {
        id: "clattering",
        name: "The Clattering Procession",
        short: "Clattering Procession",
        requirement: "Reikenor the Grimhailer, Knights of Shrouds on Ethereal Steed, Dreadblade Harrows, Hexwraiths and Black Coaches. One Black Coach can be a HERO, and can then have any non-HERO NIGHTHAUNT CAVALRY units in its regiment. No Regiments of Renown or faction terrain.",
        abilities: [
          { id: "cp-ethereal", name: "Ethereal", kind: "passive", timing: "Passive", effect: "Ignore negative modifiers to save rolls for friendly NIGHTHAUNT units." },
          { id: "swiftness", name: "Spectral Swiftness", kind: "turn", timing: "Your movement phase", effect: "Pick a friendly CLATTERING PROCESSION unit that is in combat. It can move up to its Move, passing through models and enemy combat ranges, but can't end the move in combat. This counts as a RETREAT ability." },
          { id: "reapers", name: "Pitiless Reapers", kind: "turn", timing: "Your movement phase", effect: "Pick a friendly CLATTERING PROCESSION unit that passed across any enemy units this phase, and one of those enemy units. Roll a dice for each model that passed across it, adding 1 if any friendly Black Coaches passed across it this phase. Each 6+ inflicts 1 mortal damage on it." },
          { id: "speed", name: "The Speed of Death", kind: "turn", timing: "End of your turn", effect: "Pick a friendly CLATTERING PROCESSION unit that charged or retreated this turn, isn't in combat and is wholly within 9\" of a battlefield edge. Set it up again wholly within 9\" of a battlefield edge and more than 3\" from all enemy units." },
          { id: "lashes", name: "Spectral Lashes", kind: "other", source: "Spell, casting value 4, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly CLATTERING PROCESSION unit wholly within 12\" of the caster that hasn't been picked for this spell this turn. It has +2\" Move for the rest of the turn." },
          { id: "riders", name: "Fell Riders", kind: "other", source: "Spell, casting value 6", timing: "Your hero phase", effect: "Pick the caster and up to 1 other visible friendly CLATTERING PROCESSION unit wholly within 12\" of them. You can re-roll their run rolls and charge rolls for the rest of the turn." },
          { id: "cp-reaper", name: "Summon Shyish Reaper", kind: "other", source: "Spell, casting value 6, summon", timing: "Your hero phase", effect: reaper(9) },
          { id: "overseer", name: "Silent Overseer", kind: "turn", optional: true, source: "Heroic trait", timing: "Your charge phase", effect: "Pick up to 3 friendly CLATTERING PROCESSION units wholly within 12\" of this HERO. They can use CHARGE abilities this turn even if they retreated." },
          { id: "talisman", name: "Talisman of the Nadir", kind: "passive", optional: true, source: "Artefact", timing: "Reaction: opponent declared a SPELL ability", effect: "If the spell targets a friendly CLATTERING PROCESSION unit wholly within 12\" of the bearer, the bearer can use Unbind as if they had WIZARD (1). Add 1 to the unbinding roll." }
        ]
      },
      {
        id: "nightmare",
        name: "The Eternal Nightmare",
        short: "Eternal Nightmare",
        requirement: "Nagash, Supreme Lord of the Undead, who must be your general, and non-UNIQUE NIGHTHAUNT INFANTRY units. No Regiments of Renown.",
        abilities: [
          { id: "ritual", name: "The Ritual Begins", kind: "other", timing: "Deployment phase", effect: "You must set up Nagash with this ability. Pick a friendly Nexus of Grief wholly within friendly territory to be the ritual site for the battle. Set up Nagash within 1\" of it and wholly within friendly territory." },
          { id: "power-1", name: "Gather Power: battle round 1", kind: "passive", round: 1, timing: "Passive", effect: "Nagash can't move or pile in. He has WARD (3+) and a Control of 1. Alakanash and Zefet-nebtar have 2 Attacks each instead of 4." },
          { id: "power-2", name: "Gather Power: battle round 2", kind: "passive", round: 2, timing: "Passive", effect: "Nagash has a Move of 6\", and can't end a move more than 6\" from the ritual site. He has WARD (4+) and a Control of 5. Alakanash and Zefet-nebtar have 2 Attacks each instead of 4." },
          { id: "en-ethereal", name: "Ethereal", kind: "passive", timing: "Passive", effect: "Ignore negative modifiers to save rolls for friendly NIGHTHAUNT units, except Nagash." },
          { id: "vessel", name: "Unholy Vessel", kind: "passive", timing: "Passive", effect: "The ritual site has WARD (4+) and can't use Hungry Crypts." },
          { id: "en-refashioning", name: "Awful Refashioning", kind: "turn", source: "Nexus of Grief warscroll", timing: "End of any turn", effect: REFASHIONING },
          { id: "terror", name: "Divine Terror", kind: "other", source: "Spell, casting value 5, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Subtract 3 from its control score for the rest of the turn." },
          { id: "will", name: "The Will of Nagash", kind: "other", source: "Spell, casting value 8", timing: "Your hero phase", effect: "Pick a visible friendly ETERNAL NIGHTMARE INFANTRY unit wholly within 12\" of the caster. Until the start of your next turn, attacks that target it fail on an unmodified hit roll or wound roll of 1-3." },
          { id: "en-reaper", name: "Summon Shyish Reaper", kind: "other", source: "Spell, casting value 6, summon", timing: "Your hero phase", effect: reaper(9) },
          { id: "en-terminexus", name: "Summon Mortalis Terminexus", kind: "other", source: "Spell, casting value 6, summon", timing: "Your hero phase", effect: TERMINEXUS },
          { id: "en-vault", name: "Summon Vault of Souls", kind: "other", source: "Spell, casting value 6, summon", timing: "Your hero phase", effect: VAULT },
          { id: "damned", name: "Damned Vessel", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Each time you declare a SPELL ability for a friendly Nagash within 18\" of this HERO, you can measure its range and visibility from this HERO instead.", updates: [{ page: 62 }] },
          { id: "seal", name: "The Seal of Nagash", kind: "battle", optional: true, source: "Artefact", timing: "Your hero phase", effect: "Allocate 3 damage points to the bearer, with no ward rolls. Then heal 3 on Nagash." }
        ]
      }
    ],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds. `traits` are the battle traits
    // and any once-per-battle warscroll abilities, and `reserve` the units
    // that start off the battlefield.
    spearheads: {
      slasher: {
        name: "Slasher Host",
        traits: [
          { id: "t-wave", kind: "passive", name: "Wave of Terror", source: "Battle trait", timing: "Any charge phase", effect: "If a friendly unit charged this phase with a charge roll of 10+, pick an enemy unit within 1\" of it. That enemy unit has STRIKE-LAST this turn." },
          { id: "t-ethereal", kind: "passive", name: "Ethereal", source: "Battle trait", timing: "Passive", effect: "Ignore all modifiers to save rolls for friendly units, positive and negative." }
        ],
        regiment: [
          { id: "sh-stalkers", kind: "battle", name: "Death Stalkers", source: "Regiment ability", timing: "Start of the first battle round", effect: "Pick an enemy unit on the battlefield. Melee weapons have +1 Rend for attacks that target it.", updates: [{ page: 17 }] },
          { id: "sh-chorus", kind: "passive", name: "Chorus of Terror", source: "Regiment ability", timing: "Passive", effect: "Subtract 1 from hit rolls for combat attacks that target a friendly unit that charged this turn." }
        ],
        enhancements: [
          { id: "e-ring", kind: "turn", name: "Soulfire Ring", source: "Enhancement", timing: "End of any turn", effect: "If your general killed any models this turn, heal D6 on them." },
          { id: "e-cloaked", kind: "passive", name: "Cloaked in Shadow", source: "Enhancement", timing: "Passive", effect: "No more than 1 enemy unit can target your general with attacks in each phase." },
          { id: "e-beacon", kind: "battle", name: "Beacon of Nagashizzar", source: "Enhancement", timing: "Your hero phase", effect: "Return 1 slain model to each friendly unit on the battlefield." },
          { id: "e-edge", kind: "passive", name: "Shadow's Edge", source: "Enhancement", timing: "Passive", effect: "Your general's Sword of Stolen Hours has Crit (Mortal)." }
        ]
      },
      shacklehorde: {
        name: "Cursed Shacklehorde",
        reserve: ["Bladegheist Revenants", "Dreadscythe Harridans"],
        reserveFrom: 2,
        arrival: { id: "t-arrival", name: "Cackling Arrival", timing: "Your movement phase, from battle round 2, once per turn", effect: "Set up one of your units in reserve anywhere on the battlefield more than 6\" from all enemy units." },
        traits: [
          { id: "t-ethereal", kind: "passive", name: "Ethereal", source: "Battle trait", timing: "Passive", effect: "Ignore negative modifiers to save rolls for friendly units." },
          { id: "t-discorporation", kind: "battle", holder: true, name: "Phantasmal Discorporation", source: "Dreadblade Harrows", timing: "Your movement phase", effect: "Set up the Dreadblade Harrows again more than 6\" from all enemy units." }
        ],
        regiment: [
          { id: "sh-discorporate", kind: "turn", name: "Discorporate", source: "Regiment ability", timing: "Any hero phase", effect: "Pick a friendly unit and roll a dice. On a 3+, add 1 to its save rolls for the rest of the turn.", updates: [{ page: 62 }] },
          { id: "sh-dread", kind: "turn", name: "Mounting Dread", source: "Regiment ability", timing: "End of any turn", effect: "Pick a friendly unit and roll a dice. On a 2+, for the rest of the turn, subtract the current battle round number from the control scores of enemy units while they are in combat with it.", updates: [{ page: 62 }] }
        ],
        enhancements: [
          { id: "e-visage", kind: "turn", name: "Unholy Visage", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible enemy unit within 6\" of your general and roll a dice. On a 3+, it must use a RETREAT ability at once, as if it were the enemy movement phase. If it is still in combat afterwards, inflict 2D3 mortal damage on it.", updates: [{ page: 62 }] },
          { id: "e-possessor", kind: "turn", name: "Deathly Possessor", source: "Enhancement", timing: "Any combat phase", effect: "Pick an enemy HERO within 12\" of your general, and another enemy unit in that HERO's combat range. Roll a D3. On a 2+, inflict that much mortal damage on one of the two." },
          { id: "e-tales", kind: "battle", name: "Tales of Horror", source: "Enhancement", timing: "Any combat phase", whenDead: "Once used, the effect lasts for the rest of the battle.", effect: "Pick an enemy INFANTRY or CAVALRY unit within 6\" of your general. If it is replaced with Call for Reinforcements later in the battle, the replacement has half as many models (rounding up)." },
          { id: "e-howl", kind: "battle", name: "Spectral Howl", source: "Enhancement", timing: "Any hero phase", effect: "Pick an enemy unit within 12\" of your general. For the rest of the turn, roll 1 fewer dice for its charge rolls (to a minimum of 1)." }
        ]
      }
    }
  };
})();
