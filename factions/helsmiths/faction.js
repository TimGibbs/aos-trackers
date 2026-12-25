// Helsmiths of Hashut: desolation tokens and daemonic power points
// (battletome and Helforge Host), returning infantry (Taar's Grand Forgehost)
// and charges this phase (Ziggurat Stampede).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const TR = DATA.traits;
  const MAX = DATA.maxPower;
  const RESERVES = 2; // points from Reserves of Daemonic Power
  const MAX_TOKENS = 30;
  const MAX_CHARGES = 30;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const CRUCIBLE = T.held(DATA.options.flatMap((g) => g.items)).find((x) => x.id === "crucible");

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const points = (n) => `${n} point${n === 1 ? "" : "s"}`;
  const srcOf = (x) => `${x.source} · ${x.timing}`;
  const plain = (x) => card(x, { src: x.timing });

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

  // Moves the turn on, and clears the once-per-turn ticks and any points that
  // were not allocated.
  const stepTurn = (last) => (c, el) => {
    const step = Number(el.dataset.value);
    const turn = clamp(c.turn + step, 0, last);
    c.perTurn = {};
    c.pool = 0;
    if (turn === 0) {
      c.deploy = true;
      c.turn = 1;
    } else c.turn = turn;
    return step > 0 ? "top" : undefined;
  };

  const turnHead = (c, last) => `<h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${last})</small></h2>
    ${T.pips(c.turn, last, true)}`;

  // ---------- Units and their daemonic power points ----------

  // c.units lists the units that can hold points: { n, name, double, power,
  // dead, again, sealed }. `double` means reinforced, `again` that it is a
  // replacement, so it can't be replaced, and `sealed` that it used the
  // Crucible of Spite.
  // c.pool is the points from Harness Daemonic Power still to allocate. While
  // there are any, + takes from the pool and − gives back to it. Otherwise
  // they add and remove points from other rules, such as Conquered Lands.
  const UNITS = T.byId(DATA.units.concat(DATA.spearhead.units).map((u) => Object.assign({ id: u.name }, u)));
  const freshUnit = (n, name, double) => ({ n, name, double: !!double, power: 0, dead: false, again: false, sealed: false });
  const keepUnits = (prev) => ((prev && prev.units) || []).map((u) => freshUnit(u.n, u.name, u.double));

  const unitBy = (c, el) => c.units.find((x) => x.n === Number(el.dataset.id));
  const nextN = (c) => Math.max(0, ...c.units.map((u) => u.n)) + 1;
  function unitName(c, u) {
    const same = c.units.filter((x) => x.name === u.name);
    return u.name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }
  const totalPower = (c) => c.units.reduce((n, u) => n + u.power, 0);
  const isSealed = (c, u) => u.sealed && !!c.opb.enabled.crucible && !!c.opb.used.crucible;
  const canGain = (c, u) => !u.dead && u.power < MAX && !isSealed(c, u);

  const unitButton = (u, action, label, aria, on, off) =>
    `<button class="small${on ? " active" : ""}" data-action="${action}" data-id="${u.n}" aria-label="${esc(aria)}"${off ? " disabled" : ""}>${esc(label)}</button>`;

  const powerControl = (c, u, name) => `<span class="power">
      <button class="small" data-action="power" data-id="${u.n}" data-value="-1" ${u.power > 0 ? "" : "disabled"} aria-label="Remove a daemonic power point from ${esc(name)}">−</button>
      <span role="img" aria-label="${u.power} of ${MAX} daemonic power points" class="power">${Array.from({ length: MAX }, (_, i) => `<i${i < u.power ? ' class="on"' : ""}></i>`).join("")}</span>
      <button class="small" data-action="power" data-id="${u.n}" data-value="1" ${canGain(c, u) ? "" : "disabled"} aria-label="Give a daemonic power point to ${esc(name)}">+</button>
    </span>`;

  // One unit in battle. `tags` are notes to show before what its points do,
  // and `buttons` go after the points.
  function powerRow(c, u, tags, buttons, formation) {
    const name = unitName(c, u);
    const def = UNITS[u.name];
    const extra = formation && formation.power && (!formation.ranged || def.ranged) ? formation.power[u.power] : "";
    const notes = tags.concat(u.dead ? [] : [def.power[u.power], extra]).filter(Boolean).join(" · ");
    return `<div class="unit fight${u.dead ? " dead" : u.power ? " lit" : ""}"><strong>${esc(name)}${notes ? `<small>${esc(notes)}</small>` : ""}</strong>
        ${u.dead ? "" : powerControl(c, u, name)}${buttons || ""}${unitButton(u, "unit-dead", "Dead", `${name} is dead`, u.dead)}</div>`;
  }

  function setupRow(c, u, canDouble) {
    const name = unitName(c, u);
    return `<div class="unit"><strong>${esc(name)}${canDouble && u.double ? "<small>Reinforced</small>" : ""}</strong>
        ${canDouble && UNITS[u.name].size ? unitButton(u, "unit-double", "×2", `${name} is reinforced`, u.double) : ""}${unitButton(u, "unit-remove", "Remove", `Remove ${name}`)}</div>`;
  }

  const unitForm = (list) => `<form class="inline" data-action="unit-add">
      <select name="unit" aria-label="Unit to add">${list.map((x) => `<option>${esc(x.name)}</option>`).join("")}</select>
      <button type="submit" class="small">Add unit</button>
    </form>`;

  const poolLine = (c) => (c.pool > 0 ? `<div class="pool"><span aria-live="polite"><strong>${points(c.pool)}</strong> left to allocate</span>
      <button class="small" data-action="pool-clear">Lose the rest</button></div>` : "");

  // Removes every unit's points, then gains `gain` to allocate.
  function harness(c, gain) {
    if (c.perTurn.harness) return;
    c.units.forEach((u) => (u.power = 0));
    c.pool = gain;
    c.perTurn.harness = true;
  }

  const harnessButton = (c, gain) => `<button class="${c.perTurn.harness ? "" : "primary"}" data-action="harness" ${c.perTurn.harness ? "disabled" : ""}>${c.perTurn.harness ? "Harnessed this turn" : `Your turn: harness ${points(gain)}`}</button>`;

  const unitActions = (list) => ({
    "unit-add"(c, el) {
      const name = el.elements.unit.value;
      if (list.some((x) => x.name === name)) c.units.push(freshUnit(nextN(c), name));
    },
    "unit-remove"(c, el) {
      const u = unitBy(c, el);
      c.units = c.units.filter((x) => x !== u);
    },
    "unit-dead"(c, el) {
      const u = unitBy(c, el);
      u.dead = !u.dead;
      u.power = 0;
    },
    power(c, el) {
      const u = unitBy(c, el);
      const step = Number(el.dataset.value);
      if (step > 0 ? !canGain(c, u) : u.power <= 0) return;
      u.power += step;
      if (c.pool > 0) c.pool -= step;
    },
    "pool-clear"(c) {
      c.pool = 0;
    }
  });

  // ---------- Battletome ----------

  // c.tokens is the friendly desolation tokens on the battlefield.
  function powerPanel(c) {
    const cards = `<div class="stack explain">${plain(TR.ruin)}${plain(TR.harness)}${plain(TR.reserves)}</div>`;
    if (c.deploy) {
      return `<section class="feature">
          <h2>Daemonic power</h2>
          <p class="hint status">Add your units that can hold daemonic power points. HOBGROTS can't. The list is kept for your next battle.</p>
          ${c.units.length ? `<div class="units">${c.units.map((u) => setupRow(c, u)).join("")}</div>` : ""}
          ${unitForm(DATA.units)}${cards}
        </section>`;
    }
    const formation = T.formationOf(DATA.formations, c);
    const crucible = c.opb.enabled.crucible && !c.opb.used.crucible && !T.silenced(CRUCIBLE, c);
    const row = (u) => {
      const name = unitName(c, u);
      const ready = canGain(c, u) && !c.pool;
      return powerRow(c, u, [isSealed(c, u) && !u.dead ? "No more points: Crucible of Spite" : ""],
        (ready && !u.power && !c.perTurn.reserves ? unitButton(u, "reserves", `Reserves +${RESERVES}`, `Reserves of Daemonic Power on ${name}`) : "") +
        (ready && crucible && UNITS[u.name].hero && !UNITS[u.name].unique ? unitButton(u, "crucible", "Crucible", `Crucible of Spite on ${name}`) : ""), formation);
    };
    return `<section class="feature">
        <h2>Desolation tokens: ${c.tokens}</h2>
        ${counter("tokens", c.tokens, MAX_TOKENS, "desolation token")}
        <div class="acts"><button data-action="ruin" ${c.perTurn.ruin || c.tokens >= MAX_TOKENS ? "disabled" : ""}>${c.perTurn.ruin ? "Land left in ruin this turn" : "Leave the Land in Ruin: +1"}</button>
        ${harnessButton(c, c.tokens)}</div>
        <p class="hint">At the start of your turn, place a token first if you can, then harness. In your opponent's turn, just place a token.</p>
        ${poolLine(c)}
        <h3>Daemonic power points <small>${totalPower(c)} on your units</small></h3>
        ${c.units.length ? `<div class="units">${c.units.map(row).join("")}</div>` : '<p class="hint status">Add your units to track their points.</p>'}
        ${unitForm(DATA.units)}
        <p class="hint">Once your harnessed points are allocated, use + and − for points from other rules, such as Conquered Lands.</p>
        ${cards}
      </section>`;
  }

  const onceItems = (c) => T.pickedRules(DATA.options, "battle", c);
  const perTurnItems = (c) => T.pickedRules(DATA.options, "turn", c);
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
      tokens: 0,
      pool: 0,
      units: keepUnits(prev),
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Add your units, then pick your battle formation and enhancements below.") +
          powerPanel(c) + armyPanel(c) + T.loresPanel(DATA.lores);
      }
      return `${powerPanel(c)}
        <section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${T.onceReminder(once, c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${T.oncePanel(once, c, battletome)}${armyPanel(c)}${T.loresPanel(DATA.lores)}`;
    },
    actions: Object.assign({
      turn: stepTurn(T.TURNS),
      tokens(c, el) {
        c.tokens = clamp(c.tokens + Number(el.dataset.value), 0, MAX_TOKENS);
      },
      ruin(c) {
        if (c.perTurn.ruin || c.tokens >= MAX_TOKENS) return;
        c.tokens += 1;
        c.perTurn.ruin = true;
      },
      harness: (c) => harness(c, c.tokens),
      reserves(c, el) {
        const u = unitBy(c, el);
        if (c.perTurn.reserves || u.power || !canGain(c, u)) return;
        u.power = RESERVES;
        c.perTurn.reserves = true;
      },
      crucible(c, el) {
        const u = unitBy(c, el);
        if (c.opb.used.crucible || !canGain(c, u)) return;
        u.power = MAX;
        u.sealed = true;
        c.opb.used.crucible = T.turnLabel(c.turn);
      }
    }, unitActions(DATA.units))
  };

  // ---------- Spearhead: Helforge Host ----------

  const S = DATA.spearhead;
  const REG = T.byId(S.regiment);
  const ENH = T.byId(T.held(S.enhancements)); // held by your general
  const pickedOf = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
  const harnessGain = (c) => T.roundOf(c.turn) + 1;

  function hostPanel(c) {
    if (c.deploy) return "";
    return `<section class="feature">
        <h2>Daemonic power <small>${totalPower(c)} on your units</small></h2>
        ${harnessButton(c, harnessGain(c))}
        ${poolLine(c)}
        <div class="units">${c.units.map((u) => powerRow(c, u, [])).join("")}</div>
        <p class="hint">The Dominator Engine and Infernal Cohorts have REINFORCEMENTS. If one comes back, tap Dead again; it returns with no points.</p>
        <div class="stack explain">${plain(S.harness)}${plain(S.conqueror)}</div>
      </section>`;
  }

  // Swapping a choice clears its ticks.
  const clearTicks = (c, list) => list.forEach((x) => {
    delete c.opb.used[x.id];
    delete c.perTurn[x.id];
    T.revive(c, x.id);
  });

  const choosePanel = (c) => fold("army", "Your Spearhead", !!c.deploy,
    `<h3>Regiment ability</h3>
    <div class="segs wrap">${S.regiment.map((x) => seg("regiment", x.id, esc(x.name), c.regiment === x.id)).join("")}</div>
    <h3>Enhancement for your general</h3>
    <div class="segs wrap">${S.enhancements.map((x) => seg("enhancement", x.id, esc(x.name), c.enhancement === x.id)).join("")}</div>
    <div class="options picked">${pickedOf(c).map((x) => T.heldCard(x, c, { src: srcOf(x) })).join("")}</div>`);

  const helforge = {
    id: "helforge",
    slot: "hh",
    name: S.name,
    group: "Spearhead",
    fresh: (prev) => ({
      deploy: true,
      turn: 1,
      perTurn: {},
      pool: 0,
      units: S.units.map((u, i) => freshUnit(i + 1, u.name)),
      regiment: (prev && prev.regiment) || "",
      enhancement: (prev && prev.enhancement) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = [S.gongs].concat(pickedOf(c).filter((x) => x.kind === "battle"));
      if (c.deploy) return T.deployPanel(once, c, helforge, "Pick your regiment ability and enhancement below.") + choosePanel(c);
      return `${hostPanel(c)}
        <section class="panel turn">
          ${turnHead(c, SPEARHEAD_TURNS)}
          ${T.onceReminder(once, c, helforge)}
          ${T.perTurnList(pickedOf(c).filter((x) => x.kind === "turn"), c)}
          ${turnNav(c.turn, SPEARHEAD_TURNS)}
        </section>
        ${T.oncePanel(once, c, helforge)}${choosePanel(c)}`;
    },
    actions: Object.assign({
      turn: stepTurn(SPEARHEAD_TURNS),
      harness: (c) => harness(c, harnessGain(c)),
      regiment(c, el) {
        clearTicks(c, S.regiment);
        c.regiment = el.dataset.value;
      },
      enhancement(c, el) {
        clearTicks(c, S.enhancements);
        c.enhancement = el.dataset.value;
      }
    }, unitActions([]))
  };

  // ---------- Armies of Renown ----------

  // Taar's Grand Forgehost has no Harness Daemonic Power, so points stay on a
  // unit until a rule removes them, and c.pool is always 0.
  const FORGEHOST = DATA.units.filter((u) => u.forgehost);
  const halfSize = (u) => Math.ceil(((UNITS[u.name].size || 0) * (u.double ? 2 : 1)) / 2);
  const canReturn = (u) => u.dead && !u.again && halfSize(u) > 0;

  function ranksPanel(army, c) {
    const used = !!c.perTurn.dread;
    const row = (u) => powerRow(c, u, [u.again ? "Replacement" : ""],
      canReturn(u) ? unitButton(u, "unit-return", `Return ${halfSize(u)}`, `Bring back ${unitName(c, u)} with ${halfSize(u)} models`, false, used) : "");
    const back = c.units.some(canReturn);
    return `<section class="feature">
        <h2>The forgehost${c.turn ? ` <small>${points(totalPower(c))} of daemonic power</small>` : ""}</h2>
        ${!c.turn ? '<p class="hint status">Add your units. ×2 means reinforced. The list is kept for your next battle.</p>' : ""}
        ${c.turn && back ? `<p class="hint status">${used ? "Dread Ranks Unbroken is used this turn." : "Dread Ranks Unbroken can return a destroyed unit in your movement phase, for 1 command point."}</p>` : ""}
        ${c.units.length ? `<div class="units">${c.units.map((u) => (c.turn ? row(u) : setupRow(c, u, true))).join("")}</div>` : ""}
        ${unitForm(FORGEHOST)}
        <p class="hint">This army doesn't use Harness Daemonic Power. Use + and − for points from warscrolls, such as Conquered Lands (Infernal Cohort with Hashutite Spears) and Master of Daemonic Power (Urak Taar). They aren't lost at the end of the battle round. A replacement can't itself be replaced.</p>
      </section>`;
  }

  // Ziggurat Stampede: c.charges is { turn, n }, the units that have charged.
  const chargesNow = (c) => (c.charges.turn === c.turn ? c.charges.n : 0);

  function chargesPanel(army, c) {
    if (!c.turn) return "";
    const n = chargesNow(c);
    return `<section class="feature">
        <h2>Next charge roll: +${n}</h2>
        <p class="hint">Tap +1 each time one of your units charges. It resets each turn.</p>
        ${counter("charges", n, MAX_CHARGES, "unit that charged")}
        <p class="hint status">${n === 1 ? "1 unit has" : `${n} units have`} charged this phase.</p>
      </section>`;
  }

  const WIDGETS = {
    ranks: { fresh: (prev) => ({ pool: 0, units: keepUnits(prev) }), panel: ranksPanel },
    charges: { fresh: () => ({ charges: { turn: 0, n: 0 } }), panel: chargesPanel }
  };

  T.start({
    faction: "Helsmiths of Hashut",
    key: "helsmiths-tracker-v1",
    undoKey: "helsmiths-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Helsmiths of Hashut ones, so desolation tokens, Harness Daemonic Power, and the battletome's formations, enhancements and lores don't apply.",
    freshArmy: (army, prev) => WIDGETS[army.widget].fresh(prev),
    armyPanel: (army, c) => WIDGETS[army.widget].panel(army, c),
    armyActions: Object.assign({
      "unit-double"(c, el) {
        const u = unitBy(c, el);
        u.double = !u.double;
      },
      "unit-return"(c, el) {
        const u = unitBy(c, el);
        if (!canReturn(u) || c.perTurn.dread) return;
        Object.assign(u, { dead: false, again: true, power: 0 });
        c.perTurn.dread = true;
      },
      charges(c, el) {
        c.charges = { turn: c.turn, n: clamp(chargesNow(c) + Number(el.dataset.value), 0, MAX_CHARGES) };
      }
    }, unitActions(FORGEHOST)),
    modes: [battletome, helforge]
  });
})();
