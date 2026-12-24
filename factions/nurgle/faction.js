// Maggotkin of Nurgle: DISEASED enemy units and Feculent Gnarlmaws
// (battletome), the sequence of CYCLE abilities (Cycle of Corruption and
// Bubonic Cell), Gnarlmaws (Gardeners of Nurgle) and disease points (Bleak
// Host).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const TR = DATA.traits;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const MAX_POINTS = 7; // disease points
  const MAX_MAWS = 2; // Blighted Regrowth needs 0, and Horticulous Slimux at most 1
  const MAX_COUNT = 99;
  const NAME_LENGTH = 40;

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const srcOf = (x) => `${x.source} · ${x.timing}`;
  const names = (list) => list.map((x) => x.name).join(", ");
  const d3 = () => Math.ceil(T.d6() / 2);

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

  const turnHead = (c, last) => `<h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${last})</small></h2>
    ${T.pips(c.turn, last, true)}`;

  // ---------- Battletome: DISEASED enemy units ----------

  // c.foes lists the enemy units: { n, name, sick, dead }. c.progenitor is the
  // `n` of the plague progenitor, or 0. c.burst counts the DISEASED units
  // destroyed whose Burst Pustules roll is still to come. c.perTurn.rolls has
  // this turn's D3 rolls for Wracked with Disease (n -> roll).
  function foeName(c, u) {
    const same = c.foes.filter((x) => x.name === u.name);
    return u.name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }

  const foeBy = (c, n) => c.foes.find((x) => x.n === Number(n));
  const isTallyband = (c) => c.formation === "tallyband";

  function foeRow(c, u) {
    const name = foeName(c, u);
    const first = isTallyband(c) && c.progenitor === u.n;
    const roll = c.perTurn.wracked && c.perTurn.rolls && !u.dead ? c.perTurn.rolls[u.n] : 0;
    const notes = [first ? "Plague progenitor" : "", roll ? `Wracked: ${roll} mortal damage` : ""].filter(Boolean).join(" · ");
    const btn = (action, label, aria, on) => `<button class="small${on ? " active" : ""}" data-action="${action}" data-id="${u.n}" aria-pressed="${!!on}" aria-label="${esc(aria)}">${label}</button>`;
    const buttons = [
      u.dead ? "" : btn("foe-sick", u.sick ? "Diseased" : "Disease", `${name}: diseased`, u.sick),
      c.deploy && isTallyband(c) && (first || !c.progenitor) ? btn("foe-progenitor", "Progenitor", `${name}: plague progenitor`, first) : "",
      c.deploy ? `<button class="small" data-action="foe-remove" data-id="${u.n}" aria-label="${esc(`Remove ${name}`)}">✕</button>`
        : btn("foe-dead", "Dead", `${name}: destroyed`, u.dead)
    ].join("");
    return `<div class="unit${u.sick ? " sick" : ""}${u.dead ? " dead" : ""}"><strong>${esc(name)}${notes ? `<small>${esc(notes)}</small>` : ""}</strong>${buttons}</div>`;
  }

  function diseasePanel(c) {
    const alive = c.foes.filter((u) => !u.dead);
    const sick = alive.filter((u) => u.sick);
    const all = alive.length > 0 && sick.length === alive.length;
    const burst = c.burst
      ? `<div class="always"><span class="tag">Burst Pustules${c.burst > 1 ? ` ×${c.burst}` : ""}</span>
          <p class="hint status">Roll a dice. On a 3+, tap Disease on another enemy unit within 9" of the one that was destroyed.</p>
          <button class="small" data-action="burst-done">Done</button></div>` : "";
    const wracked = !c.deploy && sick.length && !c.perTurn.wracked
      ? `<button class="primary" data-action="wracked">${esc(TR.wracked.name)}: roll ${sick.length} D3 for me</button>` : "";
    return `<section class="feature">
        <h2>Diseased enemy units: ${sick.length}${alive.length ? ` <small>of ${alive.length}</small>` : ""}</h2>
        ${c.foes.length ? "" : '<p class="hint status">Add your opponent\'s units, then tap Disease on each one as it becomes DISEASED.</p>'}
        ${c.foes.length ? `<div class="units">${c.foes.map((u) => foeRow(c, u)).join("")}</div>` : ""}
        ${burst}
        ${all && !c.deploy ? '<p class="hint status">Every enemy unit you added is DISEASED, so you can pick Mutate at the end of the turn.</p>' : ""}
        ${wracked}
        <form class="inline" data-action="foe-add">
          <input name="names" maxlength="400" placeholder="Enemy units, split by commas" aria-label="Enemy units to add, split by commas" autocomplete="off">
          <button type="submit" class="small">Add</button>
        </form>
        <div class="explain">
          <p class="hint">${esc(DATA.diseaseNote)}</p>
          <div class="stack">${[TR.burst, TR.remedies].map((x) => card(x, { src: x.timing })).join("")}</div>
        </div>
      </section>`;
  }

  const diseaseActions = {
    "foe-add"(c, el) {
      const typed = el.elements.names.value.split(",").map((x) => x.trim().slice(0, NAME_LENGTH)).filter(Boolean);
      (typed.length ? typed : ["Enemy unit"]).forEach((name) => {
        c.foes.push({ n: Math.max(0, ...c.foes.map((u) => u.n)) + 1, name, sick: false, dead: false });
      });
    },
    "foe-remove"(c, el) {
      const u = foeBy(c, el.dataset.id);
      if (c.progenitor === u.n) setProgenitor(c, 0);
      c.foes = c.foes.filter((x) => x !== u);
    },
    "foe-sick"(c, el) {
      const u = foeBy(c, el.dataset.id);
      u.sick = !u.sick;
    },
    "foe-dead"(c, el) {
      const u = foeBy(c, el.dataset.id);
      u.dead = !u.dead;
      if (u.sick) c.burst = Math.max(0, c.burst + (u.dead ? 1 : -1));
    },
    "foe-progenitor"(c, el) {
      const n = Number(el.dataset.id);
      setProgenitor(c, c.progenitor === n ? 0 : n);
    },
    "burst-done"(c) {
      c.burst = Math.max(0, c.burst - 1);
    },
    wracked(c) {
      c.perTurn.wracked = true;
      c.perTurn.rolls = Object.fromEntries(c.foes.filter((u) => u.sick && !u.dead).map((u) => [u.n, d3()]));
    }
  };

  // Picking the plague progenitor also marks the formation's ability as used.
  function setProgenitor(c, n) {
    c.progenitor = n;
    if (n) c.opb.used["f-progenitor"] = T.turnLabel(0);
    else delete c.opb.used["f-progenitor"];
  }

  // ---------- Feculent Gnarlmaws ----------

  // In the battletome, c.maws is null until the number changes in the battle.
  // Until then it is 1 if you started with one.
  const mawsOf = (c) => (c.maws === null ? (c.opb.enabled.gnarlmaw ? 1 : 0) : c.maws);

  function mawPanel(c) {
    if (c.deploy) return "";
    const n = mawsOf(c);
    return `<section class="panel">
        <h2>Feculent Gnarlmaws on the battlefield</h2>
        ${counter("maws", n, MAX_MAWS, "Feculent Gnarlmaw")}
        <div class="stack">${n ? DATA.gnarlmaw.map((x) => card(x, { src: x.timing })).join("")
          : card(TR.regrowth, { src: TR.regrowth.timing, extra: '<button class="primary" data-action="maws" data-value="1">Set one up</button>' })}</div>
      </section>`;
  }

  // ---------- Battletome ----------

  const onceItems = (c) => (isTallyband(c) ? [T.formationOf(DATA.formations, c).ability] : []).concat(T.pickedRules(DATA.options, "battle", c));
  const perTurnItems = (c) => [TR.blessed, TR.wracked, TR.ceaseless].concat(
    T.formationTurn(DATA.formations, c),
    T.pickedRules(DATA.options, "turn", c));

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
      foes: [],
      progenitor: 0,
      burst: 0,
      maws: null,
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Add your opponent's units, then pick your battle formation and enhancements below.") +
          diseasePanel(c) + armyPanel(c) + T.loresPanel(DATA.lores);
      }
      return `${diseasePanel(c)}
        <section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${T.onceReminder(once.filter((x) => x.id !== "f-progenitor"), c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${mawPanel(c)}${T.oncePanel(once, c, battletome)}${armyPanel(c)}${T.loresPanel(DATA.lores)}`;
    },
    actions: Object.assign({
      turn: stepTurn(T.TURNS),
      maws(c, el) {
        c.maws = clamp(mawsOf(c) + Number(el.dataset.value), 0, MAX_MAWS);
      }
    }, diseaseActions)
  };

  // ---------- CYCLE abilities (Cycle of Corruption and Bubonic Cell) ----------

  // c.sets holds the battle rounds in which the ability was rolled or picked
  // (round -> place in the list, from 0). In every other round it is the next
  // one after the round before.
  const freshCycle = () => ({ sets: {} });

  function ripeIn(list, c, round) {
    for (let r = round; r > 0; r--) {
      if (r in c.sets) return (c.sets[r] + round - r) % list.length;
    }
    return -1;
  }

  const cycleRound = (c) => (c.deploy ? 0 : T.roundOf(c.turn));

  // opts: { title, rule (text), last (battle rounds in the battle), turning:
  // show Ever Turning }
  function cyclePanel(list, c, opts) {
    const round = cycleRound(c);
    if (!round) return "";
    const now = ripeIn(list, c, round);
    if (now < 0) {
      return `<section class="feature">
          <h2>${esc(opts.title)}</h2>
          <p class="hint status">Roll a dice at the start of the first battle round${list.length < 6 ? `, rolling again on ${list.length + 1} or more` : ""}.</p>
          <div class="dice">${list.slice(0, 6).map((x, i) => `<button class="die" data-action="cycle-set" data-value="${i}" aria-label="Rolled ${i + 1}: ${esc(x.name)}">${i + 1}</button>`).join("")}<button class="die random" data-action="cycle-random" title="Roll for me" aria-label="Roll for me">🎲</button></div>
          <ol class="effect explain">${list.map((x) => `<li>${esc(x.name)}</li>`).join("")}</ol>
        </section>`;
    }
    const x = list[now];
    const next = list[(now + 1) % list.length];
    return `<section class="feature">
        <h2>${esc(opts.title)} <small>${now + 1} of ${list.length}</small></h2>
        ${x.turn ? T.perTurnList([x], c) : card(x, { src: x.timing })}
        ${round < opts.last ? `<p class="hint status">Next battle round: ${esc(next.name)}.</p>` : ""}
        <p class="hint">${esc(opts.rule)}</p>
        ${opts.turning ? `<div class="segs"><button class="small" data-action="cycle-next">Ever Turning: ${esc(next.name)}</button></div>` : ""}
        <details class="pick-section" data-key="cycle"><summary>Change the current ability</summary>
          <div class="segs wrap">${list.map((y, i) => seg("cycle-set", i, `${i + 1} ${esc(y.name)}`, i === now)).join("")}</div></details>
      </section>`;
  }

  const setCycle = (c, i) => {
    c.sets[cycleRound(c)] = i;
  };
  const cycleActions = (list) => ({
    "cycle-set": (c, el) => setCycle(c, Number(el.dataset.value)),
    "cycle-random"(c) {
      let roll = T.d6();
      while (roll > list.length) roll = T.d6();
      setCycle(c, roll - 1);
    },
    "cycle-next": (c) => setCycle(c, (ripeIn(list, c, cycleRound(c)) + 1) % list.length)
  });

  // ---------- Spearhead widgets ----------

  // Each makes { fresh, panel(c), actions } for a Spearhead's data.
  const SPEARHEAD_WIDGETS = {
    // Bleak Host: c.points is the disease points, c.perTurn.embrace this
    // turn's rolls for Nurgle's Embrace, and c.desecrated the number of
    // desecrated objectives.
    embrace: (S) => ({
      fresh: () => ({ points: 0, desecrated: 0 }),
      panel(c) {
        if (c.deploy) return "";
        const rolls = c.perTurn.embrace || [];
        const hits = rolls.filter((x) => x >= 5).length;
        return `<section class="feature">
            <h2>Disease points: ${c.points} <small>of ${MAX_POINTS}</small></h2>
            <p class="hint">${esc(S.diseased.effect)}</p>
            ${counter("points", c.points, MAX_POINTS, "disease point")}
            <div class="always">${card(S.embrace, { src: S.embrace.timing })}
              ${rolls.length ? `<p class="hint status">Rolled this turn: ${rolls.join(", ")}. ${hits ? `${plural(hits, "roll")} of 5+, for 1 mortal damage each.` : "No 5+."}</p>` : ""}
              <button class="primary" data-action="embrace" ${c.points ? "" : "disabled"}>Spend 1 and roll</button></div>
            ${c.enhancement === "e-gardener" || c.desecrated ? `<h3>Desecrated objectives</h3>${counter("desecrated", c.desecrated, MAX_COUNT, "desecrated objective")}` : ""}
          </section>`;
      },
      actions: {
        points(c, el) {
          c.points = clamp(c.points + Number(el.dataset.value), 0, MAX_POINTS);
        },
        embrace(c) {
          if (!c.points) return;
          c.points -= 1;
          c.perTurn.embrace = (c.perTurn.embrace || []).concat(T.d6());
        },
        desecrated(c, el) {
          c.desecrated = clamp(c.desecrated + Number(el.dataset.value), 0, MAX_COUNT);
        }
      }
    }),
    cycle: (S) => ({
      fresh: freshCycle,
      panel: (c) => cyclePanel(S.cycle, c, { title: "Cycle of Corruption", rule: S.cycleRule, last: SPEARHEAD_TURNS / 2 }),
      actions: cycleActions(S.cycle)
    })
  };

  // ---------- Spearhead ----------

  function spearheadMode(id, slot) {
    const S = DATA.spearheads[id];
    const W = SPEARHEAD_WIDGETS[S.widget](S);
    const A = S.arrivals;
    const REG = T.byId(S.regiment);
    const ENH = T.byId(T.held(S.enhancements)); // held by your general
    const arrivals = A ? A.units.map((u) => Object.assign({}, A.rule, { id: u.id, name: `${u.name}: ${A.rule.name}` })) : [];
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const once = (c) => arrivals.concat(picked(c).filter((x) => x.kind === "battle"));
    const perTurn = (c) => picked(c).filter((x) => x.kind === "turn");

    const choose = (c) => fold("army", "Your Spearhead", !!c.deploy,
      `<h3>Regiment ability</h3>
      <div class="segs wrap">${S.regiment.map((x) => seg("regiment", x.id, esc(x.name), c.regiment === x.id)).join("")}</div>
      <h3>Enhancement for your general</h3>
      <div class="segs wrap">${S.enhancements.map((x) => seg("enhancement", x.id, esc(x.name), c.enhancement === x.id)).join("")}</div>
      <div class="options picked">${picked(c).map((x) => T.heldCard(x, c, { src: srcOf(x) })).join("")}</div>`);

    // The units that arrive later in the battle.
    function reserve(c) {
      const waiting = A ? A.units.filter((u) => !c.opb.used[u.id]) : [];
      if (!waiting.length) return "";
      const text = T.roundOf(c.turn) < A.from ? `can arrive from battle round ${A.from}` : "can arrive now";
      return `<p class="reminder">Off the battlefield: ${esc(names(waiting))}. They ${text}.</p>`;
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
      fresh: (prev) => Object.assign({
        deploy: true,
        turn: 1,
        perTurn: {},
        regiment: (prev && prev.regiment) || "",
        enhancement: (prev && prev.enhancement) || "",
        opb: T.freshOnce(prev)
      }, W.fresh()),
      turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
      render(c) {
        const items = once(c);
        if (c.deploy) {
          return T.deployPanel(items, c, mode, ["Pick your regiment ability and enhancement below.", S.arrivalNote].filter(Boolean).join(" ")) + choose(c);
        }
        return `${W.panel(c)}
          <section class="panel turn">
            ${turnHead(c, SPEARHEAD_TURNS)}
            ${reserve(c)}
            ${T.onceReminder(items.filter((x) => !arrivals.includes(x)), c, mode)}
            ${T.perTurnList(perTurn(c), c)}
            ${turnNav(c.turn, SPEARHEAD_TURNS)}
          </section>
          ${T.oncePanel(items, c, mode)}${choose(c)}`;
      },
      actions: Object.assign({
        regiment(c, el) {
          clear(c, S.regiment);
          c.regiment = el.dataset.value;
        },
        enhancement(c, el) {
          clear(c, S.enhancements);
          S.enhancements.forEach((x) => T.revive(c, x.id));
          c.enhancement = el.dataset.value;
        },
        turn: stepTurn(SPEARHEAD_TURNS)
      }, W.actions)
    };
    return mode;
  }

  // ---------- Armies of Renown ----------

  const ARMIES = T.byId(DATA.armies);

  // Gardeners of Nurgle: c.maws is the number of Feculent Gnarlmaws. The
  // abilities in the army's `planters` get a button that sets one up and ticks
  // the ability off.
  const plantUsed = (x, c) => (x.kind === "battle" ? c.opb.used[x.id] : c.perTurn[x.id]);

  function gardenPanel(army, c) {
    const planters = c.turn ? T.held(army.abilities.filter((x) => army.planters.includes(x.id) && (!x.optional || c.opb.enabled[x.id]))) : [];
    const button = (x) => {
      const off = plantUsed(x, c) || (x.optional && T.silenced(x, c));
      return `<button class="small" data-action="plant" data-id="${x.id}" ${off ? "disabled" : ""}>${esc(x.name)}: +1</button>`;
    };
    return `<section class="feature">
        <h2>Feculent Gnarlmaws on the battlefield</h2>
        ${counter("maws", c.maws, MAX_COUNT, "Feculent Gnarlmaw")}
        ${planters.length ? `<div class="segs wrap">${planters.map(button).join("")}</div>` : ""}
        <p class="hint">Horticulous Slimux's Cultivating the Garden of Nurgle can also set one up.</p>
        <div class="stack explain">${DATA.gnarlmaw.filter((x) => x.id !== "blossom").map((x) => card(x, { src: x.timing })).join("")}</div>
      </section>`;
  }

  const WIDGETS = {
    cycle: {
      fresh: freshCycle,
      panel: (army, c) => cyclePanel(army.cycle, c, { title: "Ripe this battle round", rule: "The next ability in the sequence is ripe each battle round, going back to the first after the seventh. On a 12+, Ever Turning lets you pick any of them.", last: T.ROUNDS, turning: true })
    },
    garden: { fresh: () => ({ maws: 0 }), panel: gardenPanel }
  };

  T.start({
    faction: "Maggotkin of Nurgle",
    key: "nurgle-tracker-v1",
    undoKey: "nurgle-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Maggotkin of Nurgle ones, so Blessed by the Plaguefather, Wracked with Disease, and the battletome's formations, enhancements and lores don't apply.",
    freshArmy: (army) => WIDGETS[army.widget].fresh(),
    armyPanel: (army, c) => WIDGETS[army.widget].panel(army, c),
    armyActions: Object.assign({
      maws(c, el) {
        c.maws = clamp(c.maws + Number(el.dataset.value), 0, MAX_COUNT);
      },
      plant(c, el) {
        const x = ARMIES.gardeners.abilities.find((a) => a.id === el.dataset.id);
        if (plantUsed(x, c)) return;
        if (x.kind === "battle") c.opb.used[x.id] = T.turnLabel(c.turn);
        else c.perTurn[x.id] = true;
        c.maws = clamp(c.maws + 1, 0, MAX_COUNT);
      }
    }, cycleActions(ARMIES.cycle.cycle)),
    modes: [battletome, spearheadMode("bleak", "bh"), spearheadMode("bubonic", "bc")]
  });
})();
