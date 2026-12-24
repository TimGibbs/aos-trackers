// Ogor Mawtribes: Eat 'Em Alive meals and faction terrain (battletome), raw
// ingredients (Mawseeker Gollop), tasty morsels (The Roving Maw), and the
// meals and Butcher's Cauldron of the Spearheads.
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const TR = DATA.traits;
  const PIT = DATA.mawpit;
  const POT = DATA.mawpot;
  const MEALS = T.byId(DATA.meals);
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const MAX_COUNT = 999;
  const RULES = T.byId(T.held(DATA.options.flatMap((g) => g.items)));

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

  // One unit's line: its name, a row of controls and what its meals do.
  const unitRow = (name, dead, fed, controls, lines) =>
    `<div class="unit${dead ? " dead" : ""}${fed ? " fed" : ""}"><strong>${esc(name)}</strong>
      <div class="unit-row">${controls}</div>
      ${dead ? "" : lines.map((x) => `<p class="effect-line explain">${esc(x)}</p>`).join("")}</div>`;

  const deadButton = (action, id, name, dead) =>
    `<button class="small${dead ? " active" : ""}" data-action="${action}" data-id="${esc(id)}" aria-pressed="${dead}" aria-label="${esc(name)} is dead">Dead</button>`;

  // ---------- Battletome: Eat 'Em Alive ----------

  // c.units lists your OGOR units: { n, name, meal, was, ate, dead }. `ate` is
  // the turn the unit last used Eat 'Em Alive in, and `was` the meal it had
  // before that, so that a mistake can be taken back.
  function unitName(c, u) {
    const same = c.units.filter((x) => x.name === u.name);
    return u.name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }

  const hasEaten = (c, u) => !u.dead && u.ate === c.turn;

  function mealPanel(c) {
    const rows = c.units.map((u) => {
      const name = unitName(c, u);
      if (c.deploy) {
        return `<div class="unit short"><strong>${esc(name)}</strong><button class="small" data-action="unit-remove" data-id="${u.n}" aria-label="Remove ${esc(name)}">Remove</button></div>`;
      }
      const ate = hasEaten(c, u);
      const off = u.dead ? " disabled" : "";
      const pick = `<select data-action="meal" data-id="${u.n}" aria-label="Meal of ${esc(name)}"${off}><option value="">No meal yet</option>${DATA.meals
        .map((m) => `<option value="${m.id}"${m.id === u.meal ? " selected" : ""}>${esc(m.name)}</option>`).join("")}</select>`;
      const eat = `<button class="small${ate ? " active" : ""}" data-action="ate" data-id="${u.n}" aria-pressed="${ate}"${ate || u.meal ? off : " disabled"} aria-label="${esc(name)} ate this turn">Ate</button>`;
      return unitRow(name, u.dead, !!u.meal, pick + eat + deadButton("unit-dead", u.n, name, u.dead), u.meal ? [MEALS[u.meal].effect] : []);
    }).join("");
    const eaten = c.deploy ? [] : c.units.filter((u) => hasEaten(c, u));
    const grub = c.formation === "fanatics" ? " Grub's Up, Mateys! heals D3 on each." : "";
    return `<section class="feature">
        <h2>Eat 'Em Alive</h2>
        <p class="hint">${esc(TR.eat.timing)}. ${esc(TR.eat.effect)}</p>${T.ruleRef(TR.eat)}
        ${c.deploy ? '<p class="hint status">Add your OGOR units. They are kept for your next battle.</p>'
          : c.units.length ? '<p class="hint">Pick a unit\'s meal when it eats. If it eats again and keeps the same meal, tap Ate.</p>' : ""}
        ${rows ? `<div class="units">${rows}</div>` : c.deploy ? "" : '<p class="hint status">Add your OGOR units to track what they eat.</p>'}
        ${eaten.length ? `<p class="hint status">Ate this turn: ${esc(eaten.map((u) => unitName(c, u)).join(", "))}.${esc(grub)}</p>` : ""}
        <form class="inline" data-action="unit-add">
          <select name="unit" aria-label="OGOR unit">${DATA.units.map((x) => `<option>${esc(x)}</option>`).join("")}</select>
          <button type="submit" class="small">Add unit</button>
        </form>
      </section>`;
  }

  const unitOf = (c, el) => c.units.find((x) => x.n === Number(el.dataset.id));

  // Marks a unit as having eaten this turn, remembering its last meal.
  function eat(c, u) {
    if (u.ate !== c.turn) u.was = u.meal;
    u.ate = c.turn;
  }

  const mealActions = {
    "unit-add"(c, el) {
      const name = el.elements.unit.value;
      if (!DATA.units.includes(name)) return;
      c.units.push({ n: Math.max(0, ...c.units.map((u) => u.n)) + 1, name, meal: "", was: "", ate: 0, dead: false });
    },
    "unit-remove"(c, el) {
      c.units = c.units.filter((x) => x !== unitOf(c, el));
    },
    "unit-dead"(c, el) {
      const u = unitOf(c, el);
      u.dead = !u.dead;
    },
    meal(c, el) {
      const u = unitOf(c, el);
      if (!el.value) return Object.assign(u, { meal: "", ate: 0 });
      if (!MEALS[el.value]) return;
      eat(c, u);
      u.meal = el.value;
    },
    ate(c, el) {
      const u = unitOf(c, el);
      if (u.ate === c.turn) Object.assign(u, { meal: u.was, ate: 0 });
      else if (u.meal) eat(c, u);
    }
  };

  // ---------- Battletome: faction terrain ----------

  function mawpitPanel(c) {
    if (!c.opb.enabled.mawpit || c.deploy) return "";
    if (c.pitGone) {
      return `<section class="panel"><h2>Mawpit: demolished</h2>
          <button class="small" data-action="pit-gone">Mawpit is back</button></section>`;
    }
    const range = PIT.range + (c.butcher ? PIT.butcherStep : PIT.step) * (T.roundOf(c.turn) - 1);
    return `<section class="panel">
        <h2>Mawpit: ${range}" range</h2>
        <p class="hint">How far away another terrain feature can be to become a sinkhole this battle round. It grows by ${PIT.step}" for each earlier battle round, or ${PIT.butcherStep}" with a Head Butcher.</p>
        <div class="segs wrap">${seg("butcher", "1", "Head Butcher", c.butcher)}<button data-action="pit-gone">Demolished</button></div>
        <div class="stack explain">${[PIT.sinkhole, PIT.feed].map((x) => card(x, { src: x.timing })).join("")}</div>
      </section>`;
  }

  function mawpotPanel(c) {
    if (!c.opb.enabled.mawpot || c.deploy) return "";
    return `<section class="panel">
        <h2>Great Mawpot: ${c.potEmpty ? "empty" : "full"}</h2>
        <p class="hint">${esc(POT.fill)}</p>
        ${c.potEmpty
          ? '<button class="primary" data-action="pot">Enemy slain within 12": fill it</button>'
          : `<div class="stack">${card(POT.vessel, { src: POT.vessel.timing })}
              ${card(POT.broth, { src: POT.broth.timing, extra: '<button class="primary" data-action="pot">Use Battlebroth</button>' })}</div>`}
      </section>`;
  }

  // ---------- Battletome: choices made in deployment ----------

  // The Trophy Rack's trophy, and the Megagobbler's keyword and kills.
  function choicesPanel(c) {
    const trophy = active(c, "trophy")
      ? `<h3>Trophy Rack</h3>
        <div class="segs wrap">${DATA.trophies.map((x) => seg("trophy", x.id, `${esc(x.name)} <small>${esc(x.effect)}</small>`, c.trophy === x.id)).join("")}</div>` : "";
    const gobbler = active(c, "sog-gobbler")
      ? `<h3>Megagobbler</h3>
        <div class="segs wrap">${DATA.prey.map((x) => seg("prey", x, esc(x), c.prey === x)).join("")}</div>
        ${c.prey && !c.deploy ? `<p class="hint status">Extra Attacks: 1 for each ${esc(c.prey)} unit they damaged that was destroyed in the same turn.</p>${counter("gobbled", c.gobbled, MAX_COUNT, "extra Attack")}` : ""}` : "";
    return trophy || gobbler ? `<section class="panel"><h2>Chosen in deployment</h2>${trophy}${gobbler}</section>` : "";
  }

  // ---------- Battletome ----------

  const onceItems = (c) => [TR.jaws].concat(c.opb.used.jaws ? [TR.closing] : [], T.pickedRules(DATA.options, "battle", c));
  const perTurnItems = (c) => DATA.perTurn.concat(
    c.opb.enabled.mawpit && !c.pitGone ? [PIT.sinkhole] : [],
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
      units: ((prev && prev.units) || []).map((u) => ({ n: u.n, name: u.name, meal: "", was: "", ate: 0, dead: false })),
      butcher: false,
      pitGone: false,
      potEmpty: false,
      trophy: "",
      prey: "",
      gobbled: 0,
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Add your OGOR units, then pick your battle formation and enhancements below.") +
          choicesPanel(c) + mealPanel(c) + armyPanel(c) + T.loresPanel(DATA.lores);
      }
      const prowling = c.opb.used.jaws && !c.opb.used.closing
        ? '<p class="reminder">A BEASTCLAW HERO and their unit are still tracking the prey.</p>' : "";
      return `${mealPanel(c)}
        <section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${prowling}
          ${T.onceReminder(once.filter((x) => x !== TR.jaws), c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${mawpitPanel(c)}${mawpotPanel(c)}${choicesPanel(c)}${T.oncePanel(once, c, battletome)}${armyPanel(c)}${T.loresPanel(DATA.lores)}`;
    },
    actions: Object.assign({
      turn: stepTurn(T.TURNS),
      butcher(c) {
        c.butcher = !c.butcher;
      },
      "pit-gone"(c) {
        c.pitGone = !c.pitGone;
        c.butcher = false;
      },
      pot(c) {
        c.potEmpty = !c.potEmpty;
      },
      trophy(c, el) {
        c.trophy = c.trophy === el.dataset.value ? "" : el.dataset.value;
      },
      prey(c, el) {
        c.prey = c.prey === el.dataset.value ? "" : el.dataset.value;
        c.gobbled = 0;
      },
      gobbled(c, el) {
        c.gobbled = clamp(c.gobbled + Number(el.dataset.value), 0, MAX_COUNT);
      }
    }, mealActions)
  };

  // ---------- Spearhead widgets ----------

  // Each returns { fresh, panel, actions } for one Spearhead.
  const noWidget = () => ({ fresh: () => ({}), panel: () => "", actions: {} });

  // Warglutt Marauders: c.meals is unit id -> the meals it has eaten.
  const mealWidget = (S) => ({
    fresh: () => ({ meals: {} }),
    panel(c) {
      if (c.deploy) return "";
      const rows = S.units.map((u) => {
        const dead = T.silenced(u, c);
        const eaten = c.meals[u.id] || [];
        const buttons = S.meals.map((m) => {
          const on = eaten.includes(m.id);
          return `<button class="small meal${on ? " active" : ""}" data-action="scoff" data-id="${u.id}" data-value="${m.id}" aria-pressed="${on}"${dead ? " disabled" : ""}>${esc(m.name)}</button>`;
        }).join("");
        return unitRow(u.name, dead, eaten.length > 0, buttons + deadButton("holder-dead", u.id, u.name, dead), S.meals.filter((m) => eaten.includes(m.id)).map((m) => m.effect));
      }).join("");
      return `<section class="feature">
          <h2>${esc(S.mealRule.name)}</h2>
          <p class="hint">${esc(S.mealRule.timing)}. ${esc(S.mealRule.effect)}</p>
          <ul class="effect">${S.meals.map((m) => `<li>${esc(m.effect)}</li>`).join("")}</ul>
          <div class="units">${rows}</div>
        </section>`;
    },
    actions: {
      scoff(c, el) {
        const { id, value } = el.dataset;
        const eaten = c.meals[id] || [];
        c.meals[id] = eaten.includes(value) ? eaten.filter((x) => x !== value) : eaten.concat(value);
      }
    }
  });

  // Mawseeker Mob: c.full is the Butcher's Cauldron.
  const cauldronWidget = (S) => {
    const ENH = T.byId(T.held(S.enhancements));
    const applies = (c, x) => x.when === c.full && (!x.id || c.regiment === x.id || (c.enhancement === x.id && !T.silenced(ENH[x.id], c)));
    return {
      fresh: () => ({ full: false }),
      panel(c) {
        const uses = S.cauldron.uses.filter((x) => applies(c, x));
        return `<section class="feature">
            <h2>Butcher's Cauldron: ${c.full ? "full" : "empty"}</h2>
            <p class="hint">${esc(S.cauldron.hint)}</p>
            ${c.deploy ? "" : `${uses.length ? `<ul class="effect">${uses.map((x) => `<li>${esc(x.text)}</li>`).join("")}</ul>` : ""}
              <button class="${c.full ? "secondary" : "primary"}" data-action="cauldron">${c.full ? "Empty it" : "Fill it"}</button>`}
          </section>`;
      },
      actions: {
        cauldron(c) {
          c.full = !c.full;
        }
      }
    };
  };

  // ---------- Spearhead ----------

  function spearheadMode(id, slot, widgetOf) {
    const S = DATA.spearheads[id];
    const W = widgetOf(S);
    const A = S.arrivals;
    const REG = T.byId(S.regiment);
    const ENH = T.byId(T.held(S.enhancements)); // held by your general
    const arrivals = A.units.map((u) => Object.assign({}, A.rule, { id: u.id, name: `${u.name}: ${A.rule.name}` }));
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const once = (c) => arrivals.concat(picked(c).filter((x) => x.kind === "battle"));
    const perTurn = (c) => picked(c).filter((x) => x.kind === "turn");
    const when = A.only ? `only in battle round ${A.from}` : `from battle round ${A.from}`;

    const choose = (c) => fold("army", "Your Spearhead", !!c.deploy,
      `<h3>Regiment ability</h3>
      <div class="segs wrap">${S.regiment.map((x) => seg("regiment", x.id, esc(x.name), c.regiment === x.id)).join("")}</div>
      <h3>Enhancement for your general</h3>
      <div class="segs wrap">${S.enhancements.map((x) => seg("enhancement", x.id, esc(x.name), c.enhancement === x.id)).join("")}</div>
      <div class="options picked">${picked(c).map((x) => T.heldCard(x, c, { src: srcOf(x) })).join("")}</div>`);

    // The units that arrive later in the battle.
    function reserve(c) {
      const waiting = A.units.filter((u) => !c.opb.used[u.id]);
      const round = T.roundOf(c.turn);
      if (!waiting.length) return "";
      const text = round < A.from ? `can arrive ${when}`
        : A.only && round > A.from ? `could arrive ${when}`
        : "can arrive now";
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
          return T.deployPanel(items, c, mode, `Pick your regiment ability and enhancement below. Don't set up these units, which can arrive ${when}: ${names(A.units)}.`) + choose(c) + W.panel(c);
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

  // Mawseeker Gollop: c.food is the raw ingredients, and c.feastmaster says if
  // there is a Feastmaster on the battlefield.
  function kitchenPanel(army, c) {
    if (!c.turn) return "";
    const why = (x) => (c.perTurn[x.id] ? "Used this turn" : !c.feastmaster ? "Needs a Feastmaster" : c.food < x.cost ? `Needs ${x.cost - c.food} more` : "");
    const dish = (x) => card(x, {
      src: x.timing,
      extra: `<button class="${why(x) ? "" : "primary"}" data-action="dish" data-id="${x.id}" ${why(x) ? "disabled" : ""}>${esc(why(x) || `Spend ${x.cost}`)}</button>`
    });
    return `<section class="feature">
        <h2>Raw ingredients: ${c.food}</h2>
        <p class="hint">When an enemy unit is destroyed, enter its Health and how many models it started with.</p>
        <form class="inline" data-action="ingredients">
          <label>Health <input type="number" name="health" min="1" max="99" value="1" inputmode="numeric" required></label>
          <label>Starting models <input type="number" name="models" min="1" max="99" value="1" inputmode="numeric" required></label>
          <button type="submit" class="small">Unit destroyed</button>
        </form>
        <div class="gain"><span>Add</span>${[1, 2, 3, 4, 5, 6].map((n) => `<button data-action="food" data-value="${n}" aria-label="Add ${plural(n, "raw ingredient")}">+${n}</button>`).join("")}
          <button data-action="food" data-value="-1" ${c.food ? "" : "disabled"} aria-label="Remove 1 raw ingredient">−1</button></div>
        <div class="always"><span class="tag">${c.feastmaster ? "You have a Feastmaster" : "No Feastmaster"}</span>
          <p class="hint">At the start of any turn, if you have none on the battlefield, pick a friendly GOLLOP HERO.</p>
          <button class="${c.feastmaster ? "small" : "primary"}" data-action="feastmaster">${c.feastmaster ? "Feastmaster is dead" : "Pick a Feastmaster"}</button></div>
        <div class="stack">${army.dishes.map(dish).join("")}</div>
      </section>`;
  }

  // The Roving Maw: c.morsels is the tasty morsels. c.pits is battle round ->
  // { roll, morsels } for Mawpits of Ghur, and c.served the last battle round
  // Prime Gutserver was used in.
  function mawpitsPanel(army, c) {
    const round = T.roundOf(c.turn);
    if (!round) return "";
    const done = c.pits[round];
    const total = done ? done.roll + done.morsels : 0;
    const result = done && army.pits.filter((x) => total >= x.from).pop();
    const server = T.held(army.abilities.filter((x) => x.id === "gutserver"))[0];
    const canServe = c.opb.enabled.gutserver && !T.silenced(server, c);
    return `<section class="feature">
        <h2>${result ? `Mawpits: ${esc(result.name)}` : `Roll for battle round ${round}`}</h2>
        ${result
          ? `<p class="hint status">Rolled ${done.roll}${done.morsels ? ` + ${plural(done.morsels, "tasty morsel")} = ${total}` : ""}.</p><p class="explain">${esc(result.effect)}</p>`
          : `<p class="hint">Roll 2D6 at the start of the battle round. Your tasty morsels are added for you, then go back to 0.</p>
            <div class="gain">${Array.from({ length: 11 }, (_, i) => `<button data-action="pits" data-value="${i + 2}" aria-label="Rolled ${i + 2}">${i + 2}</button>`).join("")}
              <button data-action="pits-random" title="Roll 2D6 for me" aria-label="Roll 2D6 for me">🎲</button></div>`}
        <div class="always"><span class="tag">Tasty morsels</span>
          <p class="hint">Gain 1 for each model slain by a Mawpit's Hungry Sinkhole.</p>
          ${counter("morsels", c.morsels, MAX_COUNT, "tasty morsel")}
          ${canServe ? `<button class="small" data-action="serve" ${c.served === round ? "disabled" : ""}>${c.served === round ? "Prime Gutserver used" : "Prime Gutserver: +1"}</button>` : ""}</div>
      </section>`;
  }

  const rollPits = (c, roll) => {
    const round = T.roundOf(c.turn);
    if (!round || c.pits[round]) return;
    c.pits[round] = { roll, morsels: c.morsels };
    c.morsels = 0;
  };

  const DISHES = T.byId(DATA.armies.flatMap((a) => a.dishes || []));
  const WIDGETS = {
    kitchen: { fresh: () => ({ food: 0, feastmaster: false }), panel: kitchenPanel },
    mawpits: { fresh: () => ({ morsels: 0, pits: {}, served: 0 }), panel: mawpitsPanel }
  };

  T.start({
    faction: "Ogor Mawtribes",
    key: "ogors-tracker-v1",
    undoKey: "ogors-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Ogor Mawtribes ones, so Eat 'Em Alive, Jaws of the Beast, Bull Charge, and the battletome's formations, enhancements and lores don't apply.",
    freshArmy: (army) => (army.widget ? WIDGETS[army.widget].fresh() : {}),
    armyPanel: (army, c) => (army.widget ? WIDGETS[army.widget].panel(army, c) : ""),
    armyActions: {
      ingredients(c, el) {
        const read = (name) => clamp(Math.floor(Number(el.elements[name].value)) || 0, 0, 99);
        c.food = clamp(c.food + read("health") * read("models"), 0, MAX_COUNT);
      },
      food(c, el) {
        c.food = clamp(c.food + Number(el.dataset.value), 0, MAX_COUNT);
      },
      feastmaster(c) {
        c.feastmaster = !c.feastmaster;
      },
      dish(c, el) {
        const x = DISHES[el.dataset.id];
        if (!x || !c.feastmaster || c.perTurn[x.id] || c.food < x.cost) return;
        c.food -= x.cost;
        c.perTurn[x.id] = true;
      },
      morsels(c, el) {
        c.morsels = clamp(c.morsels + Number(el.dataset.value), 0, MAX_COUNT);
      },
      serve(c) {
        c.served = T.roundOf(c.turn);
        c.morsels += 1;
      },
      pits: (c, el) => rollPits(c, Number(el.dataset.value)),
      "pits-random": (c) => rollPits(c, T.d6() + T.d6())
    },
    modes: [
      battletome,
      spearheadMode("warglutt", "wm", mealWidget),
      spearheadMode("mob", "mm", cauldronWidget),
      spearheadMode("bellow", "tb", noWidget),
      spearheadMode("scrapglutt", "sg", noWidget)
    ]
  });
})();
