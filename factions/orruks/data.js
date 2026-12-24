// Rules data for Orruk Warclans (Ironjawz and Kruleboyz), Age of Sigmar 4th
// edition. Effects are paraphrased summaries. Always check your battletome,
// warscrolls and the latest errata/battle profiles for the exact wording.
(function () {
  "use strict";

  // ---------- Rules both factions share ----------

  const sparks = [
    { id: "magmamap", kind: "battle", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", timing: "Your movement phase", effect: "If the bearer is out of combat and within 3\" of a Place of Power, pick a visible friendly non-HERO unit that is out of combat and within 3\" of the same Place of Power. An INFANTRY or CAVALRY bearer can go too. Set them up again with every model within 3\" of a Place of Power and more than 9\" from all enemy units.", page: "General's Handbook 2026-27" },
    { id: "tinderbox", name: "Tinderbox Charge", source: "Artefact (Sparks of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible Place of Power within 12\" of the bearer. Each unit within 3\" of it, yours and theirs, suffers D3 mortal damage. It can't be picked for Activate Place of Power until the start of your next turn.", page: "General's Handbook 2026-27" },
    { id: "rage-runes", name: "Rage Runes", source: "Artefact (Sparks of Aqshy)", timing: "End of any turn, up to 3 rage dice", effect: "Pick an enemy unit in combat with the bearer, and another friendly unit out of combat that hasn't used Eruption of Fury this phase. Spend up to 3 rage dice and make that many attacks against the enemy unit with one of the friendly unit's ranged weapons. They can't score critical hits. Each unmodified hit roll of 6 also inflicts D3 mortal damage on each enemy unit within 3\" of the target and raises your opponent's fury level by 1 (to a maximum of 7). Each unmodified hit roll of 1 inflicts D3 mortal damage, with no ward rolls, on each friendly unit in combat with the target. The friendly unit can't use Eruption of Fury for the rest of the phase.", page: "General's Handbook 2026-27" }
  ];

  const FOOT = "If you have no Foot of Gork on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units. Its 2 parts must be within 9\" of each other.";
  const FOOT_FAQ = [{ page: 66, faq: true }];
  const ROARA = "If you have no Gork-Roara on the battlefield, set one up wholly within 12\" of the caster, visible to them and more than 9\" from all enemy units.";

  const manifestations = {
    name: "Manifestations of Gorkamorka",
    items: [
      { id: "foot", name: "Summon Foot of Gork", source: "Manifestation · casting value 7", timing: "Your hero phase", effect: FOOT, updates: FOOT_FAQ },
      { id: "marsh", name: "Summon Morkspit Marsh", source: "Manifestation · casting value 5", timing: "Your hero phase", effect: "If you have no Morkspit Marsh on the battlefield, set one up wholly within 18\" of the caster and visible to them." },
      { id: "roara", name: "Summon Gork-Roara", source: "Manifestation · casting value 5", timing: "Your hero phase", effect: ROARA }
    ]
  };

  // The Foot of Gork spell in an Army of Renown's own lore.
  const armyFoot = { id: "a-foot", name: "Summon Foot of Gork", kind: "other", source: "Manifestation lore, casting value 7", timing: "Your hero phase", effect: FOOT, updates: FOOT_FAQ };

  window.FACTION_DATA = {
    // Rules Updates document the `updates` notes below were checked against.
    rulesUpdates: "December 2026",

    sources: [
      { name: "Battletome: Orruk Warclans (2024)", covers: "Ironjawz and Kruleboyz battle traits, battle formations, heroic traits, artefacts and lores, and the Big Waaagh!, Zoggrok's Ironmongerz and Murkvast Menagerie Armies of Renown", where: "Printed book", for: ["ironjawz", "kruleboyz", "big-waaagh", "ironmongerz", "murkvast"] },
      { name: "Rules of Renown: Armies of Renown", covers: "Krazogg's Grunta Stampede", where: "Free download from Warhammer Community", download: true, for: ["krazogg"] },
      { name: "Scourge of Aqshy: Ironjawz", covers: "Chimeric Mantle, Horn of Shattatusk and Weird Skullz artefacts, the Brutal Beasts Monstrous Traits and the Scourge of Aqshy Megaboss warscroll", where: "Free download from Warhammer Community", download: true, for: ["ironjawz"] },
      { name: "Scourge of Aqshy: Kruleboyz", covers: "Tattermask, Spell in a Rattle and Woggly Bogstikk artefacts, and the Kunnin' Creatures Monstrous Traits", where: "Free download from Warhammer Community", download: true, for: ["kruleboyz"] },
      { name: "Scourge of Ghyran: Ironjawz", covers: "Brutefist and Bigsnikkaz battle formations, and the Mad 'Un Monstrous Trait", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["ironjawz"] },
      { name: "Scourge of Ghyran: Kruleboyz", covers: "Swamphorde Bullies and Badmouthing Baiterz battle formations, the Mean 'Un, Sneaky 'Un and Tough 'Un Monstrous Traits, and the Swampboss Skumdrekk warscroll", where: "Free download from Warhammer Community. Not current: it was for the General's Handbook 2025-26 season", download: true, for: ["kruleboyz"] },
      { name: "General's Handbook 2026-27", covers: "The Sparks of Aqshy artefacts", where: "Printed book", for: ["ironjawz", "kruleboyz"] },
      { name: "Spearhead: Ironjawz Bigmob", covers: "Ironjawz Bigmob Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["bigmob"] },
      { name: "Spearhead: Swampskulka Gang", covers: "Swampskulka Gang Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["swampskulka"] }
    ],

    // ---------- Ironjawz ----------

    ironjawz: {
      waaagh: { id: "waaagh", name: "Ironjawz Waaagh!", source: "Battle trait", timing: "Once per turn, your charge phase", effect: "Pick a friendly IRONJAWZ HERO who hasn't called a Waaagh! this battle. For the rest of the turn, add 1 to charge rolls for friendly IRONJAWZ units and 1 to the Attacks of their melee weapons while they are wholly within 18\" of that HERO.", updates: [{ page: 64 }] },

      // Heroes who can call a Waaagh!. An army can have several of the same.
      heroes: [
        { id: "bigboss", name: "Ardboy Big Boss" },
        { id: "gordrakk", name: "Gordrakk, the Fist of Gork" },
        { id: "kragnos", name: "Kragnos, the End of Empires" },
        { id: "megaboss", name: "Megaboss" },
        { id: "krusha", name: "Megaboss on Maw-Krusha" },
        { id: "tuskboss", name: "Tuskboss on Maw-grunta" },
        { id: "warchanter", name: "Warchanter" },
        { id: "weirdnob", name: "Weirdnob Shaman" },
        { id: "zoggrok", name: "Zoggrok Anvilsmasha" }
      ],

      perTurn: [
        { id: "destroyers", name: "Mighty Destroyers", source: "Battle trait", timing: "Any hero phase", effect: "Pick a friendly IRONJAWZ unit that wasn't set up this turn. It can move up to 3\", and can move into combat. If it started the move in combat, it must end it in combat." }
      ],

      // Battle formations. `perTurn` ones join the once-per-turn list.
      formations: [
        { id: "brawl", name: "Ironjawz Brawl", ability: { id: "f-brawl", name: "Natural Disaster", source: "Ironjawz Brawl", timing: "Passive", effect: "If you make an unmodified charge roll of 8+ for a friendly non-HERO IRONJAWZ unit, add 1 to the Attacks of its melee weapons for the rest of the turn." } },
        { id: "weirdfist", name: "Weirdfist", ability: { id: "f-weirdfist", name: "Spirit of Gork", source: "Weirdfist", timing: "Passive", effect: "Friendly IRONJAWZ INFANTRY units have WARD (6+) while they are wholly within 12\" of any friendly IRONJAWZ WIZARDS or PRIESTS." } },
        { id: "ironfist", name: "Ironfist", ability: { id: "f-ironfist", name: "Smashin' and Bashin'", source: "Ironfist", timing: "Passive", effect: "The first time each turn that a friendly IRONJAWZ unit's FIGHT ability destroys an enemy unit, add 1 to hit rolls for the combat attacks of the next friendly IRONJAWZ unit you pick to FIGHT this turn." } },
        // Counts enemy units destroyed: see faction.js.
        { id: "stampede", name: "Grunta Stampede", ability: { id: "f-stampede", name: "'Ere We Come!", source: "Grunta Stampede", timing: "Passive", effect: "Add 1\" to the Move of friendly Gore-gruntas and MAW-GRUNTA units for each enemy unit destroyed this battle, to a maximum of +4\"." } },
        { id: "brutefist", name: "Brutefist", ability: { id: "f-brutefist", name: "Mightiest Destroyers", source: "Brutefist (Scourge of Ghyran, not current)", timing: "Once per battle round, any hero phase", effect: "If you have a Megaboss on the battlefield, Mighty Destroyers can pick a second target for the rest of the turn. If you don't, roll a dice: it works on a 3+. A Megaboss on Maw-Krusha doesn't count as a Megaboss." } },
        { id: "bigsnikkaz", name: "Bigsnikkaz", perTurn: true, ability: { id: "f-bigsnikkaz", name: "Duff Up Da Big Thing", source: "Bigsnikkaz (Scourge of Ghyran, not current)", timing: "Any combat phase", effect: "Pick a friendly IRONJAWZ unit. For the rest of the turn, add 1 to wound rolls for its combat attacks that target an enemy unit with a higher Health than its own." } }
      ],

      // Options ticked under Your army. Ticked ones show as cards, and those
      // with kind "battle" also join the once-per-battle list.
      options: [
        {
          name: "Heroic traits and artefacts",
          hint: "From the battletome and the General's Handbook. HEROES only.",
          items: [
            { id: "eye", name: "An Eye for da Fight", source: "Heroic trait", timing: "Reaction: you declared Redeploy for a friendly IRONJAWZ unit wholly within 12\" of this HERO", effect: "If you roll 1–3 for the distance, you can use 4 instead." },
            { id: "bossy", name: "Mega Bossy", source: "Heroic trait", timing: "Passive", effect: "If this HERO charged this turn, add 1 to charge rolls for friendly IRONJAWZ units for the rest of the turn while they are wholly within 18\" of this HERO." },
            { id: "hulking", name: "Hulking Brute", source: "Heroic trait", timing: "Any charge phase", effect: "If this HERO charged this turn, pick an enemy unit within 1\" and roll a D3, or a D6 if the unmodified charge roll was 8+. On a 2+, inflict that much mortal damage on it." },
            { id: "skulls", name: "Trophy Skulls", source: "Artefact", timing: "Passive", effect: "Add 10 to the bearer's control score." },
            { id: "armour", name: "Armour of Gork", source: "Artefact", timing: "Passive", effect: "The bearer has WARD (6+)." },
            { id: "whetstone", name: "Amberbone Whetstone", source: "Artefact", timing: "Deployment phase", effect: "Pick one of the bearer's melee weapons. Add 1 to its Rend for the rest of the battle." }
          ].concat(sparks)
        },
        {
          name: "Scourge of Aqshy",
          hint: "You can take one of these artefacts instead of a battletome one. Monstrous Traits are for IRONJAWZ MONSTERS.",
          items: [
            { id: "soa-mantle", name: "Chimeric Mantle", source: "Artefact (Scourge of Aqshy)", timing: "Any combat phase", effect: "Pick an enemy unit in combat with the bearer. For the rest of the turn, subtract D3 from the Attacks of its Companion weapons while it is in combat with the bearer." },
            // Adds a note to the Waaagh! panel: see faction.js.
            { id: "soa-horn", name: "Horn of Shattatusk", source: "Artefact (Scourge of Aqshy)", timing: "Reaction: you picked the bearer for Ironjawz Waaagh!", effect: "For the rest of the turn, add 1 to the Attacks of Companion weapons used by friendly IRONJAWZ units while they are wholly within 18\" of the bearer." },
            { id: "soa-skullz", name: "Weird Skullz", source: "Artefact (Scourge of Aqshy)", timing: "Your shooting phase", effect: "Pick a visible enemy unit within 18\" of the bearer and roll a dice, adding 1 if it is within 12\". On a 4+, inflict 1 mortal damage on it and subtract 1 from its power level until the start of your next turn." },
            { id: "soa-big", name: "Big 'Un", source: "Monstrous Trait (Scourge of Aqshy)", timing: "Passive", effect: "Add 1 to the Rend of this unit's Companion weapons." },
            { id: "soa-fast", kind: "battle", name: "Fast 'Un", source: "Monstrous Trait (Scourge of Aqshy)", timing: "Your hero phase", effect: "If this unit wasn't set up this turn, it can make a Normal Move as if it were your movement phase." },
            { id: "soa-angry", name: "Angry 'Un", source: "Monstrous Trait (Scourge of Aqshy)", timing: "Any charge phase", effect: "If this unit charged this turn, pick a visible enemy unit within 1\" and roll dice equal to your fury level. Each 3+ inflicts 1 mortal damage on it." }
          ]
        },
        {
          name: "Scourge of Ghyran",
          hint: "Not current: these rules were for the General's Handbook 2025-26 season. Big 'Un and Fast 'Un were in it too, with the same effects as above. The Scourge of Ghyran battle formations are in the list above.",
          items: [
            { id: "sog-mad", kind: "turn", name: "Mad 'Un", source: "Monstrous Trait (Scourge of Ghyran)", timing: "Any combat phase", effect: "RAMPAGE. If this unit charged this turn, pick an enemy unit in combat with it and roll a D3. On a 2+, inflict that much mortal damage on it. If that slays any models and this unit is still in combat, it can use this again straight away." }
          ]
        },
        {
          name: "Warscrolls that change your battle traits",
          hint: "Tick these if you have the unit.",
          items: [
            { id: "voice", kind: "battle", name: "Voice of Gork", source: "Gordrakk, the Fist of Gork", timing: "Reaction: you declared a WAAAGH! ability", effect: "Until the start of your next turn, add 1 to hit rolls for combat attacks by friendly IRONJAWZ units while they are wholly within 18\" of Gordrakk." },
            { id: "wallop", name: "Get in There and Wallop 'Em!", source: "Scourge of Aqshy Megaboss", timing: "Once per battle round, any hero phase", effect: "Pick a friendly IRONJAWZ unit wholly within 12\" of this HERO that wasn't set up this turn. For the rest of the turn, Mighty Destroyers can pick it as a second target." }
          ]
        }
      ],

      // Spell, prayer and manifestation lores, shown for reference.
      lores: [
        {
          name: "Lore of the Weird",
          items: [
            { id: "bash", name: "Bash 'Em Ladz!", source: "Spell · casting value 6 · unlimited", timing: "Your hero phase", effect: "Pick a visible friendly IRONJAWZ unit wholly within 12\" of the caster. Its melee weapons have Crit (2 Hits) until the start of your next turn.", updates: [{ page: 64 }] },
            { id: "eadbutt", name: "Mighty 'Eadbutt", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster. Inflict D3 mortal damage on it, or 3 if it is a WIZARD." },
            { id: "hand", name: "Da Great Big Green Hand of Gork", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 12\" of the caster and not in combat. Set it up again wholly within 24\" of the caster and more than 9\" from all enemy units." }
          ]
        },
        {
          name: "Warbeats",
          items: [
            { id: "getem", name: "Get 'Em Beat", source: "Prayer · chanting value 4 · unlimited", timing: "Your hero phase", effect: "Pick a visible friendly IRONJAWZ unit wholly within 12\" of the chanter. Add 1 to its charge rolls this turn. On a chanting roll of 8+, it also rolls 1 extra dice when charging, to a maximum of 3." },
            { id: "fixin", name: "Fixin' Beat", source: "Prayer · chanting value 4", timing: "Your hero phase", effect: "Pick a visible friendly IRONJAWZ unit wholly within 12\" of the chanter. Heal (D6) it, or Heal (D3+3) on a chanting roll of 8+." },
            { id: "killa", name: "Killa Beat", source: "Prayer · chanting value 5", timing: "Your hero phase", effect: "Pick a visible friendly IRONJAWZ unit wholly within 12\" of the chanter, or 2 on a chanting roll of 10+. Add 1 to the Damage of its melee weapons until the start of your next turn.", updates: [{ page: 64 }] }
          ]
        },
        manifestations
      ]
    },

    // ---------- Kruleboyz ----------

    kruleboyz: {
      tricksHint: "Each dirty trick needs a dirty trick roll. It gets harder with every trick your army has already used this battle round, whether or not it worked. Each trick can be used once per turn.",
      tricksUpdates: [{ page: 64 }],
      // What the 1st, 2nd, 3rd and later tricks of a battle round need.
      needs: [2, 3, 4, 5],
      // `formation` tricks need that battle formation.
      tricks: [
        { id: "surprise", name: "Lethal Surprise", timing: "Any charge phase", effect: "Pick an enemy unit that charged this turn and is in combat with any friendly KRULEBOYZ units. Inflict D3 mortal damage on it, and its weapons can't benefit from Charge (+1 Damage) for the rest of the turn." },
        { id: "venom", name: "Venom-encrusted Weapons", timing: "Any hero phase", effect: "Pick a friendly KRULEBOYZ INFANTRY unit. Its attacks score critical hits on unmodified hit rolls of 5+ until the start of your next turn.", updates: [{ page: 64 }] },
        { id: "sneakin", name: "Sneaky Sneakin'", timing: "Any hero phase", effect: "Pick a friendly KRULEBOYZ INFANTRY unit with 10 or fewer models that isn't in combat and hasn't been the target of a dirty trick this turn. Set it up again wholly within 3\" of a terrain feature and more than 9\" from all enemy units.", updates: [{ page: 64 }] },
        { id: "racket", name: "Noisy Racket", timing: "Any combat phase", effect: "Pick an enemy unit in combat with any friendly KRULEBOYZ units. It has STRIKE-LAST for the rest of the turn." },
        { id: "mockery", formation: "baiterz", name: "Krule Mockery", timing: "Your shooting phase", effect: "Pick a friendly KRULEBOYZ unit and a visible enemy unit within 18\" of it. Until the start of your next turn, each time the enemy unit uses a MOVE ability and doesn't end closer to your unit than it started, inflict D6 mortal damage on it." }
      ],

      formations: [
        { id: "klaw", name: "Kruleboyz Klaw", ability: { id: "f-klaw", name: "Swamp Shroud", source: "Kruleboyz Klaw", timing: "Passive", effect: "Friendly KRULEBOYZ units wholly within 3\" of a terrain feature aren't visible to enemy units more than 12\" away from them." } },
        // Allows a second Sneaky Sneakin' each turn: see faction.js.
        { id: "light", name: "Light Finga", ability: { id: "f-light", name: "Ded Sneaky", source: "Light Finga", timing: "Passive", effect: "You can use Sneaky Sneakin' twice per turn instead of once." } },
        { id: "middul", name: "Middul Finga", ability: { id: "f-middul", name: "Far-killa Bolts", source: "Middul Finga", timing: "Your shooting phase", effect: "Pick up to 3 friendly Man-skewer Boltboyz or Beast-skewer Killbow units. Add 3\" to the Range of their ranged weapons for the rest of the turn." } },
        { id: "trophy", name: "Trophy Finga", ability: { id: "f-trophy", name: "Meanest Beasts", source: "Trophy Finga", timing: "Passive", effect: "Companion weapons used by friendly KRULEBOYZ units have Crit (2 Hits)." } },
        { id: "bullies", name: "Swamphorde Bullies", perTurn: true, ability: { id: "f-bullies", name: "Gangin' Up", source: "Swamphorde Bullies (Scourge of Ghyran, not current)", timing: "Any combat phase", effect: "Pick a friendly KRULEBOYZ unit, not Kragnos, in combat with an enemy unit that is also in combat with another friendly KRULEBOYZ unit. Add 1 to the Attacks of its melee weapons for the rest of the turn." } },
        // Its ability is a dirty trick, so it is used from the tricks list.
        { id: "baiterz", name: "Badmouthing Baiterz", ability: { id: "f-baiterz", name: "Krule Mockery", source: "Badmouthing Baiterz (Scourge of Ghyran, not current)", timing: "Your shooting phase", effect: "This is an extra dirty trick. It is added to your dirty tricks list." } }
      ],

      options: [
        {
          name: "Heroic traits and artefacts",
          hint: "From the battletome and the General's Handbook. HEROES only.",
          items: [
            { id: "backstabba", name: "Backstabba", source: "Heroic trait", timing: "End of any turn", effect: "Pick an enemy HERO in combat with this HERO and another friendly KRULEBOYZ unit. Inflict D3 mortal damage on it, plus 1 for each friendly KRULEBOYZ unit in combat with it beyond the first two." },
            { id: "skumbag", name: "Slippery Skumbag", source: "Heroic trait", timing: "Any combat phase", effect: "If this HERO is in combat, roll a dice. On a 3+, they can RETREAT as if it were your movement phase, without suffering mortal damage." },
            { id: "egomaniak", name: "Egomaniak", source: "Heroic trait", timing: "Passive", effect: "While this HERO is within the combat range of a friendly non-HERO KRULEBOYZ INFANTRY unit, they have WARD (4+). For each successful ward roll, allocate 1 damage point, with no ward rolls, to a friendly non-HERO KRULEBOYZ INFANTRY unit within their combat range." },
            { id: "pebble", kind: "battle", name: "Mork's Eye Pebble", source: "Artefact", timing: "Reaction: opponent declared an ATTACK ability", effect: "For the rest of the turn, friendly KRULEBOYZ units have WARD (5+) while they are wholly within 12\" of the bearer." },
            { id: "staff", name: "Swamp Staff", source: "Artefact", timing: "Passive", effect: "WIZARD: add 1 to the bearer's power level. Otherwise, the bearer can use Unbind as if it had WIZARD (1)." },
            { id: "ash", kind: "battle", name: "Eye-biter Ash", source: "Artefact", timing: "Any combat phase", effect: "Pick an enemy unit in combat with the bearer. Subtract 1 from hit and wound rolls for its attacks for the rest of the turn." }
          ].concat(sparks)
        },
        {
          name: "Scourge of Aqshy",
          hint: "You can take one of these artefacts instead of a battletome one. Monstrous Traits are for KRULEBOYZ MONSTERS.",
          items: [
            { id: "soa-mask", name: "Tattermask", source: "Artefact (Scourge of Aqshy)", timing: "Passive", effect: "Attacks that target the bearer fail on an unmodified hit roll of 1–3." },
            { id: "soa-rattle", kind: "battle", name: "Spell in a Rattle", source: "Artefact (Scourge of Aqshy)", timing: "Any hero phase", effect: "The bearer can cast a spell that isn't a SUMMON spell from a spell lore you picked, as if it had WIZARD (1). The casting roll counts as 9 and can't be modified, and the spell can't be unbound." },
            { id: "soa-bogstikk", name: "Woggly Bogstikk", source: "Artefact (Scourge of Aqshy)", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the bearer and roll a dice. If the roll is higher than its Control characteristic, inflict that much mortal damage on it." },
            { id: "soa-spittin", name: "Spittin' 'Un", source: "Monstrous Trait (Scourge of Aqshy)", timing: "Passive", effect: "This unit gains a ranged weapon, Caustic Saliva: Range 12\", Attacks equal to your fury level, Hit 4+, Wound 3+, Rend 2, Damage D3." },
            { id: "soa-sly", kind: "battle", name: "Sly 'Un", source: "Monstrous Trait (Scourge of Aqshy)", timing: "End of any turn", effect: "Remove this unit from the battlefield and set it up again more than 9\" from all enemy units." },
            { id: "soa-quick", name: "Quick 'Un", source: "Monstrous Trait (Scourge of Aqshy)", timing: "Passive", effect: "Add half your fury level (rounding up) to this unit's run and charge rolls." }
          ]
        },
        {
          name: "Scourge of Ghyran",
          hint: "Not current: these rules were for the General's Handbook 2025-26 season. The Scourge of Ghyran battle formations are in the list above.",
          items: [
            { id: "sog-mean", name: "Mean 'Un", source: "Monstrous Trait (Scourge of Ghyran)", timing: "Passive", effect: "Add 1 to hit rolls for attacks with this unit's Companion weapons." },
            { id: "sog-sneaky", kind: "battle", name: "Sneaky 'Un", source: "Monstrous Trait (Scourge of Ghyran)", timing: "Enemy hero phase", effect: "This unit can make a Normal Move or RETREAT as if it were your movement phase. RETREAT abilities inflict no mortal damage on it this phase." },
            { id: "sog-tough", name: "Tough 'Un", source: "Monstrous Trait (Scourge of Ghyran)", timing: "Passive", effect: "Subtract 1 from the Rend of weapons used for attacks that target this unit." }
          ]
        },
        {
          name: "Rules that change your dirty tricks",
          hint: "Tick these if you have them. They add controls to your dirty trick rolls.",
          items: [
            { id: "totem", name: "Sinister Stare", source: "Skaregob Totem", timing: "Passive", effect: "Add 1 to dirty trick rolls for friendly KRULEBOYZ units wholly within 12\" of the Skaregob Totem, or for enemy units within 12\" of it. The range is 18\" instead while it has a Shouty Boss.", updates: [{ page: 65 }], holder: false },
            { id: "odds", name: "Rigged Odds", source: "Swampboss Skumdrekk (Scourge of Ghyran, not current)", timing: "Passive", effect: "The first time you fail a dirty trick roll each turn, Skumdrekk gains 1 betting chip. When a dirty trick targets a unit wholly within 12\" of him, you can spend chips after seeing the roll: each adds 1 to it." }
          ]
        }
      ],

      lores: [
        {
          name: "Lore of the Swamp",
          items: [
            { id: "pit", name: "Da Black Pit", source: "Spell · casting value 5 · unlimited", timing: "Your hero phase", effect: "Pick a visible enemy unit within 18\" of the caster and roll a dice for each model in it. Each 6 inflicts 1 mortal damage." },
            { id: "mist", name: "Choking Mist", source: "Spell · casting value 7", timing: "Your hero phase", effect: "Pick a visible enemy unit within 12\" of the caster. Subtract 1 from the Attacks of its weapons until the start of your next turn." },
            { id: "kunnin", name: "Mork's Kunnin'", source: "Spell · casting value 6", timing: "Your hero phase", effect: "Pick a visible friendly KRULEBOYZ unit wholly within 12\" of the caster. Add 1 to its save rolls until the start of your next turn." }
          ]
        },
        manifestations
      ]
    },

    // Armies of Renown. kind: "passive", "turn", "battle" or "other".
    armies: [
      {
        id: "big-waaagh",
        name: "Big Waaagh!",
        short: "Big Waaagh!",
        requirement: "Any IRONJAWZ and KRULEBOYZ units, with as many regiments led by an IRONJAWZ HERO as by a KRULEBOYZ HERO. Each regiment is all IRONJAWZ or all KRULEBOYZ. Kragnos counts as a HERO of whichever faction is in his regiment. No Regiments of Renown or faction terrain.",
        abilities: [
          { id: "bosses", name: "Notorious Bosses", kind: "battle", extraPicks: { count: 2, types: ["Heroic trait"] }, timing: "Deployment phase", effect: "Pick up to 1 IRONJAWZ HERO and up to 1 KRULEBOYZ HERO that aren't UNIQUE and have no heroic trait. Give each a different one of the heroic traits below: tick them under Your army.", updates: [{ page: 66, faq: true }] },
          { id: "power", name: "The Power of the Waaagh!", kind: "turn", timing: "Your hero phase", effect: "Pick up to 1 friendly IRONJAWZ unit and up to 1 friendly KRULEBOYZ unit. They have POWER OF THE WAAAGH! for the rest of the battle round." },
          { id: "possessed", name: "Possessed by the Power of the Waaagh!", kind: "passive", timing: "Passive", effect: "While a friendly unit has POWER OF THE WAAAGH!: IRONJAWZ units add 1 to run and charge rolls, and KRULEBOYZ units' attacks score critical hits on unmodified hit rolls of 5+." },
          { id: "rally", name: "Rally the Warclans", kind: "turn", timing: "Your movement phase", effect: "If your general is on the battlefield, pick a destroyed friendly unit that started with 3 or more models. Set up a replacement with half its models (rounding up) wholly within 12\" of your general and more than 9\" from all enemy units." },
          { id: "headz", name: "Two Headz as One", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly INFANTRY unit wholly within 12\" of the caster. Until the start of your next turn, an IRONJAWZ unit adds 3 to its control score while wholly within 12\" of any friendly KRULEBOYZ units, and a KRULEBOYZ unit adds 2\" to its Move while wholly within 12\" of any friendly IRONJAWZ units.", updates: [{ page: 65 }] },
          { id: "beats", name: "Unstoppable Waaagh!-beats", kind: "other", source: "Prayer, chanting value 4", timing: "Your hero phase", effect: "Pick a visible friendly non-HERO INFANTRY unit in combat and wholly within 12\" of the chanter, or 2 on a chanting roll of 10+. It can use 2 FIGHT abilities this turn, but has STRIKE-LAST after the first." },
          armyFoot,
          { id: "names", name: "Takin' Names", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "If this HERO destroys an enemy HERO, they have POWER OF THE WAAAGH! for the rest of the battle." },
          { id: "sneak", name: "A Proper Sneak", kind: "battle", optional: true, source: "Heroic trait", timing: "Your hero phase", effect: "BRUTAL KUNNIN': only one of these per turn, and this HERO needs POWER OF THE WAAAGH!. For the rest of the battle round, friendly units have WARD (5+) while they are wholly within 12\" of this HERO." },
          { id: "onetwo", name: "Da Old One-two", kind: "battle", optional: true, source: "Heroic trait", timing: "Your hero phase", effect: "BRUTAL KUNNIN': only one of these per turn, and this HERO needs POWER OF THE WAAAGH!. For the rest of the battle round, friendly units' melee weapons have Crit (2 Hits) while they are wholly within 12\" of this HERO." },
          { id: "krumpin", name: "Get Krumpin'!", kind: "battle", optional: true, source: "Heroic trait", timing: "Your hero phase", effect: "BRUTAL KUNNIN': only one of these per turn, and this HERO needs POWER OF THE WAAAGH!. For the rest of the battle round, add 1 to wound rolls for combat attacks by friendly units while they are wholly within 12\" of this HERO." },
          { id: "slab", name: "Da Sneaky Stab-slab", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Each unmodified save roll of 6 for a combat attack that targets the bearer inflicts 1 mortal damage on the attacking unit after its FIGHT ability." }
        ]
      },
      {
        id: "ironmongerz",
        name: "Zoggrok's Ironmongerz",
        short: "Ironmongerz",
        requirement: "Zoggrok Anvilsmasha is your general. IRONJAWZ INFANTRY units only. No Regiments of Renown.",
        abilities: [
          { id: "vandals", name: "Legendary Vandals", kind: "passive", timing: "Passive", effect: "Friendly units' melee weapons have Anti-FACTION TERRAIN (+1 Rend) and Anti-WAR MACHINE (+1 Rend)." },
          { id: "breach", name: "Into da Breach!", kind: "turn", timing: "End of any turn", effect: "Pick a friendly unit more than 9\" from all enemy units that had any damage points allocated to it this turn. It can move D6\", but not through enemy combat ranges or into combat." },
          { id: "scrums", name: "Ironclad Scrums", kind: "passive", timing: "Passive", effect: "Friendly Ardboyz units with 3 or more models have WARD (5+) while they are wholly within 12\" of a different friendly Ardboyz unit with 3 or more models." },
          { id: "scrap", name: "Shield of Scrap and Muscle", kind: "passive", timing: "Passive", effect: "While Zoggrok is within the combat range of a friendly Ardboyz unit, he has WARD (4+). For each successful ward roll, allocate 1 damage point, with no ward rolls, to a friendly Ardboyz unit within his combat range." },
          { id: "hammer", name: "The Green God's Hammer", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly INFANTRY unit wholly within 12\" of the caster. Until the start of your next turn, it rolls 1 extra dice when charging, to a maximum of 3." },
          { id: "getem-gork", name: "Get 'Em, Gork!", kind: "other", source: "Prayer, chanting value 5, unlimited", timing: "Your hero phase", effect: "Pick a visible terrain feature wholly within 12\" of the chanter, or 18\" on a chanting roll of 10+. It is trampled by Gork for the rest of the battle. Roll a D3 each time an enemy unit ends a move within 6\" of it: on a 2+, inflict that much mortal damage on that unit.", updates: [{ page: 65 }, { page: 66, faq: true }] },
          { id: "i-roara", name: "Summon Gork-Roara", kind: "other", source: "Manifestation lore, casting value 5", timing: "Your hero phase", effect: ROARA },
          { id: "oi", name: "Oi! Back to It!", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "When a friendly Ardboyz or Brutes unit wholly within 12\" of this HERO uses Rally, make 3 extra rally rolls." },
          { id: "wollopa", name: "Da Great Wollopa", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "An enemy unit damaged by the bearer's attacks is krump'd until the start of your next turn: subtract 1 from its save rolls and ignore positive modifiers to them." }
        ]
      },
      {
        id: "krazogg",
        name: "Krazogg's Grunta Stampede",
        short: "Grunta Stampede",
        requirement: "Maw-grunta Gougers, Gore-gruntas, Maw-gruntas with Hakkin' Krew and Tuskbosses on Maw-gruntas only. No Regiments of Renown.",
        widget: "momentum",
        abilities: [
          { id: "furious", name: "Fast and Furious", kind: "battle", timing: "Deployment phase", effect: "Pick a friendly non-HERO unit. It can immediately make a Normal Move as if it were your movement phase." },
          { id: "hogflesh", name: "Wall of Hogflesh", kind: "battle", timing: "Deployment phase", effect: "Pick a friendly HERO. For the rest of the battle, subtract 1 from hit rolls for shooting attacks that target them while they are wholly within 6\" of a friendly non-HERO unit." },
          { id: "drive", name: "Incessant Drive", kind: "other", round: 1, timing: "End of the first battle round", effect: "Add 1 to the momentum scores of friendly MAW-GRUNTA units." },
          { id: "momentum", name: "Monstrous Momentum", kind: "passive", timing: "Passive", effect: "Add the battle round number to the Move of friendly units." },
          { id: "hoof", name: "Eatin' on da Hoof", kind: "turn", timing: "Any charge phase", effect: "RAMPAGE. Pick a friendly MONSTER that hasn't used a RAMPAGE ability this turn and a visible enemy unit in combat with it. Roll a dice and add its momentum score. If the total is higher than the enemy unit's Health, slay 1 model in it." },
          { id: "g-waaagh", name: "Grunta Waaagh!", kind: "battle", timing: "Your charge phase", effect: "Pick a friendly HERO. For the rest of the turn, friendly units wholly within 18\" of them can re-roll charge rolls, add 1 to the Attacks of their Maw-grunta's Trotters, and roll a D6 instead of a D3 for the mortal damage of Gore-grunta Charge." },
          { id: "hunta", name: "Trophy Hunta", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "This HERO's Pig-hakka has Anti-MONSTER (+1 Rend) and Anti-WAR MACHINE (+1 Rend)." },
          { id: "boom", name: "Da Boom Skull", kind: "other", optional: true, source: "Artefact", timing: "Reaction: you declared a command for a friendly unit wholly within 18\" of the bearer", effect: "Pick an enemy unit in combat with that unit and roll a D3. On a 2+, inflict that much mortal damage on it." }
        ]
      },
      {
        id: "murkvast",
        name: "Murkvast Menagerie",
        short: "Menagerie",
        requirement: "Swampboss Skumdrekk is your general. Snatchabosses on Sludgeraker Beast, Killabosses on Corpse-rippa Vulcha, Breaka-bosses on Mirebrute Troggoth and Marshcrawla Sloggoths. For each KRULEBOYZ HERO MONSTER, up to 1 Swampcalla Shaman with Pot-grot and 1 non-HERO KRULEBOYZ INFANTRY unit. No Regiments of Renown or faction terrain.",
        abilities: [
          { id: "swarm", name: "Crawly Swarm", kind: "passive", timing: "Passive", effect: "Subtract 1 from hit rolls for combat attacks that target friendly units while they are wholly within 12\" of a friendly MONSTER that hasn't charged this turn." },
          { id: "after", name: "After It, Ladz!", kind: "turn", timing: "Your movement phase", effect: "Pick a friendly MONSTER that wasn't set up this turn. It can move up to 3\", and can move into combat. If it started the move in combat, it must end it in combat." },
          { id: "grisly", name: "Propa Grisly", kind: "turn", timing: "Any combat phase", effect: "RAMPAGE. Pick a friendly MONSTER that hasn't used a RAMPAGE ability this turn and an enemy unit in combat with it. Roll dice equal to the MONSTER's Health. Each 6+ inflicts 1 mortal damage." },
          { id: "morkish", name: "Morkish Mist", kind: "other", source: "Spell, casting value 7, unlimited", timing: "Your hero phase", effect: "Pick a visible friendly INFANTRY unit wholly within 12\" of the caster. It has WARD (5+) until the start of your next turn." },
          armyFoot,
          { id: "diet", name: "Grim Diet", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "This HERO has WARD (5+)." },
          { id: "larvae", name: "Skinwriggla Larvae", kind: "battle", optional: true, source: "Artefact", timing: "Your hero phase", effect: "Pick an objective within 6\" of the bearer. For the rest of the battle, enemy units contesting it subtract 3 from their control scores and ignore positive modifiers to them." }
        ]
      }
    ],

    // Spearheads. Spearhead battles last 4 battle rounds. `once` and
    // `perTurn` list the battle traits every player of that Spearhead has.
    spearheads: {
      bigmob: {
        name: "Ironjawz Bigmob",
        reserve: { from: 3, waiting: "Your Brutes start off the battlefield. They can arrive from battle round 3.", ready: "Your Brutes can arrive now.", arrived: "Your Brutes have arrived." },
        once: [
          { id: "erewego", name: "'Ere We Go!", source: "Battle trait", timing: "Your movement phase, from battle round 3", effect: "Set up your Brutes anywhere on the battlefield more than 6\" from all enemy units. Everything else, Brute Ragerz included, is set up in the deployment phase.", updates: [{ page: 66, faq: true }] }
        ],
        perTurn: [
          { id: "bm-destroyers", name: "Mighty Destroyers", source: "Battle trait", timing: "Any hero phase", effect: "Pick a friendly unit that wasn't set up this turn. It can move up to 3\", and can move into combat. If it started the move in combat, it must end it in combat." }
        ],
        regiment: [
          { id: "disaster", kind: "passive", name: "Natural Disaster", source: "Regiment ability", timing: "Passive", effect: "If you make an unmodified charge roll of 8+ for a friendly unit, add 1 to the Attacks of its melee weapons for the rest of the turn." },
          { id: "ruckus", kind: "battle", name: "A Proper Ruckus", source: "Regiment ability", timing: "Reaction: you declared Mighty Destroyers", effect: "All friendly units on the battlefield that weren't set up this turn are its targets instead." }
        ],
        enhancements: [
          { id: "bm-whetstone", kind: "passive", name: "Amberbone Whetstone", source: "Enhancement", timing: "Passive", effect: "Your general's melee weapons have Rend 2." },
          { id: "bm-armour", kind: "passive", name: "Armour of Gork", source: "Enhancement", timing: "Passive", effect: "Your general has WARD (6+)." },
          { id: "bm-skulls", kind: "passive", name: "Trophy Skulls", source: "Enhancement", timing: "Passive", effect: "Your general's Control characteristic is 5." },
          { id: "bm-bossy", kind: "passive", name: "Mega Bossy", source: "Enhancement", timing: "Passive", effect: "If your general charged this turn, add 1 to charge rolls for friendly units for the rest of the turn while they are wholly within 12\" of your general." }
        ]
      },
      swampskulka: {
        name: "Swampskulka Gang",
        once: [
          { id: "k-waaagh", name: "Kruleboyz Waaagh!", source: "Battle trait", timing: "Any combat phase", effect: "Pick another friendly unit wholly within 12\" of your general. It and your general have STRIKE-FIRST this phase." }
        ],
        perTurn: [],
        regiment: [
          { id: "mud", kind: "battle", name: "Covered in Mud", source: "Regiment ability", timing: "Start of the first battle round", effect: "Pick a friendly unit. For the rest of the battle, it isn't visible to enemy models more than 12\" away from it.", updates: [{ page: 17 }] },
          { id: "sg-racket", kind: "passive", name: "Noisy Racket", source: "Regiment ability", timing: "Passive, first battle round only", effect: "Subtract 1 from wound rolls for enemy units' attacks in the first battle round." }
        ],
        enhancements: [
          { id: "sg-egomaniak", kind: "passive", name: "Egomaniak", source: "Enhancement", timing: "Passive", effect: "While any other friendly units are within your general's combat range, roll a dice before you allocate a damage point to your general. On a 4+, you must allocate it to one of those units instead." },
          { id: "plan", kind: "turn", name: "Kunnin' Plan", source: "Enhancement", timing: "Your hero phase", effect: "Pick a friendly unit wholly within 12\" of your general. If it uses a RETREAT ability this turn, it suffers no mortal damage and can still SHOOT and/or CHARGE later in the turn." },
          { id: "sg-pebble", kind: "battle", name: "Mork's Eye Pebble", source: "Enhancement", timing: "Enemy movement phase", effect: "In the next shooting phase, friendly units have WARD (5+) while they are wholly within 12\" of your general." },
          { id: "sg-ash", kind: "battle", name: "Eye-biter Ash", source: "Enhancement", timing: "Any combat phase", effect: "Pick an enemy unit in combat with your general and roll a dice. Subtract 1 from hit rolls for its attacks: for the rest of the phase on a 1–4, or for the rest of the battle on a 5+." }
        ]
      }
    }
  };
})();
