// Cities of Sigmar: units under orders (Form Up!), Cogfort heat tokens and
// passengers (battletome and both Armies of Renown), the set-aside battle
// tactic card (Castelite Company), and the Blackpowder Squire, Thexa, Relic
// Envoy and Whisperblade (the other Spearheads).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  // Units still in reserve at the start of this battle round are destroyed
  // (core rules 24.1).
  const RESERVES_LOST = 4;
  const MAX_GROUP = 3; // units Form Up! takes at most
  const MAX_HEAT = 40;
  const ANOTHER = "Another unit";
  const UNITS = Object.fromEntries(DATA.units.map((u) => [u.name, u]));

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const srcOf = (x) => `${x.source} · ${x.timing}`;
  const plain = (x, opts) => card(x, Object.assign({ src: x.timing }, opts));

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

  // The battletome has a `deploy` flag; Armies of Renown use turn 0.
  const deploying = (c) => ("deploy" in c ? c.deploy : c.turn === 0);

  // ---------- Units and orders (battletome and Armies of Renown) ----------

  // c.units lists the player's units: { n, name, dead, orders, riding, sallied,
  // heat, picks, power }.
  // `orders` is the battle round the unit was last put under orders in, and
  // `riding` the n of the Cogfort it is a passenger of, or 0.
  // For Cogforts, `sallied` says its passengers have got out, `picks` holds the
  // heat effects chosen but not used yet, and `power` the last use:
  // { turn, ids, dice }, where `dice` is null if the player rolled their own.
  // c.group lists the n of the units chosen for Form Up!.
  const freshUnit = (n, name) => ({ n, name, dead: false, orders: 0, riding: 0, sallied: false, heat: 0, picks: [], power: null });
  const freshUnits = (prev) => ({ units: ((prev && prev.units) || []).map((u) => freshUnit(u.n, u.name)), group: [] });

  const unitBy = (c, n) => c.units.find((x) => x.n === Number(n));
  const nextN = (c) => Math.max(0, ...c.units.map((u) => u.n)) + 1;
  function unitName(c, u) {
    const same = c.units.filter((x) => x.name === u.name);
    return u.name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }
  const infoOf = (u) => UNITS[u.name] || {};
  const fortOf = (u) => DATA.cogforts[u.name];
  const underOrders = (c, u) => !u.dead && !u.riding && !deploying(c) && u.orders === T.roundOf(c.turn);
  const passengers = (c, fort) => c.units.filter((u) => u.riding === fort.n && !u.dead);
  const canPick = (c, u) => !deploying(c) && !u.dead && !u.riding && !underOrders(c, u);
  // The chosen units that can still be put under orders.
  const groupOf = (c) => c.group.map((n) => unitBy(c, n)).filter((u) => u && canPick(c, u));
  const sameType = (a, b) => a.name === b.name && a.name !== ANOTHER;

  // Whether a Cogfort has room: 1 HERO and 1 other unit.
  const hasRoom = (c, fort, u) => !passengers(c, fort).some((x) => x !== u && !!infoOf(x).hero === !!infoOf(u).hero);

  const button = (u, action, label, aria, on, extra) =>
    `<button class="small${on ? " active" : ""}" data-action="${action}" data-id="${u.n}" aria-label="${esc(aria)}"${extra || ""}>${esc(label)}</button>`;

  // `opts`: { formUp, group: [fewest, most], names, cards }
  function ordersPanel(c, opts) {
    const [fewest, most] = opts.group;
    const deploy = deploying(c);
    const round = T.roundOf(c.turn);
    const ordered = c.units.filter((u) => underOrders(c, u));
    const group = groupOf(c);
    const forts = c.units.filter((u) => !u.dead && fortOf(u) && fortOf(u).carry);
    const row = (u) => {
      const name = unitName(c, u);
      const on = underOrders(c, u);
      const chosen = group.includes(u);
      const ride = u.riding && unitBy(c, u.riding);
      const tags = [on ? "Under orders" : "", ride && !u.dead ? `Riding in ${unitName(c, ride)}` : ""].filter(Boolean).join(" · ");
      let buttons = "";
      if (deploy) {
        if (infoOf(u).foot) {
          forts.filter((f) => u.riding === f.n || hasRoom(c, f, u)).forEach((f) => {
            const label = forts.length > 1 ? `Ride ${forts.indexOf(f) + 1}` : "Ride";
            buttons += button(u, "ride", label, `${name} rides in ${unitName(c, f)}`, u.riding === f.n, ` data-value="${f.n}"`);
          });
        }
        buttons += button(u, "unit-remove", "Remove", `Remove ${name}`);
      } else {
        if (on) buttons += button(u, "orders-end", "Orders", `Take ${name} out of orders`, true);
        else if (canPick(c, u)) {
          const off = !chosen && (group.length >= most || group.some((x) => sameType(x, u)));
          buttons += button(u, "group", chosen ? "Chosen" : "Choose", `Choose ${name} for ${opts.formUp.name}`, chosen, off ? " disabled" : "");
        }
        buttons += button(u, "unit-dead", "Dead", `${name} is dead`, u.dead);
      }
      return `<div class="unit${on ? " ordered" : ""}${chosen ? " chosen" : ""}${u.dead ? " dead" : ""}"><strong>${esc(name)}${tags ? ` <small>${esc(tags)}</small>` : ""}</strong>${buttons}</div>`;
    };
    const riding = c.units.some((u) => u.riding && !u.dead);
    const need = fewest === most ? `${most}` : `${fewest} or ${most}`;
    const hint = deploy
      ? `Add your units. They are kept for your next battle.${forts.length ? ` Tap Ride for a unit that starts as a passenger${forts.length > 1 ? `. ${forts.map((f, i) => `${i + 1} is ${unitName(c, f)}`).join(", ")}` : ""}.` : ""}`
      : !c.units.length ? "Add your units to track who is under orders."
      : `At the start of the battle round, choose ${need} units of different types, then tap Form up. You can do this again with other units.`;
    return `<section class="feature">
        <h2>Under orders${deploy ? "" : `: ${ordered.length} <small>in battle round ${round}</small>`}</h2>
        <p class="hint${!deploy && ordered.length ? "" : " status"}">${esc(hint)}</p>
        ${!deploy && riding && round >= RESERVES_LOST ? `<p class="warn">Passengers still in reserve at the start of battle round ${RESERVES_LOST} are destroyed. Mark them Dead.</p>` : ""}
        ${!deploy && riding && round === RESERVES_LOST - 1 ? `<p class="warn">Last battle round to let passengers out. Any still in reserve when battle round ${RESERVES_LOST} starts are destroyed.</p>` : ""}
        ${c.units.length ? `<div class="units">${c.units.map(row).join("")}</div>` : ""}
        ${!deploy && c.units.length ? `<button class="${group.length >= fewest ? "primary" : "small"} form-up" data-action="form-up" ${group.length >= fewest ? "" : "disabled"}>Form up: ${group.length} of ${need}</button>` : ""}
        <form class="inline" data-action="unit-add">
          <select name="unit" aria-label="Unit to add">${opts.names.map((x) => `<option>${esc(x)}</option>`).join("")}</select>
          <button type="submit" class="small">Add unit</button>
        </form>
        <div class="stack explain">${plain(opts.formUp)}${(opts.cards || []).map((x) => plain(x)).join("")}</div>
      </section>`;
  }

  // ---------- Cogforts ----------

  const heatOf = (u, ids) => fortOf(u).effects.filter((x) => ids.includes(x.id)).reduce((n, x) => n + x.heat, 0);
  const fives = (dice) => dice.filter((n) => n >= 5).length;
  // Each kind of Cogfort's heat ability is once per turn for the army.
  const poweredBy = (c, u) => c.units.find((x) => x.name === u.name && x.power && x.power.turn === c.turn);

  function fortCard(c, u) {
    const F = fortOf(u);
    const name = unitName(c, u);
    const user = poweredBy(c, u);
    const inside = passengers(c, u);
    const add = heatOf(u, u.picks);
    const button2 = (action, label, cls, off) => `<button class="${cls}" data-action="${action}" data-id="${u.n}" ${off ? "disabled" : ""}>${esc(label)}</button>`;
    let power;
    if (user === u) {
      const { ids, dice } = u.power;
      const used = F.effects.filter((x) => ids.includes(x.id));
      const hits = dice ? fives(dice) : 0;
      power = `<p class="hint status">${esc(F.power)} used this turn: ${esc(used.map((x) => x.name).join(", "))}</p>
        ${dice
          ? `<p class="heat-roll" aria-live="polite">${dice.map((n) => `<b${n >= 5 ? ' class="hot"' : ""}>${n}</b>`).join("")}</p>
            <p class="${hits ? "warn" : "hint status"}">${hits ? `Overheating: ${hits} damage point${hits > 1 ? "s" : ""}, and ${hits} heat token${hits > 1 ? "s" : ""} removed.` : "Overheating: no damage."}</p>`
          : `<p class="hint status">Overheating: take off 1 heat token, and allocate 1 damage point, for each 5+ you roll.</p>`}
        <div class="stack explain">${used.map((x) => card(x)).join("")}</div>`;
    } else if (user) {
      power = `<p class="hint status">${esc(F.power)} was used by ${esc(unitName(c, user))} this turn.</p>`;
    } else {
      power = `<h4>${esc(F.power)} <small>once per turn, any hero phase</small></h4>
        <div class="segs wrap">${F.effects.map((x) => seg("heat-pick", x.id, `${esc(x.name)} <small>+${x.heat}</small>`, u.picks.includes(x.id), ` data-id="${u.n}"`)).join("")}</div>
        <div class="stack explain">${F.effects.filter((x) => u.picks.includes(x.id)).map((x) => card(x)).join("")}</div>
        ${add ? `<p class="hint status">Goes up to ${u.heat + add} heat, then roll ${u.heat + add} dice.</p>
        <div class="fort-buttons">${button2("heat-use", "Use, and roll for me", "primary")}<button class="small" data-action="heat-use" data-id="${u.n}" data-value="own">Use, I'll roll</button></div>` : ""}`;
    }
    return `<div class="fort">
        <h3>${esc(name)}</h3>
        <div class="heat"><span>Heat</span>
          <button data-action="heat" data-id="${u.n}" data-value="-1" ${u.heat ? "" : "disabled"} aria-label="Remove one heat token from ${esc(name)}">−1</button>
          <span class="count-value" aria-live="polite">${u.heat}</span>
          <button data-action="heat" data-id="${u.n}" data-value="1" ${u.heat < MAX_HEAT ? "" : "disabled"} aria-label="Add one heat token to ${esc(name)}">+1</button>
        </div>
        ${power}
        ${inside.length ? `<p class="hint status">Passengers: ${esc(inside.map((x) => unitName(c, x)).join(", "))}</p>
          ${button2("sally", `${F.sally}: let them out`, "small")}
          <div class="stack explain">${plain(Object.assign({ name: F.sally }, DATA.sally))}</div>` : ""}
        ${u.sallied ? `<p class="hint status">${esc(F.sally)} used.</p>` : ""}
      </div>`;
  }

  function fortsPanel(c) {
    const forts = c.units.filter((u) => fortOf(u) && !u.dead);
    if (deploying(c)) {
      const carriers = DATA.units.filter((x) => forts.some((u) => u.name === x.name) && DATA.cogforts[x.name].carry);
      return carriers.length ? `<section class="panel explain"><h2>Passengers</h2><div class="stack">${carriers.map((x) => plain(Object.assign({ name: `${DATA.cogforts[x.name].carry} (${x.name})` }, DATA.carry))).join("")}</div></section>` : "";
    }
    if (!forts.length) return "";
    return `<section class="panel"><h2>Cogforts</h2>${forts.map((u) => fortCard(c, u)).join("")}
        <div class="stack explain">${plain(DATA.overheating)}</div>
      </section>`;
  }

  // Works for the battletome and the Armies of Renown.
  const unitActions = {
    "unit-add"(c, el) {
      const name = el.elements.unit.value;
      if (UNITS[name]) c.units.push(freshUnit(nextN(c), name));
    },
    "unit-remove"(c, el) {
      const u = unitBy(c, el.dataset.id);
      c.units = c.units.filter((x) => x !== u);
      c.units.forEach((x) => {
        if (x.riding === u.n) x.riding = 0;
      });
    },
    "unit-dead"(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.dead = !u.dead;
    },
    ride(c, el) {
      const u = unitBy(c, el.dataset.id);
      const n = Number(el.dataset.value);
      u.riding = u.riding === n ? 0 : n;
    },
    group(c, el) {
      const now = groupOf(c).map((u) => u.n);
      const n = Number(el.dataset.id);
      c.group = now.includes(n) ? now.filter((x) => x !== n) : now.concat(n).slice(0, MAX_GROUP);
    },
    "form-up"(c) {
      groupOf(c).forEach((u) => {
        u.orders = T.roundOf(c.turn);
      });
      c.group = [];
    },
    "orders-end"(c, el) {
      unitBy(c, el.dataset.id).orders = 0;
    },
    heat(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.heat = clamp(u.heat + Number(el.dataset.value), 0, MAX_HEAT);
    },
    "heat-pick"(c, el) {
      const u = unitBy(c, el.dataset.id);
      const id = el.dataset.value;
      u.picks = u.picks.includes(id) ? u.picks.filter((x) => x !== id) : u.picks.concat(id);
    },
    // Adds the heat tokens, then resolves Overheating.
    "heat-use"(c, el) {
      const u = unitBy(c, el.dataset.id);
      if (!u.picks.length || poweredBy(c, u)) return;
      u.heat = clamp(u.heat + heatOf(u, u.picks), 0, MAX_HEAT);
      const dice = el.dataset.value === "own" ? null : Array.from({ length: u.heat }, T.d6);
      if (dice) u.heat -= fives(dice);
      u.power = { turn: c.turn, ids: u.picks, dice };
      u.picks = [];
    },
    // The passengers get out. If the Cogfort isn't under orders, it and they
    // are for the rest of the battle round.
    sally(c, el) {
      const fort = unitBy(c, el.dataset.id);
      const out = passengers(c, fort);
      const order = !underOrders(c, fort);
      out.forEach((u) => {
        u.riding = 0;
      });
      if (order) out.concat(fort).forEach((u) => {
        u.orders = T.roundOf(c.turn);
      });
      fort.sallied = true;
    }
  };

  // ---------- Battletome ----------

  const BT_UNITS = {
    formUp: DATA.formUp,
    group: [3, 3],
    names: DATA.units.filter((x) => !x.allies && x.march !== "only").map((x) => x.name)
  };

  const onceItems = (c) => T.pickedRules(DATA.options, "battle", c);
  function perTurnItems(c) {
    const f = T.formationOf(DATA.formations, c);
    const formation = f && f.start && T.turnInRound(c.turn) > 1 ? [] : T.formationTurn(DATA.formations, c);
    return DATA.orders.concat(formation, T.pickedRules(DATA.options, "turn", c), [DATA.triumph.hauled]);
  }
  const armyPanel = (c) => fold("army", "Your army", !!c.deploy, T.armyPicks(DATA, c));
  const triumphPanel = () => fold("triumph", "Dawner's Triumph", false,
    `<div class="options">${plain(DATA.triumph.terrain)}${plain(DATA.triumph.fury)}${plain(DATA.triumph.hauled)}</div>`);

  const battletome = {
    id: "battletome",
    slot: "bt",
    picks: DATA, // battle formations and options, for the season dropdown
    name: "Battletome",
    fresh: (prev) => Object.assign({
      deploy: true,
      turn: 1,
      perTurn: {},
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }, freshUnits(prev)),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Add your units, then pick your battle formation and enhancements below.") +
          ordersPanel(c, BT_UNITS) + fortsPanel(c) + armyPanel(c) + triumphPanel() + T.loresPanel(DATA.lores);
      }
      const none = c.units.length && !c.units.some((u) => underOrders(c, u));
      return `${ordersPanel(c, BT_UNITS)}
        <section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${none ? `<p class="hint status">No units are under orders, so you can't use Take Aim! or the other abilities that need them.</p>` : ""}
          ${T.onceReminder(once, c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${fortsPanel(c)}${T.oncePanel(once, c, battletome)}${armyPanel(c)}${triumphPanel()}${T.loresPanel(DATA.lores)}`;
    },
    actions: Object.assign({ turn: stepTurn(T.TURNS) }, unitActions)
  };

  // ---------- Spearhead widgets ----------

  // A token with a few places it can be: c[key] is the current one.
  const places = (action, list, now) => `<div class="segs wrap">${list.map(([id, label]) => seg(action, id, esc(label), now === id)).join("")}</div>`;
  const setTo = (key) => (c, el) => {
    c[key] = el.dataset.value;
  };

  // Each has { fresh, panel(S, c), actions }.
  const SPEARHEAD_WIDGETS = {
    // Castelite Company: c.card is where the card set aside with The Officar's
    // Order is ("aside", "hand" or "scored"), and c.cardRound the battle round
    // it was used in.
    card: {
      fresh: () => ({ card: "", cardRound: 0 }),
      panel(S, c) {
        if (c.deploy) return "";
        const used = c.cardRound === T.roundOf(c.turn);
        const status = !used ? "Set a battle tactic card aside at the start of the battle round."
          : c.card === "aside" ? "A card is set aside. If you don't use it, it returns to your hand at the end of your turn."
          : c.card === "hand" ? "The card is back in your hand." : "You scored the card, so it is discarded.";
        return `<section class="feature">
            <h2>The Officar's Order <small>battle round ${T.roundOf(c.turn)}</small></h2>
            <p class="hint status">${status}</p>
            ${used ? places("card-place", [["aside", "Set aside"], ["hand", "Back in hand"], ["scored", "Scored"]], c.card)
              : '<button class="primary" data-action="card-aside">Set a card aside</button>'}
            <div class="stack explain">${plain(S.order)}</div>
          </section>`;
      },
      actions: {
        "card-aside"(c) {
          c.card = "aside";
          c.cardRound = T.roundOf(c.turn);
        },
        "card-place": setTo("card")
      }
    },
    // Fusil-Platoon: c.squire is the Freeguild Fusiliers unit that has the
    // Blackpowder Squire, "1", "2" or "lost".
    squire: {
      fresh: () => ({ squire: "1" }),
      panel: (S, c) => `<section class="feature">
          <h2>Blackpowder Squire</h2>
          <p class="hint">Which Freeguild Fusiliers have it?</p>
          ${places("squire", [["1", "Fusiliers 1"], ["2", "Fusiliers 2"], ["lost", "Lost"]], c.squire)}
          <div class="stack explain">${plain(S.squire)}${plain(S.passive)}</div>
        </section>`,
      actions: {
        squire(c, el) {
          const to = el.dataset.value;
          if (!c.deploy && to !== "lost" && c.squire !== "lost" && to !== c.squire) c.perTurn["t-cantstop"] = true;
          c.squire = to;
        }
      }
    },
    // Sentinels of Embergard: c.thexa is "kreel" or "enemy".
    thexa: {
      fresh: () => ({ thexa: "kreel" }),
      panel(S, c) {
        if (c.deploy) return "";
        return `<section class="feature">
            <h2>Thexa</h2>
            ${places("thexa", [["kreel", "With Kreel"], ["enemy", "On an enemy unit"]], c.thexa)}
            <p class="hint status">${c.thexa === "enemy" ? "End of this turn: D3 mortal damage to that unit, then Thexa returns to Kreel." : "End of this turn: you can send Thexa to an enemy unit within 6\"."}</p>
            <div class="stack explain">${plain(S.thexa)}</div>
          </section>`;
      },
      actions: { thexa: setTo("thexa") }
    },
    // Zenestra's Zealots: c.blade says the Whisperblade has been set up, and
    // c.envoy is who has the Relic Envoy.
    zealots: {
      fresh: () => ({ blade: false, envoy: "Marshal" }),
      panel(S, c) {
        if (c.deploy) {
          return `<section class="feature"><h2>Whisperblade</h2><p class="hint status">Don't set it up. It can arrive from battle round ${S.firstRound}.</p></section>`;
        }
        const early = T.roundOf(c.turn) < S.firstRound;
        const units = S.units.filter((x) => c.blade || x !== "Whisperblade" || c.envoy === x);
        return `<section class="feature">
            <h2>Whisperblade: ${c.blade ? "on the battlefield" : "hidden"}</h2>
            ${early && !c.blade ? `<p class="hint status">It can arrive from battle round ${S.firstRound}.</p>`
              : `<button class="${c.blade ? "small active" : "primary"}" data-action="blade" aria-pressed="${c.blade}">Arrived</button>`}
            <h3>Relic Envoy</h3>
            ${places("envoy", [["Marshal", "With the Marshal"]].concat(units.map((x) => [x, x]), [["Removed", "Removed"]]), c.envoy)}
            <p class="hint status">${c.envoy === "Marshal" || c.envoy === "Removed" ? "No unit has the bonus." : `${esc(c.envoy)}: add 1 to wound rolls for combat attacks.`}</p>
            <div class="stack explain">${c.blade ? "" : plain(S.ambush)}${plain(S.envoy)}${plain(S.passive)}</div>
          </section>`;
      },
      actions: {
        blade(c) {
          c.blade = !c.blade;
          if (!c.blade && c.envoy === "Whisperblade") c.envoy = "Marshal";
        },
        envoy: setTo("envoy")
      }
    }
  };

  // ---------- Spearhead ----------

  function spearheadMode(id, slot) {
    const S = DATA.spearheads[id];
    const W = SPEARHEAD_WIDGETS[S.widget];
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
      turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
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

  // ---------- Armies of Renown ----------

  const ARMY_UNITS = {
    allies: DATA.units.filter((x) => !x.unique && x.march !== "only"),
    // Broadmoore and Louse can add a Freeguild Marshal and Relic Envoy.
    ironmarch: DATA.units.filter((x) => x.march || x.name === "Freeguild Marshal and Relic Envoy")
  };

  T.start({
    faction: "Cities of Sigmar",
    key: "cities-tracker-v1",
    undoKey: "cities-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Cities of Sigmar ones, so Take Aim! and the battletome's other orders abilities, formations, enhancements and lores don't apply.",
    freshArmy: (army, prev) => freshUnits(prev),
    armyPanel: (army, c) => ordersPanel(c, { formUp: army.formUp, group: army.group, names: ARMY_UNITS[army.id].map((x) => x.name) }) + fortsPanel(c),
    armyActions: unitActions,
    modes: [battletome, spearheadMode("castelite", "cc"), spearheadMode("fusil", "fp"), spearheadMode("embergard", "se"), spearheadMode("zealots", "zz")]
  });
})();
