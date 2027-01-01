// Faction mechanic data for Gloomspite Gitz, Age of Sigmar 4th edition
// (Battletome: Gloomspite Gitz, and the Bad Moon Madmob and Snarlpack Huntaz Spearhead rules).
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.

window.GG_DATA = {
  // Rules Updates document the `updates` notes below were checked against.
  rulesUpdates: "December 2026",

  // Where the latest official rules are published. `for` lists the mode and
  // army ids each one covers.
  sources: [
    { name: "Battletome: Gloomspite Gitz (2025)", covers: "Battle traits, the Bad Moon, battle formations, heroic traits, artefacts, lores, warscrolls, and the Da King's Gitz and Droggz's Gitmob Armies of Renown", where: "Printed book", for: ["battletome", "kings-gitz", "droggz"] },
    { name: "Scourge of Aqshy: Gloomspite Gitz", covers: "Special Knick-knacks and the Lore of the Little Waaagh!", where: "Free download from Warhammer Community", download: true, for: ["battletome"] },
    { name: "Scourge of Ghyran: Gloomspite Gitz", covers: "Sunbiter Pack and Gittish Tide battle formations, the Lore of Frazzlegit spell lore, and the Loonsmasha Fanatics and Sporesplatta Fanatics warscrolls", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["battletome"] },
    { name: "General's Handbook 2026-27", covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["battletome"] },
    { name: "Rules of Renown: Armies of Renown", covers: "Trugg's Troggherd", where: "Free download from Warhammer Community", download: true, for: ["trugg"] },
    { name: "Spearhead: Bad Moon Madmob", covers: "Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["spearhead"] },
    { name: "Spearhead: Snarlpack Huntaz", covers: "Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["snarlpack"] }
  ],

  // The Faces of the Bad Moon (once per battle round, army, start of the
  // battle round): in the first battle round pick the starting face. In each
  // later round the face moves on to the next one in this order, looping
  // from Cacklin' back to Grinnin'.
  faces: [
    { id: "grinnin", name: "Grinnin'" },
    { id: "scowlin", name: "Scowlin'" },
    { id: "sulkin", name: "Sulkin'" },
    { id: "cacklin", name: "Cacklin'" }
  ],

  // Keywords used to filter the effects to the units in your army.
  keywords: [
    { id: "moonclan", name: "Moonclan" },
    { id: "spiderfang", name: "Spiderfang" },
    { id: "troggoth", name: "Troggoth" },
    { id: "squig", name: "Squig" },
    { id: "gitmob", name: "Gitmob" }
  ],

  // Under the Light of the Bad Moon (passive). Each effect applies to
  // friendly units with its keyword while the Bad Moon shows one of its faces.
  effects: [
    {
      id: "frothing-zealots",
      name: "Frothing Zealots",
      keyword: "moonclan",
      who: "Non-Squig Moonclan units",
      faces: ["cacklin", "grinnin"],
      effect: "Add 5 to their control scores."
    },
    {
      id: "spiderfang-venom",
      name: "Spiderfang Venom",
      keyword: "spiderfang",
      who: "Spiderfang units",
      faces: ["cacklin", "grinnin"],
      effect: "Their combat attacks score critical hits on unmodified hit rolls of 5+. This includes Companion weapons."
    },
    {
      id: "moonlit-hide",
      name: "Moonlit Hide",
      keyword: "troggoth",
      who: "Troggoth units",
      faces: ["grinnin", "scowlin"],
      effect: "Subtract 1 from the Rend of combat attacks that target them."
    },
    {
      id: "lunar-squigs",
      name: "Lunar Squigs",
      keyword: "squig",
      who: "Squig units",
      faces: ["scowlin", "sulkin"],
      effect: "When you would roll for their Move characteristic, you can use a value of 4 instead of rolling.",
      updates: [{ page: 48, faq: true }]
    },
    {
      id: "sneaky-snarlfangs",
      name: "Sneaky Snarlfangs",
      keyword: "gitmob",
      who: "Gitmob units",
      faces: ["sulkin", "cacklin"],
      effect: "They can use Charge and Shoot abilities even if they used a Retreat ability in the same turn."
    }
  ],

  creepingGloom: {
    name: "Creeping Gloom",
    timing: "Once per turn (army), your hero phase",
    effect: "Pick a terrain feature. Until the start of your next turn, friendly non-Monster, non-War Machine Gloomspite Gitz units wholly within 3\" of it can't be seen by enemy units more than 9\" away.",
    updates: [{ page: 46 }]
  },

  // Malevolent Moon manifestation (Summon Malevolent Moon, casting value 7).
  malevolentMoon: {
    name: "Malevolent Moon",
    summon: "Summon Malevolent Moon: your hero phase, casting value 7. Set it up within 12\" of the caster, visible to them and more than 9\" from all enemy units, if there isn't one on the battlefield.",
    stats: "Move 12\" · Health 6 · Save 6+ · Ward 6+ · Banishment 7+ · Fly",
    weapon: "Lunarock Slam: Atk 1, Hit 4+, Wnd 3+, Rnd -, Dmg D3",
    ability: "Lurid Light",
    effect: "While friendly Gloomspite Gitz units are wholly within 12\" of this manifestation, they are affected by all four faces of the Bad Moon (Grinnin', Scowlin', Sulkin' and Cacklin')."
  },

  badPortents: {
    name: "Bad Portents",
    timing: "Spell (Lore of the Clammy Dank), your hero phase, casting value 6, unlimited",
    effect: "If cast, roll a dice. 1-2: nothing happens. 3-5: the Bad Moon moves on to its next face. 6: pick the Bad Moon's face for the rest of the battle round."
  },

  // Battle formations. `perTurn` ones join the once-per-turn list. `was` is
  // the id of the tick that older saves used.
  formations: [
    { id: "horde", name: "Gloomspite Horde", perTurn: true, ability: { id: "f-horde", name: "Spreading Loonacy", source: "Gloomspite Horde", timing: "End of your turn", effect: "Pick up to 3 friendly non-Squig Moonclan or Spiderfang units in combat. Each makes a pile-in move, then roll a D3 for an enemy unit in combat with it: on a 2+, that much mortal damage." } },
    { id: "troggherd", name: "Troggherd", ability: { id: "f-troggherd", name: "Herd Healing", source: "Troggherd", timing: "Passive", effect: "After a friendly Troggoth unit uses a Fight ability, Heal (D3) it." } },
    { id: "squigs", name: "Squigalanche", ability: { id: "f-squigs", name: "Bouncing Fury", source: "Squigalanche", timing: "Passive", effect: "When a friendly Squig unit charges, add 1 to the Attacks of its Fang-filled Gobs (Massive and Huge ones too) for the rest of the turn." } },
    { id: "gitmob", name: "Gitmob Pack", ability: { id: "f-gitmob", name: "Git and Run", source: "Gitmob Pack", timing: "Your movement phase", effect: "A friendly Gitmob unit in combat can use this Retreat ability. You can pick an enemy unit in combat with it, once per phase for each enemy unit: roll a D3, and on a 2+ it takes that much mortal damage. Then the Gitmob unit can move up to its Move, through enemy combat ranges but not ending in combat." } },
    { id: "sunbiter", was: "sog-sunbiter", name: "Sunbiter Pack", perTurn: true, ability: { id: "f-sunbiter", name: "Extra Snappy", source: "Sunbiter Pack (Scourge of Ghyran, not current)", timing: "Any combat phase", effect: "Pick up to 3 friendly Gitmob units that charged this turn. Add 1 to the Rend of their Companion weapons for the rest of the turn." } },
    { id: "gittish", was: "sog-tide", name: "Gittish Tide", perTurn: true, ability: { id: "f-gittish", name: "Grots Upon Grots", source: "Gittish Tide (Scourge of Ghyran, not current)", timing: "End of any turn", effect: "Pick a friendly non-Squig Moonclan unit contesting an objective. For the rest of the turn, add 1 to its control score for each of its models that is not contesting any objective." } }
  ],

  // Options ticked under Your army. Ticked ones show as cards. Those with kind
  // "battle" or "turn" also join the once-per-battle or once-per-turn list.
  options: [
    {
      name: "Heroic traits and artefacts",
      hint: "HEROES only.",
      items: [
        { id: "clammy-hand", name: "The Clammy Hand", source: "Heroic trait", timing: "Passive", effect: "When a friendly Gloomspite Gitz unit wholly within 12\" of this Hero uses Rally, make 3 extra rally rolls of D6." },
        { id: "loontouched", name: "Loontouched", source: "Heroic trait", timing: "Passive", effect: "This Hero has WIZARD (1), or adds 1 to casting rolls if they are already a Wizard." },
        { id: "another-day", name: "Fight Another Day", source: "Heroic trait", timing: "Any combat phase", effect: "If this Hero is in combat, roll a dice. On a 3+, they can Retreat as if it were your movement phase, with no mortal damage." },
        { id: "clammy-cowl", name: "The Clammy Cowl", source: "Artefact", timing: "Passive", effect: "Subtract 1 from hit rolls for attacks that target the bearer." },
        { id: "gitshield", name: "Leering Gitshield", source: "Artefact", timing: "Passive", effect: "Each unmodified hit roll of 1 for an attack that targets the bearer inflicts 1 mortal damage on the attacker once the attack is resolved." },
        { id: "backstabbers-blade", kind: "battle", name: "Backstabber's Blade", source: "Artefact", timing: "End of any turn", effect: "Pick an enemy Hero in combat with the bearer and roll a dice. On a 2+, it takes mortal damage equal to the roll." },
        { id: "magmamap", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: "General's Handbook 2026-27" },
        { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: "General's Handbook 2026-27" },
        { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: "General's Handbook 2026-27" }
      ]
    },
    {
      name: "Scourge of Aqshy",
      hint: { "Special Knick-knack": "For a non-HERO unit." },
      items: [
        { id: "soa-fizzcap", kind: "battle", name: "Fizzcap", source: "Special Knick-knack (Scourge of Aqshy)", timing: "Any hero phase", effect: "This unit can use a Summon spell from your manifestation lore as if it had WIZARD (1). The casting roll counts as an unmodifiable 12 and can't be unbound. Then, if this unit isn't MOONCLAN, roll a dice: on a 1–4, 1 model in it is slain." },
        { id: "soa-spoofshrooms", name: "Spoofshrooms", source: "Special Knick-knack (Scourge of Aqshy)", timing: "End of any turn", effect: "Roll a dice, or D3+3 if this unit is GITMOB. The unit can move up to that many inches, through enemy combat ranges but not ending in combat." },
        { id: "soa-rolla", name: "Glitzy Bitz Rolla", source: "Special Knick-knack (Scourge of Aqshy)", timing: "Start of any turn, 1 rage dice", effect: "A non-TROGGOTH unit adds 1 to wound rolls for its attacks this turn. A TROGGOTH unit picks one for the turn: Colossal Boulder Club has Damage 6, Throwin' Boulders has Damage 3, or Noxious Vomit has Attacks 3. If your opponent's fury level is lower than yours, theirs goes up by 1 (to a maximum of 7)." }
      ]
    }
  ],

  // Spell and manifestation lores, shown for reference.
  lores: [
    {
      name: "Lore of the Clammy Dank",
      items: [
        { id: "l-portents", name: "Bad Portents", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Roll a dice. 1–2: nothing happens. 3–5: the Bad Moon moves on to its next face. 6: pick the Bad Moon's face for this battle round." },
        { id: "l-spore", name: "Spore Maws", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick up to 3 visible enemy units within 12\" of the caster and roll a D3 for each. On a 2+, it takes that much mortal damage." },
        { id: "l-gork", name: "The Hand of Gork", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly Gloomspite Gitz unit wholly within 12\" of the caster and not in combat. Remove it and set it up again wholly within 24\" of the caster and more than 9\" from all enemy units." }
      ]
    },
    {
      name: "Dank Manifestations",
      items: [
        { id: "l-mushroom", name: "Summon Mork's Mighty Mushroom", source: "Manifestation · casting value 6", timing: "Your hero phase", effect: "If you have no Mork's Mighty Mushroom on the battlefield, set one up wholly within 12\" of the caster, visible to them." },
        { id: "l-scuttletide", name: "Summon Scuttletide", source: "Manifestation · casting value 6", timing: "Your hero phase", effect: "If you have no Scuttletide on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." },
        { id: "l-cauldron", name: "Summon Scrapskuttle's Arachnacauldron", source: "Manifestation · casting value 7", timing: "Your hero phase", effect: "If you have no Scrapskuttle's Arachnacauldron on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." },
        { id: "l-moon", name: "Summon Malevolent Moon", source: "Manifestation · casting value 7", timing: "Your hero phase", effect: "If you have no Malevolent Moon on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units." }
      ]
    },
    {
      name: "Lore of Frazzlegit (Scourge of Ghyran)",
      hint: "Not current: this lore was for the General's Handbook 2025-26 season.",
      items: [
        { id: "sog-bright-fright", name: "Bright Fright", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Pick up to 3 visible friendly Gloomspite Gitz units wholly within 12\" of the caster. Each can Retreat straight away as if it were your movement phase, and suffers no mortal damage from doing so." },
        { id: "sog-gitspeed", name: "Gitspeed", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Until the start of your next turn, add 2\" to the Move of friendly non-Troggoth Gloomspite Gitz units while they are wholly within 12\" of the caster." },
        { id: "sog-gaze", name: "Gaze of Glareface", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Until the start of your next turn, it can't use Run abilities and the Range of its ranged weapons is halved." }
      ]
    },
    {
      name: "Lore of the Little Waaagh! (Scourge of Aqshy)",
      items: [
        { id: "itchy", name: "Itchy Nuisance", source: "Spell · casting value 6, unlimited", timing: "Your hero phase", effect: "Pick an objective within 18\" of the caster. Until the start of your next turn, subtract 1 from wound rolls for attacks made by enemy units contesting it." },
        { id: "puffballoons", name: "Puffballoons", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly GLOOMSPITE GITZ unit wholly within 12\" of the caster. Until the start of your next turn, each time an ability inflicts damage points on it, it can move up to 3\" afterwards. It can pass through enemy combat ranges, but can only end in combat with units it was already in combat with." },
        { id: "glow", name: "Loonshrine Glow", source: "Spell · casting value 7", timing: "Your hero phase", effect: "This turn, when a friendly Bad Moon Loonshrine uses Moonclan Lairs, you can set up the replacement unit wholly within 6\" of the caster and more than 3\" from all enemy units, instead of wholly within 12\" of the Loonshrine." }
      ]
    }
  ],

  // Armies of Renown. Each replaces the normal Gloomspite Gitz battle traits,
  // so the Faces of the Bad Moon don't apply.
  // kind: "passive" | "turn" (once per turn) | "battle" (once per battle) | "other".
  // "optional" items are switched on in setup (heroic traits, artefacts).
  // "rounds" ties a trait to particular battle rounds.
  armies: [
    {
      id: "kings-gitz",
      name: "Da King's Gitz",
      short: "King's Gitz",
      requirement: "Skragrott, the Loonking is your general. Any Moonclan units, 0-1 Bad Moon Loonshrine and 0-2 non-Hero Troggoth units. No Regiments of Renown.",
      abilities: [
        { id: "moon-and-loon", name: "The Moon and the Loon", kind: "passive", timing: "Passive", effect: "While a friendly unit is wholly within 9\" of a friendly Skragrott, Malevolent Moon or Bad Moon Loonshrine: non-Squig Moonclan units add 5 to their control scores, and Squig units can use a Move of 4 instead of rolling.", updates: [{ page: 47 }, { page: 48, faq: true }] },
        { id: "kings-guards", name: "Da King's Guards", kind: "passive", timing: "Passive", effect: "A friendly Hero with a friendly Troggoth unit in its combat range has Ward (4+). For each successful ward roll, you can allocate 1 damage to that Troggoth unit instead." },
        { id: "loonkings-court", name: "Da Loonking's Court", kind: "battle", extraPicks: { count: 3 }, timing: "Deployment phase", effect: "Up to D3 non-Unique King's Gitz Heroes without an enhancement each get an enhancement." },
        { id: "kings-adjutant", name: "Da King's Adjutant", kind: "battle", optional: true, source: "Heroic trait", timing: "End of your turn", effect: "If this unit is within 12\" of a friendly Bad Moon Loonshrine, replace a destroyed non-reinforced, non-Hero, non-Monster King's Gitz unit. Set the replacement up wholly within 12\" of a friendly Bad Moon Loonshrine and more than 3\" from all enemy units. Can't be used in the same turn as the Loonshrine's Moonclan Lairs.", updates: [{ page: 47 }] },
        { id: "glarejester", name: "Glarejester", kind: "other", optional: true, source: "Heroic trait", timing: "Your movement phase", effect: "Pick a friendly Infantry unit within 3\" of this Hero that is not in combat. Roll a D3 and add it to the distance it can move this phase. If it ends a move this phase within 3\" of this Hero, the Hero takes mortal damage equal to the roll." },
        { id: "moonhoned-shiv", name: "Moonhoned Shiv", kind: "other", optional: true, source: "Artefact", timing: "Deployment phase", effect: "Add 1 to the Attacks of one of the bearer's non-Companion melee weapons for the rest of the battle, plus 1 more each time the bearer Retreats. The effects stack.", updates: [{ page: 47 }] },
        { id: "loonstone-medallion", name: "Loonstone Medallion", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Ward (6+), or Ward (5+) while the bearer is the only friendly unit contesting an objective." },
        { id: "wotnot", name: "Wotnot of Prestige", kind: "other", optional: true, source: "Artefact", timing: "End of any turn", effect: "Pick a point within 9\" of the bearer. Roll a D3 for each visible enemy unit within 3\" of it. On a 2+, it suffers mortal damage equal to the roll." },
        { id: "loonkings-command", name: "Da Loonking's Command", kind: "other", source: "Spell", timing: "Your hero phase, casting value 5", effect: "Pick a visible friendly unit wholly within 18\" of the caster. Until the start of your next turn, add 1 to the Attacks of its champions' melee weapons, add 1 to its control score, and make 1 extra rally roll if it uses Rally.", updates: [{ page: 47 }] },
        { id: "summon-malevolent", name: "Summon Malevolent Moon", kind: "other", source: "Spell", timing: "Your hero phase, casting value 7", effect: "If you have no Malevolent Moon on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units. Friendly units within 9\" of it get The Moon and the Loon." },
        { id: "right-gitz", name: "Right Gitz in Da Right Place", kind: "other", source: "Spell", timing: "Your hero phase, casting value 5", effect: "Pick a visible friendly unit wholly within 18\" of the caster. Its weapons have Anti-Hero (+1 Rend) until the start of your next turn.", updates: [{ page: 47 }] }
      ]
    },
    {
      id: "droggz",
      name: "Droggz's Gitmob",
      short: "Droggz's Gitmob",
      requirement: "Droggz da Sunchompa is your general. Any Gitmob units. No Regiments of Renown.",
      abilities: [
        { id: "get-around-em", name: "Get Around 'Em", kind: "other", timing: "Deployment phase", effect: "Instead of setting up a unit, place it in reserve outflanking the enemy." },
        { id: "surprise", name: "Surprise, Ya Gitz!", kind: "other", timing: "Your movement phase", effect: "Set up an outflanking unit wholly within 6\" of a battlefield edge and more than 9\" from all enemy units." },
        { id: "glowering-light", name: "Glowering Light", kind: "turn", timing: "Any combat phase", effect: "Pick an enemy unit in combat with a friendly unit that charged this turn. On a 3+, it can't pile in when it fights." },
        { id: "dis-fight", name: "Dis Fight's Not Fer Me", kind: "turn", timing: "Enemy combat phase", effect: "Pick a friendly unit in combat only with enemy units that charged this turn. On a 4+, it can Retreat." },
        { id: "stick-em", name: "Stick 'Em and Run", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "When this unit Retreats or uses Frazzlegit's Flame Stream, roll a D3 for an enemy unit in combat with it: on a 2+, it takes mortal damage equal to the roll.", updates: [{ page: 46 }] },
        { id: "plucky-git", name: "Plucky Git", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "While this unit has no damage points, friendly Droggz's Gitmob units wholly within 9\" of it have Ward (6+)." },
        { id: "glarefaces-grin", name: "Glareface's Grin", kind: "battle", optional: true, source: "Artefact", timing: "Your shooting phase", effect: "Pick a point within 9\" of the bearer. Roll a dice for each visible enemy unit within 3\" of it: on a 2+, D3 mortal damage." },
        { id: "frazzleblast", name: "Frazzleblast", kind: "other", source: "Spell", timing: "Your hero phase, casting value 5", effect: "Pick a visible friendly Droggz's Gitmob unit wholly within 12\" of the caster. Its melee weapons have Crit (2 Hits) until your next turn." },
        { id: "d-mushroom", name: "Summon Mork's Mighty Mushroom", kind: "other", source: "Spell", timing: "Your hero phase, casting value 6", effect: "If you have no Mork's Mighty Mushroom on the battlefield, set one up wholly within 12\" of the caster and visible to them." }
      ]
    },
    {
      id: "trugg",
      name: "Trugg's Troggherd",
      short: "Troggherd",
      requirement: "Trugg the Troggoth King is your general. Dankhold Troggboss, Dankhold Troggoths, Fellwater Troggoths and Rockgut Troggoths. No Regiments of Renown or faction terrain.",
      abilities: [
        { id: "herd-healing", name: "Herd Healing", kind: "passive", timing: "Passive", effect: "After a friendly Troggoth unit uses a Fight ability, Heal (D3) it." },
        { id: "haywire", name: "Aura of Haywire Magic", kind: "passive", timing: "Passive", effect: "Trugg's Malfunctioning Leystone affects Trugg's Troggherd units anywhere on the battlefield, not just wholly within 12\" of him." },
        { id: "moon-hide", name: "Moon-Toughened Hide", kind: "passive", timing: "Passive, battle rounds 2 and 3", rounds: [2, 3], effect: "Subtract 1 from the Rend of melee attacks that target friendly units." },
        { id: "living-landmark", name: "Living Landmark", kind: "battle", timing: "Deployment phase", effect: "Instead of setting up a unit, place it in reserve as a living landmark." },
        { id: "broken-slumber", name: "Broken Slumber", kind: "other", timing: "Your movement phase", effect: "Set up a living landmark unit wholly within 3\" of a terrain feature and more than 9\" from all enemy units." },
        { id: "loonstone-teef", name: "Loonstone Teef", kind: "battle", optional: true, source: "Heroic trait", timing: "Any combat phase", effect: "The bearer can use 2 Fight abilities this phase. After the first, it has Strike-last for the rest of the turn." },
        { id: "crunchy-shinies", name: "Crunchy Shinies", kind: "battle", optional: true, source: "Artefact", timing: "Any movement phase", effect: "Add 3 to run and charge rolls for the bearer for the rest of the turn." }
      ]
    }
  ],

  // Spearhead: Bad Moon Madmob.
  spearhead: {
    name: "Bad Moon Madmob",
    rounds: 4,
    light: {
      name: "Under the Light of the Bad Moon",
      rule: "At the start of the first battle round, pick friendly or enemy territory to be under the Light of the Bad Moon (roll off if both players can). In rounds 1 and 2 that territory is lit; in rounds 3 and 4 the other territory is lit.",
      effects: [
        { name: "Moonclan Stabbas", effect: "Add 3 to their control scores." },
        { name: "Squig Hoppers", effect: "No mortal damage when they use Retreat abilities." },
        { name: "Rockgut Troggoths", effect: "Add 1 to save rolls." }
      ],
      note: "Effects apply to friendly units wholly within the lit territory."
    },
    squigalanche: {
      name: "Squigalanche",
      effect: "One Squig Hoppers unit isn't set up during deployment. From the third battle round, in your movement phase, set it up wholly within your territory, within 3\" of a battlefield edge and more than 6\" from all enemy units.",
      timing: "Your movement phase",
      fromRound: 3,
      updates: [{ page: 15 }]
    },
    fungusBrew: {
      name: "Hallucinogenic Fungus Brew",
      wards: { 1: "4+", 2: "5+", 3: "6+", 4: "6+" }
    },
    nightshade: {
      name: "Nightshade Mushroom",
      effect: "Once per battle, enemy movement phase: pick a friendly unit in your general's combat range. It can't be targeted by shooting attacks in the next shooting phase."
    },
    enhancements: [
      { id: "fight", name: "Fight Another Day", timing: "End of any turn", effect: "If your general used a Fight ability this turn, they can move 2D6\" but can't end in combat." },
      { id: "cowl", name: "The Clammy Cowl", timing: "Passive", effect: "Subtract 1 from hit rolls for attacks that target your general." },
      { id: "brew", name: "Hallucinogenic Fungus Brew", timing: "Passive", effect: "Your general has Ward (4+) in round 1, Ward (5+) in round 2, and Ward (6+) in rounds 3 and 4." },
      { id: "nightshade", name: "Nightshade Mushroom", timing: "Enemy movement phase", effect: "Once per battle: protect a unit from shooting for a phase." }
    ],
    regiment: [
      { id: "hordes", name: "The Lunatic Hordes", effect: "Pick a friendly Moonclan Stabbas unit and return up to D3 slain models to it." },
      { id: "gork", name: "The Hand of Gork", effect: "Once per battle, your movement phase: remove a friendly unit that isn't in combat and set it up again more than 9\" from all enemy units.", updates: [{ page: 15 }] }
    ]
  },

  // Spearhead: Snarlpack Huntaz. The core makes its page.
  snarlpack: {
    name: "Snarlpack Huntaz",
    traits: [
      { id: "fast-frazzlegit", kind: "passive", name: "Fast as Frazzlegit", source: "Battle trait", timing: "Passive", effect: "Friendly units can charge in the same turn that they retreated, and suffer no mortal damage for retreating." }
    ],
    regiment: [
      { id: "flankin-force", kind: "battle", name: "Flankin' Force", source: "Regiment ability", timing: "Deployment phase", effect: "Pick up to 2 friendly units and set them up again more than 6\" from all enemy units.", updates: [{ page: 47 }] },
      { id: "frazzleboom", kind: "passive", name: "Frazzleboom", source: "Regiment ability", timing: "Passive", effect: "When a friendly War Machine is destroyed, before you remove it, pick an enemy unit within 3\" of it and roll a D3. On a 2+, that unit suffers mortal damage equal to the roll." }
    ],
    enhancements: [
      { id: "sunsteala-shard", kind: "battle", name: "Sunsteala Shard", source: "Enhancement", timing: "Enemy movement phase", effect: "For the rest of the turn, friendly units wholly within 6\" of the bearer can't be targeted by shooting attacks unless the attacker is in combat with them.", updates: [{ page: 47 }] },
      { id: "glare-frazzlegit", kind: "battle", name: "Glare of Frazzlegit", source: "Enhancement", timing: "Any combat phase", effect: "Pick an enemy unit in combat with your general. Subtract 1 from its hit rolls for the rest of the turn." },
      { id: "kunnin-snarlfang", kind: "battle", name: "Kunnin' as a Snarlfang", source: "Enhancement", timing: "Any combat phase", effect: "For the rest of the turn, add 1 to the Rend of melee weapons used by friendly units wholly within 12\" of the bearer." },
      { id: "devious-backstabba", kind: "turn", name: "Devious Backstabba", source: "Enhancement", timing: "End of any turn", effect: "Pick an enemy Hero in combat with your general and roll a D3. On a 2+, it suffers mortal damage equal to the roll." }
    ]
  }
};
