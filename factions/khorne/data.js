// Rules data for Blades of Khorne, Age of Sigmar 4th edition.
// Effects are paraphrased summaries. Always check your battletome, warscrolls
// and the latest errata/battle profiles for the exact wording.
window.FACTION_DATA = {
  // Rules Updates document the `updates` notes below were checked against.
  rulesUpdates: "November 2026",

  sources: [
    { name: "Battletome: Blades of Khorne (2025)", covers: "Battle traits, the Blood Tithe, battle formations, and the Gorechosen Champions and Baleful Lords Armies of Renown", where: "Printed book", for: ["battletome", "gorechosen", "baleful"] },
    { name: "Scourge of Ghyran: Blades of Khorne", covers: "Tournament of Skulls and The Goretide battle formations", where: "Printed book", for: ["battletome"] },
    { name: "General's Handbook 2026-27", covers: "Magma-Tunnel Map (Sparks of Aqshy)", where: "Printed book", for: ["battletome"] },
    { name: "Spearhead: Bloodbound Gore Pilgrims", covers: "Gore Pilgrims Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["gore-pilgrims"] },
    { name: "Spearhead: Fangs of the Blood God", covers: "Fangs of the Blood God Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["fangs"] }
  ],

  // The Blood Tithe battle traits.
  traits: {
    // Blood for the Blood God (passive).
    earn: { name: "Blood for the Blood God", hint: "Gain 1 blood tithe point each time a unit is destroyed, yours or the enemy's. Spend them with Skulls for the Skull Throne to unlock Blood Tithe abilities for the rest of the battle. An unlocked ability costs nothing more to use." },
    // Skulls for the Skull Throne: once per turn (army), start of any turn.
    skulls: { id: "skulls", name: "Skulls for the Skull Throne", source: "Battle trait", timing: "Start of any turn", effect: "Pick a Blood Tithe ability you haven't unlocked whose arrow leads from one you have, and spend its cost in blood tithe points. It is unlocked for the rest of the battle.", updates: [{ page: 35 }] },
    // Blood-drenched: once per turn, reaction to Skulls for the Skull Throne.
    drenched: {
      id: "drenched",
      name: "Blood-drenched",
      source: "Battle trait",
      timing: "Reaction: you used Skulls for the Skull Throne",
      effect: "If you unlocked a Blood Tithe ability this turn, pick a friendly BLADES OF KHORNE unit. For the rest of the battle, ignore positive modifiers to its save rolls (Wild-eyed Brutality), and its Blood-hungry weapons gain Crit (Mortal) if it is BLOODBOUND, +1 Rend (Companion weapons too) if it is a non-MONSTER DAEMON, or +1 Damage if it is a MONSTER.",
      updates: [{ page: 35 }, { page: 37, faq: true }]
    }
  },

  // Blood Tithe abilities. `requires`: unlock any one of these first.
  // kind: "turn" (once per turn) or "passive".
  tithe: [
    { id: "murderlust", cost: 0, kind: "turn", name: "Murderlust", timing: "Reaction: you declared a CHARGE ability", effect: "Already unlocked. Roll a dice and swap it for one of the charge roll dice. If you do, the charging unit suffers D3 mortal damage once the charge is resolved." },
    { id: "scorn", cost: 1, kind: "turn", name: "Divine Scorn", timing: "Start of any turn", effect: "Pick up to 3 enemy WIZARDS or PRIESTS within 6\" of friendly BLADES OF KHORNE units and roll a dice for each. On a 3+, its power level goes down by 1 (to a minimum of 0) until the start of the next turn." },
    { id: "pacifist", cost: 1, kind: "turn", name: "Punish the Pacifist", timing: "Your combat phase", effect: "Every unit (yours and theirs) and every enemy MANIFESTATION not in combat is a target. Roll a dice: on a 1–2, inflict 1 mortal damage on each target; on a 3+, only on the enemy targets.", updates: [{ page: 35 }] },
    { id: "mystic", cost: 2, kind: "turn", name: "Murder the Mystic", timing: "Your hero phase", requires: ["scorn"], effect: "Pick up to 4 enemy MANIFESTATIONS and make a 2D6 banishment roll for each. If it meets the banishment value, inflict D3 mortal damage on each enemy unit within 3\" of it, then banish it.", updates: [{ page: 35 }] },
    { id: "glorious", cost: 2, kind: "passive", name: "Glorious Combat or Naught", timing: "Passive", requires: ["scorn", "pacifist"], effect: "Subtract 1 from hit rolls for shooting attacks that target friendly BLADES OF KHORNE units." },
    { id: "revel", cost: 3, kind: "passive", name: "Revel in Battle", timing: "Passive", requires: ["pacifist"], effect: "When an enemy unit that charged this turn makes combat attacks against a friendly BLADES OF KHORNE unit, its weapon abilities have no effect, except Companion." },
    { id: "triumphant", cost: 4, kind: "passive", name: "Slaughter Triumphant", timing: "Passive", requires: ["mystic", "glorious"], effect: "Add 1 to the Attacks of weapons used by friendly BLADES OF KHORNE units that charged this turn." },
    { id: "cleave", cost: 4, kind: "passive", name: "Cleave Wide the Grin of Khorne", timing: "Passive", requires: ["revel", "glorious"], effect: "Add 1 to hit rolls for combat attacks made by friendly BLADES OF KHORNE units." }
  ],

  // Battle formations. `perTurn` ones join the once-per-turn list.
  formations: [
    { id: "legion", name: "Khornate Legion", perTurn: true, ability: { id: "f-butchers", name: "Butchers of Nations", source: "Khornate Legion", timing: "Reaction: you declared a FIGHT ability for a BLADES OF KHORNE DAEMON unit", effect: "Pick a friendly BLOODBOUND unit wholly within 12\" of it that hasn't fought this turn. It can fight straight after that unit." } },
    { id: "warhorde", name: "Bloodbound Warhorde", ability: { id: "f-tireless", name: "Tireless Conquerors", source: "Bloodbound Warhorde", timing: "Passive", effect: "Add 1 to hit rolls for combat attacks by friendly BLOODBOUND units that target an enemy unit contesting an objective you don't control." } },
    { id: "stampede", name: "Brass Stampede", ability: { id: "f-carnage", name: "Drawn to Carnage", source: "Brass Stampede", timing: "Passive", effect: "Add X to charge rolls for friendly BLADES OF KHORNE units, where X is the number of friendly BLADES OF KHORNE CAVALRY or MONSTER units wholly within 12\" of them that have already charged this phase." } },
    { id: "murderhost", name: "Murderhost", ability: { id: "f-eager", name: "Eager Killers", source: "Murderhost", timing: "End of your turn", effect: "Each friendly BLADES OF KHORNE DAEMON unit that fought this turn and is not in combat can move D6\", but can't end in combat." } },
    { id: "tournament", name: "Tournament of Skulls", perTurn: true, ability: { id: "f-competitors", name: "Bloody Competitors", source: "Tournament of Skulls", timing: "Your hero phase", effect: "Pick a friendly non-HERO BLOODBOUND unit and a friendly non-HERO BLADES OF KHORNE DAEMON unit. Until the start of your next turn, add 1 to wound rolls for their combat attacks while they are wholly within 12\" of each other." } },
    { id: "goretide", name: "The Goretide", perTurn: true, ability: { id: "f-tide", name: "Tide of Savagery", source: "The Goretide", timing: "Your movement phase", effect: "Pick a friendly BLOODBOUND HERO and up to 2 other friendly BLOODBOUND units wholly within 12\" of it. Add 2\" to their Move this turn." } }
  ],

  // `always: true` is on for every army. The rest are ticked under Your army.
  oncePerBattle: [
    { id: "magmamap", name: "Magma-Tunnel Map", source: "Artefact (Sparks of Aqshy)", page: "General's Handbook 2026-27", timing: "Your movement phase", effect: "The bearer, near a Place of Power, can move a nearby friendly unit that is not in combat to another Place of Power, away from enemy units." }
  ],

  // Armies of Renown. kind: "passive", "turn", "battle" or "other".
  armies: [
    {
      id: "gorechosen",
      name: "Gorechosen Champions",
      short: "Gorechosen",
      requirement: "Up to 1 Mighty Lord of Khorne (your general if taken), plus any Slaughterpriests, Bloodsecrators, Bloodstokers, Realmgore Ritualists, Skullgrinders and Deathbringers. Bloodbound Warmongers can join regiments led by a GORECHOSEN CHAMPIONS unit. No Regiments of Renown.",
      abilities: [
        { id: "trophies", name: "Murder-Won Trophies", kind: "battle", timing: "Deployment phase", effect: "Give a friendly GORECHOSEN CHAMPIONS HERO 1 artefact of power from this Army of Renown." },
        { id: "lashmaster", name: "Brutal Lashmaster", kind: "passive", timing: "Passive", effect: "When a friendly Bloodstoker uses Whipped to Fury, it can pick another friendly GORECHOSEN CHAMPIONS HERO in its combat range instead of a non-HERO BLOODBOUND unit." },
        { id: "slayers", name: "Legendary Slayers", kind: "passive", timing: "Passive", effect: "Blood-hungry weapons used by friendly GORECHOSEN CHAMPIONS units have Crit (Mortal)." },
        { id: "eye", name: "The Red God's Eye", kind: "passive", timing: "Passive", effect: "Friendly GORECHOSEN CHAMPIONS units have Ward (6+).", updates: [{ page: 36 }] },
        { id: "hate", name: "Hate-fuelled Killers", kind: "passive", timing: "Passive", effect: "The first time each friendly GORECHOSEN CHAMPIONS unit would be destroyed, roll a dice. On a 5+, it isn't destroyed and any remaining damage points have no effect. Then Heal (1) it.", updates: [{ page: 36 }] },
        { id: "wrath-axe", name: "Summon Wrath-Axe", kind: "other", source: "Manifestation lore", timing: "Your hero phase", effect: "Chanting value 4. If you have no Wrath-axe on the battlefield, a friendly BLADES OF KHORNE PRIEST chants: set up a Wrath-axe wholly within 12\" of it, visible to it and more than 9\" from all enemy units." },
        { id: "brass", name: "Skin of Brass", kind: "other", source: "Prayer", timing: "Your hero phase", effect: "Chanting value 4. Pick a visible friendly unit wholly within 12\" of the chanter. Until the start of your next turn, subtract 1 from the Rend of attacks that target it. On 8+, pick a second unit." },
        { id: "cowed", name: "Cowed and Broken", kind: "other", source: "Prayer", timing: "Your hero phase", effect: "Chanting value 4. Pick a visible enemy unit within 12\" of the chanter that is in combat with a friendly unit. Roll 8 dice (add 1 to each on 8+): 1 mortal damage for each 4+." },
        { id: "eruption", name: "Eruption of Apoplexy", kind: "other", source: "Prayer", timing: "Your hero phase", effect: "Chanting value 4. Pick a visible enemy unit within 12\" of the chanter that is in combat with a friendly unit. Inflict D6 mortal damage on it. If that destroys it, inflict D3 mortal damage (D6 on 8+) on every unit, yours and theirs, within 6\" of its last model." },
        { id: "crowned", name: "Crowned in Butchery", kind: "passive", optional: true, source: "Heroic trait", timing: "Passive", effect: "Add 20 to this HERO's control score while it is in combat." },
        { id: "icon", name: "Warmonger's Icon", kind: "battle", optional: true, source: "Artefact", timing: "Any combat phase", effect: "Pick the bearer and up to D3 friendly GORECHOSEN CHAMPIONS units in its combat range. They have Strike-first for the rest of the turn." },
        { id: "scarring", name: "The Scarring Blade", kind: "other", optional: true, source: "Artefact", timing: "Any combat phase", effect: "Allocate D3 damage points to the bearer (no ward rolls). For the rest of the turn, add that many to the Attacks of melee weapons used by friendly GORECHOSEN CHAMPIONS units. For the rest of the battle, the bearer can't use Hate-fuelled Killers and can't be healed.", updates: [{ page: 36 }] },
        { id: "bloodmist", name: "Bloodmist Skull", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "The bearer has Ward (3+) against damage from shooting attacks." }
      ]
    },
    {
      id: "baleful",
      name: "The Baleful Lords",
      short: "Baleful Lords",
      requirement: "Any BLADES OF KHORNE MONSTER HERO DAEMON units. No Regiments of Renown.",
      widget: "destroyed",
      abilities: [
        { id: "butchery", name: "Born of Butchery", kind: "turn", timing: "Your movement phase", effect: "Pick a destroyed friendly non-UNIQUE BALEFUL LORDS unit. Roll dice equal to the battle round number plus the number of units (yours and theirs) destroyed this battle. If 8 or more of them roll 3+, set up an identical replacement wholly within 7\" of the battlefield edge and more than 9\" from all enemy units.", updates: [{ page: 36 }] },
        { id: "bellow", name: "Bellow of Hatred", kind: "turn", timing: "Any combat phase", effect: "RAMPAGE. Pick a friendly BALEFUL LORDS unit that hasn't used a RAMPAGE ability this turn. For the rest of the turn, enemy units in combat with it can't use commands, and it can't use RAMPAGE abilities." },
        { id: "mage-eaters", name: "Mage-Eaters", kind: "turn", timing: "Reaction: opponent declared a SPELL ability", effect: "Used by a friendly BALEFUL LORDS unit targeted by that spell. Roll a dice: on a 3+ the spell is unbound, and on a 5+ the caster also suffers D3 mortal damage.", updates: [{ page: 36 }] },
        { id: "first", name: "First in His Sight", kind: "turn", timing: "End of enemy turn", effect: "Heal (D3) each friendly BALEFUL LORDS HERO that is in combat." },
        { id: "drawn", name: "Drawn by Blood", kind: "turn", timing: "End of your turn", effect: "RAMPAGE. Pick a friendly BALEFUL LORDS unit that hasn't used a RAMPAGE ability this turn. It can move D6\", ending in combat only with units it was already in combat with. If it destroyed any enemy units this turn, it can move 2D6\" instead and end in combat with any units that were allocated damage this turn.", updates: [{ page: 36 }] },
        { id: "mercy", name: "The Price of Mercy", kind: "turn", timing: "End of your turn", effect: "You must use this. Roll a D3 for each friendly BALEFUL LORDS unit that didn't charge or fight this turn: on a 2+, it suffers 1 mortal damage." },
        { id: "sunder", name: "Sunder the Sorcerous", kind: "turn", timing: "End of any turn", effect: "Roll 2D6 for each enemy MANIFESTATION within 3\" of a friendly BALEFUL LORDS unit. If it meets the banishment value, banish it and inflict D3 mortal damage on the unit that summoned it." },
        { id: "battlelust", name: "Unrivalled Battlelust", kind: "battle", optional: true, source: "Heroic trait", timing: "Any combat phase", effect: "For the rest of the turn, add 1 to the Attacks of friendly BALEFUL LORDS units wholly within 12\" of this HERO." },
        { id: "crown", name: "Crown of the Slaughterborn", kind: "passive", optional: true, source: "Artefact", timing: "Passive", effect: "Enemy units within 12\" of the bearer can't be healed or have slain models returned." }
      ]
    }
  ],

  // Spearheads. Spearhead battles last 4 battle rounds.
  spearheads: {
    "gore-pilgrims": {
      name: "Bloodbound Gore Pilgrims",
      tithe: {
        hint: "Gain 1 blood tithe point each time a unit is destroyed, yours or the enemy's. Favoured of Khorne and the Slaughterpriest's Blood Sacrifice can also earn points."
      },
      // Spend blood tithe points. Once per turn each.
      spend: [
        { id: "sp-murderlust", cost: 1, name: "Murderlust", source: "Battle trait", timing: "Any hero phase", effect: "Spend 1 blood tithe point and pick up to D3 friendly units. Each can move D6\" (roll for each)." },
        { id: "sp-heads", cost: 3, name: "Heads Must Roll", source: "Battle trait", timing: "Any hero phase", effect: "Spend 3 blood tithe points and pick up to 3 friendly units. Add 1 to the Rend of their melee weapons until the start of your next turn." }
      ],
      perTurn: [],
      regiment: [
        { id: "favoured", kind: "turn", name: "Favoured of Khorne", source: "Regiment ability", timing: "Start of your turn", effect: "Roll a dice. On a 2+, gain 1 blood tithe point." },
        { id: "runes", kind: "passive", name: "Blood-woken Runes", source: "Regiment ability", timing: "Passive", effect: "Friendly units have Ward (5+) if they have used a FIGHT ability in the same phase." }
      ],
      enhancements: [
        { id: "resanguination", kind: "other", name: "Resanguination", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 16\" of your general and make a chanting roll of D6. On a 3+, Heal (D3) it." },
        { id: "headhunter", kind: "other", name: "Headhunter", source: "Enhancement", timing: "Any combat phase", effect: "Pick an enemy HERO in combat with your general. Your general has Strike-first this phase, but must aim all its attacks at that HERO." },
        { id: "plate", kind: "passive", name: "The Crimson Plate", source: "Enhancement", timing: "Passive", effect: "Your general has Ward (5+)." },
        { id: "flames", kind: "other", name: "Unholy Flames", source: "Enhancement", timing: "Your hero phase", effect: "Pick a visible friendly unit wholly within 16\" of your general and make a chanting roll of D6. On a 4+, add 1 to the Rend of its melee weapons until the start of your next turn." }
      ]
    },
    fangs: {
      name: "Fangs of the Blood God",
      roundStart: [
        { id: "quarry", name: "The Quarry", source: "Battle trait", timing: "Start of each battle round", effect: "If no enemy unit is the quarry, pick an enemy unit to be the quarry. It can be one in reserve.", updates: [{ page: 36 }] }
      ],
      perTurn: [
        { id: "sp-drenched", name: "Blood-Drenched", source: "Battle trait", timing: "End of any turn", effect: "Pick a friendly unit that slew any enemy models with a FIGHT ability this turn. Its melee weapons have Crit (Mortal) for the rest of the battle." }
      ],
      regiment: [
        { id: "scent", kind: "passive", name: "The Scent of Blood", source: "Regiment ability", timing: "Passive", effect: "Add 1 to hit and wound rolls for combat attacks that target an enemy unit that was allocated any damage points this turn.", updates: [{ page: 36 }] },
        { id: "savagery", kind: "battle", name: "Savagery Upon Savagery", source: "Regiment ability", timing: "Any combat phase", effect: "Pick a friendly unit in combat. Add 1 to the Attacks of its melee weapons for the rest of the turn, or D3 if it is a HERO.", updates: [{ page: 36 }] }
      ],
      enhancements: [
        { id: "gore", kind: "other", name: "Sustained by Gore", source: "Enhancement", timing: "End of any turn", effect: "Heal (D3) your general.", updates: [{ page: 36 }] },
        { id: "evasive", kind: "passive", name: "Evasive Hunter", source: "Enhancement", timing: "Passive", effect: "Subtract 1 from hit and wound rolls for shooting attacks that target your general." },
        { id: "pounce", kind: "battle", name: "Killing Pounce", source: "Enhancement", timing: "Any charge phase", effect: "For the rest of the turn, roll an extra dice for your general's charge rolls (up to 3 dice). If you do, it must end that charge in combat with the quarry." },
        { id: "bites", kind: "other", name: "Furious Bites", source: "Enhancement", timing: "End of any turn", effect: "If your general is in combat with the quarry, inflict D3 mortal damage on the quarry." }
      ]
    }
  }
};
