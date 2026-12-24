// Sons of Behemat: the battle traits that pick several gargants at once, and
// what each gargant is in the middle of (building momentum, getting ready,
// prepping the big one, or beyond the horizon).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const UNITS = T.byId(DATA.units);
  const TRAITS = T.byId(DATA.traits);
  const ITEMS = T.byId(T.held(DATA.options.flatMap((g) => g.items)));

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const srcOf = (x) => `${x.source} · ${x.timing}`;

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

  const deadButton = (action, id, name, dead) =>
    `<button class="${dead ? "active" : ""}" data-action="${action}" data-id="${esc(id)}" aria-pressed="${dead}" aria-label="${esc(name)} is dead">Dead</button>`;

  // ---------- Battletome: your gargants ----------

  // c.units is the army's units: { n, unit, dead }, where `unit` is an id from
  // DATA.units. c.horizon is the `n` of the one in reserve beyond the
  // horizon, or 0. c.done holds this turn's battle traits by id:
  // { roll, round, ok, targets: [n], effects: { n: effect id } }.
  // c.picks is the targets being picked for the trait on show, c.trait.
  const infoOf = (u) => UNITS[u.unit];
  const unitBy = (c, n) => c.units.find((u) => u.n === Number(n)) || null;

  function unitName(c, u) {
    const same = c.units.filter((x) => x.unit === u.unit);
    return infoOf(u).name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }

  const effectOf = (t, id) => t.effects.find((e) => e.id === id) || null;
  const chosen = (c, t, n) => (c.done[t.id] ? effectOf(t, c.done[t.id].effects[n]) : null);

  // What a gargant is in the middle of, from the effects picked this turn.
  // `before` stops at that trait, so an earlier choice can still be changed.
  function stateOf(c, u, before) {
    let state = "";
    for (const t of DATA.traits) {
      if (t.id === before) break;
      const e = chosen(c, t, u.n);
      if (e && e.sets && e.sets !== "horizon" && (!e.needs || e.needs === state)) state = e.sets;
    }
    return state;
  }

  const canTarget = (c, t, u) => !u.dead && c.horizon !== u.n && (t.anyUnit || !!infoOf(u).size);

  // Why a target can't have an effect, or "".
  function blocked(c, t, u, e) {
    if (e.size && infoOf(u).size !== e.size) return `${e.size} only`;
    if (e.needs && stateOf(c, u, t.id) !== e.needs) return `not ${DATA.states[e.needs].toLowerCase()}`;
    if (e.sets === "horizon" && c.horizon && c.horizon !== u.n) return "another unit is there";
    const slot = (x) => x.slot || x.id;
    const taken = !e.repeat && c.done[t.id].targets.some((n) => {
      const other = n !== u.n && chosen(c, t, n);
      return other && slot(other) === slot(e);
    });
    return taken ? "already picked" : "";
  }

  // Drops later choices that an earlier change has made impossible.
  function prune(c) {
    DATA.traits.forEach((t) => {
      const d = c.done[t.id];
      if (!d) return;
      d.targets.forEach((n) => {
        const e = chosen(c, t, n);
        if (e && e.needs && stateOf(c, unitBy(c, n), t.id) !== e.needs) delete d.effects[n];
      });
    });
  }

  function clearTurn(c) {
    c.done = {};
    c.picks = [];
    c.trait = "";
  }

  function addForm(c) {
    const left = DATA.units.filter((x) => !x.unique || !c.units.some((u) => u.unit === x.id));
    return `<form class="inline" data-action="unit-add">
        <select name="unit" aria-label="Unit to add">${left.map((x) => `<option value="${x.id}">${esc(x.name)}${x.size ? ` (${x.size})` : ""}</option>`).join("")}</select>
        <button type="submit" class="small">Add</button>
      </form>`;
  }

  function rosterRows(c) {
    if (!c.units.length) return "";
    return `<div class="units">${c.units.map((u) => {
      const name = unitName(c, u);
      const state = c.horizon === u.n ? "horizon" : stateOf(c, u);
      const button = c.deploy
        ? `<button data-action="unit-remove" data-id="${u.n}" aria-label="Remove ${esc(name)}">Remove</button>`
        : deadButton("unit-dead", u.n, name, u.dead);
      return `<div class="unit${u.dead ? " dead" : ""}"><strong>${esc(name)}<small>${esc(infoOf(u).size || "Not BIG or LITTLE")}${state && !u.dead ? ` · <span class="state">${esc(DATA.states[state])}</span>` : ""}</small></strong>${button}</div>`;
    }).join("")}</div>`;
  }

  // ---------- Battletome: the battle traits ----------

  function rollPanel(c, t) {
    const round = T.roundOf(c.turn);
    const able = c.units.filter((u) => canTarget(c, t, u));
    if (!able.length) return '<p class="hint status">None of your gargants can be picked for this.</p>';
    const count = c.picks.length;
    const need = count - round;
    const need1 = !count ? `Pick your targets. Up to ${round + 1} can't fail in battle round ${round}.`
      : need <= 1 ? `${plural(count, "target")}: can't fail.`
      : need > 6 ? `${plural(count, "target")}: too many, even on a 6.`
      : `${plural(count, "target")}: you need ${need === 6 ? "a 6" : `${need}+`}.`;
    return `<div class="segs wrap">${able.map((u) => {
        const state = stateOf(c, u, t.id);
        return seg("target", u.n, `${esc(unitName(c, u))}${state ? ` <small>${esc(DATA.states[state])}</small>` : ""}`, c.picks.includes(u.n), ` aria-pressed="${c.picks.includes(u.n)}"`);
      }).join("")}</div>
      <p class="need" aria-live="polite">${need1}</p>
      ${count && need <= 6 ? T.dice("trait-roll", "trait-random", 0) : ""}`;
  }

  function resultPanel(c, t) {
    const d = c.done[t.id];
    const total = `Rolled ${d.roll} + ${d.round} for the battle round = ${d.roll + d.round}, for ${plural(d.targets.length, "target")}`;
    const redo = '<button class="secondary" data-action="trait-redo">Take back this roll</button>';
    if (!d.ok) return `<p class="outcome outcome-keep">${total}. <strong>No effect.</strong></p>${redo}`;
    return `<p class="outcome outcome-first">${total}. <strong>It works.</strong> Pick an effect for each target.</p>
      <div class="units">${d.targets.map((n) => {
        const u = unitBy(c, n);
        const now = chosen(c, t, n);
        const name = unitName(c, u);
        return `<div class="unit${u.dead ? " dead" : ""}"><strong>${esc(name)}</strong>
            <select data-action="trait-effect" data-id="${n}" aria-label="Effect for ${esc(name)}"><option value="">Pick an effect</option>${t.effects.map((e) => {
              const why = blocked(c, t, u, e);
              return `<option value="${e.id}"${now === e ? " selected" : ""}${why && now !== e ? " disabled" : ""}>${esc(e.name)}${why && now !== e ? ` (${esc(why)})` : ""}</option>`;
            }).join("")}</select>
            ${now ? `<p class="hint">${esc(now.effect)}</p>` : ""}</div>`;
      }).join("")}</div>${redo}`;
  }

  function horizonPanel(c) {
    const u = c.horizon && unitBy(c, c.horizon);
    if (!u) return "";
    return `<div class="always"><span class="tag">Beyond the horizon</span>
        ${card(Object.assign({}, DATA.haring, { name: `${DATA.haring.name}: ${unitName(c, u)}` }), { src: DATA.haring.timing })}
        <div class="segs wrap"><button data-action="haring" data-value="back">It is back</button><button data-action="haring" data-value="lost">No room: destroyed</button></div></div>`;
  }

  function gargantPanel(c) {
    if (c.deploy || !c.units.length) {
      return `<section class="feature">
          <h2>Your gargants</h2>
          <p class="hint${c.units.length ? "" : " status"}">Add each unit in your army, so the battle traits can track what it is up to.</p>
          ${rosterRows(c)}${addForm(c)}
        </section>`;
    }
    const t = TRAITS[c.trait] || DATA.traits[0];
    const mark = (x) => (c.done[x.id] ? (c.done[x.id].ok ? "Used" : "Failed") : x.short);
    return `<section class="feature">
        <h2>${esc(t.name)}</h2>
        <div class="steps">${DATA.traits.map((x) => seg("trait", x.id, `${esc(x.name)}<small>${esc(mark(x))}</small>`, x === t, ` aria-pressed="${x === t}"`)).join("")}</div>
        <p class="hint">${esc(`Once per turn, ${t.timing.charAt(0).toLowerCase()}${t.timing.slice(1)}. ${DATA.traitHint}`)}</p>
        <ul class="effect">${t.effects.map((e) => `<li><strong>${esc(e.name)}</strong>${e.needs ? ` (if ${esc(DATA.states[e.needs].toLowerCase())})` : ""}: ${esc(e.effect)}</li>`).join("")}</ul>${T.ruleRef(t)}
        <h3>${c.done[t.id] ? "Result" : "Targets"}</h3>
        ${c.done[t.id] ? resultPanel(c, t) : rollPanel(c, t)}
        ${horizonPanel(c)}
        <h3>Your gargants</h3>${rosterRows(c)}
      </section>`;
  }

  function rollTrait(c, roll) {
    const t = TRAITS[c.trait] || DATA.traits[0];
    if (c.deploy || c.done[t.id]) return;
    const targets = c.picks.filter((n) => canTarget(c, t, unitBy(c, n)));
    const round = T.roundOf(c.turn);
    if (!targets.length) return;
    c.done[t.id] = { roll, round, ok: roll + round >= targets.length, targets, effects: {} };
    c.picks = [];
  }

  // Undoes going beyond the horizon this turn.
  function leaveHorizon(c, n) {
    if (c.horizon === n) c.horizon = 0;
  }

  const gargantActions = {
    "unit-add"(c, el) {
      const x = UNITS[el.elements.unit.value];
      if (!x || (x.unique && c.units.some((u) => u.unit === x.id))) return;
      c.units.push({ n: Math.max(0, ...c.units.map((u) => u.n)) + 1, unit: x.id, dead: false });
    },
    "unit-remove"(c, el) {
      const n = Number(el.dataset.id);
      c.units = c.units.filter((u) => u.n !== n);
      leaveHorizon(c, n);
    },
    "unit-dead"(c, el) {
      const u = unitBy(c, el.dataset.id);
      if (!u) return;
      u.dead = !u.dead;
      c.picks = c.picks.filter((n) => n !== u.n);
      leaveHorizon(c, u.n);
    },
    trait(c, el) {
      c.trait = el.dataset.value;
      c.picks = [];
    },
    target(c, el) {
      const n = Number(el.dataset.value);
      c.picks = c.picks.includes(n) ? c.picks.filter((x) => x !== n) : c.picks.concat(n);
    },
    "trait-roll": (c, el) => rollTrait(c, Number(el.dataset.value)),
    "trait-random": (c) => rollTrait(c, T.d6()),
    "trait-redo"(c) {
      const t = TRAITS[c.trait] || DATA.traits[0];
      const d = c.done[t.id];
      if (!d) return;
      d.targets.forEach((n) => {
        const e = chosen(c, t, n);
        if (e && e.sets === "horizon") leaveHorizon(c, n);
      });
      c.picks = d.targets.filter((n) => canTarget(c, t, unitBy(c, n)));
      delete c.done[t.id];
      prune(c);
    },
    "trait-effect"(c, el) {
      const t = TRAITS[c.trait] || DATA.traits[0];
      const d = c.done[t.id];
      const u = unitBy(c, el.dataset.id);
      if (!d || !d.ok || !u) return;
      const old = chosen(c, t, u.n);
      const e = effectOf(t, el.value);
      if (e === old || (e && blocked(c, t, u, e))) return;
      if (old && old.sets === "horizon") leaveHorizon(c, u.n);
      if (e) d.effects[u.n] = e.id;
      else delete d.effects[u.n];
      if (e && e.sets === "horizon" && !u.dead) c.horizon = u.n;
      prune(c);
    },
    haring(c, el) {
      const u = unitBy(c, c.horizon);
      c.horizon = 0;
      if (u && el.dataset.value === "lost") u.dead = true;
    }
  };

  // ---------- Battletome ----------

  // Counters for ticked enhancements with a bonus that builds up.
  function counters(c) {
    return Object.values(ITEMS).filter((x) => x.counter && c.opb.enabled[x.id] && !T.silenced(x, c)).map((x) => {
      const n = c.counts[x.id] || 0;
      const label = esc(x.counter.label);
      return `<div class="always"><div class="count-row"><span class="tag">${label}</span>
          <div class="counter">
            <button data-action="count" data-id="${x.id}" data-value="-1" ${n ? "" : "disabled"} aria-label="${label}: remove 1">−1</button>
            <span class="count-value" aria-live="polite">+${n}</span>
            <button data-action="count" data-id="${x.id}" data-value="1" ${n < x.counter.max ? "" : "disabled"} aria-label="${label}: add 1">+1</button>
          </div></div><p class="hint">${esc(x.counter.hint)}</p></div>`;
    }).join("");
  }

  const formation = (c) => T.formationOf(DATA.formations, c);

  function onceItems(c) {
    const f = formation(c);
    return (f && f.once ? [f.ability] : []).concat(T.pickedRules(DATA.options, "battle", c));
  }

  const perTurnItems = (c) => T.formationTurn(DATA.formations, c).concat(T.pickedRules(DATA.options, "turn", c));

  // A formation that only works in one battle round.
  function roundRule(c) {
    const f = formation(c);
    return f && f.round === T.roundOf(c.turn)
      ? `<div class="always"><span class="tag">This battle round</span>${card(f.ability, { src: srcOf(f.ability) })}</div>` : "";
  }

  const armyPanel = (c) => fold("army", "Your army", !!c.deploy, T.armyPicks(DATA, c));

  const battletome = {
    id: "battletome",
    slot: "bt",
    picks: DATA, // battle formations and options, for the season dropdown
    name: "Battletome",
    fresh: (prev) => ({
      deploy: true,
      turn: 1,
      perTurn: {},
      units: ((prev && prev.units) || []).map((u) => ({ n: u.n, unit: u.unit, dead: false })),
      horizon: 0,
      done: {},
      picks: [],
      trait: "",
      counts: {},
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Add your gargants, then pick your battle formation and enhancements below.") +
          gargantPanel(c) + armyPanel(c) + T.loresPanel(DATA.lores);
      }
      return `${gargantPanel(c)}
        <section class="panel turn">
          <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${T.TURNS})</small></h2>
          ${T.pips(c.turn, T.TURNS, true)}
          ${T.onceReminder(once, c, battletome)}
          ${roundRule(c)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${counters(c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${once.length ? T.oncePanel(once, c, battletome) : ""}${armyPanel(c)}${T.loresPanel(DATA.lores)}`;
    },
    actions: Object.assign({
      turn(c, el) {
        clearTurn(c);
        return stepTurn(T.TURNS)(c, el);
      },
      count(c, el) {
        const x = ITEMS[el.dataset.id];
        c.counts[x.id] = clamp((c.counts[x.id] || 0) + Number(el.dataset.value), 0, x.counter.max);
      }
    }, gargantActions)
  };

  // ---------- Spearhead ----------

  function spearheadMode(id, slot) {
    const S = DATA.spearheads[id];
    const units = S.units || [];
    const REG = T.byId(S.regiment);
    const ENH = T.byId(T.held(S.enhancements)); // held by your general
    // Everything your general holds dies with them, whichever button is used.
    const GENERAL = units.concat(S.perTurn).filter((x) => x.general).map((x) => x.id).concat(Object.keys(ENH));
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const once = (c) => picked(c).filter((x) => x.kind === "battle");
    const perTurn = (c) => S.perTurn.concat(picked(c).filter((x) => x.kind === "turn"));

    const choose = (c) => fold("army", "Your Spearhead", !!c.deploy,
      `<h3>Regiment ability</h3>
      <div class="segs wrap">${S.regiment.map((x) => seg("regiment", x.id, esc(x.name), c.regiment === x.id)).join("")}</div>
      <h3>Enhancement for your general</h3>
      <div class="segs wrap">${S.enhancements.map((x) => seg("enhancement", x.id, esc(x.name), c.enhancement === x.id)).join("")}</div>
      <div class="options picked">${picked(c).map((x) => T.heldCard(x, c, { src: srcOf(x) })).join("")}</div>`);

    // An ability that each unit can use once per turn.
    function unitsPanel(c) {
      const x = S.eachUnit;
      if (!x) return "";
      const rows = c.deploy ? "" : `<div class="units">${units.map((u) => {
        const dead = T.silenced(u, c);
        const used = !!c.perTurn[`${x.id}-${u.id}`];
        return `<div class="unit${dead ? " dead" : ""}"><strong>${esc(u.name)}</strong>
            <div class="segs"><button class="${used ? "active" : ""}" data-action="turn-toggle" data-id="${x.id}-${u.id}" aria-pressed="${used}" aria-label="${esc(x.name)}, ${esc(u.name)}"${dead ? " disabled" : ""}>${used ? "Used" : esc(x.short)}</button>${deadButton("holder-dead", u.id, u.name, dead)}</div></div>`;
      }).join("")}</div>`;
      return `<section class="feature">${card(x, { src: srcOf(x) })}${rows}</section>`;
    }

    // Swapping a choice clears its ticks.
    const clear = (c, list) => list.forEach((x) => {
      delete c.opb.used[x.id];
      delete c.perTurn[x.id];
    });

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
        const items = once(c);
        if (c.deploy) return T.deployPanel(items, c, mode, "Pick your regiment ability and enhancement below.") + choose(c) + unitsPanel(c);
        return `${unitsPanel(c)}
          <section class="panel turn">
            <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${SPEARHEAD_TURNS})</small></h2>
            ${T.pips(c.turn, SPEARHEAD_TURNS, true)}
            ${T.onceReminder(items, c, mode)}
            ${T.perTurnList(perTurn(c), c)}
            ${turnNav(c.turn, SPEARHEAD_TURNS)}
          </section>
          ${items.length ? T.oncePanel(items, c, mode) : ""}${choose(c)}`;
      },
      actions: {
        regiment(c, el) {
          clear(c, S.regiment);
          c.regiment = el.dataset.value;
        },
        enhancement(c, el) {
          clear(c, S.enhancements);
          c.enhancement = el.dataset.value;
        },
        "holder-dead"(c, el) {
          const ids = GENERAL.includes(el.dataset.id) ? GENERAL : [el.dataset.id];
          if (c.opb.dead && c.opb.dead[el.dataset.id]) return ids.forEach((x) => T.revive(c, x));
          c.opb.dead = Object.assign({}, c.opb.dead, Object.fromEntries(ids.map((x) => [x, true])));
        },
        turn: stepTurn(SPEARHEAD_TURNS)
      }
    };
    return mode;
  }

  // ---------- Armies of Renown ----------

  // Matriarch's Mob: c.perTurn.heard is this turn's pick.
  function heardPanel(army, c) {
    const H = army.heard;
    if (!H || !c.turn) return "";
    const now = H.effects.find((x) => x.id === c.perTurn.heard);
    return `<section class="feature">
        <h2>${esc(H.name)}</h2>
        <p class="hint">${esc(H.timing)}. Pick one.</p>
        <div class="segs wrap">${H.effects.map((x) => seg("heard", x.id, esc(x.name), now === x, ` aria-pressed="${now === x}"`)).join("")}</div>
        ${now ? `<p class="outcome explain">${esc(now.effect)}</p>` : `<ul class="effect">${H.effects.map((x) => `<li><strong>${esc(x.name)}</strong> ${esc(x.effect)}</li>`).join("")}</ul>`}
      </section>`;
  }

  T.start({
    faction: "Sons of Behemat",
    key: "behemat-tracker-v1",
    undoKey: "behemat-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Sons of Behemat ones, so Take a Run at It, Argy Bargy, Wrathful Rampaging, The Big One, and the battletome's formations, enhancements and lores don't apply.",
    armyPanel: heardPanel,
    armyActions: {
      heard(c, el) {
        const id = el.dataset.value;
        if (c.perTurn.heard === id) delete c.perTurn.heard;
        else c.perTurn.heard = id;
      }
    },
    modes: [battletome, spearheadMode("wallsmasher", "ws"), spearheadMode("lobbas", "sl")]
  });
})();
