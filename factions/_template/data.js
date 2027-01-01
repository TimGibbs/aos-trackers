// Rules data for this faction. Everything here is made up: replace it all.
// Paraphrase the rules, never copy the battletome wording.
window.FACTION_DATA = {
  // Where the latest official version of each rule is published. Only name
  // publications you have checked. `for` lists the mode and army ids each one
  // covers: every mode and Army of Renown needs at least one. `download: true`
  // links to the free downloads on Warhammer Community. The core adds the
  // Rules Updates, Battle Profiles and FAQs line itself.
  // Errata and FAQs: name the Rules Updates document you checked here, then
  // give any rule an `updates` list of { page, faq } for each entry in it
  // that changes that rule (`faq: true` for a FAQ answer). Keep `effect`
  // paraphrasing the latest wording. `page` on the
  // rule says where it is printed. card() and the once-per-battle list show
  // both; a custom panel shows them with T.ruleRef(rule).
  rulesUpdates: "Month Year",

  sources: [
    { name: "Battletome: Example Faction (2026)", covers: "Battle traits, warscrolls and the Example Host Army of Renown", where: "Printed book", for: ["battletome", "example-host"] },
    { name: "Spearhead: Example Spearhead", covers: "Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["spearhead"] },
    { name: "Spearhead: Second Example", covers: "Spearhead rules", where: "Free download from Warhammer Community", download: true, for: ["second"] }
  ],

  // Signature mechanic (example: a resource that unlocks bonuses).
  resource: {
    name: "Example Points",
    hint: "Gain a point each time the example thing happens.",
    levels: [
      { at: 1, effect: "First example bonus." },
      { at: 3, effect: "Second example bonus." },
      { at: 6, effect: "Third example bonus." }
    ]
  },

  // `always: true` is on for every army. The rest are ticked under Your army.
  // The timing text sets the colour and decides what shows at deployment.
  oncePerBattle: [
    { id: "trait", name: "Example Battle Trait", source: "Battle trait", timing: "Any combat phase", always: true, effect: "What it does.", page: "Battletome: Example Faction p. 80", updates: [{ page: 12 }] },
    // `holder: true`: one unit has this rule, so the player can mark that unit
    // dead and silence it.
    { id: "scout", name: "Example Scouts", source: "Example Scouts warscroll", holder: true, timing: "Deployment phase", effect: "What it does." }
  ],

  // Once per turn (army) battle traits.
  perTurn: [
    { id: "rally", name: "Example Rally", source: "Battle trait", timing: "Your hero phase", effect: "What it does." }
  ],

  // Battle formations. The army has one. `perTurn` ones join the once-per-turn
  // list. Give each ability an id starting "f-".
  formations: [
    { id: "wall", name: "Example Wall", ability: { id: "f-wall", name: "Hold Fast", source: "Example Wall", timing: "Passive", effect: "What it does." } },
    { id: "raid", name: "Example Raid", perTurn: true, ability: { id: "f-raid", name: "Quick Raid", source: "Example Raid", timing: "End of your turn", effect: "What it does." } }
  ],

  // Heroic traits, artefacts and other enhancements, ticked under Your army
  // and shown as cards. kind "battle" or "turn" also puts one in the
  // once-per-battle or once-per-turn list. Each belongs to one unit, which can
  // be marked dead: set `holder: false` on a rule that doesn't, or `whenDead`
  // to a short note on one that still works when its holder is dead.
  options: [
    {
      name: "Heroic traits and artefacts",
      hint: "HEROES only.",
      items: [
        { id: "brave", name: "Example Bravery", source: "Heroic trait", timing: "Passive", effect: "What it does." },
        { id: "relic", kind: "battle", name: "Example Relic", source: "Artefact", timing: "Your hero phase", effect: "What it does." },
        // In brackets: the season it is from. It shows once that season is picked.
        { id: "ember", name: "Example Ember", source: "Artefact (Scourge of Aqshy)", timing: "Passive", effect: "What it does." }
      ]
    }
  ],

  // Spell, prayer and manifestation lores, shown for reference.
  lores: [
    {
      name: "Example Lore",
      items: [
        { id: "l-bolt", name: "Example Bolt", source: "Spell · casting value 6", timing: "Your hero phase", effect: "What it does." }
      ]
    }
  ],

  // Armies of Renown need no code. Leave the list empty if there are none.
  // kind: "passive", "turn" (once per turn), "battle" (once per battle) or "other"
  // optional: true for heroic traits and artefacts
  // rounds: [1, 2] if it only applies in some battle rounds
  armies: [
    {
      id: "example-host",
      name: "The Example Host",
      short: "Example Host",
      requirement: "Must include the example hero.",
      abilities: [
        { id: "opening", name: "Opening Move", kind: "passive", rounds: [1], timing: "Battle round 1", effect: "What it does." },
        { id: "strike", name: "Example Strike", kind: "turn", timing: "Any combat phase", effect: "What it does." },
        { id: "ambush", name: "Example Ambush", kind: "battle", timing: "Deployment phase", effect: "What it does." },
        { id: "banner", name: "Example Banner", kind: "battle", optional: true, source: "Artefact", timing: "Your movement phase", effect: "What it does." }
      ]
    }
  ],

  spearhead: {
    name: "Example Spearhead",
    rounds: [
      "Trait for battle round 1.",
      "Trait for battle round 2.",
      "Trait for battle round 3.",
      "Trait for battle round 4."
    ],
    oncePerBattle: [
      { id: "sp-ability", name: "Example Regiment Ability", source: "Regiment ability", timing: "Your charge phase", effect: "What it does." }
    ]
  },

  // A Spearhead that needs no code of its own. `kind` is "battle" (once per
  // battle), "turn" (once per turn) or "passive".
  secondSpearhead: {
    name: "Second Example",
    traits: [
      { id: "s2-trait", kind: "passive", name: "Example Trait", source: "Battle trait", timing: "Passive", effect: "What it does." }
    ],
    regiment: [
      { id: "s2-drill", kind: "turn", name: "Example Drill", source: "Regiment ability", timing: "Any charge phase", effect: "What it does." },
      { id: "s2-ambush", kind: "battle", name: "Example Ambush", source: "Regiment ability", timing: "Deployment phase", effect: "What it does." }
    ],
    enhancements: [
      { id: "s2-blade", kind: "passive", name: "Example Blade", source: "Enhancement", timing: "Passive", effect: "What it does." },
      { id: "s2-horn", kind: "battle", name: "Example Horn", source: "Enhancement", timing: "Your hero phase", effect: "What it does." }
    ]
  }
};
