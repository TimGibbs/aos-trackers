// Kharadron Overlords: the skyfleet, with units in the clouds and transported
// units (battletome, Grundstok Expeditionary Force), Auto-Endrins (battletome,
// Pioneer Outpost), CODE abilities (Pioneer Outpost), the indebted unit (The
// Magnate's Crew) and the unit riding with the Frigate (Skyhammer Task Force).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const TR = DATA.traits;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const HAVEN_MAX = 10; // the most No Safe Haven can subtract
  const NAME_LENGTH = 40;
  // Units still in reserve at the start of this battle round are destroyed
  // (core rules 24.1).
  const RESERVES_LOST = 4;
  const UNITS = Object.fromEntries(DATA.units.map((u) => [u.name, u]));

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const srcOf = (x) => `${x.source} · ${x.timing}`;
  const plain = (x) => card(x, { src: x.timing });
  // Reference cards that fold away. Open during deployment, closed in battle so
  // that they don't push the turn off the screen.
  const rulesFold = (key, title, open, list) => `<details class="pick-section explain" data-key="${key}"${open ? " open" : ""}><summary>${title}</summary><div class="stack">${list.map(plain).join("")}</div></details>`;
  // Armies of Renown count the deployment phase as turn 0.
  const deploying = (c) => !!c.deploy || c.turn === 0;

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

  const row = (name, tags, buttons, cls) =>
    `<div class="unit${cls || ""}"><strong>${esc(name)}${tags ? ` <small>${esc(tags)}</small>` : ""}</strong>${buttons}</div>`;
  const rowButton = (id, action, label, aria, on, extra) =>
    `<button class="small${on ? " active" : ""}" data-action="${action}" data-id="${esc(id)}" aria-label="${esc(aria)}"${on === undefined ? "" : ` aria-pressed="${!!on}"`}${extra || ""}>${esc(label)}</button>`;

  // ---------- The skyfleet ----------

  // c.units lists the player's units: { n, name, double, clouds, moved, dead }.
  // `double` means reinforced, `clouds` in reserve in the clouds, and `moved`
  // is the turn it was last transported in, or 0. c.flagship is the `n` of the
  // FLAGSHIP, or 0.
  const freshUnit = (n, name, double) => ({ n, name, double: !!double, clouds: false, moved: 0, dead: false });
  const freshFleet = (prev) => ({ units: ((prev && prev.units) || []).map((u) => freshUnit(u.n, u.name, u.double)) });

  const isShip = (u) => !!UNITS[u.name].ship;
  const sizeOf = (u) => UNITS[u.name].size * (u.double ? 2 : 1);
  const unitBy = (c, n) => c.units.find((x) => x.n === Number(n));
  function unitName(c, u) {
    const same = c.units.filter((x) => x.name === u.name);
    return u.name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }

  // A SKYVESSEL's Transport Capacity, which a battle formation can change.
  function carries(c, u) {
    const f = T.formationOf(DATA.formations, c);
    return (f && f.carries && f.carries[u.name]) || UNITS[u.name].carries;
  }
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const carriesText = (x) => (x.units ? `Carries ${plural(x.units, "unit")}, up to ${x.models} models` : "Can't carry units");

  const shipInClouds = (c) => c.units.find((u) => isShip(u) && u.clouds && !u.dead);
  const passengers = (c) => c.units.filter((u) => !isShip(u) && u.clouds && !u.dead);
  const noClouds = (c) => c.units.forEach((u) => (u.clouds = false));

  // What is in the clouds, and whether it fits.
  function cloudsPanel(c) {
    const ship = shipInClouds(c);
    if (!ship) return "";
    const cap = carries(c, ship);
    const aboard = passengers(c);
    const models = aboard.reduce((n, u) => n + sizeOf(u), 0);
    const over = aboard.length > cap.units || models > cap.models;
    const round = T.roundOf(c.turn);
    const late = c.deploy ? "" : round >= RESERVES_LOST
      ? `Units still in the clouds at the start of battle round ${RESERVES_LOST} are destroyed. Mark them Dead.`
      : round === RESERVES_LOST - 1 ? `Last battle round to descend. Units still in the clouds when battle round ${RESERVES_LOST} starts are destroyed.` : "";
    return `<div class="always"><span class="tag">In the clouds</span>
        <p class="hint status">${esc(unitName(c, ship))}${aboard.length ? ` with ${esc(aboard.map((u) => unitName(c, u)).join(", "))}` : ""}.${cap.units ? ` Aboard: ${aboard.length} of ${plural(cap.units, "unit")}, ${models} of ${cap.models} models.` : ""}</p>
        ${over ? '<p class="warn">That is more than its Transport Capacity.</p>' : ""}
        ${late ? `<p class="warn">${late}</p>` : ""}
        ${c.deploy ? "" : '<button class="primary" data-action="descend">Descend from the clouds</button>'}</div>`;
  }

  // `names` are the units that can be added. `battletome` adds the clouds and
  // the FLAGSHIP, which the Expeditionary Force doesn't have.
  function fleetPanel(c, names, battletome) {
    const setup = deploying(c);
    const ship = battletome && shipInClouds(c);
    const moved = c.units.filter((u) => !u.dead && u.moved && u.moved === c.turn);
    const unitRow = (u) => {
      const name = unitName(c, u);
      const boat = isShip(u);
      const flagship = battletome && c.flagship === u.n;
      const now = !setup && moved.includes(u);
      const tags = [
        flagship ? "FLAGSHIP" : "",
        u.clouds && !u.dead ? "In the clouds" : "",
        now ? "Transported: can't charge" : "",
        boat ? carriesText(carries(c, u)) : sizeOf(u) > 1 ? `${sizeOf(u)} models` : ""
      ].filter(Boolean).join(" · ");
      let buttons = "";
      if (setup) {
        if (battletome && boat) buttons += rowButton(u.n, "flagship", "Flagship", `${name} is your FLAGSHIP`, flagship);
        if (battletome && (boat ? !ship || ship === u : ship)) buttons += rowButton(u.n, "clouds", "Clouds", `${name} is in the clouds`, u.clouds);
        if (!boat && UNITS[u.name].size > 1) buttons += rowButton(u.n, "unit-double", "×2", `${name} is reinforced`, u.double);
        buttons += rowButton(u.n, "unit-remove", "Remove", `Remove ${name}`);
      } else {
        if (!boat && !u.dead && !u.clouds) buttons += rowButton(u.n, "transport", "Transported", `${name} was transported this turn`, now);
        buttons += rowButton(u.n, "unit-dead", "Dead", `${name} is dead`, u.dead);
      }
      return row(name, tags, buttons, `${boat ? " ship" : ""}${!u.dead && (now || u.clouds) ? " on" : ""}${u.dead ? " dead" : ""}`);
    };
    // Vessels first, whatever order they were added in.
    const list = c.units.filter(isShip).concat(c.units.filter((u) => !isShip(u)));
    const hint = setup
      ? `Add your units. ×2 means reinforced.${battletome ? " Pick your FLAGSHIP. To use Flying High, tap Clouds on one SKYVESSEL, then on the units from its regiment that go with it." : ""} The list is kept for your next battle.`
      : c.units.length ? "" : "Add units to track who has been transported.";
    return `<section class="feature">
        <h2>The skyfleet${moved.length && !setup ? ` <small>${moved.length} transported this turn</small>` : ""}</h2>
        ${hint ? `<p class="hint status">${hint}</p>` : ""}
        ${list.length ? `<div class="units">${list.map(unitRow).join("")}</div>` : ""}
        <form class="inline" data-action="unit-add">
          <select name="unit" aria-label="Unit to add">${names.map((x) => `<option>${esc(x)}</option>`).join("")}</select>
          <button type="submit" class="small">Add unit</button>
        </form>
        ${battletome ? cloudsPanel(c) : ""}
        ${rulesFold("fleet-rules", "Skyfleet rules", setup, battletome ? [TR.flying, TR.flagship, TR.descend, TR.transport, TR.slings, TR.cover] : [TR.slings])}
      </section>`;
  }

  const fleetActions = {
    "unit-add"(c, el) {
      const name = el.elements.unit.value;
      if (UNITS[name]) c.units.push(freshUnit(Math.max(0, ...c.units.map((u) => u.n)) + 1, name));
    },
    "unit-remove"(c, el) {
      const u = unitBy(c, el.dataset.id);
      if (isShip(u) && u.clouds) noClouds(c);
      if (c.flagship === u.n) c.flagship = 0;
      c.units = c.units.filter((x) => x !== u);
    },
    "unit-double"(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.double = !u.double;
    },
    "unit-dead"(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.dead = !u.dead;
    },
    transport(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.moved = u.moved === c.turn ? 0 : c.turn;
    },
    flagship(c, el) {
      const n = Number(el.dataset.id);
      c.flagship = c.flagship === n ? 0 : n;
    },
    clouds(c, el) {
      const u = unitBy(c, el.dataset.id);
      if (u.clouds && isShip(u)) noClouds(c); // its passengers come down too
      else u.clouds = !u.clouds;
    },
    descend(c) {
      noClouds(c);
    }
  };

  // ---------- Auto-Endrins ----------

  // c.dock says if the army has a Zontari Endrin Dock, and c.master if an
  // Endrinmaster is within 3" of it. c.gone has the ids of the Auto-Endrins
  // that are off the battlefield. c.build is the last Endrinworks Outpost roll:
  // { turn, id, roll, total, ok }, with `roll` 0 for Copper Fingers.
  const freshDock = (prev) => ({ dock: prev && "dock" in prev ? prev.dock : true, master: false, gone: {}, build: null });

  // Market Dominance, in the Pioneer Outpost, makes the roll easier.
  const buildOn = (c) => (c.codes && c.codes.dominance ? DATA.outpostRoll - 1 : DATA.outpostRoll);

  // `copper` is the Copper Fingers rule, while it can be used.
  function dockPanel(c, copper) {
    const setup = deploying(c);
    if (!c.dock) {
      return setup ? `<section class="panel"><h2>Auto-Endrins</h2>
          <button class="small toggle" data-action="dock" aria-pressed="false">Add a Zontari Endrin Dock</button></section>` : "";
    }
    const out = DATA.endrins.filter((x) => !c.gone[x.id]);
    const built = !setup && c.build && c.build.turn === c.turn ? c.build : null;
    const endrinRow = (x) => {
      const gone = !!c.gone[x.id];
      const buttons = setup ? "" :
        (gone && !built ? rowButton(x.id, "build", "Rebuild", `Roll to rebuild the ${x.name}`) + (copper ? rowButton(x.id, "copper", copper.name, `Rebuild the ${x.name} with ${copper.name}`) : "") : "") +
        rowButton(x.id, "endrin", "Gone", `${x.name} is off the battlefield`, gone);
      return row(x.name, gone ? "Off the battlefield" : "On the battlefield", buttons, gone ? " dead" : " on");
    };
    const result = built && DATA.endrins.find((x) => x.id === built.id).name;
    return `<section class="panel">
        <h2>Auto-Endrins: ${out.length} <small>of ${DATA.endrins.length} on the battlefield</small></h2>
        <div class="units">${DATA.endrins.map(endrinRow).join("")}</div>
        ${built ? `<p class="hint status" aria-live="polite">${built.roll
          ? `Endrinworks Outpost rolled ${built.roll}${built.total > built.roll ? `, +1 is ${built.total}` : ""}: ${esc(result)} ${built.ok ? "is back" : "isn't rebuilt"}.`
          : `${esc(result)} is back with Copper Fingers.`} You can try again in your next hero phase.</p>` : ""}
        ${!setup && !built && out.length < DATA.endrins.length ? `<p class="hint status">In your hero phase, Rebuild rolls a dice for one of them. It comes back on a ${buildOn(c)}+${c.master ? ", with +1 to the roll" : ""}.</p>` : ""}
        ${setup ? '<button class="small toggle" data-action="dock" aria-pressed="true">No Zontari Endrin Dock</button>'
          : `<button class="small toggle${c.master ? " active" : ""}" data-action="master" aria-pressed="${c.master}">Endrinmaster within 3" of the Dock (+1)</button>`}
        ${rulesFold("dock-rules", "Auto-Endrin rules", setup, [DATA.dock.release, DATA.dock.outpost, DATA.dock.repair].concat(DATA.endrins, DATA.dock.expendable))}
      </section>`;
  }

  const dockActions = {
    dock(c) {
      c.dock = !c.dock;
    },
    master(c) {
      c.master = !c.master;
    },
    endrin(c, el) {
      const { id } = el.dataset;
      if (c.gone[id]) delete c.gone[id];
      else c.gone[id] = true;
    },
    build(c, el) {
      const { id } = el.dataset;
      const roll = T.d6();
      const total = roll + (c.master ? 1 : 0);
      const ok = total >= buildOn(c);
      c.build = { turn: c.turn, id, roll, total, ok };
      if (ok) delete c.gone[id];
    }
  };

  // ---------- Battletome ----------

  // Deployment phase abilities are no longer worth listing once the battle
  // has started.
  const onceItems = (c) => T.pickedRules(DATA.options, "battle", c).filter((x) => c.deploy || !/^Deployment/.test(x.timing));
  const perTurnItems = (c) => T.formationTurn(DATA.formations, c).concat(T.pickedRules(DATA.options, "turn", c));
  const armyPanel = (c) => fold("army", "Your army", !!c.deploy, T.armyPicks(DATA, c));
  const allUnits = DATA.units.map((x) => x.name);

  const battletome = {
    id: "battletome",
    slot: "bt",
    picks: DATA, // battle formations, options and rules, for Your army
    name: "Battletome",
    fresh: (prev) => Object.assign({
      deploy: true,
      turn: 1,
      perTurn: {},
      flagship: 0,
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }, freshFleet(prev), freshDock(prev)),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Set up your skyfleet, then pick your battle formation and enhancements below.") +
          fleetPanel(c, allUnits, true) + dockPanel(c) + armyPanel(c);
      }
      return `${fleetPanel(c, allUnits, true)}
        <section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${T.onceReminder(once, c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${dockPanel(c)}${T.oncePanel(once, c, battletome)}${armyPanel(c)}`;
    },
    actions: Object.assign({ turn: stepTurn(T.TURNS) }, fleetActions, dockActions)
  };

  // ---------- Spearhead widgets ----------

  // Each has { fresh, panel(S, c), actions }.
  const SPEARHEAD_WIDGETS = {
    // Skyhammer Task Force: c.ride is the unit the Frigate last transported:
    // { turn, unit }.
    ride: {
      fresh: () => ({ ride: null }),
      panel(S, c) {
        if (c.deploy) return "";
        const now = c.ride && c.ride.turn === c.turn ? c.ride.unit : "";
        const assault = c.regiment === S.assault && c.opb.used[S.assault] === T.turnLabel(c.turn);
        return `<section class="feature">
            <h2>Aboard the Frigate${now ? `: ${esc(now)}` : ""}</h2>
            <p class="hint status">${!now ? "Tap the unit it transports this turn." : assault ? "Transported this turn. It can still charge, because you used Assault Boat." : "Transported this turn, so it can't charge."}</p>
            <div class="segs wrap">${S.units.map((x) => seg("ride", x, esc(x), now === x)).join("")}</div>
          </section>`;
      },
      actions: {
        ride(c, el) {
          const unit = el.dataset.value;
          c.ride = c.ride && c.ride.turn === c.turn && c.ride.unit === unit ? null : { turn: c.turn, unit };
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
    const WARSCROLLS = T.held(S.warscrolls);
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const once = (c) => picked(c).concat(WARSCROLLS).filter((x) => x.kind === "battle");
    const perTurn = (c) => picked(c).filter((x) => x.kind === "turn");
    const traits = `<section class="panel explain"><h2>Battle trait</h2><div class="stack">${S.traits.map((x) => card(x, { src: x.timing })).join("")}</div></section>`;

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
      turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
      render(c) {
        const items = once(c);
        if (c.deploy) {
          return T.deployPanel(items, c, mode, "Pick your regiment ability and enhancement below.") + choose(c) + traits;
        }
        return `${W.panel(S, c)}
          <section class="panel turn">
            ${turnHead(c, SPEARHEAD_TURNS)}
            ${T.onceReminder(items, c, mode)}
            ${T.perTurnList(perTurn(c), c)}
            ${turnNav(c.turn, SPEARHEAD_TURNS)}
          </section>
          ${T.oncePanel(items, c, mode)}${choose(c)}${traits}`;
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

  // Grundstok Expeditionary Force: c.haven counts the damage points for No
  // Safe Haven: { turn, points }.
  const havenNow = (c) => (c.haven && c.haven.turn === c.turn ? c.haven.points : 0);

  function havenPanel(c) {
    if (!c.turn) return "";
    const n = havenNow(c);
    return `<section class="panel">
        <h2>No Safe Haven: −${n} <small>control score, up to −${HAVEN_MAX}</small></h2>
        <p class="hint">Count the shooting damage points on one enemy unit this turn. The count starts again each turn.</p>
        <div class="counter">
          <button data-action="haven" data-value="-1" ${n > 0 ? "" : "disabled"} aria-label="Remove one damage point">−1</button>
          <span class="count-value" aria-live="polite">${n}</span>
          <button data-action="haven" data-value="1" ${n < HAVEN_MAX ? "" : "disabled"} aria-label="Add one damage point">+1</button>
          <button data-action="haven" data-value="3" ${n < HAVEN_MAX ? "" : "disabled"} aria-label="Add three damage points">+3</button>
        </div>
      </section>`;
  }

  // Pioneer Outpost: c.codes has the CODE abilities used, as id -> the turn.
  // You can use 1 a turn, and each lasts for the rest of the battle.
  function codesPanel(army, c) {
    const list = army.abilities.filter((x) => x.code);
    const count = Object.keys(c.codes).length;
    const usedNow = Object.values(c.codes).includes(c.turn);
    return `<section class="feature">
        <h2>Codes in force: ${count} <small>of ${list.length}</small></h2>
        ${c.turn ? `<p class="hint status">${usedNow ? "You have used a CODE ability this turn." : count === list.length ? "All of them last for the rest of the battle." : "At the end of any turn, tap one you have earned. You can use 1 a turn."}</p>` : ""}
        <div class="stack">${list.map((x) => {
          const turn = c.codes[x.id];
          const shown = Object.assign({}, x, { effect: turn ? x.effect : [`If: ${x.code}`, `Then: ${x.effect}`] });
          const src = turn ? `Since ${T.turnLabel(turn)}` : x.timing;
          return turn || (c.turn && !usedNow) ? card(shown, { src, select: "code", selected: !!turn }) : card(shown, { src, cls: c.turn ? "dim" : "" });
        }).join("")}</div>
      </section>`;
  }

  const copperRule = (army, c) => {
    const x = T.held(army.abilities).find((y) => y.id === "copper");
    return c.opb.enabled.copper && !c.opb.used.copper && !T.silenced(x, c) ? x : null;
  };

  // The Magnate's Crew: c.debtor is the name of the indebted enemy unit.
  function debtPanel(c) {
    return `<section class="feature">
        <h2>Indebted: ${c.debtor ? esc(c.debtor) : "nobody yet"}</h2>
        ${c.debtor
          ? `<p class="hint status">+1 to wound rolls for your combat attacks that target it.</p>
            <button class="small" data-action="debt-clear">Change</button>`
          : `<form class="inline" data-action="debt">
              <input name="unit" maxlength="${NAME_LENGTH}" placeholder="Enemy unit" aria-label="Enemy unit to be indebted" autocomplete="off">
              <button type="submit" class="small">Set</button>
            </form>`}
      </section>`;
  }

  const WIDGETS = {
    expedition: {
      fresh: (prev) => Object.assign({ haven: null }, freshFleet(prev)),
      panel: (army, c) => fleetPanel(c, army.units, false) + havenPanel(c)
    },
    outpost: {
      fresh: (prev) => Object.assign({ codes: {} }, freshDock(prev)),
      panel: (army, c) => codesPanel(army, c) + dockPanel(c, copperRule(army, c))
    },
    debts: { fresh: () => ({ debtor: "" }), panel: (army, c) => debtPanel(c) }
  };

  T.start({
    faction: "Kharadron Overlords",
    key: "kharadron-tracker-v1",
    undoKey: "kharadron-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Kharadron Overlords ones, so the battletome's battle traits, formations and enhancements don't apply.",
    freshArmy: (army, prev) => (army.widget ? WIDGETS[army.widget].fresh(prev) : {}),
    armyPanel: (army, c) => (army.widget ? WIDGETS[army.widget].panel(army, c) : ""),
    armyActions: Object.assign({
      haven(c, el) {
        c.haven = { turn: c.turn, points: clamp(havenNow(c) + Number(el.dataset.value), 0, HAVEN_MAX) };
      },
      code(c, el) {
        const { id } = el.dataset;
        if (c.codes[id]) delete c.codes[id];
        else if (!Object.values(c.codes).includes(c.turn)) c.codes[id] = c.turn;
      },
      copper(c, el) {
        const { id } = el.dataset;
        c.build = { turn: c.turn, id, roll: 0, total: 0, ok: true };
        c.opb.used.copper = T.turnLabel(c.turn);
        delete c.gone[id];
      },
      debt(c, el) {
        c.debtor = el.elements.unit.value.trim().slice(0, NAME_LENGTH) || "Enemy unit";
        c.opb.used.debts = T.turnLabel(c.turn);
      },
      "debt-clear"(c) {
        c.debtor = "";
        delete c.opb.used.debts;
      }
    }, fleetActions, dockActions),
    modes: [battletome, spearheadMode("skyhammer", "sh"), spearheadMode("trailblazers", "tb")]
  });
})();
