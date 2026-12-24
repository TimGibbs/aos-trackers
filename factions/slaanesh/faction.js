// Hedonites of Slaanesh: Paragons and TEMPTATION abilities (battletome), the
// Twins' rivalry (Court of the Godlings), Sigvald (The Decadent Host),
// temptation dice and depravity points (Blades of the Lurid Dream) and
// friendly units left (Epicurean Revellers).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const TR = DATA.traits;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const MAX_PARAGONS = 3;
  const MAX_COUNT = 99;
  const UNITS = Object.fromEntries(DATA.units.map((u) => [u.name, u]));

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
    if (c.tempt) c.tempt = {};
    if (turn === 0) {
      c.deploy = true;
      c.turn = 1;
    } else c.turn = turn;
    return step > 0 ? "top" : undefined;
  };

  const turnHead = (c, last) => `<h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${last})</small></h2>
    ${T.pips(c.turn, last, true)}`;

  // ---------- Battletome: Paragons ----------

  // c.units lists the player's units: { n, name, paragon, lost, dead }. `lost`
  // means it was a PARAGON this battle and no longer is.
  const freshUnit = (n, name) => ({ n, name, paragon: !!(UNITS[name] || {}).paragon, lost: false, dead: false });

  function unitName(c, u) {
    const same = c.units.filter((x) => x.name === u.name);
    return u.name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }

  const unitBy = (c, n) => c.units.find((x) => x.n === Number(n));
  const isParagon = (u) => !!u && u.paragon && !u.dead;
  const paragons = (c) => c.units.filter(isParagon);

  function paragonPanel(c) {
    const now = paragons(c);
    const room = now.length < MAX_PARAGONS;
    const button = (u, action, label, aria, on) => `<button class="small${on ? " active" : ""}" data-action="${action}" data-id="${u.n}" aria-label="${esc(aria)}">${label}</button>`;
    const row = (u) => {
      const name = unitName(c, u);
      const tags = [
        u.paragon ? "Paragon" : u.lost ? "Was a Paragon" : "",
        !u.dead && usedBy(c, u) ? `Used ${usedBy(c, u)}` : ""
      ].filter(Boolean).join(" · ");
      const buttons = [
        !c.deploy && !u.dead && !u.paragon && !u.lost && room ? button(u, "paragon", "Make Paragon", `Make ${name} a Paragon`) : "",
        isParagon(u) && !UNITS[u.name].unique ? button(u, "fall", "Fell", `${name} fell from grace`) : "",
        c.deploy ? button(u, "unit-remove", "Remove", `Remove ${name}`)
          : button(u, "unit-dead", u.dead ? "Replaced" : "Dead", u.dead ? `${name} was replaced` : `${name} is dead`, u.dead)
      ].join("");
      return `<div class="unit${isParagon(u) ? " paragon" : ""}${u.dead ? " dead" : ""}"><strong>${esc(name)}${tags ? ` <small>${esc(tags)}</small>` : ""}</strong>${buttons}</div>`;
    };
    const hint = c.deploy ? "Add your HEROES and any units you might make a Paragon. They are kept for your next battle."
      : !c.units.length ? "Add your HEROES and any units you might make a Paragon."
      : room ? `At the start of your turn, pick a new Paragon if you have fewer than ${MAX_PARAGONS}.` : "";
    return `<section class="feature">
        <h2>Paragons: ${now.length} <small>of ${MAX_PARAGONS}</small></h2>
        ${hint ? `<p class="hint status">${esc(hint)}</p>` : ""}
        ${now.length > MAX_PARAGONS ? `<p class="warn">You have more than ${MAX_PARAGONS} Paragons. Remove Paragons from the battlefield until you have ${MAX_PARAGONS}.</p>` : ""}
        ${c.units.length ? `<div class="units">${c.units.map(row).join("")}</div>` : ""}
        <form class="inline" data-action="unit-add">
          <select name="unit" aria-label="Unit to add">${DATA.units.map((x) => `<option>${esc(x.name)}</option>`).join("")}</select>
          <button type="submit" class="small">Add unit</button>
        </form>
        <div class="stack explain">${card(TR.paragons, { src: TR.paragons.timing })}${card(TR.fall, { src: TR.fall.timing })}
          <p class="hint">A replacement for a destroyed unit is a new unit, so it can become a Paragon even if the first one was. Tap Replaced when you set it up.</p></div>
      </section>`;
  }

  const paragonActions = {
    "unit-add"(c, el) {
      const name = el.elements.unit.value;
      if (UNITS[name]) c.units.push(freshUnit(Math.max(0, ...c.units.map((u) => u.n)) + 1, name));
    },
    "unit-remove"(c, el) {
      c.units = c.units.filter((x) => x !== unitBy(c, el.dataset.id));
    },
    "unit-dead"(c, el) {
      const u = unitBy(c, el.dataset.id);
      if (u.dead) {
        Object.assign(u, freshUnit(u.n, u.name));
        clearUser(c, u.n);
      } else u.dead = true;
    },
    paragon(c, el) {
      const u = unitBy(c, el.dataset.id);
      if (!u.lost && !u.dead && paragons(c).length < MAX_PARAGONS) u.paragon = true;
    },
    fall(c, el) {
      Object.assign(unitBy(c, el.dataset.id), { paragon: false, lost: true });
    }
  };

  // ---------- Battletome: TEMPTATION abilities ----------

  // c.tempt holds this turn's uses: ability id -> { n, paragon, choice }, the
  // unit, whether it was a PARAGON then, and the effect that was picked.
  // c.auras holds the last use of each one that outlasts the turn:
  // ability id -> { n, turn }.

  // TEMPTATION abilities on warscrolls, for the units in the army. Each has
  // `only`, the unit that has it.
  const warscrollTemptations = (c) => DATA.units
    .filter((x) => x.temptation && c.units.some((u) => u.name === x.name && !u.dead))
    .map((x) => ({ id: `w-${x.name}`, only: x.name, name: x.temptation.name, timing: x.temptation.timing }));
  const temptations = (c) => DATA.temptations.concat(warscrollTemptations(c));

  function usedBy(c, u) {
    const x = temptations(c).find((t) => c.tempt[t.id] && c.tempt[t.id].n === u.n);
    return x ? x.name : "";
  }

  // Forget what a unit did, once a replacement takes its place.
  function clearUser(c, n) {
    [c.tempt, c.auras].forEach((list) => Object.keys(list).forEach((id) => {
      if (list[id].n === n) delete list[id];
    }));
  }

  function canUse(c, x, u) {
    if (u.dead || Object.keys(c.tempt).some((id) => c.tempt[id].n === u.n)) return false;
    if (x.only) return u.name === x.only;
    return x.user === "hero" ? !!UNITS[u.name].hero : u.paragon && !UNITS[u.name].unique;
  }

  // An aura lasts until the start of your next turn. That is in the next
  // battle round, but it could be either turn of it.
  const auraOn = (c, x) => {
    const a = c.auras[x.id];
    return !!a && a.turn < c.turn && c.turn <= T.roundOf(a.turn) * 2 + 1 && isParagon(unitBy(c, a.n));
  };

  function temptationCard(c, x) {
    const use = c.tempt[x.id];
    const opts = { src: x.timing, cls: use ? "done" : "" };
    const effect = [x.effect, x.needs].filter(Boolean).join(" ");
    if (use) {
      const u = unitBy(c, use.n);
      const choice = (x.choices || []).find((y) => y.id === use.choice);
      opts.extra = `<p class="hint status">Used by ${esc(u ? unitName(c, u) : "a unit")}.${x.choices ? ` ${use.paragon ? "It was a Paragon, so you pick" : "It wasn't a Paragon, so your opponent picks"}:` : ""}</p>
        ${x.choices ? `<div class="segs wrap">${x.choices.map((y) => seg("tempt-choice", y.id, esc(y.name), y === choice, ` data-id="${esc(x.id)}"`)).join("")}</div>` : ""}
        <button class="small tempt-clear" data-action="tempt-clear" data-id="${esc(x.id)}">Not used</button>`;
    } else {
      const users = c.units.filter((u) => canUse(c, x, u));
      opts.extra = users.length
        ? `<form class="inline" data-action="tempt" data-id="${esc(x.id)}">
            <select name="unit" aria-label="Unit using ${esc(x.name)}">${users.map((u) => `<option value="${u.n}">${esc(unitName(c, u))}${isParagon(u) ? " (Paragon)" : ""}</option>`).join("")}</select>
            <button type="submit" class="small">Use</button>
          </form>`
        : `<p class="hint status">${x.only ? "Already used a TEMPTATION ability this turn." : `Needs a ${x.user === "hero" ? "HERO" : "non-UNIQUE Paragon"} that hasn't used a TEMPTATION ability this turn.`}</p>`;
    }
    const list = x.choices ? [effect].concat(x.choices.map((y) => `${y.name}: ${y.effect}`)) : effect;
    return card({ name: x.name, timing: x.timing, effect: list }, opts);
  }

  function temptationPanel(c) {
    const auras = DATA.temptations.filter((x) => x.aura && auraOn(c, x)).map((x) =>
      `<div class="always"><span class="tag">${esc(x.name)}</span><p class="hint status">${esc(x.aura)} for units wholly within 12" of ${esc(unitName(c, unitBy(c, c.auras[x.id].n)))}, until your next turn starts.</p>
        <button class="small" data-action="aura-end" data-id="${x.id}">It has ended</button></div>`).join("");
    const all = temptations(c);
    return `<section class="panel">
        <h2>Temptations <small>${all.filter((x) => c.tempt[x.id]).length} used this turn</small></h2>
        <p class="hint">Each ability can be used once per turn, and each unit can only use one TEMPTATION ability per turn. If a HERO that isn't a Paragon uses one with two effects, your opponent picks which applies.</p>
        ${auras}
        <div class="stack">${all.map((x) => temptationCard(c, x)).join("")}</div>
      </section>`;
  }

  const temptationActions = {
    tempt(c, el) {
      const x = temptations(c).find((y) => y.id === el.dataset.id);
      const u = unitBy(c, el.elements.unit.value);
      if (!x || !u || c.tempt[x.id] || !canUse(c, x, u)) return;
      c.tempt[x.id] = { n: u.n, paragon: isParagon(u), choice: "" };
      if (x.aura) c.auras[x.id] = { n: u.n, turn: c.turn };
    },
    "tempt-choice"(c, el) {
      c.tempt[el.dataset.id].choice = el.dataset.value;
    },
    "tempt-clear"(c, el) {
      const { id } = el.dataset;
      delete c.tempt[id];
      delete c.auras[id];
    },
    "aura-end"(c, el) {
      delete c.auras[el.dataset.id];
    }
  };

  // ---------- Battletome ----------

  const onceItems = (c) => T.pickedRules(DATA.options, "battle", c);

  // Damned Conduit, with its range for this battle round.
  function conduit(c) {
    if (!c.opb.enabled.fane) return [];
    const x = DATA.conduit;
    const range = x.base + x.step * (T.roundOf(c.turn) - 1);
    return [Object.assign({}, x, { name: `${x.name}: ${range}"`, effect: x.effect.replace("{n}", range) })];
  }

  const perTurnItems = (c) => conduit(c).concat(T.formationTurn(DATA.formations, c), T.pickedRules(DATA.options, "turn", c));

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
      units: ((prev && prev.units) || []).map((u) => freshUnit(u.n, u.name)),
      tempt: {},
      auras: {},
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Add your units, then pick your battle formation and enhancements below.") +
          paragonPanel(c) + armyPanel(c) + T.loresPanel(DATA.lores);
      }
      return `${paragonPanel(c)}
        <section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${T.onceReminder(once, c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${temptationPanel(c)}${T.oncePanel(once, c, battletome)}${armyPanel(c)}${T.loresPanel(DATA.lores)}`;
    },
    actions: Object.assign({ turn: stepTurn(T.TURNS) }, paragonActions, temptationActions)
  };

  // ---------- Spearhead widgets ----------

  // Blades of the Lurid Dream: c.offers is how many temptation dice were
  // offered in battle round c.offerRound, and c.depravity the depravity points.
  const diceLeft = (S, c) => S.dice - (c.offerRound === T.roundOf(c.turn) ? c.offers : 0);

  function offer(c, points) {
    const round = T.roundOf(c.turn);
    if (c.offerRound !== round) Object.assign(c, { offerRound: round, offers: 0 });
    if (c.offers >= DATA.spearheads.luriddream.dice) return;
    c.offers += 1;
    c.depravity = clamp(c.depravity + points, 0, MAX_COUNT);
  }

  // Each has { fresh, panel(S, c), actions }.
  const SPEARHEAD_WIDGETS = {
    depravity: {
      fresh: () => ({ depravity: 0, offers: 0, offerRound: 0 }),
      panel(S, c) {
        if (c.deploy) return "";
        const left = diceLeft(S, c);
        const next = S.levels.find((x) => c.depravity < x.from);
        return `<section class="feature">
            <h2>Temptation dice: ${left} <small>of ${S.dice} this battle round</small></h2>
            <div class="meter" aria-hidden="true">${Array.from({ length: S.dice }, (_, i) => `<i${i < left ? ' class="on"' : ""}></i>`).join("")}</div>
            <p class="hint">When your opponent fails a hit, wound or save roll, you can offer them a temptation dice, once per phase for each enemy unit. If they accept, the roll becomes a 6 and can't be re-rolled or modified, and you gain D6 depravity points. If they reject it, inflict D3 mortal damage on the unit the roll was for. Dice left at the end of the battle round are lost.</p>
            ${left ? `<h3>They accept: roll a D6 to gain</h3>${T.dice("accept", "accept-random", 0)}
              <button class="reject" data-action="reject">They reject: D3 mortal damage</button>` : '<p class="hint status">None left until the next battle round.</p>'}
            <h3>Depravity points</h3>
            ${counter("depravity", c.depravity, MAX_COUNT, "depravity point")}
            <p class="hint status">${next ? `${plural(next.from - c.depravity, "more point")} for ${esc(next.name)}.` : "You have every ability."}</p>
            <p class="hint">Your Shardspeaker's Vision of Damnation can also give you some.</p>
            <div class="stack">${S.levels.map((x) => card(x, { src: `${x.from}+ points`, cls: c.depravity >= x.from ? "selected" : "dim" })).join("")}</div>
            ${T.ruleRef(S.temptations)}
          </section>`;
      },
      actions: {
        accept: (c, el) => offer(c, Number(el.dataset.value)),
        "accept-random": (c) => offer(c, T.d6()),
        reject: (c) => offer(c, 0),
        depravity(c, el) {
          c.depravity = clamp(c.depravity + Number(el.dataset.value), 0, MAX_COUNT);
        }
      }
    },
    // Epicurean Revellers: c.count is the friendly units on the battlefield.
    favour: {
      fresh: () => ({ count: DATA.spearheads.epicurean.start }),
      panel(S, c) {
        if (c.deploy) return "";
        const now = S.favour.find((x) => c.count >= x.from);
        return `<section class="feature">
            <h2>Friendly units on the battlefield</h2>
            <p class="hint">Favour Most Fickle: your units get one bonus, set by how many of them are left. Each model in the Thricefold Discord counts as a unit, so you start with ${S.start}.</p>
            ${counter("count", c.count, S.start, "friendly unit")}
            <div class="stack">${S.favour.map((x) => card(x, { cls: x === now ? "selected" : "dim" })).join("")}</div>
          </section>`;
      },
      actions: {
        count(c, el) {
          c.count = clamp(c.count + Number(el.dataset.value), 0, DATA.spearheads.epicurean.start);
        }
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
          return T.deployPanel(items, c, mode, "Pick your regiment ability and enhancement below.") + choose(c);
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

  // Court of the Godlings: c.marks holds what each TWIN did, by turn, such as
  // { 3: { "dexcessa-charged": true } }, and c.dead which of them are dead.
  const TWINS = [{ id: "dexcessa", name: "Dexcessa" }, { id: "synessa", name: "Synessa" }];

  function twinsPanel(army, c) {
    if (!c.turn) return "";
    const marks = (turn) => c.marks[turn] || {};
    // The TWIN who can answer the other: they didn't do it last turn, and the
    // other did.
    const rival = (deed) => {
      const idle = TWINS.filter((x) => !marks(c.turn - 1)[`${x.id}-${deed}`]);
      return idle.length === 1 && !c.dead[idle[0].id] ? idle[0] : null;
    };
    const button = (x, action, id, label, aria, on) => `<button class="small${on ? " active" : ""}" data-action="${action}" data-id="${id}" aria-pressed="${!!on}" aria-label="${esc(`${x.name} ${aria}`)}">${label}</button>`;
    const rows = TWINS.map((x) => {
      const dead = !!c.dead[x.id];
      const deed = (id, label, aria) => button(x, "mark", `${x.id}-${id}`, label, aria, marks(c.turn)[`${x.id}-${id}`]);
      return `<div class="unit twin${dead ? " dead" : ""}"><strong>${x.name}</strong>${deed("charged", "Charged", "charged this turn")}${deed("destroyed", "Kill", "destroyed an enemy unit this turn")}${button(x, "twin-dead", x.id, "Dead", "is dead", dead)}</div>`;
    }).join("");
    const answers = [
      [rival("destroyed"), "slaughter"],
      [rival("charged"), "surge"]
    ].filter(([x]) => x).map(([x, id]) => `<p class="reminder">${x.name} can use ${esc(army.abilities.find((a) => a.id === id).name)} this turn.</p>`).join("");
    return `<section class="feature">
        <h2>The Twins <small>this turn</small></h2>
        ${answers}
        <div class="units">${rows}</div>
        <p class="hint">Mark what each Twin does this turn. Kill means they destroyed an enemy unit. Next turn, this shows if the other one can answer with The More Glorious Slaughter or The Swifter Surge.</p>
      </section>`;
  }

  // The Decadent Host: c.dead says if Sigvald is, and c.slain is the models
  // Perfection Made Manifest slew in turn c.slainTurn.
  const slainNow = (c) => (c.slainTurn === c.turn ? c.slain : 0);

  function sigvaldPanel(army, c) {
    if (!c.turn) return "";
    const protege = T.held(army.abilities.filter((x) => x.id === "protege"))[0];
    const canUseProtege = c.opb.enabled.protege && !c.opb.used.protege && !T.silenced(protege, c);
    const n = slainNow(c);
    return `<section class="feature">
        <h2>Sigvald${c.dead ? " <small>destroyed</small>" : ""}</h2>
        ${c.dead
          ? `<p class="hint status">In your movement phase, set up a replacement wholly within 6" of a friendly Contorted Epitome and not in combat${canUseProtege ? ", or within 1\" of the HERO with Protégé, who is then destroyed" : ""}.</p>`
          : `<h3>Slain by Perfection Made Manifest this turn</h3>${counter("slain", n, MAX_COUNT, "slain model")}
            <p class="hint status">+${n * 2} Attacks for his melee weapons this turn.</p>`}
        <button class="${c.dead ? "primary" : "small"}" data-action="sigvald-dead">${c.dead ? "Sigvald is back" : "Sigvald is destroyed"}</button>
      </section>`;
  }

  const WIDGETS = {
    twins: { fresh: () => ({ marks: {}, dead: {} }), panel: twinsPanel },
    sigvald: { fresh: () => ({ dead: false, slain: 0, slainTurn: 0 }), panel: sigvaldPanel }
  };

  T.start({
    faction: "Hedonites of Slaanesh",
    key: "slaanesh-tracker-v1",
    undoKey: "slaanesh-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Hedonites of Slaanesh ones, so Paragons of Slaanesh, the battle traits' TEMPTATION abilities, and the battletome's formations, enhancements and lores don't apply.",
    freshArmy: (army) => WIDGETS[army.widget].fresh(),
    armyPanel: (army, c) => WIDGETS[army.widget].panel(army, c),
    armyActions: {
      mark(c, el) {
        const now = Object.assign({}, c.marks[c.turn]);
        if (now[el.dataset.id]) delete now[el.dataset.id];
        else now[el.dataset.id] = true;
        c.marks[c.turn] = now;
      },
      "twin-dead"(c, el) {
        c.dead[el.dataset.id] = !c.dead[el.dataset.id];
      },
      slain(c, el) {
        Object.assign(c, { slain: clamp(slainNow(c) + Number(el.dataset.value), 0, MAX_COUNT), slainTurn: c.turn });
      },
      "sigvald-dead"(c) {
        Object.assign(c, { dead: !c.dead, slain: 0, slainTurn: 0 });
      }
    },
    modes: [battletome, spearheadMode("luriddream", "ld"), spearheadMode("epicurean", "er")]
  });
})();
