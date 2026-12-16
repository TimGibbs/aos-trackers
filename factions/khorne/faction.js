// Blades of Khorne: blood tithe points and the Blood Tithe unlocks (battletome
// and Gore Pilgrims), and the destroyed-unit count for the Baleful Lords.
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, check, card, seg } = T;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const MAX_POINTS = 60;
  const TITHE = T.byId(DATA.tithe);
  const FORMATIONS = T.byId(DATA.formations);
  const TR = DATA.traits;

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

  // −1 / value / +1 counter.
  const counter = (action, value, max, label) => `<div class="counter">
      <button data-action="${action}" data-value="-1" ${value > 0 ? "" : "disabled"} aria-label="Remove one ${label}">−1</button>
      <span class="count-value" aria-live="polite">${value}</span>
      <button data-action="${action}" data-value="1" ${value < max ? "" : "disabled"} aria-label="Add one ${label}">+1</button>
    </div>`;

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

  const points = (c, el) => {
    c.points = clamp(c.points + Number(el.dataset.value), 0, MAX_POINTS);
  };

  // ---------- Battletome: the Blood Tithe ----------

  const formation = (c) => FORMATIONS[c.formation] || null;
  const onceItems = (c) => DATA.oncePerBattle.filter((a) => a.always || c.opb.enabled[a.id]);
  const isUnlocked = (c, x) => x.cost === 0 || c.unlocked[x.id] != null;
  const reachable = (c, x) => !x.requires || x.requires.some((id) => isUnlocked(c, TITHE[id]));
  const unlockedThisTurn = (c) => Object.values(c.unlocked).includes(c.turn);

  // Why an ability can't be unlocked right now, or "" if it can.
  function blocker(c, x) {
    if (!reachable(c, x)) return `Unlock ${x.requires.map((id) => TITHE[id].name).join(" or ")} first.`;
    if (c.deploy) return "Unlock at the start of a turn.";
    if (c.perTurn.skulls) return "Skulls for the Skull Throne is used this turn.";
    if (c.points < x.cost) return `Needs ${plural(x.cost - c.points, "more point")}.`;
    return "";
  }

  function titheCard(c, x) {
    const src = `${x.cost} point${x.cost === 1 ? "" : "s"} · ${x.kind === "turn" ? "Once per turn · " : ""}${x.timing}`;
    if (isUnlocked(c, x)) {
      const when = x.cost === 0 ? "Always unlocked" : `Unlocked · ${T.turnLabel(c.unlocked[x.id])}`;
      return card(x, { src, cls: "selected", extra: `<span class="tag">${esc(when)}</span>` });
    }
    const why = blocker(c, x);
    const needs = x.requires ? `<p class="footnote">Needs ${esc(x.requires.map((id) => TITHE[id].name).join(" or "))}.</p>` : "";
    return card(x, {
      src,
      cls: reachable(c, x) ? "" : "dim",
      extra: `${needs}<button class="${why ? "" : "primary"}" data-action="unlock" data-id="${esc(x.id)}" ${why ? "disabled" : ""}>Unlock for ${plural(x.cost, "point")}</button>${why ? `<p class="hint">${esc(why)}</p>` : ""}`
    });
  }

  function renderTithe(c) {
    const unlocked = DATA.tithe.filter((x) => x.cost > 0 && isUnlocked(c, x));
    return `<section class="feature">
        <h2>Blood tithe points: ${c.points}</h2>
        <p class="hint">${esc(TR.earn.hint)}</p>
        <div class="segs">${counter("points", c.points, MAX_POINTS, "blood tithe point")}
          <button data-action="destroyed" ${c.points < MAX_POINTS ? "" : "disabled"}>A unit was destroyed (+1)</button></div>
        <p class="footnote">${unlocked.length ? `Unlocked: ${unlocked.map((x) => esc(x.name)).join(", ")}.` : "Nothing unlocked yet beyond Murderlust."}</p>
      </section>`;
  }

  const tiers = () => [...new Set(DATA.tithe.map((x) => x.cost))];

  const renderTree = (c) =>
    fold("tree", "Blood Tithe abilities", !c.deploy,
      `${T.ruleRef(TR.skulls)}<p class="hint">${esc(TR.skulls.effect)} Once per turn (army), at the start of any turn.</p>
      ${tiers().map((cost) => `<h3>${cost ? plural(cost, "point") : "Free"}</h3><div class="options">${DATA.tithe.filter((x) => x.cost === cost).map((x) => titheCard(c, x)).join("")}</div>`).join("")}`);

  function renderArmy(c) {
    const f = formation(c);
    return fold("army", "Your army", !!c.deploy,
      `<h3>Battle formation</h3>
      <div class="segs wrap">${DATA.formations.map((x) => seg("formation", x.id, esc(x.name), c.formation === x.id)).join("")}</div>
      ${f ? card(f.ability, { src: `${f.ability.source} · ${f.ability.timing}` }) : '<p class="hint">Pick your battle formation.</p>'}
      <h3>Once per battle</h3>
      <div class="checks">${DATA.oncePerBattle.filter((a) => !a.always).map((a) => check("once-enable", a.id, c.opb.enabled[a.id], a.name, a.source)).join("")}</div>`);
  }

  // Once-per-turn abilities: the battle traits, unlocked Blood Tithe
  // abilities and the battle formation.
  function perTurnItems(c) {
    const f = formation(c);
    const tithe = DATA.tithe.filter((x) => x.kind === "turn" && isUnlocked(c, x)).map((x) => Object.assign({ source: "Blood Tithe" }, x));
    return [TR.skulls, TR.drenched].concat(tithe, f && f.perTurn ? [f.ability] : []);
  }

  const battletome = {
    id: "battletome",
    slot: "bt",
    name: "Battletome",
    fresh: (prev) => ({
      deploy: true,
      turn: 1,
      points: 0,
      unlocked: {}, // ability id -> turn it was unlocked in
      perTurn: {},
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Pick your battle formation below. Blood tithe points start at 0.") +
          renderArmy(c) + renderTithe(c) + renderTree(c);
      }
      const drenched = unlockedThisTurn(c) && !c.perTurn.drenched
        ? `<div class="always"><span class="tag">You unlocked an ability this turn</span>${card(TR.drenched, { src: `${TR.drenched.source} · ${TR.drenched.timing}` })}</div>`
        : "";
      return `${renderTithe(c)}
        <section class="panel turn">
          <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${T.TURNS})</small></h2>
          ${T.pips(c.turn, T.TURNS, true)}
          ${drenched}
          ${T.onceReminder(once, c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${renderTree(c)}${T.oncePanel(once, c, battletome)}${renderArmy(c)}`;
    },
    actions: {
      points,
      destroyed(c) {
        c.points = clamp(c.points + 1, 0, MAX_POINTS);
      },
      unlock(c, el) {
        const x = TITHE[el.dataset.id];
        if (!x || isUnlocked(c, x) || blocker(c, x)) return;
        c.points -= x.cost;
        c.unlocked[x.id] = c.turn;
        c.perTurn.skulls = true;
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
    const SPEND = T.byId(S.spend || []);
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const once = (c) => picked(c).filter((x) => x.kind === "battle");
    const perTurn = (c) => S.perTurn.concat(picked(c).filter((x) => x.kind === "turn"));

    const choose = (c) => fold("army", "Your Spearhead", !!c.deploy,
      `<h3>Regiment ability</h3>
      <div class="segs wrap">${S.regiment.map((x) => seg("regiment", x.id, esc(x.name), c.regiment === x.id)).join("")}</div>
      <h3>Enhancement for your general</h3>
      <div class="segs wrap">${S.enhancements.map((x) => seg("enhancement", x.id, esc(x.name), c.enhancement === x.id)).join("")}</div>
      <div class="options">${picked(c).map((x) => card(x, { src: `${x.source} · ${x.timing}` })).join("")}</div>`);

    // Blood tithe points and the abilities that spend them.
    function tithe(c) {
      if (!S.tithe) return "";
      const spend = (c.deploy ? [] : S.spend).map((x) => {
        const used = c.perTurn[x.id];
        const why = used ? "Used this turn." : c.points < x.cost ? `Needs ${plural(x.cost - c.points, "more point")}.` : "";
        return card(x, {
          src: `${x.source} · Once per turn · ${x.timing}`,
          cls: used ? "dim" : "",
          extra: `<button class="${why ? "" : "primary"}" data-action="spend" data-id="${esc(x.id)}" ${why ? "disabled" : ""}>Spend ${plural(x.cost, "point")}</button>${why ? `<p class="hint">${esc(why)}</p>` : ""}`
        });
      });
      return `<section class="feature">
          <h2>Blood tithe points: ${c.points}</h2>
          <p class="hint">${esc(S.tithe.hint)}</p>
          <div class="segs">${counter("points", c.points, MAX_POINTS, "blood tithe point")}
            <button data-action="destroyed" ${c.points < MAX_POINTS ? "" : "disabled"}>A unit was destroyed (+1)</button></div>
          ${spend.length ? `<div class="options">${spend.join("")}</div>` : ""}
        </section>`;
    }

    const mode = {
      id,
      slot,
      name: S.name,
      group: "Spearhead",
      fresh: (prev) => ({
        deploy: true,
        turn: 1,
        points: 0,
        perTurn: {},
        regiment: (prev && prev.regiment) || "",
        enhancement: (prev && prev.enhancement) || "",
        opb: T.freshOnce(prev)
      }),
      turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
      render(c) {
        if (c.deploy) return T.deployPanel(once(c), c, mode, "Pick your regiment ability and enhancement below.") + choose(c) + tithe(c);
        return `${tithe(c)}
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
          Object.keys(REG).forEach((k) => {
            delete c.opb.used[k];
            delete c.perTurn[k];
          });
        },
        enhancement(c, el) {
          c.enhancement = el.dataset.value;
          Object.keys(ENH).forEach((k) => delete c.opb.used[k]);
        },
        points,
        destroyed(c) {
          c.points = clamp(c.points + 1, 0, MAX_POINTS);
        },
        spend(c, el) {
          const x = SPEND[el.dataset.id];
          if (!x || c.deploy || c.perTurn[x.id] || c.points < x.cost) return;
          c.points -= x.cost;
          c.perTurn[x.id] = true;
        },
        turn: stepTurn(SPEARHEAD_TURNS)
      }
    };
    return mode;
  }

  // ---------- Armies of Renown ----------

  // The Baleful Lords' Born of Butchery counts every unit destroyed so far.
  const armyPanel = (army, c) => {
    if (army.widget !== "destroyed") return "";
    const round = T.roundOf(c.turn);
    return `<section class="panel">
        <h2>Units destroyed: ${c.destroyed}</h2>
        <p class="hint">Count every unit destroyed this battle, yours and the enemy's, for Born of Butchery.</p>
        ${counter("destroyed", c.destroyed, MAX_POINTS, "destroyed unit")}
        ${round ? `<p class="footnote">Born of Butchery rolls ${c.destroyed + round} dice this battle round (round ${round} + ${c.destroyed} destroyed) and needs 8 or more 3+ results.</p>` : ""}
      </section>`;
  };

  T.start({
    faction: "Blades of Khorne",
    key: "khorne-tracker-v1",
    undoKey: "khorne-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Blades of Khorne ones, so there are no blood tithe points, Blood Tithe abilities or Blood-drenched.",
    freshArmy: (army) => (army.widget === "destroyed" ? { destroyed: 0 } : {}),
    upgradeArmy: (army, c) => {
      if (army.widget === "destroyed" && typeof c.destroyed !== "number") c.destroyed = 0;
    },
    armyPanel,
    armyActions: {
      destroyed(c, el) {
        c.destroyed = clamp(c.destroyed + Number(el.dataset.value), 0, MAX_POINTS);
      }
    },
    modes: [battletome, spearheadMode("gore-pilgrims", "gp"), spearheadMode("fangs", "fg")]
  });
})();
