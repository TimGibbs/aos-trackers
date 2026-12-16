// Sylvaneth: the creeping overgrowth, the once-per-turn battle traits, and
// the chords of the Spitewing Flight and Evergreen Hunt.
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, check, card, seg } = T;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const MAX_TOKENS = 30;
  const MAX_WYLDWOODS = 9;
  const FORMATIONS = T.byId(DATA.formations);
  const W = DATA.warglade;

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

  // −1 / value / +1 counter.
  const counter = (action, value, max, label) => `<div class="counter">
      <button data-action="${action}" data-value="-1" ${value > 0 ? "" : "disabled"} aria-label="Remove one ${label}">−1</button>
      <span class="count-value" aria-live="polite">${value}</span>
      <button data-action="${action}" data-value="1" ${value < max ? "" : "disabled"} aria-label="Add one ${label}">+1</button>
    </div>`;

  // Cumulative tiers such as the Song of the Hunt: reached ones are lit.
  const tierCards = (tiers, have, label) =>
    `<div class="options">${tiers
      .map((t, i) => {
        const next = tiers[i + 1];
        const range = next && next.at - 1 > t.at ? `${t.at}–${next.at - 1}` : next ? `${t.at}` : `${t.at}+`;
        return card({ name: `${range} ${range === "1" ? label.replace(/s$/, "") : label}: ${t.name}`, effect: t.effect }, { cls: have >= t.at ? "selected" : "dim" });
      })
      .join("")}</div>`;

  const roundStartCards = (items, turn) =>
    turn % 2 === 1 && items.length
      ? `<div class="always"><span class="tag">Start of battle round</span>${items.map((x) => card(x, { src: `${x.source} · ${x.timing}` })).join("")}</div>`
      : "";

  const turnNav = (turn, last) => `<div class="turn-nav">
      <button data-action="turn" data-value="-1">${turn === 1 ? "Back to deployment" : "Previous turn"}</button>
      <button class="primary" data-action="turn" data-value="1" ${turn >= last ? "disabled" : ""}>Next turn</button>
    </div>`;

  // Moves the turn on and clears the once-per-turn ticks.
  const stepTurn = (last) => (c, el) => {
    const step = Number(el.dataset.value);
    const turn = clamp(c.turn + step, 0, last);
    c.perTurn = {};
    if (turn === 0) {
      c.deploy = true;
      c.turn = 1;
    } else c.turn = turn;
    return step > 0 ? "top" : undefined;
  };

  // ---------- Battletome ----------

  const O = DATA.overgrowth;
  const tierOf = (tokens) => O.tiers.filter((t) => tokens >= t.at).pop();
  const formation = (c) => FORMATIONS[c.formation] || null;

  const onceItems = (c) => DATA.oncePerBattle.filter((a) => a.always || c.opb.enabled[a.id]);
  const perTurnItems = (c) => {
    const f = formation(c);
    const artefacts = DATA.warglade.items.filter((x) => x.kind === "turn" && c.opb.enabled[x.id]);
    return DATA.perTurn.concat(f && f.perTurn ? [f.ability] : [], artefacts);
  };

  function renderOvergrowth(c) {
    const tier = tierOf(c.tokens);
    const next = O.tiers[O.tiers.indexOf(tier) + 1];
    return `<section class="feature overgrowth">
        <h2>${esc(O.name)}: ${esc(tier.range)}</h2>
        <p class="hint">${esc(O.hint)}</p>
        ${T.ruleRef(O)}
        <div class="counters">
          <div><h3>Overgrown tokens</h3>${counter("tokens", c.tokens, MAX_TOKENS, "overgrown token")}</div>
          <div><h3>Awakened Wyldwoods</h3>${counter("woods", c.woods, MAX_WYLDWOODS, "Awakened Wyldwood")}</div>
        </div>
        <button data-action="new-wood" ${c.woods < MAX_WYLDWOODS ? "" : "disabled"}>Set up a Wyldwood (+1 token)</button>
        <p class="footnote">${next ? `${next.at - c.tokens} more token${next.at - c.tokens === 1 ? "" : "s"} for ${esc(next.range)}.` : "The overgrowth covers the whole battlefield."}</p>
        <div class="tiers">${O.tiers
          .map((t, i) => {
            const n = O.tiers[i + 1];
            return `<span class="tier${t === tier ? " now" : ""}"><b>${esc(t.range)}</b><small>${n ? `${t.at}–${n.at - 1}` : `${t.at}+`} tokens</small></span>`;
          })
          .join("")}</div>
      </section>`;
  }

  function renderArmy(c) {
    const f = formation(c);
    return fold("army", "Your army", !!c.deploy,
      `<h3>Battle formation</h3>
      <div class="segs wrap">${DATA.formations.map((x) => seg("formation", x.id, esc(x.name), c.formation === x.id)).join("")}</div>
      ${f ? card(f.ability, { src: `${f.ability.source} · ${f.ability.timing}` }) : '<p class="hint">Pick your battle formation.</p>'}
      <h3>Once per battle</h3>
      <div class="checks">${DATA.oncePerBattle.filter((a) => !a.always).map((a) => check("once-enable", a.id, c.opb.enabled[a.id], a.name, a.source)).join("")}</div>
      <h3>${esc(W.name)}</h3>
      <p class="hint">${esc(W.hint)}</p>
      <div class="checks">${W.items.map((a) => check("once-enable", a.id, c.opb.enabled[a.id], a.name, a.kind === "turn" ? "Once per turn" : "Passive")).join("")}</div>
      ${W.items.filter((a) => c.opb.enabled[a.id]).map((a) => card(a, { src: `${a.source} · ${a.timing}` })).join("")}`);
  }

  const renderRules = () =>
    fold("rules", "Command abilities", false,
      `<div class="options">${DATA.commands.map((x) => card(x, { src: `${x.source} · ${x.timing}` })).join("")}</div>`);

  const battletome = {
    id: "battletome",
    slot: "bt",
    name: "Battletome",
    fresh: (prev) => ({
      deploy: true,
      turn: 1,
      tokens: 0,
      woods: 0,
      perTurn: {},
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Set up your Awakened Wyldwoods and count their overgrown tokens. Pick your battle formation below.") +
          renderOvergrowth(c) + renderArmy(c) + renderRules();
      }
      const items = perTurnItems(c).map((x) =>
        x.needsRoom && c.woods >= O.maxWyldwoods ? Object.assign({}, x, { effect: `You already have ${c.woods} Awakened Wyldwoods. ${x.effect}` }) : x);
      return `${renderOvergrowth(c)}
        <section class="panel turn">
          <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${T.TURNS})</small></h2>
          ${T.pips(c.turn, T.TURNS, true)}
          ${roundStartCards(c.woods ? DATA.roundStart : [], c.turn)}
          ${T.onceReminder(once, c, battletome)}
          ${T.perTurnList(items, c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${T.oncePanel(once, c, battletome)}${renderArmy(c)}${renderRules()}`;
    },
    actions: {
      tokens(c, el) {
        c.tokens = clamp(c.tokens + Number(el.dataset.value), 0, MAX_TOKENS);
      },
      woods(c, el) {
        c.woods = clamp(c.woods + Number(el.dataset.value), 0, MAX_WYLDWOODS);
      },
      // Budding Forests: a new Awakened Wyldwood gets a friendly overgrown token.
      "new-wood"(c) {
        c.woods = clamp(c.woods + 1, 0, MAX_WYLDWOODS);
        c.tokens = clamp(c.tokens + 1, 0, MAX_TOKENS);
      },
      formation(c, el) {
        const id = el.dataset.value;
        c.formation = c.formation === id ? "" : id;
        Object.keys(c.perTurn).forEach((k) => {
          if (/^f-/.test(k)) delete c.perTurn[k];
        });
      },
      turn: stepTurn(T.TURNS)
    }
  };

  // ---------- Spearhead ----------

  function spearheadMode(id, slot) {
    const S = DATA.spearheads[id];
    const REG = T.byId(S.regiment);
    const ENH = T.byId(S.enhancements);
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const once = (c) => picked(c).filter((x) => x.kind === "battle");
    const perTurn = (c) => S.perTurn.concat(picked(c).filter((x) => x.kind === "turn"));

    const choose = (c) => fold("army", "Your Spearhead", !!c.deploy,
      `<h3>Regiment ability</h3>
      <div class="segs wrap">${S.regiment.map((x) => seg("regiment", x.id, esc(x.name), c.regiment === x.id)).join("")}</div>
      <h3>Enhancement for your general</h3>
      <div class="segs wrap">${S.enhancements.map((x) => seg("enhancement", x.id, esc(x.name), c.enhancement === x.id)).join("")}</div>
      <div class="options">${picked(c).map((x) => card(x, { src: `${x.source} · ${x.timing}` })).join("")}</div>`);

    const song = (c) => (S.song
      ? `<section class="feature">
          <h2>Song of the Hunt: ${c.chords} chord${c.chords === 1 ? "" : "s"}</h2>
          <p class="hint">${esc(S.songHint)}</p>
          ${counter("chords", c.chords, 20, "chord")}
          ${tierCards(S.song, c.chords, "chords")}
        </section>`
      : "");

    const mode = {
      id,
      slot,
      name: S.name,
      group: "Spearhead",
      fresh: (prev) => ({
        deploy: true,
        turn: 1,
        chords: 0,
        perTurn: {},
        regiment: (prev && prev.regiment) || "",
        enhancement: (prev && prev.enhancement) || "",
        opb: T.freshOnce(prev)
      }),
      turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
      render(c) {
        if (c.deploy) return T.deployPanel(once(c), c, mode, "Pick your regiment ability and enhancement below.") + choose(c);
        return `${song(c)}
          <section class="panel turn">
            <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${SPEARHEAD_TURNS})</small></h2>
            ${T.pips(c.turn, SPEARHEAD_TURNS, true)}
            ${roundStartCards(S.roundStart || [], c.turn)}
            ${T.onceReminder(once(c), c, mode)}
            ${T.perTurnList(perTurn(c), c)}
            ${turnNav(c.turn, SPEARHEAD_TURNS)}
          </section>
          ${T.oncePanel(once(c), c, mode)}${choose(c)}`;
      },
      actions: {
        regiment(c, el) {
          c.regiment = el.dataset.value;
          c.perTurn = {};
          Object.keys(REG).forEach((k) => delete c.opb.used[k]);
        },
        enhancement(c, el) {
          c.enhancement = el.dataset.value;
          Object.keys(ENH).forEach((k) => delete c.opb.used[k]);
        },
        chords(c, el) {
          c.chords = clamp(c.chords + Number(el.dataset.value), 0, 20);
        },
        turn: stepTurn(SPEARHEAD_TURNS)
      }
    };
    return mode;
  }

  // ---------- Armies of Renown ----------

  const armyPanel = (army, c) => {
    const note = `<p class="hint">${esc(army.overgrowth)}</p>`;
    if (army.widget !== "chords") return `<section class="panel">${note}</section>`;
    return `<section class="feature">
        <h2>Song of the Hunt: ${c.chords} chord${c.chords === 1 ? "" : "s"}</h2>
        ${note}
        <p class="hint">Opening Horn Blast resets your chords at the start of each battle round, then you gain them again.</p>
        <div class="segs">${counter("chords", c.chords, 20, "chord")}<button data-action="chords-reset" ${c.chords ? "" : "disabled"}>Reset to 0</button></div>
        ${tierCards(DATA.evergreenSong, c.chords, "chords")}
      </section>`;
  };

  T.start({
    faction: "Sylvaneth",
    key: "sylvaneth-tracker-v1",
    undoKey: "sylvaneth-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Sylvaneth ones, so the battle traits (Creeping Dread, Reclaimed by Nature, Endless Growth and the token table) don't apply.",
    freshArmy: (army) => (army.widget === "chords" ? { chords: 0 } : {}),
    upgradeArmy: (army, c) => {
      if (army.widget === "chords" && typeof c.chords !== "number") c.chords = 0;
    },
    armyPanel,
    armyActions: {
      chords(c, el) {
        c.chords = clamp(c.chords + Number(el.dataset.value), 0, 20);
      },
      "chords-reset"(c) {
        c.chords = 0;
      }
    },
    modes: [battletome, spearheadMode("bitterbark", "bb"), spearheadMode("spitewing", "sw")]
  });
})();
