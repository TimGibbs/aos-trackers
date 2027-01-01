// Flesh-eater Courts: delusions (battletome) and the Spearheads: Delusions and
// Madness (Charnel Watch) and noble deeds points (Carrion Retainers).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FEC_DATA;
  const { esc, card, seg, fold, check } = T;

  const M_DELUSIONS = T.byId(DATA.matched.delusions);
  const M_SOURCES = T.byId(DATA.matched.sources);
  const S_DELUSIONS = T.byId(DATA.spearhead.delusions);
  const HEROES = DATA.matched.sources.filter((s) => !s.always);
  const LUCID = { id: "lucid", holder: true, name: "Almost Lucid", source: "Charnel Watch", timing: "Reaction: delusion roll", phase: "black", effect: "Re-roll the delusion roll." };

  const OUTCOME_TEXT = {
    first: { label: "First turn", text: "Pick any delusion that is available to you." },
    change: { label: "Must change", text: "Pick a different delusion from last time." },
    keep: { label: "Must keep", text: "Keep the same delusion, even if the unit that gave it has been destroyed." },
    free: { label: "Free choice", text: "Pick any available delusion, as on the first turn (you may keep the current one if it is still available)." }
  };

  const last = (list) => (list.length ? list[list.length - 1] : null);

  // ---------- Shared by both modes ----------

  const delusion = (d, opts) => card(d, Object.assign({ src: d.source ? M_SOURCES[d.source].name : "Charnel Watch" }, opts));

  function renderCurrent(d, extra) {
    return `<section class="feature${d ? "" : " empty"}"><h2>Current delusion</h2>${d ? delusion(d) : "<p>None yet. Pick one for the first turn below.</p>"}${extra || ""}</section>`;
  }

  function renderChoice(choice, selected, step, label) {
    if (!choice) return "";
    const o = OUTCOME_TEXT[choice.outcome];
    const head = `<div class="outcome outcome-${choice.outcome}"><strong>${esc(o.label)}</strong> ${esc(o.text)}</div>`;
    if (!choice.options.length) return `${head}<p class="warn">No delusion can be picked. Check your army and battlefield settings.</p>`;
    const sel = choice.forced || selected;
    const valid = choice.options.some((d) => d.id === sel);
    return `${head}<h3>${step}. ${choice.forced ? "Confirm delusion" : "Pick a delusion"}</h3>
      <div class="options">${choice.options.map((d) => delusion(d, { select: choice.forced ? null : "select", selected: sel === d.id })).join("")}</div>
      <button class="primary" data-action="confirm" ${valid ? "" : "disabled"}>${label}</button>`;
  }

  function renderHistory(list, lookup, label) {
    if (!list.length) return "";
    const rows = list.map((h, i) => {
      let roll = "—";
      if (h.roll != null) {
        roll = String(h.roll);
        if (h.mod) roll += ` ${h.mod > 0 ? "+1" : "−1"} = ${h.roll + h.mod}`;
        if (h.rerolledFrom != null) roll = `${h.rerolledFrom} → reroll ${roll}`;
      }
      return [label(i + 1), roll, OUTCOME_TEXT[h.outcome].label, lookup[h.delusion].name];
    });
    return `<section class="panel"><h2>History</h2>${T.history(["Turn", "Roll", "Result", "Delusion"], rows)}
      <button class="secondary" data-action="undo-turn">Undo last turn</button></section>`;
  }

  // The picked delusion, or null if the choice is not finished.
  function picked(choice, selected) {
    const sel = choice && (choice.forced || selected);
    return sel && choice.options.some((d) => d.id === sel) ? sel : null;
  }

  // ---------- Battletome: A Kingdom Deluded ----------

  const statusOf = (m, id) => m.status[id] || "field";
  const ushoranCanModify = (m) => !!m.army.ushoran && statusOf(m, "ushoran") === "field";
  const outcomeOf = (n) => (n <= 2 ? "change" : n <= 4 ? "keep" : "free");

  function available(m) {
    return DATA.matched.delusions.filter((d) => {
      const src = M_SOURCES[d.source];
      if (src.always) return true;
      if (!m.army[src.id]) return false;
      const st = statusOf(m, src.id);
      return st === "field" || (st === "reserve" && src.pickableInReserve);
    });
  }

  function matchedChoice(m) {
    const prev = last(m.history);
    const options = available(m);
    if (!prev) return { outcome: "first", options };
    if (m.pending.roll == null) return null;
    const outcome = outcomeOf(m.pending.roll + m.pending.mod);
    if (outcome === "keep") return { outcome, options: [M_DELUSIONS[prev.delusion]], forced: prev.delusion };
    if (outcome === "change") return { outcome, options: options.filter((d) => d.id !== prev.delusion) };
    return { outcome, options };
  }

  const matchedOnce = (m) => DATA.matched.oncePerBattle.filter((a) => a.always || m.opb.enabled[a.id]).concat(T.pickedRules(DATA.options, "battle", m));
  const matchedPerTurn = (m) => DATA.matched.perTurn.concat(T.formationTurn(DATA.formations, m), T.pickedRules(DATA.options, "turn", m));

  function renderMatchedTurn(m) {
    const n = m.history.length + 1;
    if (n > T.TURNS) {
      return `<section class="panel turn"><h2>Battle over</h2><p>All ${T.TURNS} turns are logged. Use <em>New battle</em> to start again, or undo the last turn.</p></section>`;
    }
    const prev = last(m.history);
    const ushoran = ushoranCanModify(m);
    let body = prev ? `<h3>1. Roll a D6</h3>${T.dice("roll", "random-roll", m.pending.roll)}` : "";
    if (prev && ushoran && m.pending.roll != null) {
      body += `<h3>2. Epicentre of Delusion (Ushoran)</h3><p class="hint">You may add or subtract 1 from the roll.</p><div class="segs wrap">${[-1, 0, 1]
        .map((mod) => {
          const total = m.pending.roll + mod;
          const label = mod === 0 ? "No change" : mod > 0 ? "+1" : "−1";
          return seg("mod", mod, `${label} <small>(${total}: ${OUTCOME_TEXT[outcomeOf(total)].label})</small>`, m.pending.mod === mod);
        })
        .join("")}</div>`;
    }
    body += renderChoice(matchedChoice(m), m.selected, prev ? (ushoran ? 3 : 2) : 1, prev ? "Lock in for this turn" : "Lock in for turn 1");
    return `<section class="panel turn">
      <h2>Battle round ${T.roundOf(n)} · Turn ${T.turnInRound(n)} <small>(turn ${n} of ${T.TURNS})</small></h2>
      ${T.pips(n, T.TURNS, true)}
      <p class="hint">Use this at the start of every turn, yours and your opponent's.</p>
      ${T.ruleRef(DATA.matched.kingdomDeluded)}
      ${T.onceReminder(matchedOnce(m), m, matched)}${T.perTurnList(matchedPerTurn(m), m)}${body}
    </section>`;
  }

  function renderMatchedArmy(m) {
    const heroes = HEROES.map((s) => {
      const names = DATA.matched.delusions.filter((d) => d.source === s.id).map((d) => d.name).join(", ");
      return check("army", s.id, m.army[s.id], s.name, names + (s.rollModifier ? " · can modify the delusion roll by ±1" : ""));
    }).join("");
    const extras = DATA.matched.oncePerBattle
      .filter((a) => !a.always)
      .map((a) => check("once-enable", a.id, m.opb.enabled[a.id], a.source, `${a.name} (${a.timing.toLowerCase()})`))
      .join("");
    return fold("army", "Your army", !!m.deploy,
      T.armyPicks(DATA, m,
        T.pickSection("Heroes with delusions", HEROES.filter((s) => m.army[s.id]).map((s) => s.name).join(", "),
          `<p class="hint">Tick the heroes in your list. Their warscroll delusions are added to the two battle-trait delusions. The Scourge of Ghyran warscrolls for the Abhorrant Ghoul King and Abhorrant Gorewarden have no delusion, so don't tick those.</p>
          <div class="checks">${heroes}</div>`) +
        T.pickSection("Once-per-battle extras", DATA.matched.oncePerBattle.filter((a) => !a.always && m.opb.enabled[a.id]).map((a) => a.source).join(", "), extras) +
        T.pickSection("Regiment of Renown", m.scarletJury && "The Scarlet Jury",
          check("scarlet", "scarlet", m.scarletJury, "The Scarlet Jury", "Regiment of Renown: you always believe Accusations of Regicide, in addition to your current delusion."))));
  }

  function renderBattlefield(m) {
    const rows = HEROES.filter((s) => m.army[s.id])
      .map((s) => {
        const buttons = [["field", "On battlefield"], ["reserve", "In reserve"], ["gone", "Destroyed"]]
          .map(([v, label]) => seg("status", v, label, statusOf(m, s.id) === v, ` data-id="${s.id}"`))
          .join("");
        return `<div class="status-row"><span class="status-name">${esc(s.name)}</span><span class="segs">${buttons}</span></div>`;
      })
      .join("");
    if (!rows) return "";
    return fold("field", "Heroes on the battlefield", false,
      `<p class="hint">A new delusion can only come from a unit on the battlefield (the Gorewarden also counts while patrolling the borders). Keeping your current delusion still works if its unit has been destroyed. If you have several copies of a hero, leave it "On battlefield" while any of them are.</p>${rows}`);
  }

  const matched = {
    id: "matched",
    slot: "matched",
    picks: DATA, // battle formations and options, for the season dropdown
    name: "Battletome",
    fresh: (prev) => ({
      deploy: true,
      army: prev ? prev.army : {},
      status: {}, // hero id -> "field" | "reserve" | "gone"
      scarletJury: prev ? prev.scarletJury : false,
      formation: (prev && prev.formation) || "",
      perTurn: {},
      opb: T.freshOnce(prev),
      history: [], // { roll, mod, outcome, delusion }
      pending: { roll: null, mod: 0 },
      selected: null
    }),
    // Saves from before battle formations could be picked.
    upgrade(m) {
      if (!m.perTurn) m.perTurn = {};
      T.upgradeFormation(DATA.formations, m);
    },
    turnLabel: (m) => T.turnLabel(m.deploy ? 0 : Math.min(m.history.length + 1, T.TURNS)),
    render(m) {
      const once = matchedOnce(m);
      if (m.deploy) {
        return T.deployPanel(once, m, matched, "Tick the heroes in your army below and set any that start in reserve.") + renderMatchedArmy(m) + renderBattlefield(m) + T.loresPanel(DATA.lores);
      }
      const prev = last(m.history);
      const jury = m.scarletJury
        ? `<div class="always"><span class="tag">Always on · Scarlet Jury</span>${delusion(M_DELUSIONS.regicide)}</div>`
        : "";
      return [
        renderCurrent(prev && M_DELUSIONS[prev.delusion], jury),
        renderMatchedTurn(m),
        T.oncePanel(once, m, matched),
        renderHistory(m.history, M_DELUSIONS, T.turnLabel),
        renderMatchedArmy(m),
        renderBattlefield(m),
        T.loresPanel(DATA.lores),
        fold("all", "All available delusions", false, `<div class="options">${available(m).map((d) => delusion(d)).join("")}</div>`),
        '<p class="footnote explain">Nagash ignores delusion abilities.</p>'
      ].join("");
    },
    actions: {
      army(m, el) {
        m.army[el.dataset.id] = el.checked;
        m.selected = null;
      },
      status(m, el) {
        m.status[el.dataset.id] = el.dataset.value;
        m.selected = null;
      },
      scarlet(m, el) {
        m.scarletJury = el.checked;
      },
      roll: (m, el) => setRoll(m, Number(el.dataset.value)),
      "random-roll": (m) => setRoll(m, T.d6()),
      mod(m, el) {
        m.pending.mod = Number(el.dataset.value);
        m.selected = null;
      },
      select(m, el) {
        m.selected = el.dataset.id;
      },
      confirm(m) {
        const choice = matchedChoice(m);
        const sel = picked(choice, m.selected);
        if (!sel) return;
        m.history.push({ roll: m.pending.roll, mod: m.pending.mod, outcome: choice.outcome, delusion: sel });
        m.pending = { roll: null, mod: 0 };
        m.selected = null;
        m.perTurn = {};
        return "top";
      },
      "undo-turn"(m) {
        const h = m.history.pop();
        if (!h) return;
        m.pending = { roll: h.roll, mod: h.mod || 0 };
        m.selected = h.delusion;
        m.perTurn = {};
      }
    }
  };

  function setRoll(m, value) {
    m.pending = { roll: value, mod: 0 };
    m.selected = null;
  }

  // ---------- Spearhead: Charnel Watch ----------

  function spearheadChoice(s) {
    const prev = last(s.history);
    const options = s.available.map((id) => S_DELUSIONS[id]);
    if (!prev) return { outcome: "first", options };
    if (s.pending.roll == null) return null;
    if (s.pending.roll > 3) return { outcome: "keep", options: [S_DELUSIONS[prev.delusion]], forced: prev.delusion };
    return { outcome: "change", options: options.filter((d) => d.id !== prev.delusion) };
  }

  // Your general has one enhancement: Almost Lucid, unless you tick another.
  const hasLucid = (s) => !T.pickedOf([DATA.spearhead.enhancements], "Enhancement", s);
  const spearheadOnce = (s) => (hasLucid(s) ? [LUCID] : []).concat(T.pickedRules([DATA.spearhead.enhancements], "battle", s));

  function renderSpearheadTurn(s) {
    const n = s.history.length + 1;
    if (n > T.ROUNDS) {
      return `<section class="panel turn"><h2>Battle over</h2><p>All ${T.ROUNDS} battle rounds are logged. Use <em>New battle</em> to start again, or undo the last round.</p></section>`;
    }
    const prev = last(s.history);
    let body = prev ? `<h3>1. Roll a D6</h3>${T.dice("roll", "random-roll", s.pending.roll)}` : "";
    if (prev && s.pending.roll != null) {
      if (s.pending.rerolledFrom != null) body += `<p class="hint status">Re-rolled from ${s.pending.rerolledFrom} with Almost Lucid.</p>`;
      else if (hasLucid(s) && s.lucidUsed) body += '<p class="hint status">Almost Lucid has been used this battle.</p>';
      else if (hasLucid(s) && !T.silenced(LUCID, s)) body += '<button class="secondary" data-action="lucid">Use Almost Lucid (re-roll, once per battle)</button>';
    }
    body += renderChoice(spearheadChoice(s), s.selected, prev ? 2 : 1, prev ? "Lock in for this round" : "Lock in for round 1");
    return `<section class="panel turn">
      <h2>Battle round ${n} <small>(of ${T.ROUNDS})</small></h2>
      ${T.pips(n, T.ROUNDS)}
      <p class="hint">Use this at the start of each battle round. On later rounds: 1–3 you must change, 4+ you must keep.</p>
      ${T.ruleRef(DATA.spearhead.madness)}
      ${T.onceReminder(spearheadOnce(s), s, spearhead)}${body}
    </section>`;
  }

  const renderSpearheadArmy = (s) =>
    fold("army", "Your Spearhead", !!s.deploy,
      `<p class="hint">Tick the delusions your Charnel Watch can pick from this battle, based on the regiment ability you chose.</p>
      <div class="checks">${DATA.spearhead.delusions.map((d) => check("available", d.id, s.available.includes(d.id), d.name, d.effect.join(" "))).join("")}</div>
      ${T.pickList(DATA.spearhead.enhancements, s)}`);

  const spearhead = {
    id: "spearhead",
    slot: "spearhead",
    name: "Charnel Watch",
    group: "Spearhead",
    fresh: (prev) => ({
      deploy: true,
      available: prev ? prev.available : DATA.spearhead.defaultAvailable.slice(),
      lucidUsed: false,
      opb: T.freshOnce(prev),
      history: [], // { roll, rerolledFrom, outcome, delusion }
      pending: { roll: null, rerolledFrom: null },
      selected: null
    }),
    turnLabel: (s) => `Round ${Math.min(s.history.length + 1, T.ROUNDS)}`,
    usedLabel(s, x) {
      if (x.id !== LUCID.id) return s.opb.used[x.id];
      if (!s.lucidUsed) return null;
      const i = s.history.findIndex((h) => h.rerolledFrom != null);
      return i < 0 ? "Used" : `Round ${i + 1}`;
    },
    render(s) {
      if (s.deploy) return T.deployPanel([], s, spearhead, "Check which delusions you can pick from below.") + renderSpearheadArmy(s);
      const prev = last(s.history);
      return [
        renderCurrent(prev && S_DELUSIONS[prev.delusion]),
        renderSpearheadTurn(s),
        T.oncePanel(spearheadOnce(s), s, spearhead),
        renderHistory(s.history, S_DELUSIONS, (n) => `Round ${n}`),
        renderSpearheadArmy(s)
      ].join("");
    },
    actions: {
      available(s, el) {
        const on = new Set(s.available);
        if (el.checked) on.add(el.dataset.id);
        else on.delete(el.dataset.id);
        s.available = DATA.spearhead.delusions.map((d) => d.id).filter((id) => on.has(id));
        s.selected = null;
      },
      roll: (s, el) => setSpearheadRoll(s, Number(el.dataset.value)),
      "random-roll": (s) => setSpearheadRoll(s, T.d6()),
      lucid(s) {
        s.pending = { roll: T.d6(), rerolledFrom: s.pending.roll };
        s.selected = null;
      },
      "once-toggle"(s, el) {
        const id = el.dataset.id;
        if (id === LUCID.id) s.lucidUsed = !s.lucidUsed;
        else if (s.opb.used[id]) delete s.opb.used[id];
        else s.opb.used[id] = spearhead.turnLabel(s);
      },
      select: matched.actions.select,
      confirm(s) {
        const choice = spearheadChoice(s);
        const sel = picked(choice, s.selected);
        if (!sel) return;
        s.history.push({ roll: s.pending.roll, rerolledFrom: s.pending.rerolledFrom, outcome: choice.outcome, delusion: sel });
        if (s.pending.rerolledFrom != null) s.lucidUsed = true;
        s.pending = { roll: null, rerolledFrom: null };
        s.selected = null;
        return "top";
      },
      "undo-turn"(s) {
        const h = s.history.pop();
        if (!h) return;
        if (h.rerolledFrom != null) s.lucidUsed = false;
        s.pending = { roll: h.roll, rerolledFrom: h.rerolledFrom };
        s.selected = h.delusion;
      }
    }
  };

  function setSpearheadRoll(s, value) {
    s.pending = { roll: value, rerolledFrom: null };
    s.selected = null;
  }

  // ---------- Spearhead: Carrion Retainers ----------

  const DEEDS = DATA.retainers.deeds;

  // c.deeds maps a HERO's id to their noble deeds points.
  function deedsPanel(c) {
    if (c.deploy) return "";
    const hero = (h) => {
      const n = c.deeds[h.id] || 0;
      const step = (by, label, name) =>
        `<button class="small" data-action="deeds" data-id="${h.id}" data-value="${by}" ${n + by < 0 || n + by > DEEDS.max ? "disabled" : ""}${name ? ` aria-label="${name}"` : ""}>${label}</button>`;
      return `<h3>${esc(h.name)}: ${n} of ${DEEDS.max}</h3>
        ${n >= DEEDS.max ? '<p class="hint status">Feeding Frenzy: +1 Attacks for melee weapons used by friendly units wholly within 12".</p>' : ""}
        <div class="segs wrap">${step(-1, "−1", "Remove one noble deeds point")}${step(1, "+1", "Add one noble deeds point")}
          ${DEEDS.spends.map((x) => step(-x.cost, `Return ${esc(x.name)} (−${x.cost})`)).join("")}</div>`;
    };
    return `<section class="feature">
        <h2>Noble deeds points</h2>
        <p class="hint">${esc(DEEDS.hint)}</p>
        ${DEEDS.heroes.map(hero).join("")}
        <div class="stack explain">${card(DEEDS.summon, { src: DEEDS.summon.timing })}</div>
      </section>`;
  }

  const retainers = T.spearheadMode(DATA.retainers, {
    id: "retainers",
    slot: "cr",
    fresh: () => ({ deeds: {} }),
    panel: deedsPanel,
    actions: {
      deeds(c, el) {
        c.deeds[el.dataset.id] = Math.max(0, Math.min(DEEDS.max, (c.deeds[el.dataset.id] || 0) + Number(el.dataset.value)));
      }
    }
  });

  T.start({
    faction: "Flesh-eater Courts",
    key: "fec-delusion-tracker-v1", // same as the old site, so saved battles carry over
    undoKey: "fec-delusion-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown replaces the Flesh-eater Courts battle traits, so there are no delusions to roll for. That also means no Feeding Frenzy.",
    modes: [matched, spearhead, retainers]
  });
})();
