// Rules data for this faction. Everything here is made up: replace it all.
// Paraphrase the rules, never copy the battletome wording.
window.FACTION_DATA = {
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
    { id: "trait", name: "Example Battle Trait", source: "Battle trait", timing: "Any combat phase", always: true, effect: "What it does." },
    { id: "scout", name: "Example Scouts", source: "Battle formation", timing: "Deployment phase", effect: "What it does." },
    { id: "relic", name: "Example Relic", source: "Artefact", timing: "Your hero phase", effect: "What it does." }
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
  }
};
