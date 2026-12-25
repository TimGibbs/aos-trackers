// Rules data for Khazalite Holds, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  const SOA = "Scourge of Aqshy: Khazalite Holds";
  const SUPPLEMENT = "Battletome Supplement: Khazalite Holds";
  const GHB = "General's Handbook 2026-27";
  const HERO_PHASE = "Your hero phase";
  const RUNE_LIMIT = "Only if you haven't used another UR-GOLD RUNE this battle round.";
  const INFERNOTH = "If you don't have a Molten Infernoth on the battlefield, set one up wholly within 12\" of the chanter, visible to them and more than 9\" from all enemy units.";

  // Shared by the units that move when they have a grudge mark.
  const STALK = "Out of combat, it can move D6\", even through enemy combat ranges. It can't end in combat or further from the closest enemy unit.";
  const CREW = "Its ranged weapons have Crit (2 Hits).";

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Khazalite Holds (2026)", covers: "Battle traits, battle formations, heroic traits, artefacts, lores, warscrolls, and the Fyrd of Fyrepeak, Valankrom's War Throng and Throngankor Alliance Armies of Renown", where: "Printed book", for: ["battletome", "fyrepeak", "warthrong", "throngankor"] },
      { name: SUPPLEMENT, covers: "The Magmic Battleforge, Magmic Invocations and the older Fyreslayers units. They move to Warhammer Legends on 1 June 2027", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: SOA, covers: "The Marks of Vulcatrix and the Vulkyn Gifts prayer lore", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
      { name: "Scourge of Ghyran: Fyreslayers", covers: "The older Marks of Vulcatrix and Vulkyn Gifts", where: "Not current: it was for the General's Handbook 2025-26 season", for: ["battletome"] },
      { name: GHB, covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
      { name: "Battletome: Kharadron Overlords", covers: "Warscrolls for the Kharadron half of the Throngankor Alliance", where: "Printed book", for: ["throngankor"] },
      { name: "Army of Renown: Lofnir Drothkeepers", covers: "The Lofnir Drothkeepers", where: "Free download from Warhammer Community", download: true, for: ["lofnir"] },
      { name: "White Dwarf 506", covers: "The Duardin Ascendant", where: "Magazine, November 2024", for: ["ascendant"] },
      { name: "Spearhead: Khazalite Holds", covers: "Drakkblud's Clanguard and Magmic Fyrd Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["clanguard", "magmic"] },
      { name: "Spearhead: Saga Axeband", covers: "The older Fyreslayers Spearhead", for: ["axeband"] }
    ],

    // ---------- Grudge marks ----------

    traits: {
      beard: { name: "Thorgrim's Beard! There Are Grudges to Be Settled!", timing: "End of any turn", effect: "If your general was destroyed this turn, give 1 grudge mark to each of up to 3 friendly KHAZALITE HOLDS units. If not, pick up to 3 of the reasons below that happened this turn, and give 1 grudge mark for each." },
      reclaim: { name: "Reclaim the Karaks", timing: "Passive", effect: "Right after your opponent gains control of an objective in your territory, you can give a friendly KHAZALITE HOLDS unit 1 grudge mark. After a friendly KHAZALITE HOLDS unit uses Retreat, it loses 1 grudge mark if it has any." },
      known: { id: "known", name: "Let It Be Known!", timing: HERO_PHASE, effect: "Pick a friendly KHAZALITE HOLDS HERO, then a visible friendly non-HERO KHAZALITE HOLDS unit wholly within 12\" of them. That unit has 1 extra grudge mark until the start of your next turn." },
      gazul: { name: "Gazul, Remember the Fallen!", timing: "Passive", effect: "While at least half the models in a DUARDIN KHAZALITE HOLDS unit are slain, its melee weapons have +1 Attacks. Models that were slain and then returned don't count." }
    },

    // Why units get grudge marks at the end of a turn. `kills` is the
    // general's death, which replaces the rest. `notGeneral` marks can't go to
    // the general.
    slights: [
      { id: "general", kills: true, name: "Your general was destroyed", note: "3 marks, to 3 different units" },
      { id: "unit", name: "A friendly unit was destroyed", note: "1 mark" },
      { id: "objective", name: "KROMDRON on a contested objective", note: "1 mark. The enemy is contesting it too." },
      { id: "charge", name: "GRIMMDRON charged and didn't finish the job", note: "1 mark. Still alive, in combat, and destroyed no enemy unit this turn." },
      { id: "hurt", notGeneral: true, name: "Your general took damage", note: "1 mark, not for your general" }
    ],

    vows: {
      name: "Ancestral Vows",
      hint: "One each battle round, in any hero phase. Each can be used once per battle.",
      items: [
        { id: "valaya", name: "We Honour Valaya!", timing: "Any hero phase", effect: "Pick up to 3 friendly DUARDIN KHAZALITE HOLDS units in combat, and an enemy unit in combat with each. Roll a D3 for each of yours (a VALAYAN unit counts as a 3). Inflict that much mortal damage on its target. Then either heal your unit by that much, or return slain models to it with a combined Health of up to that much." },
        { id: "inghilde", name: "Inghilde, Our Light in the Darkness", timing: "Any hero phase", effect: "Pick up to 1 friendly non-HERO KHAZALITE HOLDS INFANTRY unit and up to 1 friendly KHAZALITE HOLDS INFANTRY HERO, not in combat and wholly within 6\" of the same terrain feature. Set them up again wholly within 6\" of a terrain feature and more than 9\" from all enemy units. If you picked 2, they must be within 3\" of each other." },
        { id: "grimnir", lasts: true, name: "Grimnir's Wrath Will Burn Bright!", timing: "Any hero phase", effect: "Pick up to 3 friendly DUARDIN KHAZALITE HOLDS units. For the rest of the battle round, add 1 to wound rolls for their combat attacks, and GRIMMDRON INFANTRY among them have STRIKE-FIRST in a turn they charged." },
        { id: "grungni", lasts: true, name: "By Grungni, Stand Firm!", timing: "Any hero phase", effect: "Pick up to 3 friendly DUARDIN KHAZALITE HOLDS units. For the rest of the battle round, melee weapons used against them have -1 Rend, as long as they haven't used a CHARGE ability this battle round." },
        { id: "grombrindal", lasts: true, name: "Enlighten Us with Your Wisdom, Grombrindal!", timing: "Any hero phase", effect: "For the rest of the battle round, add 1 to casting and chanting rolls for friendly KHAZALITE HOLDS units. While wholly within 12\" of a friendly KHAZALITE HOLDS WIZARD or PRIEST, they also have WARD (4+) against damage from SPELL and PRAYER abilities and from abilities used by MANIFESTATIONS." }
      ]
    },

    // `grudge` is what the unit's own warscroll does while it has any grudge
    // marks. `half`: a DUARDIN unit of 2 or more models, for Gazul, Remember
    // the Fallen! `none`: it can't have grudge marks. `tribe` says which
    // Armies of Renown can take it.
    units: [
      { name: "High Kyng Valankrom", tribe: "kromdron", hero: true, grudge: "Defend the High Throne!: for each mark, 1 more target and +3\" range." },
      { name: "Hjulda Drakkblud", tribe: "kromdron", hero: true, grudge: "Her ability to ignore the first damage in each phase works without rolling." },
      { name: "Runewright", tribe: "kromdron", hero: true, grudge: "+1 to its unbinding, banishment and rhythmic hammering rolls." },
      { name: "Thrynn", tribe: "kromdron", hero: true, note: "+1 Attacks in melee for each other visible friendly unit with a mark wholly within 6\" (up to +3)." },
      { name: "Thrynn on War Throne", tribe: "kromdron", hero: true, grudge: "Defend the Throne!: for each mark, 1 more target and +3\" range." },
      { name: "Clangunners with Thrundok Rifles", tribe: "kromdron", infantry: true, half: true, grudge: "+1 to wound rolls for its shooting attacks." },
      { name: "Clangunners with Thrundrin Shotcannons", tribe: "kromdron", infantry: true, half: true, grudge: "+1 Attacks for its ranged weapons." },
      { name: "Clanshields", tribe: "kromdron", infantry: true, half: true, grudge: "+1 to wound rolls for its attacks." },
      { name: "Valayan Guardians with Rune Axes and Shields", tribe: "kromdron", infantry: true, half: true, grudge: "Visible friendly KHAZALITE HOLDS INFANTRY and non-GHOLEM WAR MACHINES wholly within 6\" have WARD (5+)." },
      { name: "Valayan Guardians with Runic Halberds", tribe: "kromdron", infantry: true, half: true, grudge: "Warriors of the Hearth: you can re-roll its charge roll." },
      { name: "Oathkeeper Cannon", tribe: "kromdron", grudge: CREW },
      { name: "Stonebreaker Mortar", tribe: "kromdron", grudge: CREW },
      { name: "Gholems of Gazul", tribe: "gholem" },
      { name: "Gholems of Valaya", tribe: "gholem", note: "If destroyed: 1 mark to each visible friendly non-GHOLEM VALAYAN unit." },
      { name: "Auric Flamekeeper", tribe: "grimmdron", hero: true, grudge: "-2 from its Masterflame rune rolls.", note: "If destroyed: 1 mark to each visible friendly GRIMMDRON unit within 6\"." },
      { name: "Auric Hearthguard", tribe: "grimmdron", infantry: true, half: true, grudge: "+1 to hit rolls for its shooting attacks." },
      { name: "Auric Runefather", tribe: "grimmdron", hero: true, grudge: "Its royal retinue has WARD (4+) while wholly within 6\"." },
      { name: "Auric Runefather on Magmadroth", tribe: "grimmdron", hero: true, lofnir: true, grudge: "Warrior-Kings also affects KROMDRON INFANTRY." },
      { name: "Auric Runemaster", tribe: "grimmdron", hero: true, lofnir: true, note: "Master of the Runes: spend 1 mark for +1 to save rolls for GRIMMDRON INFANTRY wholly within 12\" this turn." },
      { name: "Auric Runesmiter", tribe: "grimmdron", hero: true, lofnir: true, grudge: "+1 to its chanting rolls." },
      { name: "Auric Runesmiter on Magmadroth", tribe: "grimmdron", hero: true, lofnir: true, grudge: "Runic Empowerment can pick any KHAZALITE HOLDS unit." },
      { name: "Auric Runeson", tribe: "grimmdron", hero: true, lofnir: true, grudge: "Visible friendly KHAZALITE HOLDS INFANTRY wholly within 12\" add 2 to charge rolls instead of 1." },
      { name: "Auric Runeson on Magmadroth", tribe: "grimmdron", hero: true, lofnir: true, grudge: "Packdroth: the unit it carries can still charge this turn." },
      { name: "Scourge of Aqshy Auric Runeson on Magmadroth", tribe: "grimmdron", hero: true },
      { name: "Battlesmith", tribe: "grimmdron", hero: true, grudge: "Visible friendly GRIMMDRON units wholly within 12\" have +3 to their control scores." },
      { name: "Doomseeker", tribe: "grimmdron", hero: true, note: "If destroyed in combat with its quarry: 1 mark to each friendly GRIMMDRON unit within 12\" of the quarry." },
      { name: "Grimhold Exile", tribe: "grimmdron", hero: true, grudge: STALK },
      { name: "Grimwrath Berzerker", tribe: "grimmdron", hero: true, note: "In combat, spend 1 mark to use 2 FIGHT abilities. It has STRIKE-LAST after the first." },
      { name: "Ormyr and Ashtongue", tribe: "grimmdron", hero: true, lofnir: true, half: true, grudge: "+1 Attacks for Companion weapons of visible friendly KHAZALITE HOLDS units wholly within 12\"." },
      { name: "Hearthguard Berzerkers", tribe: "grimmdron", infantry: true, half: true, grudge: STALK },
      { name: "Vulkite Berzerkers with Bladed Slingshields", tribe: "grimmdron", infantry: true, half: true, grudge: "+1 to its Berserk Fury rolls when its models are slain." },
      { name: "Vulkite Berzerkers with Fyresteel Weapons", tribe: "grimmdron", infantry: true, half: true, grudge: "+1 Attacks for its melee weapons." },
      { name: "Vulkyn Flameseekers", tribe: "grimmdron", infantry: true, lofnir: true, half: true, grudge: "Enemy MONSTERS in combat with it can't use RAMPAGE abilities, and their Companion melee weapons have -2 Attacks." },
      { name: "Scourge of Aqshy Vulkyn Flameseekers", tribe: "grimmdron", infantry: true, half: true },
      { name: "Gotrek Gurnisson", hero: true, none: true, note: "Can't have grudge marks or be affected by Ancestral Vows." },
      { name: "Another unit" }
    ],

    // For the Throngankor Alliance.
    kharadron: [
      { name: "Arkanaut Company", infantry: true }, { name: "Endrinriggers", infantry: true }, { name: "Grundstok Thunderers", infantry: true },
      { name: "Skywardens", infantry: true }, { name: "Vongrim Harpoon Crew", infantry: true }, { name: "Vongrim Salvagers", infantry: true },
      { name: "Kharadron HERO", hero: true }, { name: "Kharadron skyvessel" }
    ],

    // ---------- Magmic Battleforge (faction terrain) ----------

    forge: {
      spend: { id: "forge", name: "Spending the Forge", source: "Magmic Battleforge", timing: HERO_PHASE, effect: "Pick a friendly GRIMMDRON PRIEST within the terrain feature's combat range. Heal D3 on each friendly GRIMMDRON unit on the battlefield. Molten Blessing can't be used for the rest of the battle.", page: `${SUPPLEMENT} p. 6` },
      bless: { id: "forge-bless", name: "Molten Blessing", source: "Magmic Battleforge", timing: "Start of any turn", effect: "Pick a friendly GRIMMDRON PRIEST within the terrain feature's combat range. For the rest of the turn, add 1 to their chanting rolls, and they can use Unbind as if they had WIZARD (1).", page: `${SUPPLEMENT} p. 6` }
    },

    // ---------- Battle formations ----------

    formations: [
      { id: "warcallers", name: "War Callers", ability: { id: "f-bellicose", name: "Bellicose Belligerents", source: "War Callers", timing: "Passive", effect: "Subtract 3 from the control scores of enemy units while they are in combat with any friendly KHAZALITE HOLDS units." } },
      { id: "anvil", name: "Unyielding Anvil", ability: { id: "f-stalwart", name: "Stalwart Resolve", source: "Unyielding Anvil", timing: "Passive", effect: "Enemy units in combat with a friendly KHAZALITE HOLDS unit move 1\" less when they pile in (to a minimum of 1\")." } },
      { id: "hearthsworn", name: "Hearthsworn Defenders", ability: { id: "f-lock", name: "Lock Shields!", source: "Hearthsworn Defenders", timing: "Passive", effect: "Subtract 1 from hit rolls for shooting attacks that target a friendly KHAZALITE HOLDS unit while it is wholly within friendly territory, or while all its models are contesting an objective you control." } },
      { id: "nomads", name: "Wayfarer Nomads", perTurn: true, ability: { id: "f-roamers", name: "Well-travelled Roamers", source: "Wayfarer Nomads", timing: "Reaction: you declared a RUN or CHARGE ability for a KHAZALITE HOLDS unit", effect: "If that unit is more than 6\" from all other friendly units, you can re-roll the dice for how far it can move." } }
    ],

    // ---------- Enhancements ----------

    options: [
      {
        name: "Heroic traits and artefacts",
        hint: "HEROES only.",
        items: [
          { id: "beard", name: "Long of Beard or Braid", source: "Heroic trait", timing: "Passive", effect: "Each time a visible friendly KHAZALITE HOLDS unit wholly within 12\" of this HERO uses Rally, make 3 more rally rolls." },
          { id: "resonance", name: "Innate Resonance", source: "Heroic trait", timing: "Passive", effect: "If this HERO isn't a PRIEST, they have WIZARD (1), or WIZARD (2) if they already had WIZARD (1). Enemy MANIFESTATIONS within 12\" of them have STRIKE-LAST." },
          { id: "vengeance", name: "Sworn to Vengeance", source: "Heroic trait", timing: "End of any turn", effect: "If this HERO's non-Companion weapons damaged an enemy unit this turn and it has been destroyed, give them a vengeance token (to a maximum of 3). Until the end of the next turn, their non-Companion melee weapons have +1 Attacks for each token." },
          { id: "hearthflares", kind: "turn", name: "Hearthflares", source: "Artefact", timing: HERO_PHASE, effect: "Pick an objective within 12\" of the bearer. Until the start of your next turn, add 5 to the control scores of friendly KHAZALITE HOLDS units while they are contesting it." },
          { id: "cloak", name: "Flamescale Rune Cloak", source: "Artefact", timing: "Passive", effect: "Subtract 1 from hit rolls for attacks that target the bearer if they haven't charged this turn." },
          { id: "runic", name: "Deep-earth Runic Weapon", source: "Artefact", timing: "Deployment phase", effect: "Pick one of the bearer's non-Companion melee weapons, even if they are in reserve. It has +1 Rend for the rest of the battle. Then pick one. Strike a Rune: on a 3+, it also has +1 Attacks. Repeatedly Strike a Rune: on a 5+, it also has +1 Attacks and +1 Damage." }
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
        hint: "For a GRIMMDRON MONSTER. A unit can only have 1.",
        items: [
          { id: "soa-scales", name: "Thickened Scales", source: "Mark of Vulcatrix (Scourge of Aqshy)", timing: "Passive", effect: "Weapons used for attacks that target this unit have -1 Rend.", updates: [{ page: 32 }] },
          { id: "soa-hide", name: "Aureate Hide", source: "Mark of Vulcatrix (Scourge of Aqshy)", timing: "Reaction: you declared a FIGHT ability for this unit", effect: "After it has fought, if it slew any enemy models, pick a visible friendly KHAZALITE HOLDS PRIEST wholly within 12\" of it. Give them D3 ritual points.", updates: [{ page: 32 }] },
          { id: "soa-fyrestream", name: "Intense Fyrestream", source: "Mark of Vulcatrix (Scourge of Aqshy)", timing: "Any shooting phase, 1 rage dice", effect: "If your opponent's fury level is lower than yours, it goes up by 1 (to a maximum of 7). For the rest of the turn, this unit's Companion ranged weapons have Shoot in Combat, and extra Range (in inches) and Attacks equal to your fury level.", updates: [{ page: 32 }] }
        ]
      },
      {
        name: "Scourge of Ghyran",
        hint: "For a MAGMADROTH. The old season's rules still use that keyword.",
        items: [
          { id: "sog-scales", name: "Thickened Scales", source: "Mark of Vulcatrix (Scourge of Ghyran, not current)", timing: "Passive", effect: "Weapons used for attacks that target this unit have -1 Rend." },
          { id: "sog-lineage", name: "Peerless Lineage", source: "Mark of Vulcatrix (Scourge of Ghyran, not current)", timing: "Reaction: you declared a RAMPAGE ability for this unit", effect: "You can pick a second eligible target for that ability. If it needs a roll, roll for each target." },
          { id: "sog-blaze", kind: "battle", name: "Incandescent Blaze", source: "Mark of Vulcatrix (Scourge of Ghyran, not current)", timing: "Your shooting phase", effect: "For the rest of the turn, this unit's Roaring Fyrestream has double its Attacks and a Damage of 3." }
        ]
      }
    ],

    // ---------- Lores ----------

    lores: [
      {
        name: "Resonance of the Runes",
        items: [
          { id: "l-might", name: "Rune of Might", source: "Spell · casting value 6, unlimited", timing: HERO_PHASE, effect: "Until the start of your next turn, melee weapons of friendly KHAZALITE HOLDS units have +1 Rend while they are within 3\" of the caster." },
          { id: "l-sanctuary", name: "Rune of Sanctuary", source: "Spell · casting value 7", timing: HERO_PHASE, effect: "Until the start of your next turn, friendly KHAZALITE HOLDS units wholly within 12\" of the caster aren't visible to enemy units more than 12\" from them." },
          { id: "l-warding", name: "Rune of Warding", source: "Spell · casting value 7", timing: HERO_PHASE, effect: "Until the start of your next turn, attacks by enemy units within 12\" of the caster can't score critical hits. They count as normal hits." }
        ]
      },
      {
        name: "Reverberations of the Runes",
        items: [
          { id: "l-dismay", name: "Rune of Dismay", source: "Spell · casting value 6, unlimited", timing: HERO_PHASE, effect: "Until the start of your next turn, melee weapons of enemy units have -1 Attacks while they are within 6\" of the caster." },
          { id: "l-courage", name: "Rune of Courage", source: "Spell · casting value 6", timing: HERO_PHASE, effect: "Until the start of your next turn, you can re-roll charge rolls for friendly KHAZALITE HOLDS units while they are wholly within 12\" of the caster." },
          { id: "l-furnace", name: "Rune of the Furnace", source: "Spell · casting value 8", timing: HERO_PHASE, effect: "Inflict D3 mortal damage on each visible enemy unit within 12\" of the caster." }
        ]
      },
      {
        name: "Ancestor God Recitations",
        items: [
          { id: "l-valaya", name: "Recitation to Valaya", source: "Prayer · chanting value 4, unlimited", timing: HERO_PHASE, effect: "Pick a visible friendly KHAZALITE HOLDS unit wholly within 12\" of the chanter, or 2 on an 8+. Until the start of your next turn, subtract 1 from wound rolls for attacks that target them." },
          { id: "l-gazul", name: "Recitation to Gazul", source: "Prayer · chanting value 4", timing: HERO_PHASE, effect: "Until the start of your next turn, enemy units and MANIFESTATIONS can't be set up within 12\" of the chanter, or 18\" on a 9+." },
          { id: "l-grimnir", name: "Recitation to Grimnir", source: "Prayer · chanting value 5", timing: HERO_PHASE, effect: "Pick a visible enemy unit within 18\" of the chanter. Until the start of your next turn, each time it has used a CORE ability, inflict 1 mortal damage on it, or D3 if the chanting roll was 10+." }
        ]
      },
      {
        name: "Vulkyn Gifts (Scourge of Aqshy)",
        hint: "For GRIMMDRON PRIESTS.",
        items: [
          { id: "l-ichor", name: "Ichor of the Ur-Salamander", source: "Prayer · chanting value 3, unlimited", timing: HERO_PHASE, effect: "Pick a visible friendly GRIMMDRON unit wholly within 12\" of the chanter, or 2 on a 6+. Until the start of your next turn, a MONSTER's Volcanic Blood inflicts D3 mortal damage each time instead of 1. For any other unit, each unmodified save roll of 1 against a combat attack inflicts 1 mortal damage on the attacker after it has fought.", updates: [{ page: 32 }] },
          { id: "l-fury", name: "Fury of Vulcatrix", source: "Prayer · chanting value 4", timing: HERO_PHASE, effect: "Pick a visible friendly GRIMMDRON unit wholly within 12\" of the chanter. Until the start of your next turn, add 1 to hit rolls for its combat attacks. On an 8+, its melee weapons also have +1 Attacks. Both include Companion weapons.", updates: [{ page: 32 }] },
          { id: "l-impetus", name: "Blazing Impetus", source: "Prayer · chanting value 5", timing: HERO_PHASE, effect: "Pick a visible friendly GRIMMDRON unit wholly within 12\" of the chanter that wasn't set up this turn, or 2 on a 10+. Each can use Normal Move or Retreat as if it were your movement phase.", updates: [{ page: 32 }] }
        ]
      },
      {
        name: "Vulkyn Gifts (Scourge of Ghyran, not current)",
        hint: "For FYRESLAYERS PRIESTS, as printed for last season.",
        items: [
          { id: "l-old-ichor", name: "Ichor of the Ur-Salamander", source: "Prayer · chanting value 3, unlimited", timing: HERO_PHASE, effect: "Pick a visible friendly FYRESLAYERS MONSTER wholly within 12\" of the chanter. Until the start of your next turn, if its Volcanic Blood damages an enemy unit, inflict 3 more mortal damage on that unit, or D3+3 if the chanting roll was 6+." },
          { id: "l-old-impetus", name: "Blazing Impetus", source: "Prayer · chanting value 5", timing: HERO_PHASE, effect: "Pick a visible friendly FYRESLAYERS unit wholly within 12\" of the chanter that wasn't set up this turn, or 2 on a 10+. Each can use Normal Move as if it were your movement phase." },
          { id: "l-old-fury", name: "Fury of Vulcatrix", source: "Prayer · chanting value 4", timing: HERO_PHASE, effect: "Pick a visible friendly FYRESLAYERS unit wholly within 12\" of the chanter. Until the start of your next turn, add 1 to hit rolls for its combat attacks, including Companion weapons. On an 8+, its Companion weapons also have +2 Attacks." }
        ]
      },
      {
        name: "Magmic Invocations",
        hint: "For GRIMMDRON PRIESTS. Moves to Warhammer Legends on 1 June 2027.",
        items: [
          { id: "l-fyrewall", name: "Summon Runic Fyrewall", source: "Prayer · chanting value 4, summon", timing: HERO_PHASE, effect: "If you don't have a Runic Fyrewall on the battlefield, set one up wholly within 12\" of the chanter and visible to them." },
          { id: "l-infernoth", name: "Summon Molten Infernoth", source: "Prayer · chanting value 6, summon", timing: HERO_PHASE, effect: INFERNOTH },
          { id: "l-spitter", name: "Summon Zharrgron Flame-spitter", source: "Prayer · chanting value 4, summon", timing: HERO_PHASE, effect: "If you don't have a Zharrgron Flame-spitter on the battlefield, set one up wholly within 12\" of the chanter and visible to them." }
        ]
      }
    ],

    // ---------- Armies of Renown ----------

    // kind: "passive", "turn", "battle" or "other". `widget` is a panel in
    // faction.js. `rune` marks the UR-GOLD RUNE abilities, which that panel
    // shows.
    armies: [
      {
        id: "warthrong",
        name: "Valankrom's War Throng",
        short: "War Throng",
        requirement: "High Kyng Valankrom, KROMDRON units and GHOLEM units. No Regiments of Renown.",
        widget: "wrongdoers",
        abilities: [
          { id: "bearing", name: "Grudgebearing High Kyng", kind: "other", timing: "Deployment phase", effect: "Pick up to D3 enemy units visible to High Kyng Valankrom. They are wrongdoers for the rest of the battle." },
          { id: "sentinels", name: "Venerated Sentinels", kind: "battle", timing: "Deployment phase", effect: "Pick a visible friendly GHOLEM unit within 3\" of High Kyng Valankrom to be the sentinels for the rest of the battle. While they are within his combat range, they and he have WARD (5+). Add 1 to hit rolls for their attacks that target an enemy unit in combat with him." },
          { id: "account", name: "Hold Them to Account for Their Misdeeds", kind: "turn", timing: HERO_PHASE, effect: "Pick a visible enemy unit within 12\" of High Kyng Valankrom. It is a wrongdoer for the rest of the battle." },
          { id: "audacity", name: "The Audacity!", kind: "turn", timing: "End of any turn", effect: "Each enemy unit that used an ability that damaged High Kyng Valankrom this turn is a wrongdoer for the rest of the battle." },
          { id: "perfidy", name: "Remember Their Perfidy", kind: "passive", timing: "Passive", effect: "Friendly WAR THRONG units count as having 1 grudge mark while they are in combat with a wrongdoer." },
          { id: "dreng", name: "Dreng Tromm!", kind: "passive", timing: "Passive", effect: "Once High Kyng Valankrom has been destroyed, friendly WAR THRONG units' melee weapons have +1 Attacks for the rest of the battle." },
          { id: "reckoning", name: "Time for a Reckoning", kind: "battle", timing: "Your shooting phase", effect: "Pick a friendly WAR THRONG unit. For the rest of the phase, it counts as having 1 grudge mark, but can only shoot at wrongdoers." },
          { id: "vigour", name: "Rune of Vigour", kind: "other", source: "Spell, casting value 7, unlimited", timing: HERO_PHASE, effect: "Until the start of your next turn, visible friendly WAR THRONG units have +2\" Move while they are wholly within 12\" of the caster." },
          { id: "banishment", name: "Rune of Banishment", kind: "other", source: "Spell, casting value 6", timing: HERO_PHASE, effect: "Until the start of your next turn, subtract 1 from casting, chanting and unbinding rolls for enemy units within 12\" of the caster. Friendly units wholly within 12\" of the caster roll 1 more dice for banishment rolls (to a maximum of 3)." },
          { id: "upheaval", name: "Rune of Upheaval", kind: "other", source: "Spell, casting value 6", timing: HERO_PHASE, effect: "Until the start of your next turn, each time a visible enemy unit within 12\" of the caster uses a command, roll a dice as a reaction. On a 6+, the command has no effect, but it still counts as used and the command points are lost." },
          { id: "fearless", name: "Honour-bound and Fearless", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Add 1 to charge rolls for friendly WAR THRONG units while they are wholly within 12\" of this HERO and visible to them." },
          { id: "pipe", name: "Grombrindalian Pipe", kind: "battle", optional: true, source: "Artefact", timing: "Any combat phase", effect: "The bearer has STRIKE-FIRST for the rest of the turn." }
        ]
      },
      {
        id: "fyrepeak",
        name: "Fyrd of Fyrepeak",
        short: "Fyrd of Fyrepeak",
        requirement: "GRIMMDRON units only. No Regiments of Renown.",
        widget: "urgold",
        abilities: [
          { id: "grudges", name: "Grimmdron Grudges", kind: "passive", timing: "Passive", effect: "Each time a friendly FYRD OF FYREPEAK unit destroys an enemy unit, give your unit 1 grudge mark." },
          { id: "guarding", rune: true, lasts: true, name: "Rune of Guarding", kind: "other", source: "Ur-gold rune, once per battle", timing: "Any hero phase", effect: `${RUNE_LIMIT} For the rest of the battle round, ignore the first damage point that would be allocated to each friendly FYRD OF FYREPEAK unit in each phase.` },
          { id: "fortune", rune: true, lasts: true, name: "Rune of Fortune", kind: "other", source: "Ur-gold rune, once per battle", timing: "Any hero phase", effect: `${RUNE_LIMIT} For the rest of the battle round, shooting attacks that target friendly FYRD OF FYREPEAK units fail on an unmodified hit roll of 1-4.` },
          { id: "speed", rune: true, lasts: true, name: "Rune of Speed", kind: "other", source: "Ur-gold rune, once per battle", timing: "Any hero phase", effect: `${RUNE_LIMIT} For the rest of the battle round, you can re-roll run rolls and charge rolls for friendly FYRD OF FYREPEAK units.` },
          { id: "spellbreaking", rune: true, lasts: true, name: "Rune of Spellbreaking", kind: "other", source: "Ur-gold rune, once per battle", timing: "Any hero phase", effect: `${RUNE_LIMIT} For the rest of the battle round, subtract 2 from casting and chanting rolls for enemy units, and add 1 to chanting rolls for friendly FYRD OF FYREPEAK units.` },
          { id: "striking", rune: true, lasts: true, name: "Rune of Striking", kind: "other", source: "Ur-gold rune, once per battle", timing: "Any hero phase", effect: `${RUNE_LIMIT} For the rest of the battle round, add 1 to hit rolls and wound rolls for attacks by friendly FYRD OF FYREPEAK units.` },
          { id: "protection", name: "Grimnir's Protection", kind: "other", source: "Prayer, chanting value 3, unlimited", timing: HERO_PHASE, effect: "Pick a visible friendly FYRD OF FYREPEAK unit wholly within 12\" of the chanter, or 2 on a 6+. Each has WARD (5+) until the start of your next turn." },
          { id: "geyser", name: "Grimnir's Geyser", kind: "other", source: "Prayer, chanting value 5", timing: HERO_PHASE, effect: "Pick a visible friendly FYRD OF FYREPEAK unit wholly within 12\" of the chanter, or 2 on a 9+. Set each up again more than 9\" from all enemy units." },
          { id: "fury", name: "Grimnir's Fury", kind: "other", source: "Prayer, chanting value 4", timing: HERO_PHASE, effect: "Pick a visible enemy unit within 18\" of the chanter and roll a dice for each model in it. Each 5+ inflicts 1 mortal damage on it, or each 4+ if the chanting roll was 8+." },
          { id: "foeseeker", name: "Foeseeker", kind: "passive", optional: true, source: "Heroic trait", timing: "Deployment phase", effect: "Pick an enemy HERO, even one in reserve, to be this HERO's nemesis for the rest of the battle. If this HERO destroys them, give each friendly FYRD OF FYREPEAK unit on the battlefield 1 grudge mark. If something else does while this HERO is within 12\" of them, give 1 to each visible friendly FYRD OF FYREPEAK unit wholly within 12\" of this HERO instead." },
          { id: "relic", name: "Relic of the Lodge", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "While the damage points on the bearer are at least half their Health (rounding down), other friendly FYRD OF FYREPEAK units' melee weapons have Crit (Mortal) while wholly within 6\" of the bearer and visible to them." }
        ]
      },
      {
        id: "throngankor",
        name: "Throngankor Alliance",
        short: "Throngankor Alliance",
        requirement: "Any KHAZALITE HOLDS and KHARADRON OVERLORDS units. No Regiments of Renown.",
        widget: "alliance",
        abilities: [
          { id: "stonesky", panel: true, name: "Stone and Sky", kind: "other", timing: "Start of battle round, once per turn", effect: "Pick a friendly non-HERO KHAZALITE HOLDS INFANTRY unit and a friendly non-HERO KHARADRON OVERLORDS INFANTRY unit within ½\" of each other. For the rest of the battle round, while they stay within ½\", they have the STONE AND SKY keyword and you subtract 1 from wound rolls for attacks that target them." },
          { id: "pride", name: "Duardin Pride", kind: "passive", timing: "Passive", effect: "Add 10 to the control scores of friendly THRONGANKOR ALLIANCE units while they are wholly within 12\" of a friendly STONE AND SKY unit and visible to it." },
          { id: "grudgement", panel: true, name: "Allied Grudgement", kind: "other", timing: "Reaction: opponent declared a command for a unit within 12\" of and visible to your STONE AND SKY unit, once per battle round", effect: "Give a friendly THRONGANKOR ALLIANCE unit 1 grudge mark." },
          { id: "transport", name: "Transport Duardin", kind: "turn", timing: "Reaction: you declared a MOVE ability for a friendly SKYVESSEL in your movement phase", effect: "Pick THRONGANKOR ALLIANCE INFANTRY units, up to the SKYVESSEL's Transport Capacity, that are visible to it, wholly within 6\" of it, not in combat and not already transported this turn. After it has moved, set each up wholly within 6\" of it and not in combat. They can't use CHARGE abilities this turn. Read KHARADRON OVERLORDS in its Transport Capacity as THRONGANKOR ALLIANCE.", updates: [{ page: 56 }] },
          { id: "hammer", name: "Hammer and Anvil", kind: "turn", timing: "Your shooting phase", effect: "Pick a friendly THRONGANKOR ALLIANCE unit in combat that isn't STONE AND SKY (the anvil), and an enemy unit in combat with it. Then pick a friendly unit out of combat from the other faction (the hammer). For the rest of the turn, the hammer's ranged weapons have Crit (2 Hits) against that enemy unit." },
          { id: "vice", name: "The Vice", kind: "turn", timing: "Any combat phase", effect: "Pick a friendly KHAZALITE HOLDS unit and a friendly KHARADRON OVERLORDS unit, neither of them STONE AND SKY, that are in combat with the same enemy unit. For the rest of the turn, their melee weapons have Crit (Mortal) against it." },
          { id: "spirit", name: "Rune of Spirit", kind: "other", source: "Spell, casting value 6, unlimited", timing: HERO_PHASE, effect: "Until the start of your next turn, friendly THRONGANKOR ALLIANCE units wholly within 12\" of the caster have +2\" Move. It only works while another visible friendly KHAZALITE HOLDS unit and a visible friendly KHARADRON OVERLORDS unit are wholly within 12\" of the caster." },
          { id: "defence", name: "Rune of Defence", kind: "other", source: "Spell, casting value 6", timing: HERO_PHASE, effect: "Until the start of your next turn, subtract 1 from hit rolls for attacks that target friendly THRONGANKOR ALLIANCE units wholly within 12\" of the caster. It only works while another visible friendly KHAZALITE HOLDS unit and a visible friendly KHARADRON OVERLORDS unit are wholly within 12\" of the caster." },
          { id: "redeclaration", name: "Redeclaration of Alliance", kind: "other", source: "Prayer, chanting value 5, unlimited", timing: HERO_PHASE, effect: "Until the start of your next turn, weapons of visible enemy units within 9\" of the chanter (12\" on a 10+) have -1 Attacks while those units are in combat with both a friendly KHAZALITE HOLDS unit and a friendly KHARADRON OVERLORDS unit." },
          { id: "alloyed", name: "Stronger When Alloyed", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "This HERO's melee weapons have +2 Attacks while they are within 3\" of a visible friendly unit from the other faction (KHARADRON OVERLORDS or KHAZALITE HOLDS)." },
          { id: "flare", name: "Throngankor Flare", kind: "battle", optional: true, source: "Artefact", timing: "Your hero phase, 1 command point", effect: "Pick a friendly non-UNIQUE THRONGANKOR ALLIANCE INFANTRY unit that has been destroyed. Set up a replacement with half its models (rounding up) wholly within 12\" of the bearer and more than 3\" from all enemy units." }
        ]
      },
      {
        id: "lofnir",
        name: "Lofnir Drothkeepers",
        short: "Lofnir Drothkeepers",
        requirement: "Auric Runefathers, Runesmiters and Runesons on Magmadroth, Auric Runemasters, Auric Runesmiters, Auric Runesons, Vulkyn Flameseekers, and Ormyr and Ashtongue. No Regiments of Renown or faction terrain.",
        widget: "grudges",
        abilities: [
          { id: "vengeance", name: "Blazing Vengeance", kind: "passive", timing: "Passive", effect: "Each time a friendly DROTHKEEPERS MONSTER is slain, give 1 grudge mark to each friendly DROTHKEEPERS unit within 6\" of it.", updates: [{ page: 31 }] },
          { id: "tamers", name: "Daring Tamers", kind: "passive", timing: "Passive", effect: "Enemy MONSTERS have STRIKE-LAST while they are in combat with 2 or more friendly Vulkyn Flameseekers units." },
          { id: "wranglers", name: "Skilled Drothwranglers", kind: "passive", timing: "Passive", effect: "Friendly Auric Runesons on Magmadroth can use Packdroth as a reaction to any non-CHARGE MOVE ability you declare for them, not just once a turn in your movement phase.", updates: [{ page: 31 }] },
          { id: "rearing", name: "Rearing Strike", kind: "turn", source: "Rampage", timing: "Any combat phase", effect: "Pick a friendly DROTHKEEPERS MONSTER that hasn't used a RAMPAGE ability this turn, and an enemy unit in combat with it. Roll 2 dice, adding 2 to each if the target is a MONSTER. Each 5+ inflicts D3 mortal damage on it." },
          { id: "claws", name: "Searing Claws", kind: "turn", source: "Rampage", timing: "Any combat phase", effect: "Pick a friendly DROTHKEEPERS MONSTER that hasn't used a RAMPAGE ability this turn, and an enemy unit in combat with it. On a 3+, melee weapons used against that unit have +1 Rend for the rest of the turn." },
          { id: "heat", name: "Ferocious Heat", kind: "turn", source: "Rampage", timing: "Any combat phase", effect: "Pick a friendly DROTHKEEPERS MONSTER that hasn't used a RAMPAGE ability this turn, and an enemy unit in combat with it. On a 3+, that unit can't make ward rolls for the rest of the turn." },
          { id: "breath", name: "Breath of Vulcatrix", kind: "other", source: "Prayer, chanting value 4, unlimited", timing: HERO_PHASE, effect: "Pick a visible friendly DROTHKEEPERS MONSTER wholly within 12\" of the chanter. Until the start of your next turn, its Roaring Fyrestream has a Damage of 3 instead of D3.", updates: [{ page: 31 }] },
          { id: "infernoth", name: "Summon Molten Infernoth", kind: "other", source: "Prayer, chanting value 6, summon", timing: HERO_PHASE, effect: INFERNOTH },
          { id: "raised", name: "Raised Around Beasts", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Friendly non-MONSTER units' melee weapons have Anti-MONSTER (+1 Rend) while they are wholly within 9\" of this HERO." },
          { id: "mastery", name: "Mastery over Monsters", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "While the bearer is contesting an objective, enemy MONSTERS contesting it each have a maximum control score of 2." }
        ]
      },
      {
        id: "ascendant",
        name: "The Duardin Ascendant",
        short: "Duardin Ascendant",
        requirement: "Grombrindal as your general, and any ORDER DUARDIN units. No Regiments of Renown, manifestations or faction terrain.",
        widget: "none",
        abilities: [
          { id: "duardrazhal", name: "Duardrazhal", kind: "passive", timing: "Passive", effect: "Friendly DUARDIN ASCENDANT units are unified while wholly within 12\" of at least 1 KHAZALITE HOLDS, 1 KHARADRON OVERLORDS and 1 CITIES OF SIGMAR DUARDIN unit.", updates: [{ page: 33 }] },
          { id: "intended", name: "As the Ancestors Intended!", kind: "turn", timing: HERO_PHASE, effect: "Pick a friendly unified PRIEST. Add 1 to their chanting rolls for the rest of the turn." },
          { id: "shot", name: "Pah! Now This Is a Shot...", kind: "turn", timing: "Your shooting phase", effect: "Pick a friendly unified INFANTRY unit. Its ranged weapons have +1 Attacks for the rest of the turn." },
          { id: "kinfolk", name: "As One, Kinfolk!", kind: "turn", timing: "Your charge phase", effect: "Pick up to 3 friendly unified INFANTRY units. For the rest of the turn, roll 1 more dice for their charge rolls (to a maximum of 3)." },
          { id: "khazuk", name: "Settle Every Grudge! Khazuk!", kind: "turn", timing: "Any combat phase", effect: "Pick a friendly unified INFANTRY unit. Its melee weapons have +1 Attacks for the rest of the turn." },
          { id: "whitedwarf", name: "Spirit of the White Dwarf", kind: "other", source: "Prayer, chanting value 4, unlimited", timing: HERO_PHASE, effect: "Pick a visible friendly DUARDIN ASCENDANT unit within 18\" of the chanter, or 2 on an 8+. They are unified until the start of your next turn." },
          { id: "oath", name: "Oath of Restoration", kind: "other", source: "Prayer, chanting value 4", timing: HERO_PHASE, effect: "Pick a visible objective within 18\" of the chanter that 2 or more friendly unified units are contesting. Until the start of your next turn, friendly DUARDIN ASCENDANT units with any models contesting it have WARD (6+), or WARD (5+) if the chanting roll was 7+." },
          { id: "tireless", name: "Tireless Purpose", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Friendly DUARDIN ASCENDANT INFANTRY units wholly within 12\" of this HERO can move 2\" further each time they use Normal Move." },
          { id: "hearthbanner", name: "Valayan Hearth-banner", kind: "battle", optional: true, source: "Artefact", timing: HERO_PHASE, effect: "Heal D3 on each friendly unified DUARDIN ASCENDANT unit on the battlefield." }
        ]
      }
    ],

    // ---------- Spearheads ----------

    // Spearhead battles last 4 battle rounds. `widget` is a panel in
    // faction.js.
    spearheads: {
      clanguard: {
        name: "Drakkblud's Clanguard",
        widget: "clanguard",
        traits: [
          { id: "t-honour", kind: "turn", name: "Honour Those with Gazul", source: "Battle trait", timing: HERO_PHASE, effect: "Give a friendly unit 1 grudge mark." }
        ],
        units: [
          { name: "Hjulda Drakkblud", grudge: "Browbeater: you can re-roll the dice." },
          { name: "Clanshields 1", grudge: "Tough as Stone: weapons used against it have -1 Rend while it is wholly within enemy territory. This replaces the bonus on objectives you control." },
          { name: "Clanshields 2", grudge: "Tough as Stone: weapons used against it have -1 Rend while it is wholly within enemy territory. This replaces the bonus on objectives you control." },
          { name: "Gholems of Gazul" },
          { name: "Oathkeeper Cannon", grudge: "Oathkeeper Apprentice Runestriker: you can re-roll the dice." }
        ],
        regiment: [
          { id: "sh-inghilde", kind: "battle", name: "Guided by Inghilde", source: "Regiment ability", timing: "Any hero phase", effect: "Pick a friendly INFANTRY unit. Set it up again more than 6\" from all enemy units." },
          { id: "sh-settle", kind: "battle", name: "Settle the Grudge", source: "Regiment ability", timing: "Deployment phase", effect: "Pick an enemy unit to be grudged. For the rest of the battle, you can re-roll hit rolls of 1 for combat attacks by friendly INFANTRY units that target it." }
        ],
        enhancements: [
          { id: "e-brazen", kind: "battle", name: "Brazen Intimidation", source: "Enhancement", timing: HERO_PHASE, effect: "Pick a visible enemy unit within 12\" of your general. Subtract D6 from its control score until the start of your next turn." },
          { id: "e-tactics", kind: "battle", name: "Well-honed Tactics", source: "Enhancement", timing: "Your movement phase", effect: "Pick a visible friendly unit wholly within 12\" of your general. This turn it can use RETREAT abilities and still charge, and it suffers no mortal damage from them." },
          { id: "e-ale", kind: "passive", name: "Ragnisson's Cobalt Ale", source: "Enhancement", timing: "Passive", effect: "Your general's melee weapon has +2 Attacks." },
          { id: "e-retribution", kind: "turn", name: "Grudge-led Retribution", source: "Enhancement", timing: "Enemy shooting phase", effect: "Pick a friendly unit that isn't in combat and took damage this phase. It can use Normal Move as if it were your movement phase." }
        ]
      },
      magmic: {
        name: "Magmic Fyrd",
        widget: "magmic",
        traits: [
          { id: "t-berserk", kind: "battle", name: "Berserk Charge", source: "Battle trait", timing: "Reaction: you declared a CHARGE ability for a friendly unit", effect: "You can re-roll the charge roll. If you do, that unit has STRIKE-FIRST until the start of your next turn, in a turn it charged." }
        ],
        fallen: { name: "Fury for the Fallen", timing: "Passive", effect: "A unit that is hurt enough has +1 Attacks for its melee weapons." },
        reserves: { name: "Fiery Reinforcements", timing: "Start of your turn", effect: "From battle round 3, set up your Auric Hearthguard within 1\" of a battlefield edge and more than 6\" from all enemy units." },
        reservesRound: 3,
        units: [
          { id: "father", name: "Auric Runefather on Magmadroth", hurt: "8 or more damage points" },
          { id: "smiter", name: "Auric Runesmiter", hurt: "3 or more damage points" },
          { id: "seekers", name: "Vulkyn Flameseekers", hurt: "Half its starting models or fewer" },
          { id: "hearthguard", name: "Auric Hearthguard", hurt: "Half its starting models or fewer", reserve: true }
        ],
        regiment: [
          { id: "sh-eager", kind: "battle", name: "Eager for Battle", source: "Regiment ability", timing: "Deployment phase", effect: "Pick a friendly non-MONSTER unit. It can use Normal Move as if it were your movement phase." },
          { id: "sh-flaming", kind: "turn", name: "Flaming Runes", source: "Regiment ability", timing: "End of enemy turn", effect: "Pick a friendly unit that hasn't used this yet this battle, and an enemy unit in combat with it. Roll 6 dice. Each 4+ inflicts 1 mortal damage on the enemy unit." }
        ],
        enhancements: [
          { id: "e-halo", kind: "battle", name: "Halo of Flames", source: "Enhancement", timing: "Any combat phase", effect: "Your general has WARD (4+) for the rest of the turn. From the start of the next turn, subtract 1 from ward rolls for them for the rest of the battle." },
          { id: "e-stoke", kind: "battle", name: "Stoke the Fire", source: "Enhancement", timing: "Your shooting phase", effect: "For the rest of the phase, your general's Roaring Fyrestream has D3+4 Attacks. Each unmodified hit roll of 1 for their shooting attacks allocates D3 damage points to them after they have shot, with no ward rolls." },
          { id: "e-fyrespawn", kind: "turn", name: "Fyrespawn", source: "Enhancement", timing: "End of any turn", effect: "Pick an enemy unit in combat with your general. Inflict 1 mortal damage on it." },
          { id: "e-lodgefather", kind: "passive", name: "Lodgefather", source: "Enhancement", timing: "Passive", effect: "Add 1 to ward rolls for friendly non-MONSTER units while they are wholly within 3\" of your general." }
        ]
      },
      axeband: {
        name: "Saga Axeband",
        widget: "axeband",
        traits: [],
        runes: {
          name: "Ur-gold runes",
          hint: "At the start of your turn, once per battle round, pick a rune and roll a dice. It lasts until the start of your next turn. On a 6, you get the enhanced effect as well. Each rune can be used once per battle.",
          items: [
            { id: "r-fury", name: "Rune of Fury", timing: "Start of your turn", effect: "Add 1 to hit rolls for combat attacks by friendly units.", enhanced: "Your units' melee weapons also have +1 Attacks." },
            { id: "r-heat", name: "Rune of Searing Heat", timing: "Start of your turn", effect: "Your units' melee weapons have +1 Rend.", enhanced: "They also have +1 Damage." },
            { id: "r-determination", name: "Rune of Fiery Determination", timing: "Start of your turn", effect: "Your units have WARD (5+).", enhanced: "Also add 1 to save rolls for friendly units." },
            { id: "r-zeal", name: "Rune of Relentless Zeal", timing: "Start of your turn", effect: "Your units have +2\" Move.", enhanced: "Also add 2 to charge rolls for your units." }
          ]
        },
        regiment: [
          { id: "sh-axes", kind: "turn", name: "Fyresteel Throwing Axes", source: "Regiment ability", timing: "Your shooting phase", effect: "For each friendly unit that isn't in combat, you can pick a visible enemy unit within 10\" of it and roll a dice. On a 4+, inflict D3 mortal damage on that enemy unit." },
          { id: "sh-tunnels", kind: "battle", name: "Magmic Tunnels", source: "Regiment ability", timing: "Start of the first battle round", effect: "Pick up to 2 friendly units. Set them up again anywhere more than 6\" from all enemy units." }
        ],
        enhancements: [
          { id: "e-stubborn", kind: "turn", name: "Too Stubborn to Die", source: "Enhancement", timing: "Start of any turn", effect: "Heal D3 on your general." },
          { id: "e-horn", kind: "turn", name: "Horn of Grimnir", source: "Enhancement", timing: HERO_PHASE, effect: "If your general isn't in combat, roll a dice for each friendly unit on the battlefield with any slain models. On a 3+, you can return 1 slain model to it." },
          { id: "e-presence", kind: "passive", name: "Powerful Presence", source: "Enhancement", timing: "Passive", effect: "Add 3 to your general's control score." },
          { id: "e-spirit", kind: "passive", name: "Spirit of Grimnir", source: "Enhancement", timing: "Passive", effect: "You can re-roll the activation rolls for your ur-gold runes." }
        ]
      }
    }
  };
})();
