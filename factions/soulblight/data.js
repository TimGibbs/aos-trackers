// Rules data for Soulblight Gravelords, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const SOA = "Scourge of Aqshy: Soulblight Gravelords";
  const GHB = "General's Handbook 2026-27";
  const REPLACE = "wholly within 6\" of a friendly Cursed Sepulchre. It must be more than 9\" from all enemy units, or more than 3\" if it is your movement phase. If you set it up within 9\" of an enemy unit, it can't use CHARGE abilities this turn.";

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Soulblight Gravelords (2025)", covers: "Battle traits, battle formations, heroic traits, artefacts, lores, the Cursed Sepulchre, and the Barrow Legion, Knights of the Crimson Keep and Scions of Nulahmia Armies of Renown", where: "Printed book", for: ["battletome", "barrow", "crimson", "nulahmia"] },
      { name: SOA, covers: "The Immortal Ego, Furious Endings and Eternal Thrall heroic traits, and the Origins of Terrifying Folk Tales", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Soulblight Gravelords", covers: "Cryptmasters and Skinshifters battle formations, and the Undying Tyrants heroic traits", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Spearhead: Soulblight Gravelords – Bloodcrave Hunt", covers: "Bloodcrave Hunt Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["bloodcrave"] },
      { name: "Spearhead: Soulblight Gravelords – Deathrattle Tomb Host", covers: "Deathrattle Tomb Host Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["tombhost"] }
    ],

    // ---------- Battle traits ----------

    traits: {
      burial: { id: "burial", name: "Ancient Burial Sites", timing: "Deployment phase", effect: "If there is a friendly Cursed Sepulchre on the battlefield, set up to 2 more. Both must be more than 3\" from all units, objectives and other terrain features, and the second must also be wholly outside enemy territory." },
      unquiet: { name: "The Unquiet Dead", timing: "Deployment phase", effect: "Pick a friendly DEATHRATTLE or DEADWALKERS unit that hasn't been deployed. It is set up in reserve in the grave. You can't have more units in the grave than on the battlefield." },
      rising: { name: "The Rising Dead", timing: "Your movement phase", effect: "Set up a friendly unit from the grave more than 9\" from all enemy units. It must be wholly within 6\" of a friendly Cursed Sepulchre, or wholly within friendly territory and wholly within 6\" of the battlefield edge." }
    },

    invocation: { id: "invocation", name: "Deathly Invocation", timing: "Any hero phase", effect: "Pick a friendly SOULBLIGHT GRAVELORDS HERO, then up to 3 friendly DEATHRATTLE or DEADWALKERS units wholly within 12\" of them. Heal 3 on each that is damaged. Return slain models with a combined Health of up to 3 to each that isn't." },
    hunger: { id: "hunger", name: "The Hunger", timing: "End of any turn", effect: "Heal D3 on each friendly VAMPIRE unit that used a FIGHT ability this turn, or 2D3 if it destroyed an enemy unit with a FIGHT ability this turn." },

    endless: { name: "Endless Legions", timing: "Any movement phase, once per battle round", effect: `Pick a destroyed friendly non-UNIQUE DEATHRATTLE or DEADWALKERS unit that started the battle with 2 or more models. Set up a replacement with half its models (rounding up) wholly within 12" of a friendly SOULBLIGHT GRAVELORDS HERO or ${REPLACE}` },

    // ---------- Cursed Sepulchres (faction terrain) ----------

    tomb: { name: "Cursed Sepulchre", health: 8, max: 3 },
    soil: { name: "Leeching Soil", timing: "Passive", effect: "Each time a model, yours or theirs, is slain within 9\" of a Cursed Sepulchre, heal 1 on that Sepulchre. It also has WARD (6+)." },
    locus: { name: "Locus of Shyish", timing: "Passive", effect: "When a friendly SOULBLIGHT GRAVELORDS WIZARD casts a summon spell from Manifestations of the Grave, you can measure its range and visibility from a Cursed Sepulchre instead." },

    // ---------- Units ----------

    // `size` is the unit's models in the Battle Profiles. `single` units can't
    // be reinforced here. `grave` units can start in the grave, `barrow` is the
    // Barrow Legion's roster, `keep` the Crimson Keep's and `scion` the Scions
    // of Nulahmia's.
    units: [
      { name: "Deathrattle Skeletons", size: 10, grave: true, barrow: true },
      { name: "Barrow Guard", size: 10, grave: true, barrow: true },
      { name: "Barrow Knights", size: 5, grave: true, barrow: true },
      { name: "Deadwalker Zombies", size: 20, grave: true },
      { name: "Dire Wolves", size: 10, grave: true, scion: true, pet: true },
      { name: "Fell Bats", size: 3, grave: true, keep: true, scion: true, pet: true },
      { name: "Corpse Cart", size: 1, single: true, grave: true },
      { name: "Wight King", size: 1, single: true, grave: true, barrow: true },
      { name: "Wight King on Skeletal Steed", size: 1, single: true, grave: true, barrow: true },
      { name: "Wight Lord on Skeletal Steed", size: 1, single: true, grave: true, barrow: true },
      { name: "Blood Knights", size: 5, keep: true },
      { name: "Vampire Lord on Nightmare Steed", size: 1, single: true, keep: true, scion: true, wizard: true },
      { name: "Revenant Draconith", size: 1, single: true, keep: true },
      { name: "Prince Vhordrai", size: 1, single: true, keep: true },
      { name: "Sekhar, Fang of Nulahmia", size: 1, single: true, scion: true, wizard: true },
      { name: "Vampire Lord", size: 1, single: true, scion: true, wizard: true },
      { name: "Coven Throne", size: 1, single: true, scion: true, wizard: true },
      { name: "Bloodseeker Palanquin", size: 1, single: true, scion: true, wizard: true }
    ],

    // ---------- Battle formations ----------

    formations: [
      { id: "shyish", name: "Legion of Shyish", perTurn: true, ability: { id: "f-horror", name: "Horror Unending", source: "Legion of Shyish", timing: "Your hero phase", effect: "For the rest of the turn, each time a friendly unit is picked for Deathly Invocation, also return 1 slain model to it, or D3 if its Health is 1.", updates: [{ page: 75 }] } },
      { id: "drove", name: "Deathstench Drove", perTurn: true, ability: { id: "f-dragged", name: "Dragged Down and Torn Apart", source: "Deathstench Drove", timing: "End of any turn", effect: "Pick up to 3 friendly DEADWALKERS units that are in combat. Each makes a pile-in move. Then pick an enemy unit in combat with it and roll a D3. On a 2+, inflict that much mortal damage on the enemy unit." } },
      { id: "bacchanal", name: "Bacchanal of Blood", ability: { id: "f-aristocracy", name: "Aristocracy of the Night", source: "Bacchanal of Blood", timing: "Passive", effect: "Add 1 to casting rolls for friendly VAMPIRE units that aren't in combat. Add 1 to wound rolls for combat attacks by friendly VAMPIRE units that charged this turn." } },
      { id: "deathmarch", name: "Deathmarch", ability: { id: "f-tide", name: "Tide of Bones and Blades", source: "Deathmarch", timing: "Passive", effect: "Attacks by friendly DEATHRATTLE units that charged this turn score critical hits on unmodified hit rolls of 5+, if they target an enemy unit in combat with another friendly DEATHRATTLE unit that charged this turn.", updates: [{ page: 75 }] } },
      { id: "cryptmasters", name: "Cryptmasters", perTurn: true, ability: { id: "f-unhallowed", name: "Unhallowed Site", source: "Cryptmasters (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "Pick a friendly Cursed Sepulchre. It has WARD (4+) until the start of your next turn." } },
      { id: "skinshifters", name: "Skinshifters", perTurn: true, ability: { id: "f-speed", name: "The Speed of Death", source: "Skinshifters (Scourge of Ghyran, not current)", timing: "Your hero phase", effect: "Pick a friendly INFANTRY VAMPIRE HERO. They can move up to 12\" with FLY, but can't end that move in combat." } }
    ],

    // ---------- Enhancements ----------

    // Options ticked under Your army. Ticked ones show as cards. Those with
    // kind "battle" or "turn" also join the once-per-battle or once-per-turn
    // list. `watch` is a friend whose death changes the rule.
    options: [
      {
        name: "Heroic traits and artefacts",
        hint: "HEROES only.",
        items: [
          { id: "lash", kind: "turn", name: "Lash of the Sire", source: "Heroic trait", timing: "Your hero phase", effect: "Pick another friendly SOULBLIGHT GRAVELORDS unit within this HERO's combat range and roll a dice. On a 2+, it can make a pile-in move if it is in combat. If it isn't, it can move D6\" but can't move into combat." },
          { id: "unbending", kind: "turn", name: "Unbending Will", source: "Heroic trait", timing: "Your hero phase", effect: "Pick a friendly DEATHRATTLE or DEADWALKERS unit with 2 or more models wholly within 12\" of this HERO. Add D6 to its control score for the rest of the turn." },
          { id: "unhinged", name: "Unhinged Rampager", source: "Heroic trait", timing: "Your charge phase", effect: "You can re-roll this HERO's charge rolls." },
          { id: "clock", kind: "turn", name: "Terminus Clock", source: "Artefact", timing: "Your hero phase", effect: "Roll a dice. On a 3+, subtract 1 from casting rolls for enemy WIZARDS within 18\" of the bearer until the start of your next turn." },
          { id: "shard", name: "Shard of Night", source: "Artefact", timing: "Passive", effect: "Ignore all modifiers, good and bad, to save rolls for shooting attacks that target the bearer." },
          { id: "graves", kind: "battle", name: "Amulet of Graves", source: "Artefact", timing: "Your hero phase", effect: "If there are fewer than 3 friendly Cursed Sepulchres on the battlefield, set one up more than 9\" from all enemy units, more than 1\" from all friendly units and more than 3\" from all objectives and other terrain features." }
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
        hint: { "Heroic trait": "HEROES only.", "Origin of Terrifying Folk Tales": "For non-HERO SOULBLIGHT GRAVELORDS INFANTRY units." },
        items: [
          { id: "soa-endings", name: "Furious Endings", source: "Heroic trait (Scourge of Aqshy)", timing: "Passive", effect: "Each time a MANIFESTATION within 12\" of this HERO is removed from play, gain 1 rage dice." },
          { id: "soa-thrall", name: "Eternal Thrall", source: "Heroic trait (Scourge of Aqshy)", timing: "Deployment phase", effect: "Pick another friendly non-UNIQUE SOULBLIGHT GRAVELORDS INFANTRY HERO. While they are on the battlefield, this HERO gets a bonus. Necromancer: +1 power level. VAMPIRE: add 1 to unbinding rolls. DEATHRATTLE: ignore the first damage point allocated to this HERO in each phase.",
            watch: { target: "HERO you picked", before: "Necromancer: +1 power level. VAMPIRE: add 1 to unbinding rolls. DEATHRATTLE: ignore the first damage point in each phase.", after: "The bonus is lost." } },
          { id: "soa-graveyard", name: "The Empty Graveyard", source: "Origin of Terrifying Folk Tales (Scourge of Aqshy)", timing: "Deployment phase", effect: "Set this unit up again more than 9\" from all enemy units and wholly within 7\" of a terrain feature or of the battlefield edge. It can't use MOVE abilities in the first turn of the first battle round." },
          { id: "soa-neverdead", kind: "turn", name: "The Never-Dead", source: "Origin of Terrifying Folk Tales (Scourge of Aqshy)", timing: "Any hero phase, 1 rage dice", effect: "If your opponent's fury level is lower than yours, they must raise it by 1 (to a maximum of 7). For the rest of the turn, each unmodified save roll of 5+ for this unit makes the attack fail and ends its attack sequence." },
          { id: "soa-killers", kind: "turn", name: "The Incarnadine Killers", source: "Origin of Terrifying Folk Tales (Scourge of Aqshy)", timing: "End of any turn", effect: "If this unit isn't in combat and its combat attacks destroyed an enemy unit this turn, it can move up to D6\". It can end that move in combat." }
        ]
      },
      {
        name: "Scourge of Ghyran",
        hint: "HEROES only.",
        items: [
          { id: "sog-vitality", name: "Frightening Vitality", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Passive", effect: "Each time an ability would heal exactly 1 or 2 of this HERO's damage points, it heals 3 instead." },
          { id: "sog-wastrel", name: "A Wastrel and a Vagabond", source: "Heroic trait (Scourge of Ghyran, not current)", timing: "Passive", effect: "While a friendly Deadwalker Zombies or Deathrattle Skeletons unit is wholly within 12\" of this HERO, add 2 to its run rolls and it can move an extra 3\" when it piles in." },
          { id: "ego", seasons: ["aqshy", "ghyran"], name: "Immortal Ego", source: "Heroic trait (Scourge of Aqshy)", timing: "Passive", effect: "Each turn, you can re-roll 1 hit roll, 1 wound roll and 1 save roll for this HERO.", updates: [{ page: 33 }] }
        ]
      }
    ],

    // ---------- Lores ----------

    lores: [
      {
        name: "Lore of Undeath",
        items: [
          { id: "l-vile", name: "Vile Transference", source: "Spell · casting value 7, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster and roll a dice for each model in it. Each 6 inflicts 1 mortal damage on it. If this spell slew any models, heal D3 on the caster." },
          { id: "l-prison", name: "Prison of Grief", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the caster. It has STRIKE-LAST until the start of your next turn." },
          { id: "l-waste", name: "Waste Away", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the caster. Subtract 1 from the Damage of its melee weapons for the rest of the turn." }
        ]
      },
      {
        name: "Manifestations of the Grave",
        items: [
          { id: "l-hand", name: "Summon Hand of Nagash", source: "Spell · casting value 7, summon", timing: "Your hero phase", effect: "If you don't have a Hand of Nagash on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units.", updates: [{ page: 75 }] },
          { id: "l-swarm", name: "Summon Sanguine Swarm", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: "If you don't have a Sanguine Swarm on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units. Its 2 parts must be within 9\" of each other.", updates: [{ page: 75 }] },
          { id: "l-reliquary", name: "Summon Unholy Reliquary", source: "Spell · casting value 6, summon", timing: "Your hero phase", effect: "If you don't have an Unholy Reliquary on the battlefield, set one up wholly within 18\" of the caster, visible to them and more than 3\" from all enemy units.", updates: [{ page: 75 }] }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `widget` is a panel in
    // faction.js. `plot` marks the EXQUISITE PLOT abilities: `target` is who
    // it is for ("wizard" or "any"), `won` when the bonus is kept, and `bonus`
    // what is kept.
    armies: [
      {
        id: "barrow",
        name: "Barrow Legion",
        short: "Barrow Legion",
        requirement: "DEATHRATTLE units only. Wight Kings, on foot or on Skeletal Steeds, gain WARMASTER. No Regiments of Renown.",
        widget: "barrow",
        cryptHealth: 24,
        dustRound: 3,
        abilities: [
          { id: "crypt", name: "The Royal Crypt", kind: "other", timing: "Deployment phase, once per battle", effect: "Use this instead of Deploy Faction Terrain. Set up 3 Cursed Sepulchres wholly within friendly territory, each within ½\" of another and more than 3\" from all objectives and other terrain features. They count as a single Cursed Sepulchre with 24 Health." },
          { id: "gifts", name: "Gifts to the Petty Kingdoms", kind: "other", timing: "Deployment phase, once per battle", extraPicks: { count: 2, types: ["Artefact"] }, effect: "Pick up to 2 friendly non-UNIQUE BARROW LEGION HEROES without an artefact, in reserve or not. Give each a Barrow Legion artefact." },
          { id: "sentinels", name: "Grave Sentinels", kind: "passive", timing: "Passive", effect: "Melee weapons of friendly BARROW LEGION units have Anti-charge (+1 Rend) while the unit is wholly within 9\" of a friendly Cursed Sepulchre." },
          { id: "dust", name: "All to Dust", kind: "passive", timing: "Passive, from battle round 3", effect: "While a friendly Cursed Sepulchre is on the battlefield, subtract 1 from save rolls for enemy units." },
          { id: "endless", name: "Endless Legions of Bone", kind: "other", timing: "Any movement phase, once per battle round", effect: `Pick a destroyed friendly non-UNIQUE BARROW LEGION unit. Set up a replacement with half its models (rounding up) wholly within 12" of a friendly BARROW LEGION HERO or ${REPLACE}` },
          { id: "tyrant", name: "Restless Tyrant", kind: "turn", optional: true, source: "Heroic trait", timing: "Your movement phase", effect: "Pick a friendly BARROW LEGION unit wholly within 12\" of this HERO. It has +2\" Move for the rest of the turn." },
          { id: "spirit", name: "Spirit-eater", kind: "turn", optional: true, source: "Heroic trait", timing: "End of any turn", effect: "If your general slew any models this turn, heal D6 on your general." },
          { id: "aegis", name: "Lord of the Arcane Aegis", kind: "passive", optional: true, source: "Heroic trait", timing: "Deployment phase", effect: "Pick INFANTRY, CAVALRY, MONSTER or BEAST. For the rest of the battle, an unmodified save roll of 4+ for this HERO always succeeds against attacks by units with that keyword." },
          { id: "ring", name: "Ring of Stricken Souls", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "The bearer has WARD (5+)." },
          { id: "crown", name: "Crown of Cold Command", kind: "turn", optional: true, source: "Artefact", timing: "Any hero phase", effect: "Pick a friendly BARROW LEGION unit wholly within 12\" of the bearer and roll a dice. On a 3+, heal 3 on it if it is damaged. If it isn't, return slain models with a combined Health of up to 3 to it." },
          { id: "dagger", name: "Crypt Dagger", kind: "battle", optional: true, source: "Artefact", timing: "End of any turn", effect: "Inflict D6 mortal damage on an enemy HERO in combat with the bearer." },
          { id: "pendant", name: "Grave-sand Pendant", kind: "battle", optional: true, source: "Artefact", timing: "When the bearer would be destroyed", effect: "Roll a dice. On a 3+, the bearer isn't destroyed and any remaining damage points inflicted on them have no effect. Then heal 1 on them." },
          { id: "nightmares", name: "Amulet of Nightmares", kind: "battle", optional: true, source: "Artefact", timing: "Any combat phase", effect: "Pick an enemy unit within 9\" of the bearer and roll a dice. On a 2+, it has STRIKE-LAST this phase." }
        ]
      },
      {
        id: "crimson",
        name: "Knights of the Crimson Keep",
        short: "Crimson Keep",
        requirement: "Prince Vhordrai (your general if you take him), Vampire Lords on Nightmare Steeds, Blood Knights, Revenant Draconiths and Fell Bats. No Regiments of Renown or faction terrain.",
        widget: "keep",
        freeRound: 3,
        abilities: [
          { id: "keep", name: "The Crimson Keep", kind: "other", timing: "Deployment phase", effect: "Pick a friendly CRIMSON KEEP unit that hasn't been deployed. It is set up in reserve in the Crimson Keep. You can't have more units in the Keep than on the battlefield." },
          { id: "quarter", name: "From a Quarter Unseen", kind: "battle", timing: "Any movement phase, not in battle round 1", effect: "Set up every friendly unit in the Crimson Keep wholly within 9\" of the battlefield edge and more than 9\" from all enemy units. If you set any up in battle round 3 or later, Carve a Bloody Path costs no command points this turn.", updates: [{ page: 76 }] },
          { id: "carve", name: "Carve a Bloody Path", kind: "turn", timing: "Your charge phase, 1 command point", effect: "Pick a friendly Blood Knights unit that is in combat. It can use a CHARGE ability despite being in combat, even if it already used one this turn." },
          { id: "rampage", name: "Blood Rampage", kind: "turn", timing: "Any combat phase", effect: "Pick a friendly CRIMSON KEEP MONSTER that is in combat and hasn't used a RAMPAGE ability this turn, and an enemy unit in combat with it. The MONSTER can move 2D6\" but must end that move in combat with that unit. Then roll a dice. If the roll is higher than the enemy unit's Health, 1 of its models is slain. The MONSTER can't use other RAMPAGE abilities this turn." },
          { id: "siphon", name: "Siphon Strength", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Inflict D3 mortal damage on a visible enemy unit within 18\" of the caster. Add 1 to hit rolls for the caster's attacks for the rest of the turn." },
          { id: "gale", name: "Deathly Gale", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly CRIMSON KEEP unit wholly within 12\" of the caster. For the rest of the turn, roll 1 more dice for its charge rolls (to a maximum of 3)." },
          { id: "fury", name: "Awakened Fury", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly CRIMSON KEEP unit wholly within 12\" of the caster. Its Companion melee weapons have +1 Damage until the start of your next turn." },
          { id: "reliquary", name: "Summon Unholy Reliquary", kind: "other", source: "Spell, casting value 6, summon", timing: "Your hero phase", effect: "If you don't have an Unholy Reliquary on the battlefield, set one up wholly within 18\" of the caster." },
          { id: "dedication", name: "Immortal Dedication", kind: "turn", optional: true, source: "Heroic trait", timing: "Any combat phase", effect: "This HERO gets D3 martial prowess tokens. Spend 1 to re-roll a hit, wound or save roll for them. Any left are lost at the start of the next turn." },
          { id: "chalice", name: "Chalice of the Blood Dragon", kind: "battle", optional: true, source: "Artefact", timing: "End of any turn", effect: "Heal 3D3 on the bearer." }
        ]
      },
      {
        id: "nulahmia",
        name: "Scions of Nulahmia",
        short: "Nulahmia",
        requirement: "Sekhar, Fang of Nulahmia as your general, with Vampire Lords (on foot or Nightmare Steeds), Coven Thrones, Bloodseeker Palanquins, Dire Wolves and Fell Bats. No Regiments of Renown.",
        widget: "plots",
        abilities: [
          { id: "realignment", plot: { target: "wizard", won: "At the end of this turn, if they successfully cast any spells this turn", bonus: "+1 power level" }, name: "Thaumic Realignment", kind: "other", timing: "Your hero phase", effect: "Pick a friendly WIZARD. Add 1 to their casting rolls for the rest of the turn. At the end of the turn, if they successfully cast any spells this turn, add 1 to their power level for the rest of the battle." },
          { id: "recruitment", plot: { target: "any", won: "If this unit destroys the enemy unit this turn", bonus: "+1 Attacks for melee weapons" }, name: "Recruitment Drive", kind: "other", timing: "Your hero phase", effect: "Pick a friendly unit and an enemy unit with 5 or more models. Add 1 to hit rolls for the friendly unit's combat attacks that target the enemy unit this turn. If it destroys that unit this turn, its melee weapons have +1 Attacks for the rest of the battle." },
          { id: "worthy", plot: { target: "any", won: "If this unit destroys an enemy HERO this turn", bonus: "Anti-HERO (+1 Rend)" }, name: "Seek Worthy Blood", kind: "other", timing: "Your hero phase", effect: "Pick a friendly unit. Its weapons have Anti-HERO (+1 Rend) for the rest of the turn. If it destroys any enemy HEROES this turn, it keeps that for the rest of the battle." },
          { id: "prize", plot: { target: "any", won: "At the end of this turn, if it is contesting an objective you control that your opponent controlled at the start of the turn", bonus: "+5 control score" }, name: "The Queen's Prize", kind: "other", timing: "Your hero phase", effect: "Pick a friendly unit. Add 5 to its control score for the rest of the turn. At the end of the turn, if it is contesting an objective you control that your opponent controlled at the start of the turn, it keeps that for the rest of the battle." },
          { id: "invocation", name: "Invocation of Nulahmia", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly Dire Wolves or Fell Bats unit wholly within 18\" of the caster. You can return 1 slain model to it." },
          { id: "drain", name: "Thrall Drain", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a friendly unit wholly within 12\" of the caster. D3 of its models are slain. Then remove all damage points from the caster." },
          { id: "thirst", name: "Scarlet Thirst", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "For the rest of the turn, melee weapons of friendly SCIONS OF NULAHMIA VAMPIRE units have +1 Attacks while the unit is wholly within 12\" of the caster." },
          { id: "keeper", name: "Keeper of the Royal Menagerie", kind: "turn", optional: true, source: "Heroic trait", timing: "Your hero phase", effect: "Pick a destroyed friendly Dire Wolves or Fell Bats unit. Set up a replacement with half its models (rounding up) wholly within 12\" of this HERO and more than 9\" from all enemy units." },
          { id: "leeches", name: "Amulet of Leeches", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "While the bearer is within the combat range of a friendly Dire Wolves or Fell Bats unit, they have WARD (5+). For each successful ward roll, allocate 1 damage point, with no ward rolls, to a friendly Dire Wolves or Fell Bats unit within their combat range once their own damage is resolved." }
        ]
      }
    ],

    // Keywords for Lord of the Arcane Aegis.
    aegis: ["INFANTRY", "CAVALRY", "MONSTER", "BEAST"],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds. `late` is the unit that isn't
    // set up at the start, and `skeletons` the Skeleton Legion ability of the
    // 2 units of Deathrattle Skeletons: `roll` is "legion" (a dice for each
    // slain model) or "d3".
    spearheads: {
      bloodcrave: {
        name: "Bloodcrave Hunt",
        late: { unit: "Vargheists", round: 3, rule: { name: "Swoop Down", timing: "Your movement phase, from battle round 3", effect: "Set up your Vargheists anywhere on the battlefield more than 6\" from all enemy units." } },
        skeletons: { size: 10, roll: "legion", rule: { name: "Skeleton Legion", timing: "Your combat phase", effect: "Make a legion roll of a D6 for each slain model from this unit. For each 6, return 1 slain model to it.", updates: [{ page: 16 }] } },
        traits: [
          { id: "t-hunger", kind: "passive", name: "The Hunger", source: "Battle trait", timing: "Passive", effect: "After a friendly VAMPIRE unit has used a FIGHT ability, heal it by the number of damage points its attacks allocated." }
        ],
        regiment: [
          { id: "sh-endless", kind: "battle", name: "Endless Legions", source: "Regiment ability", timing: "Your movement phase", effect: "Pick a destroyed friendly Deathrattle Skeletons unit. You can set up a replacement with D6 models in friendly territory more than 6\" from enemy units.", updates: [{ page: 16 }] },
          { id: "sh-chargers", kind: "turn", name: "Ruinous Chargers", source: "Regiment ability", timing: "Any charge phase", effect: "If your Blood Knights charged this turn, inflict D3 mortal damage on each enemy unit they passed across during that charge." }
        ],
        enhancements: [
          { id: "e-shard", kind: "battle", name: "Grave-sand Shard", source: "Enhancement", timing: "Reaction: you declared Skeleton Legion for a unit within 9\" of your general", effect: "Add 1 to each legion roll for that unit." },
          { id: "e-aura", kind: "passive", name: "Aura of Night", source: "Enhancement", timing: "Passive", effect: "Ignore negative modifiers to save rolls for shooting attacks that target your general." },
          { id: "e-bats", kind: "battle", name: "Cloud of Bats", source: "Enhancement", timing: "Your movement phase", effect: "Set up your general again anywhere on the battlefield more than 6\" from all enemy units." },
          { id: "e-gale", kind: "turn", name: "Spirit Gale", source: "Enhancement", timing: "Your hero phase", effect: "Make a casting roll of 2D6. On a 7+, inflict 1 mortal damage on each enemy unit on the battlefield." }
        ]
      },
      tombhost: {
        name: "Deathrattle Tomb Host",
        late: { unit: "Deathrattle Skeletons 2", round: 3, skeleton: 1, rule: { name: "The Rising Dead", timing: "Your movement phase, from battle round 3", effect: "Set up your second Deathrattle Skeletons unit wholly within 3\" of a battlefield edge and more than 6\" from all enemy units." } },
        skeletons: { size: 10, roll: "d3", rule: { name: "Skeleton Legion", timing: "End of any turn", effect: "You can return D3 slain models to this unit." } },
        traits: [
          { id: "t-aura", kind: "turn", name: "Aura of Antiquity", source: "Battle trait", timing: "Your combat phase", effect: "Pick an enemy unit in combat with any friendly units and roll a dice. On a 3+, its melee weapons have -1 Rend until the start of your next turn.", updates: [{ page: 75 }] }
        ],
        regiment: [
          { id: "sh-hordes", kind: "passive", name: "Overwhelming Hordes", source: "Regiment ability", timing: "Passive", effect: "Add 1 to wound rolls for combat attacks by friendly non-HERO units that target a unit with fewer models than the attacking unit." },
          { id: "sh-deathmarch", kind: "turn", name: "Deathmarch", source: "Regiment ability", timing: "Your hero phase", effect: "Pick a friendly non-HERO unit that isn't in combat. For the rest of the turn, it has +1\" Move and add 3 to its control score." }
        ],
        enhancements: [
          { id: "e-blade", kind: "passive", name: "Shyishan Blade", source: "Enhancement", timing: "Passive", effect: "Your general's Baleful Tomb Blade has a Rend of 2." },
          { id: "e-hate", kind: "turn", name: "Propelled by Hate", source: "Enhancement", timing: "Your charge phase", effect: "Pick another friendly unit wholly within 12\" of your general. You can re-roll its charge rolls for the rest of the turn." },
          { id: "e-animus", kind: "passive", name: "Stolen Animus", source: "Enhancement", timing: "Passive", effect: "Each time your general scores a critical hit, heal 2 on them after the ATTACK ability has been resolved." },
          { id: "e-pendant", kind: "battle", name: "Soul-drain Pendant", source: "Enhancement", timing: "Any combat phase", effect: "Pick an enemy unit in combat with your general and roll a dice. On a 2+, it has STRIKE-LAST for the rest of the turn." }
        ]
      }
    }
  };
})();
