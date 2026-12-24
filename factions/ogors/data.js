// Rules data for Ogor Mawtribes, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const D3_MORTAL = "Roll a D3. On a 2+, inflict that much mortal damage on it.";
  const SINKHOLE = "The Mawpit is a sinkhole. You can also pick another terrain feature in range that hasn't been a sinkhole this battle. Roll a D3 for each enemy unit within 3\" of a sinkhole. On a 2+, inflict that much mortal damage on it.";
  const SOA = "Scourge of Aqshy: Ogor Mawtribes";
  const GHB = "General's Handbook 2026-27";

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Ogor Mawtribes (2026)", covers: "Battle traits, battle formations, heroic traits, artefacts, lores, the Mawpit, the Beastclaw Alfrostun, Mawseeker Gollop and Meatfist Mawtribe Armies of Renown, and the Mawseeker Mob Spearhead", where: "Printed book", for: ["battletome", "alfrostun", "gollop", "meatfist", "roving", "mob"] },
      { name: "Battletome Supplement: Ogor Mawtribes", covers: "The Great Mawpot", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: SOA, covers: "A Choice Cut, Rusty Grater and Key to the Larder artefacts, and the Well-Fed Beasts Monstrous Traits", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Ogor Mawtribes", covers: "Mawpath Menaces and Greedy Eaters battle formations, and the Big Names", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Rules of Renown: Armies of Renown", covers: "The Roving Maw", where: "Free download from Warhammer Community", download: true, for: ["roving"] },
      { name: "Spearhead: Warglutt Marauders", covers: "Warglutt Marauders Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["warglutt"] },
      { name: "Spearhead: Tyrant's Bellow", covers: "Tyrant's Bellow Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["bellow"] },
      { name: "Spearhead: Scrapglutt", covers: "Scrapglutt Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["scrapglutt"] }
    ],

    // ---------- Battle traits ----------

    traits: {
      eat: { name: "Eat 'Em Alive", source: "Battle trait", timing: "End of any turn", effect: "For each friendly OGOR unit that fought a unit this turn (not faction terrain or a manifestation), you can pick an enemy unit in combat with it. That enemy suffers D3 mortal damage, and can only be picked once a turn. Then pick a meal for the OGOR unit, which lasts for the rest of the battle. A unit has one meal at a time, and a new one replaces the old one.", updates: [{ page: 63 }] },
      jaws: { id: "jaws", name: "Jaws of the Beast", source: "Battle trait", timing: "Deployment phase", effect: "Pick a BEASTCLAW HERO that is leading a regiment and a non-HERO unit from that regiment, neither of them deployed yet. Set both up in reserve, tracking the prey." },
      closing: { id: "closing", name: "Closing the Jaws", source: "Battle trait", timing: "Your movement phase", effect: "Set up the HERO that is tracking the prey wholly within 9\" of a battlefield edge and more than 9\" from all enemy units. Then set up the other unit in the same way, and wholly within 9\" of the HERO." }
    },

    // What a unit can eat with Eat 'Em Alive.
    meals: [
      { id: "flesh", name: "Raw and Bloody Flesh", effect: "Subtract 1 from the Rend of weapons used for attacks that target this unit." },
      { id: "giblets", name: "Exotic Giblets", effect: "Subtract 1 from ward rolls against this unit's combat attacks, except with Companion weapons." },
      { id: "brains", name: "Steaming Brains", effect: "Add 2 to this unit's Control." },
      { id: "bones", name: "Crunchy Bones", effect: "This unit's melee weapons have Crit (2 Hits), or Crit (Mortal) if they already had Crit (2 Hits)." },
      { id: "innards", name: "Slick Innards", effect: "This unit can charge even if it ran this turn." },
      { id: "mystery", name: "Mystery Meat", effect: "Subtract 1 from the power level of enemy units in combat with this unit, to a minimum of 0." }
    ],

    // OGOR units, the only ones that can use Eat 'Em Alive.
    units: ["Bloodpelt Hunter", "Butcher", "Cleavers", "Firebelly", "Frostlord on Stonehorn", "Frostlord on Thundertusk", "Gluttons", "Gorger Mawpack", "Grell Firefist", "Gutseers", "Hunters with Sabrefangs", "Huskard on Stonehorn", "Huskard on Thundertusk", "Icebrow Hunter", "Ironblaster", "Ironguts", "Leadbelchers", "Maneaters", "Mantrapper", "Maulbeast Cavalry", "Maulbeast Raiders", "Morga the Mighty", "Mournfang Pack", "Redd the Maw", "Slaughtermaster", "Stonehorn Beastriders", "Thundertusk Beastriders", "Tyrant", "Tyrant on Glutthorn", "Another OGOR unit"],

    perTurn: [
      { id: "bull", name: "Bull Charge", source: "Battle trait", timing: "Any charge phase", effect: "Pick a friendly OGOR MAWTRIBES unit that charged this turn and hasn't used a RAMPAGE ability, and an enemy unit in combat with it. Your opponent must move the enemy unit up to 3\"; it can pass through and end in combat. Then roll a dice for each of your unit's models within 3\" of it, adding 1 for GUTBUSTERS. Each 3+ inflicts 1 mortal damage. Your unit can then pile in, towards that enemy if they are still in combat." }
    ],

    // ---------- Battle formations ----------

    formations: [
      { id: "tribe", name: "Hunger-Filled Tribe", perTurn: true, ability: { id: "f-feast", name: "Feast of Bloodshed", source: "Hunger-Filled Tribe", timing: "End of any turn", effect: "For each enemy unit destroyed this turn, pick a friendly OGOR MAWTRIBES unit that is not in combat and hasn't used Power Through this turn. Each can move up to 3\", through enemy combat ranges and into combat." } },
      { id: "hinterland", name: "Hinterland Hunters", ability: { id: "f-prowling", name: "Prowling Predators", source: "Hinterland Hunters", timing: "Passive", effect: "Subtract 1 from hit rolls for attacks that target friendly OGOR MAWTRIBES units that are wholly within 9\" of a battlefield edge and haven't charged this turn." } },
      { id: "vanguard", name: "Vanguard of the Mawpath", perTurn: true, ability: { id: "f-smash", name: "Smash and Grab", source: "Vanguard of the Mawpath", timing: "Any charge phase", effect: "Each friendly OGOR MAWTRIBES unit that charged this turn with an unmodified charge roll of 8+ can move up to 3\". It can pass through enemy combat ranges, but must end in combat with the units it started in combat with." } },
      { id: "fanatics", name: "Maw-Cult Fanatics", perTurn: true, ability: { id: "f-grub", name: "Grub's Up, Mateys!", source: "Maw-Cult Fanatics", timing: "End of any turn", effect: "Heal (D3) each friendly OGOR MAWTRIBES unit that used Eat 'Em Alive this turn.", updates: [{ page: 63 }] } },
      { id: "menaces", name: "Mawpath Menaces", perTurn: true, ability: { id: "f-fixated", name: "Fixated on Feeding", source: "Mawpath Menaces (Scourge of Ghyran, not current)", timing: "Enemy charge phase", effect: "Pick a friendly OGOR INFANTRY unit that is not in combat and roll a dice. On a 3+, it can move that many inches, through enemy combat ranges and into combat. If it ends in combat, it has charged." } },
      { id: "greedy", name: "Greedy Eaters", perTurn: true, ability: { id: "f-postprandial", name: "Postprandial Warfare", source: "Greedy Eaters (Scourge of Ghyran, not current)", timing: "End of any turn", effect: "Pick up to D3 friendly OGOR INFANTRY units that were in combat this turn with an enemy unit that was destroyed this turn. Return 1 slain model to each." } }
    ],

    // ---------- Enhancements ----------

    // Options ticked under Your army. Ticked ones show as cards. Those with
    // kind "battle" or "turn" also join the once-per-battle or once-per-turn
    // list.
    options: [
      {
        name: "Heroic traits and artefacts",
        hint: "From the battletome and the General's Handbook. HEROES only.",
        items: [
          { id: "morsel", name: "Leave Not a Morsel", source: "Heroic trait", timing: "Passive", effect: "Enemy units within 6\" of this HERO and visible to them can't be healed or have slain models returned." },
          { id: "dreaded", name: "Dreaded Far and Wide", source: "Heroic trait", timing: "Passive", effect: "Ignore negative modifiers to this HERO's control score, to hit and wound rolls for their non-Companion attacks, to their charge rolls and to the number of dice they roll to charge." },
          { id: "crusherguts", kind: "turn", name: "The Crusherguts", source: "Heroic trait", timing: "Any combat phase", effect: "If this HERO charged this turn, pick an enemy unit in combat with them and roll a dice. If the roll beats the unit's Health, 1 of its models is slain and it can't pile in for the rest of the turn." },
          { id: "trophy", name: "Trophy Rack", source: "Artefact", timing: "Deployment phase", effect: "Pick a trophy. For the rest of the battle, melee weapons used by other friendly OGOR MAWTRIBES units have its ability while they are wholly within 6\" of the bearer and visible to them." },
          { id: "carvalox", name: "Carvalox Hide", source: "Artefact", timing: "Passive", effect: "The bearer has WARD (6+), and WARD (4+) against damage from spells, prayers and manifestations' abilities." },
          { id: "mantle", kind: "battle", name: "Mantle of Entrails", source: "Artefact", timing: "Any hero phase", effect: "Pick a visible enemy unit within 12\" of the bearer. Until the start of your next turn, roll a dice each time it uses a command. On a 3+, the command has no effect, but it still counts as used and its command points are spent." },
          { id: "magmamap", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: GHB },
          { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: GHB },
          { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: GHB }
        ]
      },
      {
        name: "Scourge of Aqshy",
        hint: "You can take one of these artefacts instead of a battletome one. Monstrous Traits are for OGOR MAWTRIBES MONSTERS.",
        items: [
          { id: "soa-cut", name: "A Choice Cut", source: "Artefact (Scourge of Aqshy)", timing: "Passive", effect: "The bearer can't run. In each phase, ignore the first damage point allocated to each friendly OGOR INFANTRY unit wholly within 12\" of the bearer and visible to them." },
          { id: "soa-grater", name: "Rusty Grater", source: "Artefact (Scourge of Aqshy)", timing: "Passive", effect: "Each time the bearer uses Eruption of Fury, Heal (D3) them after it is resolved." },
          { id: "soa-larder", name: "Key to the Larder", source: "Artefact (Scourge of Aqshy)", timing: "Deployment phase", effect: "Pick a friendly OGOR INFANTRY unit on the battlefield. For the rest of the battle, ignore negative modifiers to hit and wound rolls for its combat attacks while it is wholly within 12\" of the bearer and visible to them." },
          { id: "soa-obstinate", name: "Extremely Obstinate", source: "Monstrous Trait (Scourge of Aqshy)", timing: "Passive", effect: "This unit has Control 15." },
          { id: "soa-toss", kind: "turn", name: "Horn Toss", source: "Monstrous Trait (Scourge of Aqshy)", timing: "Any combat phase", effect: "RAMPAGE. Pick a single-model enemy unit that is in combat with this unit and charged this turn. Set it up again within 1\" of this unit, then roll a D3. On a 2+, inflict that much mortal damage on it." },
          { id: "soa-alpha", kind: "turn", name: "Grumpy Alpha", source: "Monstrous Trait (Scourge of Aqshy)", timing: "Enemy charge phase, 1 rage dice", effect: "RAMPAGE. If this unit is in combat, pick another visible friendly OGOR MONSTER wholly within 12\" that is not in combat. If your opponent's fury level is lower than yours, they raise it by 1 (to a maximum of 7). Then roll a dice: the MONSTER can move up to that many inches, and has charged if it ends in combat." }
        ]
      },
      {
        name: "Big Names (Scourge of Ghyran)",
        hint: "Not current: these were for the General's Handbook 2025-26 season. OGOR MAWTRIBES HEROES only.",
        items: [
          { id: "sog-gutslugger", name: "Gutslugger", source: "Big Name (Scourge of Ghyran, not current)", timing: "Passive", effect: "Add 1 to hit rolls for this HERO's combat attacks if they didn't charge this turn." },
          { id: "sog-mage", name: "Mage-Swallower", source: "Big Name (Scourge of Ghyran, not current)", timing: "Passive", effect: "Subtract 1 from ward rolls for enemy units within 6\" of this HERO." },
          { id: "sog-gobbler", name: "Megagobbler", source: "Big Name (Scourge of Ghyran, not current)", timing: "Deployment phase", effect: "Pick a keyword. Each time this HERO's combat attacks damage an enemy unit with that keyword and it is destroyed in the same turn, add 1 to the Attacks of the HERO's melee weapons for the rest of the battle." }
        ]
      },
      {
        name: "Faction terrain",
        hint: "Tick it to track it.",
        items: [
          { id: "mawpit", holder: false, name: "Mawpit", source: "Faction terrain", timing: "End of any turn", effect: "Damages enemies near it and near other terrain features. The range grows each battle round, faster with a Head Butcher." },
          { id: "mawpot", holder: false, name: "Great Mawpot", source: "Faction terrain", timing: "Your hero phase", effect: "Heals your units or helps a WIZARD cast while it is full." }
        ]
      }
    ],

    // Choices made in deployment for two of the options above.
    trophies: [
      { id: "head", name: "Squeezed Head", effect: "Anti-MONSTER (+1 Rend)" },
      { id: "rubble", name: "Smashed City Rubble", effect: "Anti-WAR MACHINE (+1 Rend)" },
      { id: "limbs", name: "Torn Appendages", effect: "Anti-CAVALRY (+1 Rend)" }
    ],
    prey: ["INFANTRY", "CAVALRY", "MONSTER", "WAR MACHINE", "BEAST"],

    // ---------- Faction terrain ----------

    // A sinkhole's range is 12", plus `step` (or `butcherStep` with a Head
    // Butcher) for each battle round before this one.
    mawpit: {
      range: 12,
      step: 3,
      butcherStep: 6,
      sinkhole: { id: "sinkhole", name: "Hungry Sinkhole", source: "Mawpit", timing: "End of any turn", effect: SINKHOLE, updates: [{ page: 63 }] },
      feed: { id: "feed", name: "Feed the Maw", source: "Mawpit", timing: "Your hero phase", effect: "If there is no Head Butcher, put a friendly Butcher within 3\" and not in combat on the Mawpit as the Head Butcher. Attacks that would target them target the Mawpit instead. They can step off in your movement phase from the next turn. If the Mawpit is demolished, they suffer D3 mortal damage and are set up wholly within 3\" of it and not in combat.", updates: [{ page: 63 }] }
    },
    mawpot: {
      fill: "It starts the battle full. When it is empty, it fills up if an enemy model is slain within 12\" of it.",
      broth: { id: "broth", name: "Battlebroth", timing: "Your hero phase", effect: "Heal (D3) each visible friendly unit wholly within 18\" of the full Mawpot. The Mawpot is then empty." },
      vessel: { id: "vessel", name: "Vessel of the Gulping God", timing: "Your hero phase", effect: "While the Mawpot is full, pick a visible friendly OGOR MAWTRIBES WIZARD wholly within 3\" of it. Add 1 to their casting rolls this turn." }
    },

    // ---------- Lores ----------

    lores: [
      {
        name: "Lore of Gut Magic",
        items: [
          { id: "l-feast", name: "Blood Feast", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly OGOR MAWTRIBES unit wholly within 12\" of the caster. Add 1 to hit rolls for its combat attacks until the start of your next turn." },
          { id: "l-shin", name: "Shincruncher", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the caster. Until the start of your next turn, it suffers D3 mortal damage each time it ends a move or is set up. Bull Charge makes it move." },
          { id: "l-tallow", name: "Tallowflage", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly OGOR MAWTRIBES unit wholly within 12\" of the caster. Until the start of your next turn, enemy units more than 12\" away can't see it." }
        ]
      },
      {
        name: "Lore of the Everwinter",
        items: [
          { id: "l-tailwinds", name: "Freezing Tailwinds", source: "Prayer · chanting value 3, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly OGOR MAWTRIBES unit wholly within 12\" of the priest. Add 1 to its run and charge rolls until the start of your next turn, or 2 on a chanting roll of 6+." },
          { id: "l-hail", name: "Pulverising Hailstorm", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the priest, or 2 on a chanting roll of 8+. Inflict 3 mortal damage on each." },
          { id: "l-hoarfrost", name: "Fortifying Hoarfrost", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible friendly OGOR MAWTRIBES unit wholly within 12\" of the priest. Until the start of your next turn, subtract 1 from wound rolls for attacks that target it. On a chanting roll of 8+, also subtract 1 from the Rend of those attacks." }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `widget` is a panel in
    // faction.js.
    armies: [
      {
        id: "alfrostun",
        name: "Beastclaw Alfrostun",
        short: "Alfrostun",
        requirement: "BEASTCLAW units only. No Regiments of Renown.",
        abilities: [
          { id: "masked", name: "Masked by the Endless White", kind: "passive", timing: "Passive", effect: "Enemy units more than 12\" away can't see friendly ALFROSTUN units." },
          { id: "clan", name: "A Clan of Hunters", kind: "battle", timing: "Deployment phase", effect: "Pick a friendly Hunters with Sabrefangs unit. It can use Through the Frosts even if another unit has already used it this battle." },
          { id: "grasp", name: "Grasp of the Everwinter", kind: "turn", timing: "Your hero phase", effect: "Roll a D3 for each enemy unit in combat with your ALFROSTUN units. On a 2+, inflict that much mortal damage on it." },
          { id: "run-down", name: "Run 'Em Down", kind: "passive", timing: "Passive", effect: "Each time an enemy unit in combat with a friendly ALFROSTUN unit retreats, it suffers D3 mortal damage afterwards, on top of any from the retreat." },
          { id: "breed", name: "Fearsome Breed", kind: "passive", timing: "Passive", effect: "Subtract 1 from charge rolls for enemy units within 12\" of a friendly ALFROSTUN MONSTER, or 2 if they are within 6\"." },
          { id: "gale", name: "Keening Gale", kind: "other", source: "Prayer, chanting value 3, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly ALFROSTUN unit wholly within 12\" of the priest. Add 2 to its run rolls until the start of your next turn. On a chanting roll of 6+, also add 2 to its charge rolls." },
          { id: "terrors", name: "Terrors of the Old Ice", kind: "other", source: "Prayer, chanting value 4", timing: "Your hero phase", effect: "Pick an objective or terrain feature wholly within 18\" of the priest. Until the start of your next turn, subtract 10 from the control scores of enemy units contesting it. On a chanting roll of 8+, their control scores also can't be higher than 1." },
          { id: "avalanche", name: "Avalanche Voice", kind: "other", source: "Prayer, chanting value 4", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the priest. Until the start of your next turn, roll a dice each time your opponent declares a command for it, adding 2 if the chanting roll was 8+. On a 5+, they must spend 1 more command point or the command has no effect; it still counts as used and its points are spent." },
          { id: "hard-bitten", name: "Hard-bitten Chieftain", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "When enemy units that charged this turn attack this HERO, their weapon abilities have no effect, except Companion." },
          { id: "alvagr", name: "Alvagr Rune-tokens", kind: "battle", optional: true, source: "Artefact", timing: "Your hero phase", effect: "Until the start of your next turn, add 2 to chanting rolls for friendly ALFROSTUN units wholly within 12\" of the bearer." }
        ]
      },
      {
        id: "gollop",
        name: "Mawseeker Gollop",
        short: "Gollop",
        requirement: "MAWSEEKERS units only. No Regiments of Renown.",
        widget: "kitchen",
        // Paid for with raw ingredients, each once per turn.
        dishes: [
          { id: "goulash", cost: 10, name: "Gland Goulash", timing: "Any hero phase", effect: "This phase, roll 1 extra dice (up to 3) for casting and unbinding rolls for friendly GOLLOP units wholly within 12\" of a Feastmaster and visible to them." },
          { id: "innards", cost: 5, name: "Unwashed Innards", timing: "Any movement phase", effect: "This phase, add 4 to run rolls for friendly GOLLOP units wholly within 12\" of a Feastmaster and visible to them." },
          { id: "soup", cost: 5, name: "Bone-slurry Soup", timing: "Any shooting phase", effect: "Heal (D6) each friendly GOLLOP unit wholly within 12\" of a Feastmaster and visible to them." },
          { id: "limbs", cost: 10, name: "Fried Limbs", timing: "Any charge phase", effect: "This phase, add 3 to charge rolls for friendly GOLLOP units wholly within 12\" of a Feastmaster and visible to them." },
          { id: "platter", cost: 20, name: "The Organ Platter", timing: "Any combat phase", effect: "This phase, melee weapons used by friendly GOLLOP units wholly within 12\" of a Feastmaster have Crit (Mortal)." },
          { id: "dumplings", cost: 10, name: "Gore-offal Dumplings", timing: "End of any turn", effect: "Each friendly GOLLOP unit wholly within 12\" of a Feastmaster and visible to them can charge now as if it were your charge phase, rolling 1 fewer dice." }
        ],
        abilities: [
          { id: "prepare", name: "Prepare the Feast", kind: "other", timing: "Once per turn, start of any turn", effect: "If you have no Feastmaster on the battlefield, pick a friendly GOLLOP HERO to be the Feastmaster for the rest of the battle." },
          { id: "tasty", name: "Ooh, That Looks Tasty...", kind: "passive", timing: "Passive", effect: "Each time an enemy unit is destroyed, gain raw ingredients equal to its Health multiplied by its starting number of models." },
          { id: "bonecruncher", name: "Bonecruncher", kind: "other", source: "Spell, casting value 5, unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster that this spell hasn't targeted this turn. Inflict D3 mortal damage on it, and gain 1 raw ingredient for each of those damage points allocated to it." },
          { id: "bloodgruel", name: "Bloodgruel", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly GOLLOP unit wholly within 12\" of the caster. Return 1 slain model to it, or Heal (D6) it." },
          { id: "cosmos", name: "The Cosmos Writhes", kind: "other", source: "Spell, casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly GOLLOP unit wholly within 12\" of the caster. Set it up again anywhere on the battlefield more than 9\" from all enemy units." },
          { id: "guts", name: "Indomitable Guts", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Add 1 to ward rolls for this HERO." },
          { id: "overflowing", name: "Overflowing Larder", kind: "battle", optional: true, source: "Artefact", timing: "Your hero phase", effect: "Gain D6 raw ingredients, or D3+3 if the bearer is a Feastmaster." }
        ]
      },
      {
        id: "meatfist",
        name: "Meatfist Mawtribe",
        short: "Meatfist",
        requirement: "GUTBUSTERS units only. No Regiments of Renown.",
        abilities: [
          { id: "arrogance", name: "Bloodthirsty Arrogance", kind: "passive", timing: "Passive", effect: "When a combat attack targets a friendly MEATFIST INFANTRY unit that didn't charge this turn, each unmodified save roll of 1 inflicts 1 mortal damage on the attacking unit after it has fought." },
          { id: "stampede", name: "Fleshy Stampede", kind: "passive", timing: "Passive", effect: "Add 2 to run rolls for friendly MEATFIST units." },
          { id: "meaty", name: "Meaty Charge", kind: "other", timing: "Any charge phase", effect: "Pick a friendly MEATFIST unit that charged this turn, and a visible enemy unit within 1\" of it that hasn't been picked for this ability this phase. Roll dice equal to your unit's unmodified charge roll, adding 1 to each if it has more models than the enemy unit. Each 5+ inflicts 1 mortal damage." },
          { id: "unstoppable", name: "The Unstoppable Feast", kind: "turn", timing: "Your charge phase", effect: "Pick a friendly MEATFIST unit that hasn't fought this battle. It can charge this turn even if it ran or retreated." },
          { id: "conquerors", name: "Gluttonous Conquerors", kind: "passive", timing: "Passive", effect: "Add 1 to the Control of friendly MEATFIST units while they are in combat." },
          { id: "chompers", name: "Greedy Chompers", kind: "turn", timing: "End of your turn", effect: "Pick up to 3 friendly MEATFIST units in combat and roll a D3 for each. On a 2+, heal that much damage on it." },
          { id: "devourers", name: "Gruesome Devourers", kind: "turn", timing: "End of any turn", effect: "Pick an enemy unit that was damaged by a friendly MEATFIST unit's combat attacks this turn and roll a dice. On a 3+, it can't retreat until the start of your next turn." },
          { id: "blubber", name: "Thick Blubber", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Subtract 1 from wound rolls for shooting attacks that target this HERO." },
          { id: "mass", name: "Overpowering Mass", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "You can re-roll unmodified 1s when making Meaty Charge rolls for this HERO." },
          { id: "savage", name: "Force of Savage Personality", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Enemy units and manifestations can't be set up within 12\" of this HERO." },
          { id: "snott", name: "Snott, Gnoblar Thief", kind: "turn", optional: true, source: "Artefact", timing: "Start of any turn", effect: "Pick a visible enemy HERO with an artefact and roll a dice. If the roll is equal to or lower than the battle round number, they lose their artefacts." },
          { id: "trapper", name: "Trapper's Arsenal", kind: "battle", optional: true, source: "Artefact", timing: "Any combat phase", effect: "Pick an enemy unit in combat with the bearer that charged this turn and roll a dice. On a 4+, it has STRIKE-LAST for the rest of the turn." },
          { id: "leadbelcher", name: "Rusty Leadbelcher Gun", kind: "battle", optional: true, source: "Artefact", timing: "Your shooting phase", effect: "Pick a visible enemy unit within 12\" of the bearer. Either inflict D3 mortal damage on it and, if that slays any models, halve its Move until the start of your next turn, or inflict D6 mortal damage on it." }
        ]
      },
      {
        id: "roving",
        name: "The Roving Maw",
        short: "Roving Maw",
        requirement: "Non-UNIQUE MAWSEEKERS and GUTBUSTERS units, and Gorger Mawpacks. No Regiments of Renown and no Great Mawpot.",
        widget: "mawpits",
        // Mawpits of Ghur: 2D6 plus tasty morsels. `from` is the lowest total.
        pits: [
          { from: 2, name: "Subdued", effect: "No effect this battle round." },
          { from: 4, name: "Peckish", effect: "This battle round, subtract 3 from the control scores of units that are vulnerable to Mawpits." },
          { from: 6, name: "Rumbling", effect: "Roll a dice for each unit that is vulnerable to Mawpits. On a 3+, inflict 1 mortal damage on it." },
          { from: 9, name: "Famished", effect: "This battle round, units that are vulnerable to Mawpits can't use commands." },
          { from: 12, name: "Ravenous", effect: "Roll a D3 for each unit that is vulnerable to Mawpits. On a 2+, inflict that much mortal damage on it." }
        ],
        abilities: [
          { id: "morsels", name: "Tasty Morsels", kind: "passive", timing: "Passive", effect: "Gain 1 tasty morsel each time a friendly Mawpit's Hungry Sinkhole slays a model." },
          { id: "mawpits", name: "Mawpits of Ghur", kind: "other", timing: "Once per battle round, start of battle round", effect: "Roll 2D6 and add your tasty morsels. The total gives the effect for this battle round. Then your tasty morsels go back to 0." },
          { id: "sinkhole", name: "Hungry Sinkhole", kind: "turn", source: "Mawpit", timing: "End of any turn", effect: `${SINKHOLE} The range is 12", plus 3" for each earlier battle round (6" with a Head Butcher).`, updates: [{ page: 63 }] },
          { id: "realm", name: "The Realm Hungers", kind: "passive", timing: "Passive", effect: "Units and manifestations are vulnerable to Mawpits unless they are wholly within 1\" of a terrain feature that isn't a Mawpit. ROVING MAW units and units that can FLY never are." },
          { id: "starvation", name: "Driven by Starvation", kind: "passive", timing: "Passive", effect: "Friendly Gorger Mawpacks can charge even if they ran this turn, unless they are wholly within 3\" of a terrain feature." },
          { id: "trampling", name: "Trampling Charge", kind: "other", timing: "Any charge phase", effect: `Pick a friendly ROVING MAW unit that charged this turn and a visible enemy unit within 1" of it. ${D3_MORTAL}`, updates: [{ page: 30 }] },
          { id: "mawmeat", name: "Mawmeat", kind: "other", source: "Spell, casting value 6, unlimited", timing: "Your hero phase", effect: "Pick a visible terrain feature within 18\" of the caster. For the rest of the battle, units on it or within 1\" of it are vulnerable to Mawpits, except ROVING MAW units and units that can FLY.", updates: [{ page: 30 }] },
          { id: "retcher", name: "Retcher", kind: "other", source: "Spell, casting value 7", timing: "Your hero phase", effect: "Add 2 to the Rend of the caster's melee weapons until the start of your next turn." },
          { id: "gutserver", name: "Prime Gutserver", kind: "other", optional: true, source: "Heroic trait", timing: "Once per battle round, start of battle round", effect: "If this HERO is within 1\" of a friendly Mawpit, gain 1 tasty morsel." },
          { id: "flasks", name: "Flasks of Congealed Maw-juices", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Friendly Mawpits within the bearer's combat range have WARD (5+)." }
        ]
      }
    ],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds. `arrivals` are the units that
    // aren't set up in deployment: each can arrive from round `from`, or only
    // in that round if `only` is set. `widget` is a panel in faction.js.
    spearheads: {
      warglutt: {
        name: "Warglutt Marauders",
        widget: "meals",
        arrivals: {
          from: 3,
          rule: { name: "More Ogors, My Lord!", source: "Battle trait", timing: "Your movement phase, from battle round 3", effect: "Set it up with every model within 1\" of a battlefield edge and more than 6\" from all enemy units." },
          units: [{ id: "a-gluttons", name: "Gluttons (3 models)" }, { id: "a-maulbeast", name: "Maulbeast Cavalry" }]
        },
        mealRule: { name: "Scoff Down Fresh Flesh", timing: "End of any turn", effect: "If an enemy unit was destroyed this turn, pick a friendly unit that fought this turn. Pick a meal for it, which lasts for the rest of the battle." },
        meals: [
          { id: "flesh", name: "Flesh", effect: "Raw and Bloody Flesh: add 1 to hit rolls for this unit's combat attacks if it charged this turn." },
          { id: "giblets", name: "Giblets", effect: "Exotic Giblets: subtract 1 from ward rolls against this unit's combat attacks." },
          { id: "brains", name: "Brains", effect: "Steaming Brains: add 3 to this unit's control score." }
        ],
        units: [
          { id: "u-tyrant", holder: true, name: "Tyrant" },
          { id: "u-gluttons-2", holder: true, name: "Gluttons (2 models)" },
          { id: "u-gluttons-3", holder: true, name: "Gluttons (3 models)" },
          { id: "u-ironguts", holder: true, name: "Ironguts" },
          { id: "u-maulbeast-1", holder: true, name: "Maulbeast Cavalry 1" },
          { id: "u-maulbeast-2", holder: true, name: "Maulbeast Cavalry 2" }
        ],
        regiment: [
          { id: "sh-barging", kind: "battle", name: "Brutish Barging", source: "Regiment ability", timing: "End of your turn", effect: "Pick a friendly unit that charged this turn. It can move up to 2D6\", through the combat ranges of enemy units it started in combat with, but it can't end in combat." },
          { id: "sh-dust", kind: "passive", name: "Blinding Dust Clouds", source: "Regiment ability", timing: "Passive", effect: "Subtract 1 from hit rolls for attacks that target friendly units that were set up this turn." }
        ],
        enhancements: [
          { id: "e-wall", kind: "passive", name: "Wallwrecker", source: "Enhancement", timing: "Passive", effect: "Your general can cross terrain features as if they could FLY." },
          { id: "e-death", kind: "passive", name: "Deathcheater", source: "Enhancement", timing: "Passive", effect: "Your general has WARD (6+) while they are more than 3\" from all other friendly units." },
          { id: "e-lung", kind: "passive", name: "Lungburster", source: "Enhancement", timing: "Passive", effect: "When a friendly unit wholly within 9\" of your general rolls 1-3 for a run roll, you can use 4 instead." },
          { id: "e-gristle", kind: "battle", name: "Gristlegobbler", source: "Enhancement", timing: "End of any turn", effect: "Inflict D3 mortal damage on each enemy unit in combat with your general. Then Heal (3) your general." }
        ]
      },
      mob: {
        name: "Mawseeker Mob",
        widget: "cauldron",
        arrivals: {
          from: 2,
          rule: { name: "Frenzied Hunters", source: "Battle trait", timing: "Start of battle round, from battle round 2", effect: "Set it up within 1\" of a battlefield edge and more than 6\" from all enemy units." },
          units: [{ id: "a-gorgers", name: "Gorger Mawpack" }]
        },
        cauldron: {
          hint: "It starts the battle empty. At the end of any turn in which an enemy unit was destroyed, it must become full (Chuck 'Em in the Pot).",
          // Shown for the picked ability with this id, or always without one.
          uses: [
            { id: "sh-dish", when: true, text: "Dish Testers can be used. It empties the cauldron." },
            { id: "sh-eager", when: false, text: "Eager Procurers: add 2\" to the Move of friendly units wholly within 12\" of your general." },
            { id: "e-eater", when: true, text: "Disgusting Eater can subtract 3 instead of D3. That empties the cauldron." },
            { id: "e-portions", when: true, text: "Generous Portions heals your units at the end of the turn." },
            { id: "e-pangs", when: false, text: "Hunger Pangs moves units wholly within 9\" of your general up to D6\"." },
            { when: true, text: "When your general uses Rust-maw, you can roll a D3. On a 1 the cauldron empties. On a 2+ add 2 to the casting roll." }
          ]
        },
        regiment: [
          { id: "sh-dish", kind: "turn", name: "Dish Testers", source: "Regiment ability", timing: "Any combat phase", effect: "If your general's cauldron is full, pick a visible friendly unit wholly within 12\" of them. Add 1 to hit rolls for its combat attacks this turn. The cauldron is then empty." },
          { id: "sh-eager", kind: "passive", name: "Eager Procurers", source: "Regiment ability", timing: "Passive", effect: "While your general's cauldron is empty, add 2\" to the Move of friendly units wholly within 12\" of them." }
        ],
        enhancements: [
          { id: "e-larder", kind: "other", name: "Well-stocked Larder", source: "Enhancement", timing: "Start of the first battle round", effect: "Your general's cauldron becomes full." },
          { id: "e-eater", kind: "battle", name: "Disgusting Eater", source: "Enhancement", timing: "Reaction: opponent declared a CHARGE ability for a visible enemy unit within 12\" of your general", effect: "Subtract D3 from the charge roll. If the cauldron is full, you can subtract 3 instead, and it is empty once the charge is resolved.", updates: [{ page: 63 }] },
          { id: "e-portions", kind: "turn", name: "Generous Portions", source: "Enhancement", timing: "End of any turn", effect: "If your general's cauldron is full, Heal (1) each visible friendly unit wholly within 9\" of them." },
          { id: "e-pangs", kind: "battle", name: "Hunger Pangs", source: "Enhancement", timing: "Enemy movement phase", effect: "Each friendly unit not in combat can move up to D3\", or up to D6\" if it is wholly within 9\" of your general while their cauldron is empty. They can't end in combat." }
        ]
      },
      bellow: {
        name: "Tyrant's Bellow",
        arrivals: {
          from: 3,
          rule: { name: "Bellowing Arrival", source: "Battle trait", timing: "Your movement phase, from battle round 3", effect: "Set it up within 1\" of a battlefield edge and more than 6\" from all enemy units.", updates: [{ page: 16 }] },
          units: [{ id: "a-ironblaster", name: "Ironblaster" }, { id: "a-mournfang", name: "Mournfang Pack" }, { id: "a-gluttons", name: "Ogor Gluttons" }]
        },
        regiment: [
          { id: "sh-girth", kind: "turn", name: "Pulverising Girth", source: "Regiment ability", timing: "Any charge phase", effect: "Pick any number of friendly units that charged this phase. For each, pick an enemy unit in combat with it and roll a dice. On a 4+, inflict 1 mortal damage on that enemy unit." },
          { id: "sh-bred", kind: "passive", name: "Bred for Toughness", source: "Regiment ability", timing: "Passive", effect: "Add 1 to the Health of your Ironblaster and Mournfang Pack." }
        ],
        enhancements: [
          { id: "e-long", kind: "passive", name: "Longstrider", source: "Enhancement", timing: "Passive", effect: "Your general has Move 8\"." },
          { id: "e-roar", kind: "turn", name: "Booming Roar", source: "Enhancement", timing: "Any combat phase", effect: "Roll a dice. On a 4+, subtract 1 from hit rolls for attacks by enemy units within 9\" of your general this phase." },
          { id: "e-flask", kind: "battle", name: "Flask of Stonehorn Blood", source: "Enhancement", timing: "Reaction: opponent declared an ATTACK ability that targets your general", effect: "Your general has WARD (3+) this phase." },
          { id: "e-grub", kind: "battle", name: "Blubbergrub", source: "Enhancement", timing: "Any movement phase", effect: "Heal (D6) your Ironblaster or Mournfang Pack if it is within your general's combat range." }
        ]
      },
      scrapglutt: {
        name: "Scrapglutt",
        arrivals: {
          from: 3,
          only: true,
          rule: { name: "Let's Get Stuck In", source: "Battle trait", timing: "Your movement phase, battle round 3", effect: "Set it up wholly within friendly territory, wholly within 6\" of the battlefield edge and not in combat.", updates: [{ page: 18 }] },
          units: [{ id: "a-ironguts", name: "Ironguts (4 models)" }]
        },
        regiment: [
          { id: "sh-hard", kind: "turn", name: "It's a Hard Life", source: "Regiment ability", timing: "Any hero phase", effect: "Pick a friendly Gnoblars unit within your general's combat range and roll a D3. On a 2+, heal that much damage on your general, and 1 Gnoblar is slain." },
          { id: "sh-artillery", kind: "passive", name: "Frenzied Artillery", source: "Regiment ability", timing: "Passive", effect: "If your Gnoblar Scraplauncher's unmodified charge roll is 6+, add 3 to the Attacks of its Companion weapons for the rest of the turn." }
        ],
        enhancements: [
          { id: "e-savage", kind: "other", name: "Savage Instincts", source: "Enhancement", timing: "Reaction: you declared a FIGHT ability for your general", effect: "Pick a friendly unit within your general's combat range that hasn't fought this turn. It can fight straight after your general." },
          { id: "e-bulk", kind: "passive", name: "Massive Bulk", source: "Enhancement", timing: "Passive", effect: "Add 2 to your general's Health." },
          { id: "e-trap", kind: "battle", name: "Nasty Trap", source: "Enhancement", timing: "Your movement phase", effect: "Give the Trap token to an enemy unit within 12\" of your general. Each time that unit is picked to MOVE or CHARGE, roll a dice. On a 4+, the ability has no effect and the token is removed." },
          { id: "e-veteran", kind: "battle", name: "Veteran Hunter", source: "Enhancement", timing: "Any hero phase", effect: "Pick an enemy unit within 12\" of your general. Add 1 to the Rend of your general's combat attacks that target it this turn." }
        ]
      }
    }
  };
})();
