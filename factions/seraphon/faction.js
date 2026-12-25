// Seraphon: the Great Plan and the asterisms it unlocks (battletome), units
// prophesying doom (Envoys of Tepok), celestial nodes (Starborne Warhost),
// hidden units (Sunblooded Prowlers) and Blot Toads (Claws of Tepok).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const TETAXI = "Blessed Tetaxi";
  const STAGES = T.byId(DATA.stages);

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const srcOf = (x) => `${x.source} · ${x.timing}`;
  const plain = (x, opts) => card(x, Object.assign({ src: x.timing }, opts));

  // −1 / value / +1 counter.
  const counter = (action, value, max, label) => `<div class="counter">
      <button data-action="${action}" data-value="-1" ${value > 0 ? "" : "disabled"} aria-label="Remove one ${label}">−1</button>
      <span class="count-value" aria-live="polite">${value}</span>
      <button data-action="${action}" data-value="1" ${value < max ? "" : "disabled"} aria-label="Add one ${label}">+1</button>
    </div>`;

  // One line with buttons. `note` is text; `now` colours it, and `rule` hides it
  // in compact mode.
  const row = (name, note, buttons, o) => {
    const { on, dead, now, rule } = o || {};
    const cls = now ? "now" : rule ? "explain" : "";
    return `<div class="row${on ? " on" : ""}${dead ? " dead" : ""}"><strong>${esc(name)}${note ? ` <small${cls ? ` class="${cls}"` : ""}>${esc(note)}</small>` : ""}</strong>${buttons}</div>`;
  };
  const rowButton = (action, id, label, aria, on, off) =>
    `<button class="small${on ? " active" : ""}" data-action="${action}" data-id="${esc(id)}" aria-label="${esc(aria)}" aria-pressed="${!!on}"${off ? " disabled" : ""}>${esc(label)}</button>`;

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

  // ---------- Battletome: the Great Plan ----------

  // c.plan lists the stages picked for the army, and c.done the completed ones
  // (id -> turn label). c.seen is the asterisms witnessed (id -> turn label),
  // and c.starUsed the battle round each was last used in. c.casts counts
  // spells and prayers for Awaken the Ley Lines.
  const doneCount = (c) => c.plan.filter((id) => c.done[id]).length;
  const seenCount = (c) => Object.keys(c.seen).length;
  // One asterism in deployment, and one for each completed stage.
  const toWitness = (c) => 1 + doneCount(c) - seenCount(c);
  const now = (c) => T.turnLabel(c.deploy ? 0 : c.turn);

  function witnessPicker(c) {
    const n = toWitness(c);
    if (n <= 0) return "";
    return `<h3>Pick ${n === 1 ? "an asterism" : `${n} asterisms`} to witness</h3>
      <div class="segs wrap">${DATA.asterisms.filter((x) => !c.seen[x.id]).map((x) => seg("witness", x.id, esc(x.name), false)).join("")}</div>`;
  }

  function planSetup(c) {
    const full = c.plan.length >= DATA.planSize;
    return `<section class="feature">
        <h2>The Great Plan: ${c.plan.length} <small>of ${DATA.planSize} stages</small></h2>
        <p class="hint status">${full ? "These are kept for your next battle." : `Tap the ${DATA.planSize} stages on your roster.`}</p>
        <div class="rows">${DATA.stages.map((x) => {
          const on = c.plan.includes(x.id);
          return row(x.name, x.condition, rowButton("plan", x.id, on ? "Picked" : "Pick", `${x.name} is in your Great Plan`, on, full && !on), { on, rule: true });
        }).join("")}</div>
        <div class="stack explain">${plain(DATA.plan)}</div>
      </section>
      <section class="feature">
        <h2>Will of the Old Ones</h2>
        ${witnessPicker(c)}
        ${seenCount(c) ? `<div class="rows">${DATA.asterisms.filter((x) => c.seen[x.id]).map((x) =>
          row(x.name, "Witnessed", rowButton("unwitness", x.id, "Change", `Change ${x.name}`), { on: true, now: true })).join("")}</div>` : ""}
        <div class="stack explain">${DATA.asterisms.map((x) => plain(x)).join("")}</div>
      </section>`;
  }

  function planPanel(c) {
    const round = T.roundOf(c.turn);
    const stage = (id) => {
      const x = STAGES[id];
      const done = c.done[id];
      const early = !done && x.from && round < x.from;
      const short = !done && x.count && c.casts < x.count;
      const note = done ? `Completed · ${done}` : x.condition;
      return row(x.name, note,
        rowButton("stage", id, done ? "Completed" : "Complete", `${x.name} is completed`, !!done, early || short) +
        (x.count && !done ? counter("casts", c.casts, 99, "spell or prayer") : ""),
        { on: !!done, now: !!done, rule: !done });
    };
    return `<section class="feature">
        <h2>The Great Plan: ${doneCount(c)} <small>of ${c.plan.length} completed</small></h2>
        ${c.plan.length < DATA.planSize ? `<p class="warn">You have picked ${c.plan.length} of ${DATA.planSize} stages. Go back to deployment to pick the rest.</p>` : ""}
        ${c.plan.length ? `<div class="rows">${c.plan.map(stage).join("")}</div>` : ""}
        ${witnessPicker(c)}
        <div class="stack explain">${plain(DATA.heed)}</div>
      </section>
      ${asterismPanel(c)}`;
  }

  function asterismPanel(c) {
    const round = T.roundOf(c.turn);
    const seen = DATA.asterisms.filter((x) => c.seen[x.id]);
    if (!seen.length) return "";
    const targets = 1 + (seen.length >= DATA.extraTargetAt ? 1 : 0);
    const hunter = DATA.options[0].items.find((x) => x.id === "hunter");
    const bonus = c.opb.enabled.hunter && c.marks.hunter && !T.silenced(Object.assign({ holder: true }, hunter), c);
    return `<section class="panel">
        <h2>Asterisms witnessed: ${seen.length} <small>of ${DATA.asterisms.length}</small></h2>
        <p class="hint status">Each can be used once per battle round, on ${targets === 1 ? "1 unit" : `up to ${targets} units`}${bonus ? ", plus the Chosen Hunter" : ""}.${targets === 1 ? ` Witness ${DATA.extraTargetAt} to pick a second unit.` : ""}</p>
        <div class="opb-list">${seen.map((x) => {
          const used = c.starUsed[x.id] === round;
          return `<div class="opb${used ? " used" : ""}${T.phaseClass(x)}">
            <button class="opb-toggle" data-action="star" data-id="${x.id}" aria-pressed="${used}">${used ? "Used" : "Available"}</button>
            <div class="opb-body"><div class="opb-name">${esc(x.name)}</div><div class="opb-meta">${esc(x.timing)}</div><div class="opb-effect">${esc(x.effect)}</div></div>
          </div>`;
        }).join("")}</div>
      </section>`;
  }

  const planActions = {
    plan(c, el) {
      const { id } = el.dataset;
      if (c.plan.includes(id)) {
        c.plan = c.plan.filter((x) => x !== id);
        if (c.done[id]) undoStage(c, id);
      } else if (c.plan.length < DATA.planSize) c.plan = DATA.stages.map((x) => x.id).filter((x) => x === id || c.plan.includes(x));
    },
    stage(c, el) {
      const { id } = el.dataset;
      if (c.done[id]) undoStage(c, id);
      else c.done[id] = now(c);
    },
    witness(c, el) {
      if (toWitness(c) > 0) c.seen[el.dataset.value] = now(c);
    },
    unwitness(c, el) {
      forget(c, el.dataset.id);
    },
    star(c, el) {
      const { id } = el.dataset;
      const round = T.roundOf(c.turn);
      if (c.starUsed[id] === round) delete c.starUsed[id];
      else c.starUsed[id] = round;
    },
    casts(c, el) {
      c.casts = clamp(c.casts + Number(el.dataset.value), 0, 99);
    }
  };

  function forget(c, id) {
    delete c.seen[id];
    delete c.starUsed[id];
  }

  // Taking back a stage also takes back the newest asterism, if it was
  // already picked.
  function undoStage(c, id) {
    delete c.done[id];
    if (toWitness(c) < 0) forget(c, Object.keys(c.seen).pop());
  }

  // ---------- Battletome: enhancements with something to track ----------

  const optionOf = (id) => T.held(DATA.options.flatMap((g) => g.items)).find((x) => x.id === id);
  const active = (id, c) => c.opb.enabled[id] && !T.silenced(optionOf(id), c);

  // c.marks says if the Chosen Hunter's target is destroyed. c.time is the
  // stored time points for Lord of Space and Time, and c.timeSpent the turn
  // they were used in.
  function enhancementPanel(c) {
    let html = "";
    if (active("hunter", c)) {
      const { watch } = optionOf("hunter");
      const done = !!c.marks.hunter;
      html += `<div class="always"><span class="tag">Chosen Hunter</span>
        <p class="hint status">${esc(done ? watch.after : watch.before)}</p>
        <button class="small${done ? " active" : ""}" data-action="mark" data-id="hunter" aria-pressed="${done}">${esc(watch.target)}: ${done ? "destroyed" : "mark destroyed"}</button></div>`;
    }
    if (active("crest", c)) {
      html += `<div class="always"><span class="tag">Crest of Chotec</span><p class="hint status">Range ${6 + 2 * seenCount(c)}" with ${seenCount(c)} asterism${seenCount(c) === 1 ? "" : "s"} witnessed.</p></div>`;
    }
    if (active("soa-time", c)) {
      const ready = c.time >= DATA.timeNeeded;
      html += `<div class="always"><span class="tag">Lord of Space and Time</span>
        ${c.timeSpent
          ? `<p class="hint status">Used · ${esc(c.timeSpent)}</p><button class="small active" data-action="time-spend" aria-pressed="true">Used</button>`
          : `<p class="hint status">${ready ? "You have enough stored time to halve the Move of up to 3 enemy units at the end of your turn." : `Stored time points: you need ${DATA.timeNeeded}.`}</p>
            ${counter("time", c.time, 99, "stored time point")}
            ${ready ? '<button class="small" data-action="time-spend" aria-pressed="false">Use it</button>' : ""}`}</div>`;
    }
    return html;
  }

  const enhancementActions = {
    mark(c, el) {
      const { id } = el.dataset;
      if (c.marks[id]) delete c.marks[id];
      else c.marks[id] = true;
    },
    time(c, el) {
      c.time = clamp(c.time + Number(el.dataset.value), 0, 99);
    },
    "time-spend"(c) {
      c.timeSpent = c.timeSpent ? "" : now(c);
    }
  };

  // ---------- Battletome ----------

  const onceItems = (c) => T.pickedRules(DATA.options, "battle", c);
  const perTurnItems = (c) => T.formationTurn(DATA.formations, c).concat(T.pickedRules(DATA.options, "turn", c));
  const reference = (c) => fold("army", "Your army", !!c.deploy, T.armyPicks(DATA, c)) +
    `<div class="explain">${fold("engine", "Realmshaper Engine", false, `<div class="options">${DATA.engine.map((x) => plain(x)).join("")}</div>`)}</div>` +
    T.loresPanel(DATA.lores);

  const battletome = {
    id: "battletome",
    slot: "bt",
    picks: DATA, // battle formations and options, for the season dropdown
    name: "Battletome",
    fresh: (prev) => ({
      deploy: true,
      turn: 1,
      perTurn: {},
      plan: ((prev && prev.plan) || []).slice(),
      done: {},
      seen: {},
      starUsed: {},
      casts: 0,
      marks: {},
      time: 0,
      timeSpent: "",
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: now,
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Pick your stages of the Great Plan and your first asterism, then your battle formation and enhancements below.") +
          planSetup(c) + reference(c);
      }
      return `${planPanel(c)}
        <section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${T.onceReminder(once, c, battletome)}
          ${enhancementPanel(c)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${T.oncePanel(once, c, battletome)}${reference(c)}`;
    },
    actions: Object.assign({ turn: stepTurn(T.TURNS) }, planActions, enhancementActions)
  };

  // ---------- Spearhead widgets ----------

  // Each has { fresh, panel(S, c), actions }. The panel also shows in
  // deployment.
  const SPEARHEAD_WIDGETS = {
    // Sunblooded Prowlers: c.arrived says which hidden units are set up, and
    // c.venomites if the general's Venomites token is on the battlefield.
    hidden: {
      fresh: () => ({ arrived: [false, false, false], venomites: true }),
      panel(S, c) {
        const wait = c.deploy || T.roundOf(c.turn) < S.arrive;
        const left = c.arrived.filter((x) => !x).length;
        const token = !c.deploy && c.enhancement === "e-venomites"
          ? row("Venomites token", c.venomites ? "On the battlefield" : "Removed", rowButton("venomites", "token", "Removed", "The Venomites token is removed", !c.venomites), { on: c.venomites, now: c.venomites })
          : "";
        return `<section class="feature">
            <h2>Hidden Hunters: ${left} <small>still hidden</small></h2>
            <p class="hint status">${wait ? `Don't set these up yet. They can arrive from battle round ${S.arrive}.` : left ? "Hidden units can arrive in your movement phase." : "Every hidden unit has arrived."}</p>
            <div class="rows">${S.hidden.map((x, i) => row(x, c.arrived[i] ? "On the battlefield" : "Hidden",
              rowButton("arrived", i, "Arrived", `${x} arrived`, c.arrived[i], wait && !c.arrived[i]), { on: c.arrived[i], now: c.arrived[i] })).join("")}${token}</div>
            <div class="stack explain">${plain(S.ambush)}</div>
          </section>`;
      },
      actions: {
        arrived(c, el) {
          const i = Number(el.dataset.id);
          c.arrived[i] = !c.arrived[i];
        },
        venomites(c) {
          c.venomites = !c.venomites;
        }
      }
    },
    // Claws of Tepok: c.toads says which Blot Toad markers are on the
    // battlefield.
    toads: {
      fresh: () => ({ toads: [true, true] }),
      panel(S, c) {
        const names = ["Blot Toad from your territory", "Blot Toad from enemy territory"];
        const rows = c.enhancement === "e-fury"
          ? `<div class="rows">${names.map((x, i) => row(x, c.toads[i] ? "On the battlefield" : "Removed",
            rowButton("toad", i, "Removed", `${x} is removed`, !c.toads[i]), { on: c.toads[i], now: c.toads[i] })).join("")}</div>`
          : "";
        return `<section class="feature${c.deploy || rows ? "" : " explain"}">
            <h2>Blot Toads: ${c.toads.filter(Boolean).length} <small>of ${c.toads.length}</small></h2>
            ${c.deploy ? '<p class="hint status">Place one in your territory and one in enemy territory.</p>' : rows}
            <div class="stack explain">${plain(S.toad)}${plain(S.dispersed)}</div>
          </section>`;
      },
      actions: {
        toad(c, el) {
          const i = Number(el.dataset.id);
          c.toads[i] = !c.toads[i];
        }
      }
    }
  };
  const NO_WIDGET = { fresh: () => ({}), panel: () => "", actions: {} };

  // ---------- Spearhead ----------

  function spearheadMode(id, slot) {
    const S = DATA.spearheads[id];
    const W = SPEARHEAD_WIDGETS[S.widget] || NO_WIDGET;
    const REG = T.byId(S.regiment);
    const ENH = T.byId(T.held(S.enhancements)); // held by your general
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const once = (c) => picked(c).filter((x) => x.kind === "battle");
    const perTurn = (c) => S.traits.concat(picked(c)).filter((x) => x.kind === "turn");

    const choose = (c) => fold("army", "Your Spearhead", !!c.deploy,
      `<h3>Regiment ability</h3>
      <div class="segs wrap">${S.regiment.map((x) => seg("regiment", x.id, esc(x.name), c.regiment === x.id)).join("")}</div>
      <h3>Enhancement for your general</h3>
      <div class="segs wrap">${S.enhancements.map((x) => seg("enhancement", x.id, esc(x.name), c.enhancement === x.id)).join("")}</div>
      <div class="options picked">${picked(c).map((x) => T.heldCard(x, c, { src: srcOf(x) })).join("")}</div>`);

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
      turnLabel: now,
      render(c) {
        const items = once(c);
        if (c.deploy) {
          return T.deployPanel(items, c, mode, "Pick your regiment ability and enhancement below.") + W.panel(S, c) + choose(c);
        }
        return `${W.panel(S, c)}
          <section class="panel turn">
            ${turnHead(c, SPEARHEAD_TURNS)}
            ${T.onceReminder(items, c, mode)}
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

  // ---------- Envoys of Tepok ----------

  // c.units lists the SKINK units: { n, name, doom, dead }. Blessed Tetaxi is
  // always in the list, as n 0. c.omen says if there is an enemy omen of doom.
  const freshSkink = (n, name) => ({ n, name, doom: name === TETAXI, dead: false });
  const unitBy = (c, el) => c.units.find((x) => x.n === Number(el.dataset.id));
  function unitName(c, u) {
    const same = c.units.filter((x) => x.name === u.name);
    return u.name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }

  function doomPanel(army, c) {
    const live = c.units.filter((u) => u.doom && !u.dead).length;
    const helm = c.opb.enabled.helm && !(c.opb.dead && c.opb.dead.helm);
    const unit = (u) => {
      const name = unitName(c, u);
      const doomed = u.doom && !u.dead;
      const buttons = c.turn
        ? (u.name === TETAXI || u.dead ? "" : rowButton("doom", u.n, "Doom", `${name} is prophesying doom`, u.doom)) +
          rowButton("unit-dead", u.n, "Dead", `${name} is dead`, u.dead)
        : u.name === TETAXI ? "" : rowButton("unit-remove", u.n, "Remove", `Remove ${name}`);
      return row(name, doomed ? "Prophesying doom" : "", buttons, { on: doomed, now: doomed, dead: u.dead });
    };
    return `<section class="feature">
        <h2>Prophesying doom: ${live} <small>unit${live === 1 ? "" : "s"}</small></h2>
        <p class="hint status">${c.turn
          ? `At the end of each turn, tap Doom on units that roll 4+ for Growing Hysteria${helm ? ", or 3+ near the Starfoil Helm" : ""}.`
          : "Add your SKINK units. They are kept for your next battle."}</p>
        <div class="rows">${c.units.map(unit).join("")}</div>
        <form class="inline" data-action="unit-add">
          <select name="unit" aria-label="Unit to add">${DATA.envoys.map((x) => `<option>${esc(x)}</option>`).join("")}</select>
          <button type="submit" class="small">Add unit</button>
        </form>
        ${c.turn ? `<div class="always"><span class="tag">Omen of doom</span>
          <p class="hint status">${c.omen ? "An enemy unit is the omen of doom." : "There is no omen of doom. Slay the Harbingers makes its target one."}</p>
          <button class="small${c.omen ? " active" : ""}" data-action="omen" aria-pressed="${c.omen}">${c.omen ? "It was destroyed" : "Mark an omen of doom"}</button></div>` : ""}
      </section>`;
  }

  // ---------- Starborne Warhost ----------

  // c.map is the star map (its place in the list, or null) and c.gone the
  // nodes removed from it. c.star is the ASTERISM ability used this turn and
  // c.epiphany how often Celestial Epiphany was cast, both as { turn, ... }.
  function starMap(map, gone, big) {
    const at = ([x, y]) => [8 + x * 30, 8 + y * 22];
    return `<svg class="starmap${big ? " big" : ""}" viewBox="0 0 136 104" aria-hidden="true"><rect x="8" y="8" width="120" height="88"/>
      ${map.lines.map(([a, b]) => {
        const [x1, y1] = at(map.nodes[a]);
        const [x2, y2] = at(map.nodes[b]);
        return `<line${gone.includes(a) || gone.includes(b) ? ' class="gone"' : ""} x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
      }).join("")}
      ${map.nodes.map((p, i) => {
        const [x, y] = at(p);
        return `<g${gone.includes(i) ? ' class="gone"' : ""}><circle cx="${x}" cy="${y}" r="6"/>${big ? `<text x="${x}" y="${y + 2}">${i + 1}</text>` : ""}</g>`;
      }).join("")}</svg>`;
  }
  const starNow = (c) => (c.star && c.star.turn === c.turn ? c.star.id : "");
  const epiphanies = (c) => (c.epiphany && c.epiphany.turn === c.turn ? c.epiphany.count : 0);

  function nodesPanel(army, c) {
    const map = DATA.starMaps[c.map];
    if (!c.turn || !map) {
      return `<section class="feature">
          <h2>Star map</h2>
          <p class="hint status">Pick the map for Stellar Conjunction. You can turn it round on the battlefield.</p>
          <div class="maps">${DATA.starMaps.map((x, i) => `<button class="${c.map === i ? "active" : ""}" data-action="map" data-value="${i}" aria-pressed="${c.map === i}" aria-label="Star map ${i + 1}">${starMap(x, [])}</button>`).join("")}</div>
        </section>`;
    }
    const left = map.nodes.length - c.gone.length;
    const used = starNow(c);
    const bore = c.opb.enabled.bore || c.gone.length;
    return `<section class="feature">
        <h2>Celestial nodes: ${left} <small>of ${map.nodes.length}</small></h2>
        ${starMap(map, c.gone, true)}
        ${bore ? `<p class="hint status">Tap a node when the Nexus Bore removes it.</p>
        <div class="segs wrap">${map.nodes.map((x, i) => seg("node", i, `Node ${i + 1}${c.gone.includes(i) ? " removed" : ""}`, c.gone.includes(i))).join("")}</div>` : ""}
      </section>
      <section class="panel">
        <h2>Asterism: ${used ? "used" : "available"} <small>1 each turn</small></h2>
        <p class="hint">Tap the one you use in your hero phase.</p>
        <div class="stack">${army.abilities.filter((x) => x.star).map((x) =>
          (used && used !== x.id ? plain(x, { cls: "dim" }) : plain(x, { select: "army-star", selected: used === x.id }))).join("")}</div>
        <h3>Celestial Epiphany</h3>
        <p class="hint status">Extra asterisms you count as having witnessed this turn.</p>
        ${counter("epiphany", epiphanies(c), 99, "Celestial Epiphany")}
      </section>`;
  }

  // ---------- Armies of Renown ----------

  const WIDGETS = {
    doom: {
      fresh: (prev) => ({
        units: [freshSkink(0, TETAXI)].concat(((prev && prev.units) || []).filter((u) => u.n).map((u) => freshSkink(u.n, u.name))),
        omen: false
      }),
      panel: doomPanel
    },
    nodes: { fresh: () => ({ map: null, gone: [], star: null, epiphany: null }), panel: nodesPanel }
  };

  T.start({
    faction: "Seraphon",
    key: "seraphon-tracker-v1",
    undoKey: "seraphon-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Seraphon ones, so the Great Plan, and the battletome's asterisms, formations, enhancements and lores don't apply.",
    freshArmy: (army, prev) => WIDGETS[army.widget].fresh(prev),
    // An old save can list units that are no longer in DATA.
    upgradeArmy: (army, c) => {
      if (c.units) c.units = c.units.filter((u) => u.name === TETAXI || DATA.envoys.includes(u.name));
    },
    armyPanel: (army, c) => WIDGETS[army.widget].panel(army, c),
    armyActions: {
      "unit-add"(c, el) {
        const name = el.elements.unit.value;
        if (DATA.envoys.includes(name)) c.units.push(freshSkink(Math.max(...c.units.map((u) => u.n)) + 1, name));
      },
      "unit-remove"(c, el) {
        c.units = c.units.filter((x) => x !== unitBy(c, el));
      },
      "unit-dead"(c, el) {
        const u = unitBy(c, el);
        u.dead = !u.dead;
      },
      doom(c, el) {
        const u = unitBy(c, el);
        u.doom = !u.doom;
      },
      omen(c) {
        c.omen = !c.omen;
      },
      map(c, el) {
        c.map = Number(el.dataset.value);
        c.gone = [];
      },
      node(c, el) {
        const i = Number(el.dataset.value);
        c.gone = c.gone.includes(i) ? c.gone.filter((x) => x !== i) : c.gone.concat(i);
      },
      "army-star"(c, el) {
        const { id } = el.dataset;
        const used = starNow(c);
        if (used === id) c.star = null;
        else if (!used) c.star = { id, turn: c.turn };
      },
      epiphany(c, el) {
        c.epiphany = { turn: c.turn, count: clamp(epiphanies(c) + Number(el.dataset.value), 0, 99) };
      }
    },
    modes: [battletome, spearheadMode("prowlers", "sp"), spearheadMode("starscale", "ss"), spearheadMode("claws", "ct")]
  });
})();
