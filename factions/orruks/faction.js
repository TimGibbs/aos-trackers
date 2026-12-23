// Orruk Warclans: the heroes who call a Waaagh! (Ironjawz), the dirty trick
// rolls (Kruleboyz) and the Brutes' arrival (Ironjawz Bigmob).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const IJ = DATA.ironjawz;
  const KB = DATA.kruleboyz;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const MAX_DESTROYED = 60;
  const STAMPEDE_MAX = 4;

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const srcOf = (x) => `${x.source} · ${x.timing}`;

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

  // A ticked option whose holder, if it has one, is alive.
  const RULES = T.byId(T.held(IJ.options.concat(KB.options).flatMap((g) => g.items)));
  const active = (c, id) => !!c.opb.enabled[id] && !T.silenced(RULES[id], c);

  // A battletome mode for one of the two factions. `extra` is its own
  // mechanic: state, panel and actions.
  function battletomeMode(id, slot, name, R, extra) {
    const once = (c) => T.pickedRules(R.options, "battle", c);
    const perTurn = (c) => (R.perTurn || []).concat(T.formationTurn(R.formations, c), T.pickedRules(R.options, "turn", c));
    const army = (c) => fold("army", "Your army", !!c.deploy, `${T.formationPick(R.formations, c)}${T.pickList(R.options, c)}`);

    const mode = {
      id,
      slot,
      name,
      group: "Battletome",
      fresh: (prev) => Object.assign({
        deploy: true,
        turn: 1,
        perTurn: {},
        formation: (prev && prev.formation) || "",
        opb: T.freshOnce(prev)
      }, extra.fresh(prev)),
      turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
      render(c) {
        const items = once(c);
        if (c.deploy) return T.deployPanel(items, c, mode, extra.deployHint) + extra.panel(c) + army(c) + T.loresPanel(R.lores);
        return `${extra.panel(c)}
          <section class="panel turn">
            <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${T.TURNS})</small></h2>
            ${T.pips(c.turn, T.TURNS, true)}
            ${T.onceReminder(items, c, mode)}
            ${T.perTurnList(perTurn(c), c)}
            ${turnNav(c.turn, T.TURNS)}
          </section>
          ${items.length ? T.oncePanel(items, c, mode) : ""}${army(c)}${T.loresPanel(R.lores)}`;
      },
      actions: Object.assign({ turn: stepTurn(T.TURNS) }, extra.actions)
    };
    return mode;
  }

  // ---------- Ironjawz: who has called a Waaagh! ----------

  // c.heroes lists the army's IRONJAWZ HEROES: { n, type, used, dead }, where
  // `n` tells two of the same apart and `used` is the turn they called a
  // Waaagh! in, or 0.
  const HEROES = T.byId(IJ.heroes);

  function heroName(c, h) {
    const same = c.heroes.filter((x) => x.type === h.type);
    return HEROES[h.type].name + (same.length > 1 ? ` ${same.indexOf(h) + 1}` : "");
  }

  function stampedePanel(c) {
    if (c.formation !== "stampede" || c.deploy) return "";
    return `<div class="always"><span class="tag">Grunta Stampede</span>
        <p class="hint">Enemy units destroyed this battle: Gore-gruntas and MAW-GRUNTA units have +${Math.min(STAMPEDE_MAX, c.destroyed)}" Move.</p>
        <div class="counter">
          <button data-action="destroyed" data-value="-1" ${c.destroyed > 0 ? "" : "disabled"} aria-label="One fewer enemy unit destroyed">−1</button>
          <span class="count-value" aria-live="polite">${c.destroyed}</span>
          <button data-action="destroyed" data-value="1" ${c.destroyed < MAX_DESTROYED ? "" : "disabled"} aria-label="One more enemy unit destroyed">+1</button>
        </div>
      </div>`;
  }

  const waaagh = {
    deployHint: "Add your IRONJAWZ HEROES, then pick your battle formation, heroic traits and artefacts below.",
    fresh: (prev) => ({
      heroes: ((prev && prev.heroes) || []).map((h) => ({ n: h.n, type: h.type, used: 0, dead: false })),
      destroyed: 0
    }),
    panel(c) {
      const now = c.deploy ? null : c.heroes.find((h) => h.used === c.turn);
      const left = c.heroes.filter((h) => !h.used && !h.dead).length;
      const title = now ? `Waaagh! called by ${heroName(c, now)}`
        : c.deploy || !c.heroes.length ? "Ironjawz Waaagh!"
        : left ? `${left === 1 ? "1 hero" : `${left} heroes`} can still call a Waaagh!`
        : "No heroes left to call a Waaagh!";
      const row = (h) => {
        const name = heroName(c, h);
        const note = h.dead ? "Dead" : h.used ? `Called a Waaagh! · ${T.turnLabel(h.used)}` : "Can call a Waaagh!";
        const call = c.deploy ? ""
          : h.used ? `<button class="small" data-action="uncall" data-id="${h.n}" aria-label="Take back the Waaagh! of ${esc(name)}">Take back</button>`
          : `<button class="small${now || h.dead ? "" : " primary"}" data-action="call" data-id="${h.n}" ${now || h.dead ? "disabled" : ""} aria-label="${esc(name)} calls a Waaagh!">Waaagh!</button>`;
        const other = c.deploy
          ? `<button class="small" data-action="hero-remove" data-id="${h.n}" aria-label="Remove ${esc(name)}">Remove</button>`
          : `<button class="small" data-action="hero-dead" data-id="${h.n}" aria-label="${h.dead ? "Bring back" : "Mark as dead"}: ${esc(name)}">${h.dead ? "Is back" : "Mark dead"}</button>`;
        return `<div class="caller${now === h ? " on" : ""}${h.dead ? " dead" : ""}"><span><strong>${esc(name)}</strong><small>${esc(note)}</small></span><div class="segs">${call}${other}</div></div>`;
      };
      const horn = now && active(c, "soa-horn")
        ? `<p class="footnote">If ${esc(heroName(c, now))} holds the Horn of Shattatusk, also add 1 to the Attacks of Companion weapons within that range.</p>` : "";
      const voice = now && active(c, "voice") && !c.opb.used.voice
        ? '<p class="footnote">Gordrakk can react with Voice of Gork: mark it under Once per battle.</p>' : "";
      return `<section class="feature">
          <h2>${esc(title)}</h2>
          <p class="hint">${esc(IJ.waaagh.effect)} Once per turn, in your charge phase.</p>${T.ruleRef(IJ.waaagh)}
          ${c.heroes.length ? `<div class="callers">${c.heroes.map(row).join("")}</div>` : '<p class="hint">Add each IRONJAWZ HERO in your army. Each can call one Waaagh! per battle.</p>'}
          ${horn}${voice}
          <form class="inline" data-action="hero-add">
            <select name="hero" aria-label="Hero to add">${IJ.heroes.map((x) => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join("")}</select>
            <button type="submit" class="small">Add hero</button>
          </form>
          ${stampedePanel(c)}
        </section>`;
    },
    actions: {
      "hero-add"(c, el) {
        const type = el.elements.hero.value;
        if (!HEROES[type]) return;
        c.heroes.push({ n: Math.max(0, ...c.heroes.map((h) => h.n)) + 1, type, used: 0, dead: false });
      },
      "hero-remove"(c, el) {
        c.heroes = c.heroes.filter((h) => h.n !== Number(el.dataset.id));
      },
      "hero-dead"(c, el) {
        const h = c.heroes.find((x) => x.n === Number(el.dataset.id));
        if (h) h.dead = !h.dead;
      },
      call(c, el) {
        const h = c.heroes.find((x) => x.n === Number(el.dataset.id));
        if (!h || h.used || h.dead || c.deploy || c.heroes.some((x) => x.used === c.turn)) return;
        h.used = c.turn;
      },
      uncall(c, el) {
        const h = c.heroes.find((x) => x.n === Number(el.dataset.id));
        if (h) h.used = 0;
      },
      destroyed(c, el) {
        c.destroyed = clamp(c.destroyed + Number(el.dataset.value), 0, MAX_DESTROYED);
      }
    }
  };

  // ---------- Kruleboyz: dirty tricks ----------

  // c.tricks lists every dirty trick used: { id, turn, need, roll, totem,
  // chips, gained }. `roll` is 0 until it is rolled, `totem` is the Skaregob
  // Totem's +1, `chips` is how many betting chips were spent on it and
  // `gained` is true if failing it gave Skumdrekk a betting chip.
  const TRICKS = T.byId(KB.tricks);
  const ORDINALS = ["1st", "2nd", "3rd", "4th+"];

  const inRound = (c) => c.tricks.filter((x) => T.roundOf(x.turn) === T.roundOf(c.turn) && x.turn <= c.turn);
  const needFor = (used) => KB.needs[Math.min(used, KB.needs.length - 1)];
  const totalOf = (x) => x.roll + (x.totem ? 1 : 0) + x.chips;
  const worked = (x) => x.roll > 0 && totalOf(x) >= x.need;
  const usedThisTurn = (c, id) => c.tricks.filter((x) => x.id === id && x.turn === c.turn).length;
  const limitOf = (c, id) => (id === "sneakin" && c.formation === "light" ? 2 : 1);
  const tricksFor = (c) => KB.tricks.filter((x) => !x.formation || x.formation === c.formation);
  // The trick being rolled for: the last one, while it is still this turn.
  const latest = (c) => {
    const x = c.tricks[c.tricks.length - 1];
    return x && !c.deploy && x.turn === c.turn ? x : null;
  };
  // Betting chips Skumdrekk had before the latest trick, less those spent.
  const chipsLeft = (c) => c.tricks.reduce((n, x, i) => n - x.chips + (x.gained && i < c.tricks.length - 1 ? 1 : 0), 0);
  const chipsHeld = (c) => c.tricks.reduce((n, x) => n - x.chips + (x.gained ? 1 : 0), 0);

  // Failing the first dirty trick roll of a turn gives a betting chip.
  function settle(c, x) {
    x.gained = x.roll > 0 && !worked(x) && active(c, "odds") && !c.tricks.some((y) => y !== x && y.turn === x.turn && y.gained);
  }

  function attemptPanel(c) {
    const x = latest(c);
    if (!x) return "";
    const t = TRICKS[x.id];
    const parts = [`Rolled ${x.roll}`];
    if (x.totem) parts.push("+1 Skaregob Totem");
    if (x.chips) parts.push(`+${plural(x.chips, "betting chip")}`);
    const result = x.roll
      ? `<p class="outcome ${worked(x) ? "outcome-free" : "outcome-change"}"><strong>${worked(x) ? "It works." : "It fails."}</strong> ${esc(parts.join(" "))}, needed ${x.need}+.</p>`
      : `<p class="hint">Roll a dice and tap the result.</p>`;
    const totem = active(c, "totem") ? seg("totem", "1", "+1 near the Skaregob Totem", x.totem) : "";
    const chip = x.roll && !worked(x) && active(c, "odds") && chipsLeft(c) > 0
      ? `<button data-action="chip">Spend a betting chip (${chipsLeft(c)} left)</button>` : "";
    return `<div class="attempt">
        <h3>${esc(t.name)} needs ${x.need}+</h3>
        ${T.dice("trick-roll", "trick-random", x.roll)}
        ${result}
        <div class="segs">${totem}${chip}<button data-action="trick-undo">Take back this trick</button></div>
      </div>`;
  }

  function trickCard(c, x, need, waiting) {
    const used = usedThisTurn(c, x.id);
    const limit = limitOf(c, x.id);
    const done = used >= limit;
    const src = `${limit > 1 ? "Twice" : "Once"} per turn · ${x.timing}`;
    if (c.deploy) return card(x, { src });
    const label = done ? "Used this turn" : waiting ? "Roll for the last trick first" : `Try it on a ${need}+`;
    return card(x, {
      src,
      cls: done ? "dim" : "",
      extra: `<button class="${done || waiting ? "" : "primary"}" data-action="trick" data-id="${esc(x.id)}" ${done || waiting ? "disabled" : ""}>${label}${limit > 1 && !done ? ` (${used} of ${limit} used)` : ""}</button>`
    });
  }

  const tricks = {
    deployHint: "Pick your battle formation, heroic traits and artefacts below. Dirty tricks start in battle round 1.",
    fresh: () => ({ tricks: [] }),
    panel(c) {
      const used = c.deploy ? 0 : inRound(c).length;
      const need = needFor(used);
      const last = latest(c);
      const waiting = !!last && !last.roll;
      const step = Math.min(used, KB.needs.length - 1);
      const ladder = `<div class="ladder">${KB.needs.map((n, i) => `<span class="${c.deploy ? "" : i < step ? "done" : i === step ? "next" : ""}"><b>${n}+</b>${ORDINALS[i]}</span>`).join("")}</div>`;
      const log = c.tricks.length
        ? fold("tricks", "Dirty tricks so far", false, T.history(["Turn", "Trick", "Needed", "Rolled", "Result"], c.tricks.map((x) => [
            T.turnLabel(x.turn),
            TRICKS[x.id].name,
            `${x.need}+`,
            x.roll ? (totalOf(x) > x.roll ? `${x.roll} (+${totalOf(x) - x.roll})` : x.roll) : "–",
            x.roll ? (worked(x) ? "Worked" : "Failed") : "–"
          ])))
        : "";
      return `<section class="feature">
          <h2>${c.deploy ? "Dirty tricks" : `Next dirty trick: ${need}+`}</h2>
          <p class="hint">${esc(KB.tricksHint)}</p>${T.ruleRef({ updates: KB.tricksUpdates })}
          ${ladder}
          ${c.deploy ? "" : `<p class="footnote">${used ? `${esc(plural(used, "trick"))} used this battle round.` : "No tricks used yet this battle round."}${c.opb.enabled.odds ? ` Skumdrekk has ${esc(plural(chipsHeld(c), "betting chip"))}.` : ""}</p>`}
          ${attemptPanel(c)}
          <div class="options">${tricksFor(c).map((x) => trickCard(c, x, need, waiting)).join("")}</div>
        </section>${log}`;
    },
    actions: {
      trick(c, el) {
        const x = tricksFor(c).find((y) => y.id === el.dataset.id);
        const last = latest(c);
        if (!x || c.deploy || (last && !last.roll) || usedThisTurn(c, x.id) >= limitOf(c, x.id)) return;
        c.tricks.push({ id: x.id, turn: c.turn, need: needFor(inRound(c).length), roll: 0, totem: false, chips: 0, gained: false });
      },
      "trick-roll": (c, el) => rollTrick(c, Number(el.dataset.value)),
      "trick-random": (c) => rollTrick(c, T.d6()),
      totem(c) {
        const x = latest(c);
        if (!x) return;
        x.totem = !x.totem;
        settle(c, x);
      },
      chip(c) {
        const x = latest(c);
        if (!x || !x.roll || worked(x) || chipsLeft(c) < 1) return;
        x.chips += 1;
        settle(c, x);
      },
      "trick-undo"(c) {
        if (latest(c)) c.tricks.pop();
      }
    }
  };

  // A new roll gives back any betting chips spent on the old one.
  function rollTrick(c, n) {
    const x = latest(c);
    if (!x) return;
    x.roll = n;
    x.chips = 0;
    settle(c, x);
  }

  // ---------- Spearhead ----------

  function spearheadMode(id, slot) {
    const S = DATA.spearheads[id];
    const REG = T.byId(S.regiment);
    const ENH = T.byId(T.held(S.enhancements)); // held by your general
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const once = (c) => S.once.concat(picked(c).filter((x) => x.kind === "battle"));
    const perTurn = (c) => S.perTurn.concat(picked(c).filter((x) => x.kind === "turn"));

    const choose = (c) => fold("army", "Your Spearhead", !!c.deploy,
      `<h3>Regiment ability</h3>
      <div class="segs wrap">${S.regiment.map((x) => seg("regiment", x.id, esc(x.name), c.regiment === x.id)).join("")}</div>
      <h3>Enhancement for your general</h3>
      <div class="segs wrap">${S.enhancements.map((x) => seg("enhancement", x.id, esc(x.name), c.enhancement === x.id)).join("")}</div>
      <div class="options picked">${picked(c).map((x) => T.heldCard(x, c, { src: srcOf(x) })).join("")}</div>`);

    // The Brutes that arrive later in the battle.
    function reserve(c) {
      if (!S.reserve) return "";
      const arrived = c.opb.used[S.once[0].id];
      const ready = !c.deploy && T.roundOf(c.turn) >= S.reserve.from;
      return `<p class="reminder">${esc(arrived ? S.reserve.arrived : ready ? S.reserve.ready : S.reserve.waiting)}</p>`;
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
      fresh: (prev) => ({
        deploy: true,
        turn: 1,
        perTurn: {},
        regiment: (prev && prev.regiment) || "",
        enhancement: (prev && prev.enhancement) || "",
        opb: T.freshOnce(prev)
      }),
      turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
      render(c) {
        const items = once(c);
        if (c.deploy) return T.deployPanel(items, c, mode, `Pick your regiment ability and enhancement below.${S.reserve ? ` ${S.reserve.waiting}` : ""}`) + choose(c);
        return `<section class="panel turn">
            <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${SPEARHEAD_TURNS})</small></h2>
            ${T.pips(c.turn, SPEARHEAD_TURNS, true)}
            ${reserve(c)}
            ${T.onceReminder(items, c, mode)}
            ${T.perTurnList(perTurn(c), c)}
            ${turnNav(c.turn, SPEARHEAD_TURNS)}
          </section>
          ${T.oncePanel(items, c, mode)}${choose(c)}`;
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
        turn: stepTurn(SPEARHEAD_TURNS)
      }
    };
    return mode;
  }

  // ---------- Armies of Renown ----------

  const armyPanel = (army, c) =>
    army.widget === "momentum" && c.turn > 0
      ? `<section class="feature"><h2>+${T.roundOf(c.turn)}" Move this battle round</h2><p class="hint">Monstrous Momentum adds the battle round number to the Move of every friendly unit.</p></section>`
      : "";

  T.start({
    faction: "Orruk Warclans",
    key: "orruks-tracker-v1",
    undoKey: "orruks-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Ironjawz or Kruleboyz ones, so Ironjawz Waaagh!, Mighty Destroyers, dirty tricks, and the battletome's formations, enhancements and lores don't apply.",
    armyPanel,
    modes: [
      battletomeMode("ironjawz", "ij", "Ironjawz", IJ, waaagh),
      battletomeMode("kruleboyz", "kb", "Kruleboyz", KB, tricks),
      spearheadMode("bigmob", "bm"),
      spearheadMode("swampskulka", "sg")
    ]
  });
})();
