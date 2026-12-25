// Stormcast Eternals: units in the Celestial Realm, Their Finest Hour and
// destroyed units to bring back (battletome), the Celestial Realm again (Heroes
// of the First-Forged), tormented units (Ruination Brotherhood), hunter's
// prowess points (Astral Templars) and units held back until battle round 3
// (Yndrasta's Spearhead).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const TR = DATA.traits;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  // Units still in reserve at the start of this battle round are destroyed
  // (core rules 24.1).
  const RESERVES_LOST = 4;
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

  // Lists of units, { n, name, ... }.
  const unitBy = (c, n) => c.units.find((x) => x.n === Number(n));
  const nextN = (c) => Math.max(0, ...c.units.map((u) => u.n)) + 1;
  function unitName(c, u) {
    const same = c.units.filter((x) => x.name === u.name);
    return u.name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }
  const unitNames = (c, list) => esc(list.map((u) => unitName(c, u)).join(", "));
  const unitRow = (name, tags, buttons, cls) =>
    `<div class="unit${cls || ""}"><strong>${esc(name)}${tags ? ` <small>${esc(tags)}</small>` : ""}</strong>${buttons}</div>`;
  const unitButton = (u, action, label, aria, on, extra) =>
    `<button class="small${on ? " active" : ""}" data-action="${action}" data-id="${u.n}" aria-label="${esc(aria)}"${extra || ""}>${esc(label)}</button>`;
  // `groups` is a list of [label, names].
  const unitForm = (groups) => {
    const options = (names) => names.map((x) => `<option>${esc(x)}</option>`).join("");
    return `<form class="inline" data-action="unit-add">
      <select name="unit" aria-label="Unit to add">${groups.length > 1
        ? groups.map(([label, names]) => `<optgroup label="${esc(label)}">${options(names)}</optgroup>`).join("")
        : options(groups[0][1])}</select>
      <button type="submit" class="small">Add unit</button>
    </form>`;
  };
  const addUnit = (names, fresh) => (c, el) => {
    const name = el.elements.unit.value;
    if (names.includes(name)) c.units.push(fresh(nextN(c), name));
  };
  const removeUnit = (c, el) => {
    c.units = c.units.filter((x) => x !== unitBy(c, el.dataset.id));
  };

  // ---------- The Celestial Realm (battletome and First-Forged) ----------

  // c.units lists the player's units: { n, name, double, realm, arrived, died,
  // again, hour, glory }. `double` means reinforced and `realm` in the
  // Celestial Realm. `arrived`, `died` and `hour` are the turns it last came
  // down, was destroyed and used Their Finest Hour, or 0. `again` means it is a
  // replacement, and `glory` that it holds the Hour of Glory trait.
  const freshUnit = (n, name, double, glory) => ({ n, name, double: !!double, realm: false, arrived: 0, died: 0, again: false, hour: 0, glory: !!glory });
  const inDeploy = (c) => !!c.deploy || c.turn === 0;
  const waiting = (c) => c.units.filter((u) => u.realm && !u.died);

  // Warnings about units in the Celestial Realm.
  function realmWarnings(c) {
    const up = waiting(c).length;
    const round = T.roundOf(c.turn);
    if (!up) return "";
    if (inDeploy(c)) {
      return up > c.units.length - up
        ? '<p class="warn">Too many in the Celestial Realm. You can only send a unit there while you have more units on the battlefield than in reserve.</p>'
        : "";
    }
    if (round >= RESERVES_LOST) return `<p class="warn">Units still in the Celestial Realm at the start of battle round ${RESERVES_LOST} are destroyed. Mark them Dead.</p>`;
    if (round === RESERVES_LOST - 1) return `<p class="warn">Last battle round to bring units down from the Celestial Realm. Any still there when battle round ${RESERVES_LOST} starts are destroyed.</p>`;
    return "";
  }

  const realmTag = (c, u) => (u.died ? "" : u.realm ? "In the Celestial Realm" : u.arrived === c.turn && !inDeploy(c) ? "Set up this turn" : "");
  const realmButton = (name, u) => unitButton(u, "unit-realm", "Realm", `${name} is in the Celestial Realm`, u.realm);
  const arriveButton = (name, u) => (u.realm && !u.died ? unitButton(u, "unit-arrive", "Arrived", `${name} arrived from the Celestial Realm`) : "");
  const deadButton = (name, u) => unitButton(u, "unit-dead", "Dead", `${name} is dead`, !!u.died);
  const rowClass = (u, lit) => (u.died ? " dead" : u.realm ? " realm" : lit ? " lit" : "");

  const realmActions = {
    "unit-remove": removeUnit,
    "unit-realm"(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.realm = !u.realm;
    },
    "unit-arrive"(c, el) {
      Object.assign(unitBy(c, el.dataset.id), { realm: false, arrived: c.turn });
    },
    "unit-dead"(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.died = u.died ? 0 : c.turn;
    }
  };

  // ---------- Battletome: the Stormhost ----------

  const fullSize = (u) => ((UNITS[u.name] || {}).size || 0) * (u.double ? 2 : 1);
  const halfSize = (u) => Math.ceil(fullSize(u) / 2);
  const canReturn = (u) => u.died && !u.again && fullSize(u) > 0;
  const isHero = (u) => DATA.heroes.includes(u.name);

  const HELD = T.byId(T.held(DATA.options.flatMap((g) => g.items)));
  const has = (c, id) => !!c.opb.enabled[id] && !T.silenced(HELD[id], c);

  // The Hour of Glory holder can use Their Finest Hour again and again.
  const hasGlory = (c, u) => u.glory && has(c, "sog-glory");
  const hourUser = (c) => c.units.find((u) => u.hour === c.turn);
  const canHour = (c, u) => !u.died && !u.realm && (!u.hour || hasGlory(c, u));

  function hostPanel(c) {
    const deploy = c.deploy;
    const up = waiting(c).length;
    const heavensUsed = !!c.opb.used.heavens;
    const now = deploy ? null : hourUser(c);
    const glory = has(c, "sog-glory");
    const gloryHeld = c.units.some((u) => u.glory);
    const row = (u) => {
      const name = unitName(c, u);
      const size = u.again ? halfSize(u) : fullSize(u);
      const tags = [
        realmTag(c, u),
        !deploy && !u.died && u.hour === c.turn ? `Finest Hour: +1 to wound and save rolls${hasGlory(c, u) ? ", +5 control score" : ""}` : "",
        !deploy && u.hour && u.hour !== c.turn && !hasGlory(c, u) ? "Finest Hour used" : "",
        hasGlory(c, u) ? "Hour of Glory" : "",
        u.again ? "Replacement" : "",
        size > 1 ? `${size} models` : ""
      ].filter(Boolean).join(" · ");
      const gloryButton = glory && isHero(u) && !u.died && (deploy || !gloryHeld) ? unitButton(u, "unit-glory", "Glory", `${name} has Hour of Glory`, u.glory) : "";
      const buttons = deploy
        ? realmButton(name, u) +
          (fullSize(u) && !UNITS[u.name].single ? unitButton(u, "unit-double", "×2", `${name} is reinforced`, u.double) : "") +
          gloryButton + unitButton(u, "unit-remove", "Remove", `Remove ${name}`)
        : arriveButton(name, u) + gloryButton +
          (u === now || (!now && canHour(c, u)) ? unitButton(u, "unit-hour", "Hour", `${name} uses Their Finest Hour`, u === now) : "") +
          (canReturn(u) && !heavensUsed ? unitButton(u, "unit-return", `Return ${halfSize(u)}`, `Bring back ${name} with ${halfSize(u)} models`) : "") +
          deadButton(name, u);
      return unitRow(name, tags, buttons, rowClass(u, !deploy && u.hour === c.turn));
    };
    const round = T.roundOf(c.turn);
    const shocked = deploy || !has(c, "shock") ? [] : c.units.filter((u) => !u.died && u.arrived && T.roundOf(u.arrived) === round);
    const fallen = deploy || !has(c, "envoy") ? [] : c.units.filter((u) => u.died && u.died === c.turn - 1);
    const hints = deploy
      ? ["Add your units, and tap Realm for the ones that start in the Celestial Realm. ×2 means reinforced. The list is kept for your next battle."]
      : [
        !c.units.length ? "Add units to track the Celestial Realm, Their Finest Hour and who can come back." : "",
        c.units.length ? (now ? "" : "Their Finest Hour: tap Hour on one unit in your hero phase.") : "",
        c.units.some(canReturn) && !heavensUsed ? "Heavens-Sent can return a destroyed unit in your movement phase, for 1 command point." : ""
      ].filter(Boolean);
    return `<section class="feature">
        <h2>The Stormhost${up ? ` <small>${up} in the Celestial Realm</small>` : ""}</h2>
        ${hints.map((h) => `<p class="hint status">${esc(h)}</p>`).join("")}
        ${realmWarnings(c)}
        ${shocked.length ? `<p class="hint status">Shock and Awe this battle round: subtract 1 from hit rolls against its holder, and against units set up wholly within 12" of them. Set up this battle round: ${unitNames(c, shocked)}.</p>` : ""}
        ${fallen.length ? `<p class="hint status">Destroyed last turn: ${unitNames(c, fallen)}. Envoy of the Heavens can be used in your hero phase.</p>` : ""}
        ${glory && c.units.some(isHero) && !gloryHeld ? '<p class="hint status">Tap Glory on the HERO who has Hour of Glory.</p>' : ""}
        ${c.units.length ? `<div class="units">${c.units.map(row).join("")}</div>` : ""}
        ${unitForm([["Units", DATA.units.map((x) => x.name)], ["Heroes", DATA.heroes]])}
        <div class="stack explain">${plain(TR.realm)}${plain(TR.scions)}${plain(TR.hour)}${plain(DATA.portal)}
          <p class="hint">A replacement from Heavens-Sent is a new unit, so it can use Their Finest Hour even if the old one did.</p></div>
      </section>`;
  }

  const hostActions = Object.assign({}, realmActions, {
    "unit-add": addUnit(DATA.units.map((x) => x.name).concat(DATA.heroes), (n, name) => freshUnit(n, name)),
    "unit-double"(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.double = !u.double;
    },
    "unit-glory"(c, el) {
      const u = unitBy(c, el.dataset.id);
      const on = !u.glory;
      c.units.forEach((x) => (x.glory = false));
      u.glory = on;
    },
    "unit-hour"(c, el) {
      const u = unitBy(c, el.dataset.id);
      if (u.hour === c.turn) u.hour = 0;
      else if (!hourUser(c) && canHour(c, u)) u.hour = c.turn;
    },
    "unit-return"(c, el) {
      const u = unitBy(c, el.dataset.id);
      if (!canReturn(u) || c.opb.used.heavens) return;
      Object.assign(u, { died: 0, realm: false, arrived: 0, again: true, hour: 0 });
      c.opb.used.heavens = T.turnLabel(c.turn);
    }
  });

  // ---------- Battletome ----------

  const onceItems = (c) => [DATA.heavens].concat(T.pickedRules(DATA.options, "battle", c));
  const perTurnItems = (c) => T.formationTurn(DATA.formations, c).concat(T.pickedRules(DATA.options, "turn", c));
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
      units: ((prev && prev.units) || []).map((u) => freshUnit(u.n, u.name, u.double, u.glory)),
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "List your units, then pick your battle formation and enhancements below.") +
          hostPanel(c) + armyPanel(c) + T.loresPanel(DATA.lores);
      }
      return `<section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${T.onceReminder(once, c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${hostPanel(c)}${T.oncePanel(once, c, battletome)}${armyPanel(c)}${T.loresPanel(DATA.lores)}`;
    },
    actions: Object.assign({ turn: stepTurn(T.TURNS) }, hostActions)
  };

  // ---------- Spearhead ----------

  // Units held in reserve until a set battle round: c.arrived has the names of
  // those that have been set up.
  function reservesPanel(S, c) {
    const R = S.reserves;
    if (!R) return "";
    const round = T.roundOf(c.turn);
    const early = c.deploy || round < R.from;
    const left = R.units.filter((x) => !c.arrived.includes(x));
    return `<section class="feature">
        <h2>In reserve: ${left.length} <small>of ${R.units.length}</small></h2>
        ${left.length ? `<p class="hint status">${early ? `They can arrive from battle round ${R.from}.` : "They can arrive in your movement phase."}</p>` : ""}
        <div class="units">${R.units.map((x) => {
          const on = c.arrived.includes(x);
          return unitRow(x, on ? "On the battlefield" : "In reserve", c.deploy ? ""
            : `<button class="small${on ? " active" : ""}" data-action="arrived" data-id="${esc(x)}" aria-pressed="${on}" aria-label="${esc(x)} arrived"${early && !on ? " disabled" : ""}>Arrived</button>`, on ? "" : " realm");
        }).join("")}</div>
        <div class="stack explain">${plain(R.rule)}</div>
      </section>`;
  }

  function spearheadMode(id, slot) {
    const S = DATA.spearheads[id];
    const REG = T.byId(S.regiment);
    const ENH = T.byId(T.held(S.enhancements)); // held by your general
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const ofKind = (c, kind) => S.traits.concat(picked(c)).filter((x) => x.kind === kind);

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
      }, S.reserves ? { arrived: [] } : {}),
      turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
      render(c) {
        const once = ofKind(c, "battle");
        if (c.deploy) {
          return T.deployPanel(once, c, mode, "Pick your regiment ability and enhancement below.") + reservesPanel(S, c) + choose(c);
        }
        return `${reservesPanel(S, c)}
          <section class="panel turn">
            ${turnHead(c, SPEARHEAD_TURNS)}
            ${T.onceReminder(once, c, mode)}
            ${T.perTurnList(ofKind(c, "turn"), c)}
            ${turnNav(c.turn, SPEARHEAD_TURNS)}
          </section>
          ${T.oncePanel(once, c, mode)}${choose(c)}`;
      },
      actions: {
        regiment(c, el) {
          clear(c, S.regiment);
          c.regiment = el.dataset.value;
        },
        enhancement(c, el) {
          clear(c, S.enhancements);
          S.enhancements.forEach((x) => T.revive(c, x.id));
          c.enhancement = el.dataset.value;
        },
        arrived(c, el) {
          const { id: x } = el.dataset;
          c.arrived = c.arrived.includes(x) ? c.arrived.filter((y) => y !== x) : c.arrived.concat(x);
        },
        turn: stepTurn(SPEARHEAD_TURNS)
      }
    };
    return mode;
  }

  // ---------- Armies of Renown ----------

  // Heroes of the First-Forged: the same list of units as the battletome, but
  // only for the Celestial Realm.
  function realmPanel(army, c) {
    const deploy = inDeploy(c);
    const up = waiting(c).length;
    const row = (u) => {
      const name = unitName(c, u);
      return unitRow(name, realmTag(c, u), deploy
        ? realmButton(name, u) + unitButton(u, "unit-remove", "Remove", `Remove ${name}`)
        : arriveButton(name, u) + deadButton(name, u), rowClass(u));
    };
    return `<section class="feature">
        <h2>The Celestial Realm${up ? ` <small>${up} waiting</small>` : ""}</h2>
        ${deploy || !c.units.length ? '<p class="hint status">Add your units, and tap Realm for the ones that start in the Celestial Realm. The list is kept for your next battle.</p>' : ""}
        ${realmWarnings(c)}
        ${c.units.length ? `<div class="units">${c.units.map(row).join("")}</div>` : ""}
        ${unitForm([["Units", DATA.firstForged]])}
        <div class="stack explain">${plain(TR.realm)}${plain(TR.scions)}</div>
      </section>`;
  }

  // Ruination Brotherhood: c.units lists { n, name, torment, dead }. `torment`
  // is the turn Temper the Flaw last tormented the unit, or 0. It lasts until
  // the end of the turn after that.
  const freshRuined = (n, name) => ({ n, name, torment: 0, dead: false });
  const tormented = (c, u) => !!u.torment && !u.dead && (c.turn === u.torment || c.turn === u.torment + 1);

  function tormentPanel(army, c) {
    const deploy = !c.turn;
    const list = deploy ? [] : c.units.filter((u) => tormented(c, u));
    const row = (u) => {
      const name = unitName(c, u);
      const on = tormented(c, u);
      const tag = !on ? "" : `Tormented until the end of ${u.torment === c.turn ? "next" : "this"} turn: +1 Attacks, can't contest objectives or use commands`;
      // A unit from last turn can be tormented again at the end of this one.
      const again = on && u.torment !== c.turn;
      const buttons = deploy ? unitButton(u, "unit-remove", "Remove", `Remove ${name}`)
        : (u.dead ? "" : unitButton(u, "torment", again ? "Torment again" : "Tormented", `${name} is tormented`, on && !again)) +
          unitButton(u, "ruined-dead", "Dead", `${name} is dead`, u.dead);
      return unitRow(name, tag, buttons, u.dead ? " dead" : on ? " lit" : "");
    };
    return `<section class="feature">
        <h2>Temper the Flaw${list.length ? ` <small>${list.length} tormented</small>` : ""}</h2>
        ${deploy || !c.units.length ? '<p class="hint status">Add your non-HERO RUINATION CHAMBER units. They are kept for your next battle.</p>'
          : '<p class="hint">At the end of each turn, units that fought either return 1 slain model, if they are wholly within 12" of a RUINATION CHAMBER HERO, or become tormented.</p>'}
        ${c.units.length ? `<div class="units">${c.units.map(row).join("")}</div>` : ""}
        ${unitForm([["Units", DATA.ruined]])}
      </section>`;
  }

  // Astral Templars: c.prowess is the hunter's prowess points left.
  const prowessPanel = (army, c) => (c.turn ? `<section class="feature">
      <h2>Hunter's prowess</h2>
      <div class="counter">
        <button data-action="prowess" data-value="-1" ${c.prowess ? "" : "disabled"} aria-label="Spend one hunter's prowess point">Spend 1</button>
        <span class="count-value" aria-live="polite">${c.prowess}</span>
        <button data-action="prowess" data-value="1" aria-label="Gain one hunter's prowess point">Attack: +1</button>
      </div>
      <p class="hint">Gain 1 for each ATTACK ability you declare. Spend 1 on a critical hit in combat to inflict 1 mortal damage on the target.</p>
    </section>` : "");

  const WIDGETS = {
    realm: { fresh: (prev) => ({ units: ((prev && prev.units) || []).map((u) => freshUnit(u.n, u.name)) }), panel: realmPanel },
    torment: { fresh: (prev) => ({ units: ((prev && prev.units) || []).map((u) => freshRuined(u.n, u.name)) }), panel: tormentPanel },
    prowess: { fresh: () => ({ prowess: 0 }), panel: prowessPanel }
  };
  const NO_WIDGET = { fresh: () => ({}), panel: () => "" };
  const widgetOf = (army) => WIDGETS[army.widget] || NO_WIDGET;

  // First-Forged and Ruination units never share a name, so the name says
  // which kind to add.
  const addFirstForged = addUnit(DATA.firstForged, (n, name) => freshUnit(n, name));
  const addRuined = addUnit(DATA.ruined, freshRuined);

  T.start({
    faction: "Stormcast Eternals",
    key: "stormcast-tracker-v1",
    undoKey: "stormcast-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Stormcast Eternals ones, so Their Finest Hour, Heavens-Sent, and the battletome's formations, enhancements and lores don't apply.",
    freshArmy: (army, prev) => widgetOf(army).fresh(prev),
    armyPanel: (army, c) => widgetOf(army).panel(army, c),
    armyActions: Object.assign({}, realmActions, {
      "unit-add"(c, el) {
        addFirstForged(c, el);
        addRuined(c, el);
      },
      torment(c, el) {
        const u = unitBy(c, el.dataset.id);
        u.torment = u.torment === c.turn ? 0 : c.turn;
      },
      "ruined-dead"(c, el) {
        const u = unitBy(c, el.dataset.id);
        u.dead = !u.dead;
      },
      prowess(c, el) {
        c.prowess = Math.max(0, c.prowess + Number(el.dataset.value));
      }
    }),
    modes: [battletome, spearheadMode("vigilant", "vb"), spearheadMode("yndrasta", "ys")]
  });
})();
