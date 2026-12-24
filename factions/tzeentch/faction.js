// Disciples of Tzeentch: fate points, units masked by illusion and Argent
// Shards (battletome), destiny dice (Oracles of Fate and Fluxblade Coven),
// fate points (Change-cult Uprising), WYRDPYRES (Pyrofane Cult) and discarded
// battle tactic cards (Tzaangor Warflock).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const TR = DATA.traits;
  const SHARD = DATA.shard;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const MAX_FATE = 9;
  const MAX_DICE = 9;
  const MAX_COUNT = 99;
  const RULES = T.byId(T.held(DATA.options.flatMap((g) => g.items)));
  const UNITS = Object.fromEntries(DATA.units.map((u) => [u.name, u]));

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const srcOf = (x) => `${x.source} · ${x.timing}`;
  const names = (list) => list.map((x) => x.name).join(", ");

  // A ticked option whose holder, if it has one, is alive.
  const active = (c, id) => !!c.opb.enabled[id] && !T.silenced(RULES[id], c);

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

  // ---------- Battletome: fate points ----------

  const addFate = (c, n) => {
    c.fate = clamp(c.fate + n, 0, MAX_FATE);
  };

  // Rules in the army that gain a point once per turn. Tapping one also ticks
  // it off in the once-per-turn list.
  const turnGains = (c) => [
    active(c, "slicer") ? { id: "slicer", name: "Fate Slicer" } : null,
    c.formation === "schemers" ? { id: "f-ending", name: "Inevitable Ending" } : null
  ].filter(Boolean);

  const scaleText = (x, fate) => `${x.name}: ${x.text.replace("{n}", Math.max(x.min || 0, fate * (x.times || 1)))}`;

  function fatePanel(c) {
    const full = c.fate >= MAX_FATE;
    const gain = (x, off) => `<button class="small" data-action="gain" data-id="${x.id}" ${full || off ? "disabled" : ""}>${esc(x.name)}</button>`;
    const dying = c.opb.enabled["soa-sacrifice"] && c.opb.dead && c.opb.dead["soa-sacrifice"] && !c.sacrificed;
    return `<section class="feature">
        <h2>Fate points: ${c.fate} <small>of ${MAX_FATE}</small></h2>
        <div class="meter" aria-hidden="true">${Array.from({ length: MAX_FATE }, (_, i) => `<i${i < c.fate ? ' class="on"' : ""}></i>`).join("")}</div>
        <h3>Gain 1</h3>
        <div class="segs wrap">${DATA.gains.map((x) => gain(x)).join("")}${turnGains(c).map((x) => gain(x, c.perTurn[x.id])).join("")}</div>
        <p class="hint">${esc(DATA.gainNote)}</p>
        ${dying ? `<h3>Vision of Arcane Sacrifice: roll a D6 to gain</h3>${T.dice("sacrifice", "sacrifice-random", 0)}` : ""}
        <h3>Spend 1</h3>
        <div class="segs wrap">${DATA.spends.map((x) => `<button class="small" data-action="spend" data-id="${x.id}" ${c.fate ? "" : "disabled"}>${esc(x.name)}</button>`).join("")}</div>
        <ul class="effect explain">${DATA.spends.map((x) => `<li>${esc(x.effect)}</li>`).join("")}</ul>
        ${c.twist && c.formation === "towers"
          ? `<div class="always"><span class="tag">Twist of Fate</span><p class="hint status">Once you have finished spending on this ability, roll a dice.</p>
              <div class="segs"><button class="small" data-action="twist" data-value="1">4+: gain 1</button><button class="small" data-action="twist" data-value="0">1-3: nothing</button></div></div>` : ""}
        <p class="hint status">With ${plural(c.fate, "fate point")}: ${esc(DATA.scales.map((x) => scaleText(x, c.fate)).join(". "))}.</p>
        ${T.ruleRef(TR.plan)}
      </section>`;
  }

  const sacrifice = (c, roll) => {
    addFate(c, roll);
    c.sacrificed = true;
  };

  const fateActions = {
    gain(c, el) {
      const { id } = el.dataset;
      if (turnGains(c).some((x) => x.id === id)) c.perTurn[id] = true;
      addFate(c, 1);
    },
    spend(c) {
      addFate(c, -1);
      c.twist = c.formation === "towers";
    },
    twist(c, el) {
      c.twist = false;
      addFate(c, Number(el.dataset.value));
    },
    sacrifice: (c, el) => sacrifice(c, Number(el.dataset.value)),
    "sacrifice-random": (c) => sacrifice(c, T.d6())
  };

  // ---------- Battletome: masked by illusion ----------

  // c.units lists units that can be masked: { n, name, masked, dead, set,
  // smoke }. `set` is the turn the unit was last set up in, and `smoke` the
  // turn it was last set up with Smoke and Mirrors. Both are 0 if it never was.
  function unitName(c, u) {
    const same = c.units.filter((x) => x.name === u.name);
    return u.name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }

  const canSwap = (c, u) => !u.masked && !u.dead && u.set !== c.turn && !(u.smoke && u.smoke === c.turn - 1);

  function maskPanel(c) {
    const masked = c.units.filter((u) => u.masked);
    const rows = c.units.map((u) => {
      const name = unitName(c, u);
      const btn = (action, label, aria, on) => `<button class="small${on ? " active" : ""}" data-action="${action}" data-id="${u.n}" aria-label="${esc(aria)}">${label}</button>`;
      const buttons = [
        u.dead ? "" : u.masked ? btn("unmask", c.deploy ? "Unmask" : "Set up", `Set up ${name}`) : btn("mask", "Mask", `Mask ${name} by illusion`),
        c.deploy ? btn("unit-remove", "Remove", `Remove ${name}`)
          : u.masked ? "" : btn("unit-dead", "Dead", u.dead ? `${name} is back` : `${name} is dead`, u.dead)
      ].join("");
      return `<div class="unit${u.dead ? " dead" : ""}${u.masked ? " masked" : ""}"><strong>${esc(name)}${u.masked ? " <small>Masked</small>" : ""}</strong>${buttons}</div>`;
    }).join("");
    const swaps = c.units.filter((u) => canSwap(c, u));
    const option = (u) => `<option value="${u.n}">${esc(unitName(c, u))}</option>`;
    const smoke = c.deploy || c.perTurn.smoke || !masked.length || !swaps.length ? ""
      : `<h3>${esc(TR.smoke.name)}</h3>
        <form class="inline swap" data-action="swap">
          <label>Mask <select name="out">${swaps.map(option).join("")}</select></label>
          <label>and set up <select name="in">${masked.map(option).join("")}</select></label>
          <button type="submit" class="small">Swap</button>
        </form>`;
    return `<section class="panel">
        <h2>Masked by illusion: ${masked.length}</h2>
        ${c.deploy ? `<p class="hint status">Add the units you want to mask or swap. They are kept for your next battle. ${esc(TR.illusions.name)} can mask up to 3; other abilities can mask more.</p>`
          : rows ? "" : '<p class="hint status">Add the units you want to mask or swap.</p>'}
        ${!c.deploy && masked.length && T.roundOf(c.turn) === T.ROUNDS ? '<p class="warn">Units still masked at the end of this battle round are destroyed.</p>' : ""}
        ${rows ? `<div class="units">${rows}</div>` : ""}
        ${smoke}
        <form class="inline" data-action="unit-add">
          <select name="unit" aria-label="Unit to add">${DATA.units.map((x) => `<option>${esc(x.name)}</option>`).join("")}</select>
          <button type="submit" class="small">Add unit</button>
        </form>
      </section>`;
  }

  const unitBy = (c, n) => c.units.find((x) => x.n === Number(n));
  const mask = (u) => Object.assign(u, { masked: true, set: 0, smoke: 0 });

  const unitActions = {
    "unit-add"(c, el) {
      const name = el.elements.unit.value;
      if (!UNITS[name]) return;
      c.units.push({ n: Math.max(0, ...c.units.map((u) => u.n)) + 1, name, masked: false, dead: false, set: 0, smoke: 0 });
    },
    "unit-remove"(c, el) {
      c.units = c.units.filter((x) => x !== unitBy(c, el.dataset.id));
    },
    "unit-dead"(c, el) {
      const u = unitBy(c, el.dataset.id);
      if (UNITS[u.name].returns && !u.dead) mask(u);
      else u.dead = !u.dead;
    },
    mask: (c, el) => void mask(unitBy(c, el.dataset.id)),
    unmask(c, el) {
      Object.assign(unitBy(c, el.dataset.id), { masked: false, set: c.deploy ? 0 : c.turn });
    },
    swap(c, el) {
      const out = unitBy(c, el.elements.out.value);
      const sub = unitBy(c, el.elements.in.value);
      if (!out || !sub || !sub.masked || !canSwap(c, out)) return;
      mask(out);
      Object.assign(sub, { masked: false, set: c.turn, smoke: c.turn });
      c.perTurn.smoke = true;
    }
  };

  // ---------- Battletome: Argent Shards ----------

  // c.shards is null until a shard is set up or demolished in the battle.
  // Until then you have 1, or 2 with Silver Simulacrum.
  const shardsOf = (c) => (!c.opb.enabled.argent ? 0 : c.shards === null ? (c.opb.used.simulacrum ? 2 : 1) : c.shards);

  function shardPanel(c) {
    if (!c.opb.enabled.argent || c.deploy) return "";
    const n = shardsOf(c);
    return `<section class="panel">
        <h2>Argent Shards: ${n}</h2>
        <p class="hint">You gain 1 fate point when one is demolished. Sorcerous Duplication can split a single one in two.</p>
        <div class="segs wrap"><button class="small" data-action="shard-gone" ${n ? "" : "disabled"}>Demolished: +1 fate</button>
          <button class="small" data-action="shard-split" ${n === 1 ? "" : "disabled"}>Split in two</button></div>
      </section>`;
  }

  const shardActions = {
    "shard-gone"(c) {
      c.shards = shardsOf(c) - 1;
      addFate(c, 1);
    },
    "shard-split"(c) {
      c.shards = 2;
      c.perTurn.duplication = true;
    }
  };

  // ---------- Battletome ----------

  const onceItems = (c) => [TR.illusions].concat(c.opb.enabled.argent ? [TR.simulacrum] : [], T.pickedRules(DATA.options, "battle", c));
  const perTurnItems = (c) => [TR.smoke].concat(
    shardsOf(c) ? [SHARD.focus, SHARD.duplication] : [],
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
      fate: 0,
      twist: false,
      sacrificed: false,
      shards: null,
      units: ((prev && prev.units) || []).map((u) => ({ n: u.n, name: u.name, masked: false, dead: false, set: 0, smoke: 0 })),
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Add the units you might mask, then pick your battle formation and enhancements below.") +
          maskPanel(c) + armyPanel(c) + T.loresPanel(DATA.lores);
      }
      return `${fatePanel(c)}
        <section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${T.onceReminder(once.filter((x) => x !== TR.illusions && x !== TR.simulacrum), c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${maskPanel(c)}${shardPanel(c)}${T.oncePanel(once, c, battletome)}${armyPanel(c)}${T.loresPanel(DATA.lores)}`;
    },
    actions: Object.assign({ turn: stepTurn(T.TURNS) }, fateActions, unitActions, shardActions)
  };

  // ---------- Destiny dice (Oracles of Fate and Fluxblade Coven) ----------

  // c.dice is the unspent dice, lowest first. c.owed is how many of a set
  // still have to be rolled: 9 at the start, or all of them after a re-roll.
  const freshDice = () => ({ dice: [], owed: MAX_DICE });

  function addDie(c, roll) {
    if (c.dice.length >= MAX_DICE) return;
    c.dice = c.dice.concat(roll).sort();
    c.owed = Math.max(0, c.owed - 1);
  }

  const diceActions = {
    "die-add": (c, el) => addDie(c, Number(el.dataset.value)),
    "die-random": (c) => addDie(c, T.d6()),
    "die-fill"(c) {
      while (c.owed && c.dice.length < MAX_DICE) addDie(c, T.d6());
    },
    "die-spend"(c, el) {
      c.dice = c.dice.filter((_, i) => i !== Number(el.dataset.id));
    }
  };

  const diceTotal = (c) => c.dice.reduce((a, b) => a + b, 0);

  function dicePanel(c, hint, extra) {
    const pool = c.dice.map((d, i) => `<button class="die" data-action="die-spend" data-id="${i}" aria-label="Spend a destiny dice showing ${d}">${d}</button>`).join("");
    const add = c.dice.length >= MAX_DICE
      ? '<p class="hint">You have 9, the most you can have. To replace one, tap it first.</p>'
      : `<h3>${c.owed ? `Enter ${plural(c.owed, "roll")}` : "Add a dice"}</h3>${T.dice("die-add", "die-random", 0)}
        ${c.owed ? `<button class="primary" data-action="die-fill">Roll ${c.owed} for me</button>` : ""}`;
    return `<section class="feature">
        <h2>Destiny dice: ${c.dice.length}${c.dice.length ? ` <small>total ${diceTotal(c)}</small>` : ""}</h2>
        <p class="hint">${esc(hint)}</p>
        ${pool ? `<p class="hint status">Tap a dice to spend it.</p><div class="dice pool">${pool}</div>` : ""}
        ${extra || ""}${add}
      </section>`;
  }

  // ---------- Spearhead widgets ----------

  // Each has { fresh, panel(S, c), actions }.
  const SPEARHEAD_WIDGETS = {
    // Tzaangor Warflock: c.discarded counts battle tactic cards, for Infernal
    // Gateway.
    tactics: {
      fresh: () => ({ discarded: 0 }),
      panel(S, c) {
        if (c.deploy) return "";
        const gateway = c.enhancement === "e-gateway";
        return `<section class="feature${gateway ? "" : " explain"}">
            ${card(S.cheat, { src: S.cheat.timing })}
            ${gateway ? `<h3>Battle tactic cards discarded</h3>${counter("discarded", c.discarded, MAX_COUNT, "discarded card")}
              <p class="hint status">Infernal Gateway rolls ${Math.max(3, c.discarded)} dice. Cards you put back with Cheat Destiny don't count.</p>` : ""}
          </section>`;
      },
      actions: {
        discarded(c, el) {
          c.discarded = clamp(c.discarded + Number(el.dataset.value), 0, MAX_COUNT);
        }
      }
    },
    destiny: { fresh: freshDice, panel: (S, c) => (c.deploy ? "" : dicePanel(c, S.destiny)), actions: diceActions }
  };

  // ---------- Spearhead ----------

  function spearheadMode(id, slot) {
    const S = DATA.spearheads[id];
    const W = SPEARHEAD_WIDGETS[S.widget];
    const A = S.arrivals;
    const REG = T.byId(S.regiment);
    const ENH = T.byId(T.held(S.enhancements)); // held by your general
    const arrivals = A ? A.units.map((u) => Object.assign({}, A.rule, { id: u.id, name: `${u.name}: ${A.rule.name}` })) : [];
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const once = (c) => arrivals.concat(picked(c).filter((x) => x.kind === "battle"));
    const perTurn = (c) => S.traits.concat(picked(c)).filter((x) => x.kind === "turn");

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
          const late = A ? ` Don't set up your ${names(A.units)}, who can arrive from battle round ${A.from}.` : "";
          return T.deployPanel(items, c, mode, `Pick your regiment ability and enhancement below.${late}`) + choose(c);
        }
        return `${W.panel(S, c)}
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

  // One of the army's options is ticked and its holder is alive.
  const has = (army, c, id) => {
    const x = T.held(army.abilities.filter((a) => a.id === id))[0];
    return !!c.opb.enabled[id] && !T.silenced(x, c);
  };

  // Change-cult Uprising: c.fate is the fate points.
  function schemesPanel(army, c) {
    if (!c.turn) return "";
    const why = (x) => (c.perTurn[x.id] ? "Used this turn" : c.fate ? "" : "Needs 1 fate point");
    const scheme = (x) => card(x, {
      src: x.timing,
      extra: `<button class="${why(x) ? "" : "primary"}" data-action="scheme" data-id="${x.id}" ${why(x) ? "disabled" : ""}>${why(x) || "Spend 1"}</button>`
    });
    return `<section class="feature">
        <h2>Fate points</h2>
        <p class="hint">Gain 1 each time the target of Puppet on a String uses a CORE ability that turn, or the holder of the Spell-eater Pendant unbinds a spell or banishes an enemy MANIFESTATION. There is no other way to gain them.</p>
        ${counter("fate", c.fate, MAX_COUNT, "fate point")}
        <div class="stack">${army.schemes.filter((x) => !x.needs || has(army, c, x.needs)).map(scheme).join("")}</div>
      </section>`;
  }

  // The Oracles of Fate: c.ninefold is the last battle round Ninefold
  // Blessings was used in, and c.blessed says if it is still going.
  function oraclesPanel(army, c) {
    const round = T.roundOf(c.turn);
    const ready = c.dice.length > 0 && !c.owed && diceTotal(c) === 9;
    const button = c.turn && c.ninefold !== round
      ? `<button class="${ready ? "primary" : "small"}" data-action="ninefold" ${ready ? "" : "disabled"}>${ready ? "Ninefold Blessings: re-roll them all" : "Ninefold Blessings needs a total of 9"}</button>` : "";
    const blessed = c.blessed
      ? `<div class="always"><span class="tag">Ninefold Blessings</span><p class="hint status">Until the start of your next turn: WARD (5+) for your units, and −1 to enemy save rolls.</p>
          <button class="small" data-action="blessed-end">It has ended</button></div>` : "";
    return dicePanel(c, "Roll 9 in the deployment phase. For casting, unbinding, banishment, run, hit, wound and save rolls, and charge rolls in your turn. Use one for each D6 you would roll.", button + blessed);
  }

  // Pyrofane Cult: c.pyres is the number of WYRDPYRES, and c.lit the last
  // battle round Immolation of the Realms was resolved in.
  function pyresPanel(army, c) {
    const round = T.roundOf(c.turn);
    if (!round) return "";
    const band = army.immolation.filter((x) => c.pyres >= x.from).pop();
    const done = c.lit === round;
    return `<section class="feature">
        <h2>Wyrdpyres on the battlefield</h2>
        ${counter("pyres", c.pyres, MAX_COUNT, "Wyrdpyre")}
        <div class="always"><span class="tag">Immolation of the Realms</span>
          ${band
            ? `${card({ name: `${band.name} Wyrdpyres`, effect: band.effect }, { src: "Start of battle round" })}
              <button class="${done ? "" : "primary"}" data-action="lit" aria-pressed="${done}">${done ? `Done for battle round ${round}` : "Resolve it at the start of the battle round"}</button>`
            : '<p class="hint status">Nothing happens until there is a Wyrdpyre.</p>'}</div>
      </section>`;
  }

  const WIDGETS = {
    schemes: { fresh: () => ({ fate: 0 }), panel: schemesPanel },
    oracles: { fresh: () => Object.assign({ ninefold: 0, blessed: false }, freshDice()), panel: oraclesPanel },
    pyres: { fresh: () => ({ pyres: 0, lit: 0 }), panel: pyresPanel }
  };

  T.start({
    faction: "Disciples of Tzeentch",
    key: "tzeentch-tracker-v1",
    undoKey: "tzeentch-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Disciples of Tzeentch ones, so All Part of the Plan, Smoke and Mirrors, and the battletome's formations, enhancements and lores don't apply.",
    freshArmy: (army) => WIDGETS[army.widget].fresh(),
    armyPanel: (army, c) => WIDGETS[army.widget].panel(army, c),
    armyActions: Object.assign({
      fate(c, el) {
        c.fate = clamp(c.fate + Number(el.dataset.value), 0, MAX_COUNT);
      },
      scheme(c, el) {
        if (!c.fate || c.perTurn[el.dataset.id]) return;
        c.fate -= 1;
        c.perTurn[el.dataset.id] = true;
      },
      ninefold(c) {
        c.owed = c.dice.length;
        c.dice = [];
        c.ninefold = T.roundOf(c.turn);
        c.blessed = true;
      },
      "blessed-end"(c) {
        c.blessed = false;
      },
      pyres(c, el) {
        c.pyres = clamp(c.pyres + Number(el.dataset.value), 0, MAX_COUNT);
      },
      lit(c) {
        const round = T.roundOf(c.turn);
        c.lit = c.lit === round ? 0 : round;
      }
    }, diceActions),
    modes: [battletome, spearheadMode("warflock", "tw"), spearheadMode("fluxblade", "fb")]
  });
})();
