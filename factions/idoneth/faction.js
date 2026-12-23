// Idoneth Deepkin: the Tides of the Sea and Tides of the Storm (battletome),
// the Tides of Death (Soulraid Hunt), and the asydrazor and spirit points of
// the Armies of Renown.
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const MAX_POINTS = 30;
  const FORMATIONS = T.byId(DATA.formations);

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const srcOf = (x) => `${x.source} · ${x.timing}`;

  // −1 / value / +1 counter.
  const counter = (action, value, max, label) => `<div class="counter">
      <button data-action="${action}" data-value="-1" ${value > 0 ? "" : "disabled"} aria-label="Remove one ${label}">−1</button>
      <span class="count-value" aria-live="polite">${value}</span>
      <button data-action="${action}" data-value="1" ${value < max ? "" : "disabled"} aria-label="Add one ${label}">+1</button>
    </div>`;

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

  // ---------- Battletome: the tides ----------

  // Each tide with the one before it in its track.
  const TIDES = T.byId(DATA.tides.flatMap((track) => track.steps.map((x, i) => Object.assign({ needs: track.steps[i - 1] || null }, x))));

  // c.tides maps a battle round to the tide used in it: { id, turn }.
  const tideIn = (c, round) => c.tides[round] || null;
  const usedIn = (c, round, id) => !!tideIn(c, round) && tideIn(c, round).id === id;

  // Whether what was used in the battle round before allows this tide.
  const openIn = (c, x, round) => (x.needs ? usedIn(c, round - 1, x.needs.id) : !usedIn(c, round - 1, x.id));

  function isActive(c, x) {
    const used = tideIn(c, T.roundOf(c.turn));
    if (c.deploy || !used || used.id !== x.id) return false;
    return x.lasts === "round" ? used.turn <= c.turn : x.lasts === "turn" && used.turn === c.turn;
  }

  const formation = (c) => FORMATIONS[c.formation] || null;
  const optionItems = DATA.options.flatMap((g) => g.items);
  const onceItems = (c) => optionItems.filter((x) => x.kind === "battle" && c.opb.enabled[x.id]);
  const perTurnItems = (c) => {
    const f = formation(c);
    return DATA.perTurn.concat(f && f.perTurn ? [f.ability] : []);
  };

  function tideCard(c, x) {
    const round = T.roundOf(c.turn);
    const used = tideIn(c, round);
    const f = formation(c);
    const note = x.id === "unpredictable" && f && f.tideNote ? `<p class="footnote">${esc(f.tideNote)}</p>` : "";
    if (!c.deploy && used && used.id === x.id) {
      return card(x, {
        src: x.timing,
        cls: "selected",
        extra: `${note}<span class="tag">Used · ${esc(T.turnLabel(used.turn))}</span> <button class="small" data-action="tide-clear">Not used</button>`
      });
    }
    const open = !c.deploy && openIn(c, x, round);
    const why = c.deploy
      ? x.needs ? `Needs ${x.needs.name} in the battle round before.` : ""
      : used ? (openIn(c, x, round + 1) ? "Open next battle round." : "")
      : open ? ""
      : x.needs ? `Needs ${x.needs.name} last battle round.` : "Used last battle round.";
    return card(x, {
      src: x.timing,
      cls: c.deploy || (open && !used) ? "" : "dim",
      extra: `${note}${open && !used ? `<button class="primary" data-action="tide" data-id="${esc(x.id)}">Use this tide</button>` : ""}${why ? `<p class="hint">${esc(why)}</p>` : ""}`
    });
  }

  function renderTides(c) {
    const round = T.roundOf(c.turn);
    const used = c.deploy ? null : tideIn(c, round);
    const active = Object.values(TIDES).filter((x) => isActive(c, x));
    const next = Object.values(TIDES).filter((x) => openIn(c, x, round + 1)).map((x) => x.name);
    const status = c.deploy
      ? "Your first tide comes in battle round 1"
      : active.length ? `Active: ${active[0].name}`
      : used ? `${TIDES[used.id].name} used` : "No tide used this battle round";
    const row = [];
    for (let r = 1; r <= T.ROUNDS; r++) {
      if (tideIn(c, r)) row.push([`Round ${r}`, TIDES[tideIn(c, r).id].name]);
    }
    return `<section class="feature">
        <h2>${esc(status)}</h2>
        <p class="hint">${esc(DATA.tidesHint)}</p>
        ${used && round < T.ROUNDS ? `<p class="footnote">Next battle round you can use ${esc(next.join(" or "))}.</p>` : ""}
        <div class="tracks">${DATA.tides
          .map((track) => `<div><h3>${esc(track.name)}</h3><div class="options">${track.steps.map((x) => tideCard(c, TIDES[x.id])).join("")}</div></div>`)
          .join("")}</div>
        ${row.length && !c.deploy ? T.history(["Battle round", "Tide"], row) : ""}
      </section>`;
  }

  // A change to one battle round's tide undoes the ones after it.
  const setTide = (c, round, value) => {
    Object.keys(c.tides).forEach((r) => {
      if (Number(r) >= round) delete c.tides[r];
    });
    if (value) c.tides[round] = value;
  };

  function renderArmy(c) {
    const f = formation(c);
    return fold("army", "Your army", !!c.deploy,
      `<h3>Battle formation</h3>
      <div class="segs wrap">${DATA.formations.map((x) => seg("formation", x.id, esc(x.name), c.formation === x.id)).join("")}</div>
      ${f ? card(f.ability, { src: srcOf(f.ability) }) : '<p class="hint">Pick your battle formation.</p>'}
      ${DATA.options.map((g) => T.pickList(g, c)).join("")}`);
  }

  const renderRules = () =>
    fold("rules", "Spells and manifestations", false,
      `<div class="options">${DATA.lores.map((x) => card(x, { src: srcOf(x) })).join("")}</div>`);

  const battletome = {
    id: "battletome",
    slot: "bt",
    name: "Battletome",
    fresh: (prev) => ({
      deploy: true,
      turn: 1,
      tides: {},
      perTurn: {},
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Pick your battle formation, heroic traits and artefacts below.") +
          renderArmy(c) + renderTides(c) + renderRules();
      }
      return `${renderTides(c)}
        <section class="panel turn">
          <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${T.TURNS})</small></h2>
          ${T.pips(c.turn, T.TURNS, true)}
          ${T.onceReminder(once, c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${T.oncePanel(once, c, battletome)}${renderArmy(c)}${renderRules()}`;
    },
    actions: {
      tide(c, el) {
        const x = TIDES[el.dataset.id];
        const round = T.roundOf(c.turn);
        if (!x || c.deploy || tideIn(c, round) || !openIn(c, x, round)) return;
        setTide(c, round, { id: x.id, turn: c.turn });
      },
      "tide-clear"(c) {
        setTide(c, T.roundOf(c.turn), null);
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
    const once = (c) => S.once.concat(picked(c).filter((x) => x.kind === "battle"));
    const perTurn = (c) => picked(c).filter((x) => x.kind === "turn");

    const choose = (c) => fold("army", "Your Spearhead", !!c.deploy,
      `<h3>Regiment ability</h3>
      <div class="segs wrap">${S.regiment.map((x) => seg("regiment", x.id, esc(x.name), c.regiment === x.id)).join("")}</div>
      <h3>Enhancement for your general</h3>
      <div class="segs wrap">${S.enhancements.map((x) => seg("enhancement", x.id, esc(x.name), c.enhancement === x.id)).join("")}</div>
      <div class="options">${picked(c).map((x) => card(x, { src: srcOf(x) })).join("")}</div>`);

    // The Tides of Death: one ability per battle round.
    function tides(c) {
      if (!S.rounds) return "";
      const now = c.deploy ? 0 : T.roundOf(c.turn);
      return `<section class="feature">
          <h2>Tides of Death${now ? `: ${esc(S.rounds[now - 1].name)}` : ""}</h2>
          <p class="hint">Every friendly unit has the ability for the current battle round.</p>
          <div class="options">${S.rounds.map((x, i) => card(x, { src: `Battle round ${i + 1}`, cls: !now ? "" : i + 1 === now ? "selected" : "dim" })).join("")}</div>
        </section>`;
    }

    // Abilities that only work in the current battle round and are unused.
    const roundCards = (c) => {
      const items = S.once.filter((x) => x.round === T.roundOf(c.turn) && !c.opb.used[x.id]);
      return items.length
        ? `<div class="always"><span class="tag">This battle round only</span>${items.map((x) => card(x, { src: srcOf(x) })).join("")}</div>`
        : "";
    };

    const mode = {
      id,
      slot,
      name: S.name,
      group: "Spearhead",
      fresh: (prev) => ({
        deploy: true,
        turn: 1,
        perTurn: {},
        regiment: (prev && prev.regiment) || "",
        enhancement: (prev && prev.enhancement) || "",
        opb: T.freshOnce(prev)
      }),
      turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
      render(c) {
        if (c.deploy) return T.deployPanel(once(c), c, mode, "Pick your regiment ability and enhancement below.") + choose(c) + tides(c);
        // Leave out reminders for abilities whose battle round has passed.
        const live = once(c).filter((x) => !x.round || x.round >= T.roundOf(c.turn));
        return `${tides(c)}
          <section class="panel turn">
            <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${SPEARHEAD_TURNS})</small></h2>
            ${T.pips(c.turn, SPEARHEAD_TURNS, true)}
            ${roundCards(c)}
            ${T.onceReminder(live, c, mode)}
            ${T.perTurnList(perTurn(c), c)}
            ${turnNav(c.turn, SPEARHEAD_TURNS)}
          </section>
          ${T.oncePanel(once(c), c, mode)}${choose(c)}`;
      },
      actions: {
        regiment(c, el) {
          c.regiment = el.dataset.value;
          c.perTurn = {};
        },
        enhancement(c, el) {
          c.enhancement = el.dataset.value;
          Object.keys(ENH).forEach((k) => delete c.opb.used[k]);
        },
        turn: stepTurn(SPEARHEAD_TURNS)
      }
    };
    return mode;
  }

  // ---------- Armies of Renown ----------

  function asydrazorPanel(army, c) {
    const gained = c.turn === 0 || c.perTurn.teachings;
    return `<section class="feature">
        <h2>${esc(plural(c.points, "asydrazor point"))}</h2>
        <p class="hint">Roll a D3 in your hero phase and gain that many. Each ability below costs 1.</p>
        <div class="segs">${counter("points", c.points, MAX_POINTS, "asydrazor point")}
          ${[1, 2, 3].map((n) => `<button data-action="teachings" data-value="${n}" ${gained ? "disabled" : ""}>Rolled ${n}</button>`).join("")}</div>
        <div class="options">${army.abilities.filter((x) => x.spend).map((x) => card(x, {
          src: x.timing,
          extra: `<button data-action="points" data-value="-1" data-id="${esc(x.id)}" ${c.turn > 0 && c.points > 0 ? "" : "disabled"}>Spend 1 point</button>`
        })).join("")}</div>
      </section>`;
  }

  function spiritsPanel(c) {
    const S = DATA.spirits;
    const left = S.needed - c.points;
    const blocked = c.turn === 0 || c.perTurn.spirit;
    const status = c.opb.used.tsunami ? "Call Forth the Tsunami has been used."
      : left > 0 ? `${plural(left, "more point")} for Call Forth the Tsunami.`
      : "Call Forth the Tsunami is ready for your combat phase.";
    return `<section class="feature">
        <h2>${esc(plural(c.points, "spirit point"))}</h2>
        <p class="hint">${esc(S.hint)}</p>
        <ul class="effect">${S.triggers.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <div class="segs"><button class="${blocked ? "" : "primary"}" data-action="spirit" ${blocked ? "disabled" : ""}>${c.perTurn.spirit ? "Gained this turn" : "Gain 1 spirit point"}</button></div>
        <p class="footnote">${esc(status)}</p>
      </section>`;
  }

  T.start({
    faction: "Idoneth Deepkin",
    key: "idoneth-tracker-v1",
    undoKey: "idoneth-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Idoneth Deepkin ones, so there are no Tides of the Sea, Tides of the Storm or Twin Tides.",
    freshArmy: () => ({ points: 0 }),
    upgradeArmy: (army, c) => {
      if (typeof c.points !== "number") c.points = 0;
    },
    armyPanel: (army, c) => (army.widget === "asydrazor" ? asydrazorPanel(army, c) : spiritsPanel(c)),
    armyActions: {
      points(c, el) {
        c.points = clamp(c.points + Number(el.dataset.value), 0, MAX_POINTS);
      },
      // Teachings of the Asydrazor: once per turn, gain D3 points.
      teachings(c, el) {
        if (c.turn === 0 || c.perTurn.teachings) return;
        c.points = clamp(c.points + Number(el.dataset.value), 0, MAX_POINTS);
        c.perTurn.teachings = true;
      },
      spirit(c) {
        if (c.turn === 0 || c.perTurn.spirit) return;
        c.points = clamp(c.points + 1, 0, MAX_POINTS);
        c.perTurn.spirit = true;
      }
    },
    modes: [battletome, spearheadMode("tide-guard", "tg"), spearheadMode("soulraid", "sr")]
  });
})();
