// Lumineth Realm-lords: the runes on the battle scripture (battletome), the
// rune library (Aelementiri Conclave), the labours (Vanari Paragons), the
// leeward edge (Hurakan Vanguard) and the Facets of War (Glittering Phalanx).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const srcOf = (x) => `${x.source} · ${x.timing}`;
  const sum = (list) => list.reduce((a, b) => a + b, 0);

  const RUNES = T.byId(DATA.runes);
  const fullName = (id) => `${RUNES[id].name}, Rune of ${RUNES[id].of}`;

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

  // One tile for each rune, with how many are there.
  const runeTiles = (runes, count) => `<div class="runes">${runes
    .map((x) => `<span class="rune${count(x.id) ? " on" : ""}"><b>${count(x.id)}</b>${esc(x.name)}<small>${esc(x.of)}</small></span>`)
    .join("")}</div>`;

  // ---------- Battletome: the battle scripture ----------

  // c.runes maps a battle round to the rune depicted in it. The warscroll
  // abilities that change the scripture only count while they are marked used:
  // c.disc = { rune, round } and c.swap = { at, rune, round }, where `at` is
  // the battle round of the replaced rune, or "disc".
  const roundNow = (c) => (c.deploy ? 0 : T.roundOf(c.turn));
  const isUsed = (c, id) => !!(c.opb.enabled[id] && c.opb.used[id]);
  const discOn = (c) => isUsed(c, "discs") && c.disc;
  const swapOn = (c) => isUsed(c, "realmscribe") && c.swap;

  // Every rune on the scripture in the current battle round.
  function scripture(c) {
    const round = roundNow(c);
    const list = [];
    for (let r = 1; r <= round; r++) {
      if (c.runes[r]) list.push({ at: String(r), rune: c.runes[r], label: `Battle round ${r}` });
      if (discOn(c) && c.disc.round === r) list.push({ at: "disc", rune: c.disc.rune, label: `Discs, battle round ${r}` });
    }
    if (swapOn(c) && c.swap.round <= round) {
      const x = list.find((y) => y.at === c.swap.at);
      if (x) Object.assign(x, { rune: c.swap.rune, label: `${x.label}, replaced` });
    }
    return list;
  }

  const countOf = (list, id) => list.filter((x) => x.rune === id).length;
  const uniqueIn = (list) => new Set(list.map((x) => x.rune)).size;
  const enhancedOn = (list, e) => (e.unique ? uniqueIn(list) >= e.unique : countOf(list, e.with) > 0);

  // The rune the Scholar of the Sigils picked can't be depicted.
  const scholarRune = (c) => (c.opb.enabled["soa-scholar"] && c.scholar) || "";

  const acolyteOn = (c) => c.opb.enabled.acolyte && !T.silenced({ id: "acolyte", holder: true }, c);

  // A rune's card. `list` is the scripture with this rune on it.
  function runeCard(c, x, list, opts) {
    const targets = x.targets
      ? `Up to ${plural(2 * countOf(list, x.id), "target")}${acolyteOn(c) ? ", plus 1 HERO (Acolyte of the Runes)" : ""}`
      : "";
    const enhanced = `<ul class="enhanced">${x.enhanced
      .map((e) => {
        const on = enhancedOn(list, e);
        const need = e.unique ? `${e.unique} unique runes (${uniqueIn(list)} now)` : RUNES[e.with].name;
        return `<li class="${on ? "on" : ""}"><small>${on ? "On" : "Needs"}: ${esc(need)}</small><span class="explain">${esc(e.effect)}</span></li>`;
      })
      .join("")}</ul>`;
    return card({ name: fullName(x.id), effect: x.effect, updates: x.updates }, Object.assign({}, opts, { src: targets, extra: enhanced + (opts.extra || "") }));
  }

  const runeOptions = (runes) => runes.map((x) => `<option value="${esc(x.id)}">${esc(x.name)} (${esc(x.of)})</option>`).join("");

  // Controls for the warscrolls that change the scripture.
  function scribePanel(c, list) {
    const round = roundNow(c);
    const can = (id) => c.opb.enabled[id] && !T.silenced({ id, holder: true }, c);
    let html = "";
    if (can("discs") && !discOn(c) && round > 1) {
      html += `<h3>Discs of the Aelementiri</h3>
        <p class="hint">Once per battle: add a rune on top of the one you depict.</p>
        <form class="inline" data-action="disc">
          <select name="rune" aria-label="Rune to add">${runeOptions(DATA.runes.filter((x) => x.id !== scholarRune(c)))}</select>
          <button type="submit" class="small">Add rune</button>
        </form>`;
    }
    // Realmscribe reacts to Depict Rune, so it can't replace this round's rune.
    const old = list.filter((x) => x.at !== String(round));
    if (can("realmscribe") && !swapOn(c) && old.length) {
      html += `<h3>Realmscribe</h3>
        <p class="hint">Once per battle, as you depict a rune: replace one already there.</p>
        <form class="inline" data-action="scribe">
          <select name="at" aria-label="Rune to replace">${old.map((x) => `<option value="${esc(x.at)}">${esc(RUNES[x.rune].name)} (${esc(x.label)})</option>`).join("")}</select>
          <select name="rune" aria-label="New rune">${runeOptions(DATA.runes.filter((x) => x.targets && x.id !== scholarRune(c)))}</select>
          <button type="submit" class="small">Replace</button>
        </form>`;
    }
    return html ? `<div class="scribe">${html}</div>` : "";
  }

  function scholarPanel(c) {
    if (!c.opb.enabled["soa-scholar"]) return "";
    const id = scholarRune(c);
    return `<div class="scribe"><h3>Scholar of the Sigils</h3>
        ${id ? "" : '<p class="hint">Pick this HERO\'s rune. You can\'t depict it this battle.</p>'}
        <div class="segs wrap">${DATA.runes.map((x) => seg("scholar", x.id, esc(x.name), id === x.id)).join("")}</div>
        ${id ? `<p class="footnote">${esc(DATA.scholar[id])} You can't depict ${esc(RUNES[id].name)} this battle.</p>` : ""}
      </div>`;
  }

  function renderScripture(c) {
    const round = roundNow(c);
    const list = scripture(c);
    const active = round ? RUNES[c.runes[round]] : null;
    const blocked = scholarRune(c);
    const title = !round ? "Your first rune comes in battle round 1"
      : active ? `Active: ${fullName(active.id)}`
      : `Depict a rune for battle round ${round}`;

    let body;
    if (active) {
      body = `<div class="options">${runeCard(c, active, list, {
        cls: "selected",
        extra: '<button class="small" data-action="depict-clear">Pick a different rune</button>'
      })}</div>`;
    } else {
      // What each rune would do if it were depicted now.
      body = `<div class="options">${DATA.runes
        .map((x) => {
          const off = x.id === blocked;
          const button = !round ? ""
            : off ? '<p class="hint status">Taken by your Scholar of the Sigils.</p>'
            : `<button class="primary" data-action="depict" data-id="${esc(x.id)}">Depict ${esc(x.name)}</button>`;
          return runeCard(c, x, list.concat({ rune: x.id }), { cls: off ? "dim" : "", extra: button });
        })
        .join("")}</div>`;
    }

    return `<section class="feature">
        <h2>${esc(title)}</h2>
        <p class="hint">${esc(DATA.runesHint)}</p>
        ${round ? `${runeTiles(DATA.runes, (id) => countOf(list, id))}
          <p class="footnote">${esc(plural(uniqueIn(list), "unique rune"))} on your scripture.<span class="explain"> Some warscrolls count extra runes for units near them, so check those too.</span></p>` : ""}
        ${body}
        ${round ? scribePanel(c, list) : ""}
        ${scholarPanel(c)}
        ${list.length ? T.history(["Depicted", "Rune"], list.map((x) => [x.label, fullName(x.rune)])) : ""}
      </section>`;
  }

  const onceItems = (c) => T.pickedRules(DATA.options, "battle", c);
  const perTurnItems = (c) => T.formationTurn(DATA.formations, c).concat(T.pickedRules(DATA.options, "turn", c));

  const renderArmy = (c) => fold("army", "Your army", !!c.deploy,
    T.armyPicks(DATA, c));

  const renderRules = () => T.loresPanel(DATA.lores);

  const battletome = {
    id: "battletome",
    slot: "bt",
    picks: DATA, // battle formations and options, for the season dropdown
    name: "Battletome",
    fresh: (prev) => ({
      deploy: true,
      turn: 1,
      runes: {},
      disc: null,
      swap: null,
      scholar: "",
      perTurn: {},
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Pick your battle formation, heroic traits and artefacts below.") +
          renderArmy(c) + renderScripture(c) + renderRules();
      }
      return `${renderScripture(c)}
        <section class="panel turn">
          <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${T.TURNS})</small></h2>
          ${T.pips(c.turn, T.TURNS, true)}
          ${T.onceReminder(once, c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${T.oncePanel(once, c, battletome)}${renderArmy(c)}${renderRules()}`;
    },
    actions: {
      depict(c, el) {
        const id = el.dataset.id;
        if (c.deploy || !RUNES[id] || id === scholarRune(c)) return;
        c.runes[T.roundOf(c.turn)] = id;
      },
      "depict-clear"(c) {
        delete c.runes[T.roundOf(c.turn)];
      },
      disc(c, el) {
        c.disc = { rune: el.elements.rune.value, round: T.roundOf(c.turn) };
        c.opb.used.discs = T.turnLabel(c.turn);
      },
      scribe(c, el) {
        c.swap = { at: el.elements.at.value, rune: el.elements.rune.value, round: T.roundOf(c.turn) };
        c.opb.used.realmscribe = T.turnLabel(c.turn);
      },
      scholar(c, el) {
        c.scholar = c.scholar === el.dataset.value ? "" : el.dataset.value;
      },
      turn: stepTurn(T.TURNS)
    }
  };

  // ---------- Spearhead ----------

  // `extra` is the Spearhead's own mechanic: state, panel, once-per-turn
  // abilities and actions.
  function spearheadMode(id, slot, extra) {
    const S = DATA.spearheads[id];
    const REG = T.byId(S.regiment);
    const ENH = T.byId(T.held(S.enhancements)); // held by your general
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const once = (c) => S.once.concat(picked(c).filter((x) => x.kind === "battle"));

    const choose = (c) => fold("army", "Your Spearhead", !!c.deploy,
      `<h3>Regiment ability</h3>
      <div class="segs wrap">${S.regiment.map((x) => seg("regiment", x.id, esc(x.name), c.regiment === x.id)).join("")}</div>
      <h3>Enhancement for your general</h3>
      <div class="segs wrap">${S.enhancements.map((x) => seg("enhancement", x.id, esc(x.name), c.enhancement === x.id)).join("")}</div>
      <div class="options picked">${picked(c).map((x) => T.heldCard(x, c, { src: srcOf(x) })).join("")}</div>`);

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
      }, extra.fresh()),
      turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
      render(c) {
        if (c.deploy) return T.deployPanel(once(c), c, mode, "Pick your regiment ability and enhancement below.") + extra.panel(S, c) + choose(c);
        const items = once(c);
        return `${extra.panel(S, c)}
          <section class="panel turn">
            <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${SPEARHEAD_TURNS})</small></h2>
            ${T.pips(c.turn, SPEARHEAD_TURNS, true)}
            ${T.onceReminder(items, c, mode)}
            ${T.perTurnList(extra.perTurn(S, c), c)}
            ${turnNav(c.turn, SPEARHEAD_TURNS)}
          </section>
          ${items.length ? T.oncePanel(items, c, mode) : ""}${choose(c)}`;
      },
      actions: Object.assign({
        regiment(c, el) {
          S.regiment.forEach((x) => {
            delete c.opb.used[x.id];
            delete c.perTurn[x.id];
          });
          c.regiment = el.dataset.value;
        },
        enhancement(c, el) {
          c.enhancement = el.dataset.value;
          Object.keys(ENH).forEach((k) => {
            delete c.opb.used[k];
            T.revive(c, k);
          });
        },
        turn: stepTurn(SPEARHEAD_TURNS)
      }, extra.actions)
    };
    return mode;
  }

  // Hurakan Vanguard: the leeward edge. c.edge is an index into S.edges, or
  // -1 before it is picked. c.rides counts the RIDE THE HURRICANE abilities
  // used in each battle round.
  const wind = {
    fresh: () => ({ edge: -1, rides: {} }),
    perTurn: (S, c) => S.ride.concat(S.regiment.filter((x) => x.kind === "ride" && x.id === c.regiment)),
    panel(S, c) {
      const rides = c.rides[T.roundOf(c.turn)] || 0;
      const set = c.edge >= 0;
      return `<section class="feature">
          <h2>${set ? `Leeward: ${esc(S.edges[c.edge])}` : "Pick the leeward edge"}</h2>
          <p class="hint">${esc(S.windHint)}</p>
          <div class="segs wrap">${S.edges.map((x, i) => seg("edge", i, esc(x), c.edge === i)).join("")}</div>
          ${set && !c.deploy ? `<p class="footnote">Next: ${esc(S.edges[(c.edge + 1) % 4])}. RIDE THE HURRICANE abilities used this battle round: ${rides}.</p>` : ""}
        </section>`;
    },
    actions: {
      edge(c, el) {
        c.edge = Number(el.dataset.value);
      },
      // Every once-per-turn ability here is a RIDE THE HURRICANE one: using
      // it turns the wind clockwise, and unticking it turns the wind back.
      "turn-toggle"(c, el) {
        const id = el.dataset.id;
        const step = c.perTurn[id] ? -1 : 1;
        const round = T.roundOf(c.turn);
        c.perTurn[id] = step > 0;
        c.rides[round] = Math.max(0, (c.rides[round] || 0) + step);
        if (c.edge >= 0) c.edge = (c.edge + step + 4) % 4;
      },
      // Swapping the regiment ability takes back its use this turn.
      regiment(c, el) {
        if (c.perTurn.debris && el.dataset.value !== "debris") {
          wind.actions["turn-toggle"](c, { dataset: { id: "debris" } });
        }
        if (el.dataset.value !== "headwind") delete c.opb.used.headwind;
        c.regiment = el.dataset.value;
      }
    }
  };

  // Glittering Phalanx: c.facets maps a battle round to its Facet of War.
  const facets = {
    fresh: () => ({ facets: {} }),
    perTurn: (S, c) => S.facets.filter((x) => x.kind === "turn" && x.id === c.facets[T.roundOf(c.turn)]),
    panel(S, c) {
      const id = c.deploy ? "" : c.facets[T.roundOf(c.turn)] || "";
      const now = S.facets.find((x) => x.id === id);
      return `<section class="feature">
          <h2>${c.deploy ? "Facets of War" : now ? `Facet of War: ${esc(now.name)}` : "Pick a Facet of War"}</h2>
          <p class="hint">${esc(S.facetHint)}</p>
          <div class="options">${S.facets.map((x) => card(x, {
            src: srcOf(x),
            select: c.deploy ? "" : "facet",
            selected: x.id === id,
            cls: id && x.id !== id ? "dim" : ""
          })).join("")}</div>
          <div class="always"><span class="tag">Always on</span>${card(S.always, { src: srcOf(S.always) })}</div>
        </section>`;
    },
    actions: {
      facet(c, el) {
        const round = T.roundOf(c.turn);
        if (c.facets[round] === el.dataset.id) delete c.facets[round];
        else c.facets[round] = el.dataset.id;
        c.perTurn = {};
      }
    }
  };

  // ---------- Armies of Renown ----------

  // Aelementiri Conclave. c.library is what World Runes put in the library,
  // c.depicted maps a battle round, and c.spent a turn (Entreat Spirits), to
  // the runes taken out in it: { rune id: number }.
  const LIBRARY = [
    { id: "alaithi", unit: "ALARITH" },
    { id: "oreali", unit: "HURAKAN" },
    { id: "ydriliqi", unit: "YDRILAN" }
  ];
  const LIBRARY_MAX = 6;
  const ENTREAT_COST = 3;
  const total = (runes) => sum(Object.values(runes || {}));
  const takenOut = (c, id) => sum(Object.values(c.depicted).concat(Object.values(c.spent)).map((x) => x[id] || 0));
  const inLibrary = (c, id) => (c.library[id] || 0) - takenOut(c, id);

  const stepper = (action, id, value, canAdd, canTake, label) => `<div class="counter">
      <button data-action="${action}" data-id="${id}" data-value="-1" ${canTake ? "" : "disabled"} aria-label="${esc(label)}: one fewer">−1</button>
      <span class="count-value" aria-live="polite">${value}</span>
      <button data-action="${action}" data-id="${id}" data-value="1" ${canAdd ? "" : "disabled"} aria-label="${esc(label)}: one more">+1</button>
    </div>`;

  function libraryPanel(army, c) {
    if (c.turn === 0) {
      return `<section class="feature">
          <h2>Rune library: ${total(c.library)}</h2>
          <p class="hint">World Runes: count your units on the battlefield. Each gives 1 rune, to a maximum of ${LIBRARY_MAX} of each type.</p>
          <div class="library">${LIBRARY.map((x) => {
            const n = c.library[x.id] || 0;
            return `<div class="row"><span><strong>${esc(fullName(x.id))}</strong><small>${esc(x.unit)} units</small></span>
              ${stepper("library", x.id, n, n < LIBRARY_MAX, n > takenOut(c, x.id), fullName(x.id))}</div>`;
          }).join("")}</div>
        </section>`;
    }
    const round = T.roundOf(c.turn);
    const now = c.depicted[round] || {};
    const spent = c.spent[c.turn] || {};
    const left = sum(LIBRARY.map((x) => inLibrary(c, x.id)));
    const paid = total(spent);
    const unique = LIBRARY.filter((x) => now[x.id]).length;
    const canPay = paid > 0 ? paid < ENTREAT_COST : left >= ENTREAT_COST;
    const entreat = army.abilities.find((x) => x.id === "entreat");
    return `<section class="feature">
        <h2>Battle scripture: ${plural(total(now), "rune")}</h2>
        <p class="hint">At the start of the battle round, move any number of runes from your library to your scripture. They leave the library for good, and the scripture is cleared next battle round.</p>
        ${runeTiles(LIBRARY.map((x) => RUNES[x.id]), (id) => now[id] || 0)}
        <p class="footnote">${esc(plural(unique, "unique rune"))} depicted. ${esc(plural(left, "rune"))} left in your library.</p>
        <div class="library">${LIBRARY.map((x) => `<div class="row"><span><strong>${esc(fullName(x.id))}</strong><small>${inLibrary(c, x.id)} in library</small></span>
          ${stepper("depict", x.id, now[x.id] || 0, inLibrary(c, x.id) > 0, now[x.id] > 0, `Depict ${fullName(x.id)}`)}</div>`).join("")}</div>
        <div class="scribe">${card(entreat, {
          src: entreat.timing,
          extra: `<p class="footnote">${paid === ENTREAT_COST ? "Used this turn." : paid ? `Remove ${ENTREAT_COST - paid} more.` : left >= ENTREAT_COST ? "Ready: remove 3 runes to use it." : `Needs ${ENTREAT_COST} runes in your library.`}</p>
            <div class="segs wrap">${LIBRARY.map((x) => `<button data-action="entreat" data-id="${x.id}" ${canPay && inLibrary(c, x.id) > 0 ? "" : "disabled"}>Remove ${esc(RUNES[x.id].name)}${spent[x.id] ? ` (${spent[x.id]})` : ""}</button>`).join("")}
            ${paid ? '<button data-action="entreat-clear">Put them back</button>' : ""}</div>`
        })}</div>
      </section>`;
  }

  // Vanari Paragons: labours done, and what they give.
  function laboursPanel(army, c) {
    const labours = army.abilities.filter((x) => x.labour);
    const done = labours.filter((x) => c.opb.used[x.id]);
    const all = done.length === labours.length;
    const blessed = c.opb.used.tyrion;
    return `<section class="feature">
        <h2>${done.length} of ${labours.length} labours completed</h2>
        <p class="hint">Each can be completed at the end of any turn. Their bonuses last for the rest of the battle.</p>
        <div class="options">${labours.map((x) => {
          const used = c.opb.used[x.id];
          return card({ name: x.name, effect: used ? x.effect.replace(/^Needs .*?\. /, "") : x.labour }, {
            src: used ? `Completed · ${used}` : "Not completed",
            cls: used ? "selected" : "",
            extra: c.turn === 0 ? "" : `<button class="small" data-action="once-toggle" data-id="${esc(x.id)}">${used ? "Take back" : "Complete"}</button>`
          });
        }).join("")}</div>
        <p class="footnote">${blessed ? "Blessing of Tyrion is active: friendly LUMINETH REALM-LORDS units have WARD (5+)."
          : all ? "Blessing of Tyrion is ready: use it at the end of any turn."
          : `${esc(plural(labours.length - done.length, "more labour"))} for the Blessing of Tyrion.`}</p>
      </section>`;
  }

  const addTo = (map, key, id, n) => {
    const x = (map[key] = map[key] || {});
    x[id] = (x[id] || 0) + n;
    if (!x[id]) delete x[id];
    if (!total(x)) delete map[key];
  };

  T.start({
    faction: "Lumineth Realm-lords",
    key: "lumineth-tracker-v1",
    undoKey: "lumineth-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Lumineth Realm-lords ones, so the battletome's Depict Rune, battle formations, enhancements and lores don't apply.",
    freshArmy: (army) => (army.widget === "library" ? { library: {}, depicted: {}, spent: {} } : {}),
    armyPanel: (army, c) => (army.widget === "library" ? libraryPanel(army, c) : laboursPanel(army, c)),
    armyActions: {
      library(c, el) {
        const id = el.dataset.id;
        c.library[id] = clamp((c.library[id] || 0) + Number(el.dataset.value), takenOut(c, id), LIBRARY_MAX);
      },
      depict(c, el) {
        const id = el.dataset.id;
        const round = T.roundOf(c.turn);
        const n = Number(el.dataset.value);
        if (n > 0 ? inLibrary(c, id) < 1 : !(c.depicted[round] && c.depicted[round][id])) return;
        addTo(c.depicted, round, id, n);
      },
      entreat(c, el) {
        const id = el.dataset.id;
        if (inLibrary(c, id) < 1 || total(c.spent[c.turn]) >= ENTREAT_COST) return;
        addTo(c.spent, c.turn, id, 1);
      },
      "entreat-clear"(c) {
        delete c.spent[c.turn];
      }
    },
    modes: [battletome, spearheadMode("hurakan", "hv", wind), spearheadMode("phalanx", "gp", facets)]
  });
})();
