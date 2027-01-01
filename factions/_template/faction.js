// Signature mechanic for this faction. Only rules the core doesn't know.
// The core already does: tabs, saving, undo, New battle, deployment, Armies
// of Renown, once-per-battle tracking, timing colours and the footer.
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, check, card, seg } = T;

  // ---------- Battletome ----------

  const onceItems = (c) => DATA.oncePerBattle.filter((a) => a.always || c.opb.enabled[a.id]).concat(T.pickedRules(DATA.options, "battle", c));
  const perTurnItems = (c) => DATA.perTurn.concat(T.formationTurn(DATA.formations, c), T.pickedRules(DATA.options, "turn", c));

  const ticked = (c) => DATA.oncePerBattle.filter((a) => !a.always && c.opb.enabled[a.id]);

  const renderArmy = (c) =>
    fold("army", "Your army", !!c.deploy,
      T.armyPicks(DATA, c, T.pickSection("Units", ticked(c).map((a) => a.name).join(", "),
        `<div class="checks">${DATA.oncePerBattle.filter((a) => !a.always).map((a) => check("once-enable", a.id, c.opb.enabled[a.id], a.name, a.source)).join("")}</div>`)));

  const battletome = {
    id: "battletome",
    slot: "bt", // where this mode is saved. Never change it after release.
    picks: DATA, // battle formations and options, for the season dropdown
    name: "Battletome",
    // State for a new battle. `prev` is the last battle: keep army choices.
    fresh: (prev) => ({ deploy: true, turn: 1, points: 0, formation: (prev && prev.formation) || "", perTurn: {}, opb: T.freshOnce(prev) }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    // Returns HTML. Wrap any text from data.js in esc().
    render(c) {
      const once = onceItems(c);
      if (c.deploy) return T.deployPanel(once, c, battletome, "Tick what's in your army below.") + renderArmy(c) + T.loresPanel(DATA.lores);
      const r = DATA.resource;
      return `<section class="feature">
          <h2>${esc(r.name)}: ${c.points}</h2>
          <p class="hint">${esc(r.hint)}</p>
          <div class="segs">
            <button data-action="points" data-value="-1" ${c.points ? "" : "disabled"} aria-label="Remove one">−1</button>
            <button data-action="points" data-value="1" aria-label="Add one">+1</button>
          </div>
        </section>
        <section class="panel turn">
          <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)}</h2>
          ${T.pips(c.turn, T.TURNS, true)}
          ${T.onceReminder(once, c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          <div class="options">${r.levels.map((l) => card({ name: `${l.at}+`, effect: l.effect }, { cls: c.points >= l.at ? "selected" : "dim" })).join("")}</div>
          <button class="primary" data-action="end-turn" ${c.turn >= T.TURNS ? "disabled" : ""}>Next turn</button>
        </section>
        ${T.oncePanel(once, c, battletome)}${renderArmy(c)}${T.loresPanel(DATA.lores)}`;
    },
    // One function per data-action. Change `c` directly: the core then saves,
    // adds an undo step and redraws. Return "top" to scroll up.
    actions: {
      points(c, el) {
        c.points = Math.max(0, c.points + Number(el.dataset.value));
      },
      "end-turn"(c) {
        c.turn = Math.min(T.TURNS, c.turn + 1);
        c.perTurn = {};
        return "top";
      }
    }
  };

  // ---------- Spearhead ----------

  const spearhead = {
    id: "spearhead",
    slot: "sp",
    name: DATA.spearhead.name,
    group: "Spearhead",
    fresh: (prev) => ({ deploy: true, round: 1, opb: T.freshOnce(prev) }),
    turnLabel: (c) => (c.deploy ? "Deployment" : `Round ${c.round}`),
    render(c) {
      const S = DATA.spearhead;
      if (c.deploy) return T.deployPanel(S.oncePerBattle, c, spearhead, "Set up your Spearhead.");
      return `<section class="feature">
          <h2>${esc(S.name)}</h2>
          <div class="segs wrap">${S.rounds.map((_, i) => seg("round", i + 1, `Round ${i + 1}`, c.round === i + 1)).join("")}</div>
          <p>${esc(S.rounds[c.round - 1])}</p>
        </section>${T.oncePanel(S.oncePerBattle, c, spearhead)}`;
    },
    actions: {
      round(c, el) {
        c.round = Number(el.dataset.value);
      }
    }
  };

  T.start({
    faction: "Example Faction", // used in the trademark line
    key: "example-tracker-v1", // must be unique: every tracker shares one browser store
    undoKey: "example-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates, // the Rules Updates the `updates` notes were checked against
    armyNote: "This Army of Renown replaces the usual battle traits, so there are no Example Points.",
    // The second Spearhead comes from data.js through the core.
    modes: [battletome, spearhead, T.spearheadMode(DATA.secondSpearhead, { id: "second", slot: "s2" })]
  });
})();
