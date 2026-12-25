// Soulblight Gravelords: Cursed Sepulchres, units in the grave and destroyed
// units to raise again (battletome and Barrow Legion), units in the Crimson
// Keep, EXQUISITE PLOTS (Scions of Nulahmia), and the late unit and Skeleton
// Legion of the Spearheads.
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
  const d3 = () => Math.ceil(T.d6() / 2);
  const status = (text) => (text ? `<p class="hint status">${esc(text)}</p>` : "");

  // Modes have a deployment step in `deploy`; Armies of Renown use turn 0.
  const inPlay = (c) => (typeof c.deploy === "boolean" ? !c.deploy : c.turn > 0);
  const roundNow = (c) => (inPlay(c) ? T.roundOf(c.turn) : 0);
  const labelNow = (c) => T.turnLabel(inPlay(c) ? c.turn : 0);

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

  // One line of a list. `cls` is "lit", "dead" or nothing.
  const row = (name, tags, buttons, cls, extra) =>
    `<div class="unit${cls ? ` ${cls}` : ""}"><strong>${esc(name)}${tags ? ` <small>${esc(tags)}</small>` : ""}</strong>${buttons}${extra || ""}</div>`;
  const button = (action, id, label, aria, opts) => {
    const o = opts || {};
    return `<button class="small${o.on ? " active" : ""}" data-action="${action}" data-id="${esc(id)}"${"value" in o ? ` data-value="${esc(o.value)}"` : ""}${"on" in o ? ` aria-pressed="${!!o.on}"` : ""} aria-label="${esc(aria)}"${o.off ? " disabled" : ""}>${esc(label)}</button>`;
  };

  // ---------- Units: in reserve, dead or raised again ----------

  // c.units lists the player's units: { n, name, double, below, dead, again,
  // gifts }. `double` means reinforced, `below` in the grave or the Crimson
  // Keep, and `again` that it is already a replacement, so it can't be
  // replaced. `gifts` are the bonuses kept from EXQUISITE PLOTS:
  // { id, turn }. c.raised is the battle round a unit was last raised in by
  // Endless Legions or Endless Legions of Bone.
  const freshUnit = (n, name, double) => ({ n, name, double: !!double, below: false, dead: false, again: false, gifts: [] });
  const keepUnits = (prev) => ((prev && prev.units) || []).map((u) => freshUnit(u.n, u.name, u.double));
  const unitBy = (c, n) => c.units.find((x) => x.n === Number(n));

  function unitName(c, u) {
    const same = c.units.filter((x) => x.name === u.name);
    return u.name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }

  const fullSize = (u) => UNITS[u.name].size * (u.double ? 2 : 1);
  const halfSize = (u) => Math.ceil(fullSize(u) / 2);
  const waiting = (c) => c.units.filter((u) => u.below && !u.dead);
  const canReturn = (o, u) => !!o.raise && u.dead && !u.again && o.raise.can(UNITS[u.name]);

  // The list of units. `o` has:
  //   title, list    the heading, and which of DATA.units can be added
  //   reserve        { name, button, arrive }: units can start there. `arrive`
  //                  gives each one an Arrived button
  //   raise          { action, name, when, can(unit), used }: how destroyed
  //                  units come back
  //   tags(u), hint, top, rules   extra text and HTML
  function unitPanel(c, o) {
    const live = inPlay(c);
    const round = roundNow(c);
    const below = o.reserve ? waiting(c) : [];
    const back = c.units.filter((u) => canReturn(o, u));
    const line = (u) => {
      const name = unitName(c, u);
      const hidden = below.includes(u);
      const models = u.again ? halfSize(u) : fullSize(u);
      const tags = [
        hidden ? `In ${o.reserve.name}` : "",
        u.again ? "Replacement" : "",
        models > 1 ? `${models} models` : ""
      ].concat(o.tags ? o.tags(u) : []).filter(Boolean).join(" · ");
      const buttons = !live
        ? (o.reserve ? button("unit-below", u.n, o.reserve.button, `${name} starts in ${o.reserve.name}`, { on: u.below }) : "") +
          (UNITS[u.name].single ? "" : button("unit-double", u.n, "×2", `${name} is reinforced`, { on: u.double })) +
          button("unit-remove", u.n, "Remove", `Remove ${name}`)
        : (hidden && o.reserve.arrive ? button("unit-arrive", u.n, "Arrived", `${name} arrived from ${o.reserve.name}`) : "") +
          (canReturn(o, u) ? button(o.raise.action, u.n, halfSize(u) > 1 ? `Raise ${halfSize(u)}` : "Raise", `Raise ${name} again with ${halfSize(u)} ${halfSize(u) > 1 ? "models" : "model"}`, { off: o.raise.used }) : "") +
          button("unit-dead", u.n, "Dead", `${name} is dead`, { on: u.dead });
      return row(name, tags, buttons, u.dead ? "dead" : hidden || u.gifts.length ? "lit" : "");
    };
    return `<section class="panel">
        <h2>${esc(o.title)}${below.length ? ` <small>${below.length} in ${esc(o.reserve.name)}</small>` : ""}</h2>
        ${live && c.units.length ? "" : status(o.hint)}
        ${live && round >= RESERVES_LOST && below.length ? `<p class="warn">Units still in ${esc(o.reserve.name)} at the start of battle round ${RESERVES_LOST} are destroyed. Mark them Dead.</p>` : ""}
        ${live && round === RESERVES_LOST - 1 && below.length ? `<p class="warn">Last battle round to bring units out of ${esc(o.reserve.name)}. Any still there when battle round ${RESERVES_LOST} starts are destroyed.</p>` : ""}
        ${live && back.length ? status(o.raise.used ? `${o.raise.name} is used this ${o.raise.per}.` : `${o.raise.name} can raise a destroyed unit: ${o.raise.when}.`) : ""}
        ${o.top || ""}
        ${c.units.length ? `<div class="units">${c.units.map(line).join("")}</div>` : ""}
        <form class="inline" data-action="unit-add">
          <select name="unit" aria-label="Unit to add">${o.list.map((x) => `<option>${esc(x.name)}</option>`).join("")}</select>
          <button type="submit" class="small">Add unit</button>
        </form>
        <div class="stack explain">${o.rules || ""}${o.raise ? '<p class="hint">A replacement can\'t itself be replaced, and a replacement HERO loses their enhancements.</p>' : ""}</div>
      </section>`;
  }

  function raise(c, el) {
    const u = unitBy(c, el.dataset.id);
    if (!u.dead || u.again) return false;
    Object.assign(u, { dead: false, below: false, again: true, gifts: [] });
    return true;
  }

  const unitActions = {
    "unit-add"(c, el) {
      const name = el.elements.unit.value;
      if (UNITS[name]) c.units.push(freshUnit(Math.max(0, ...c.units.map((u) => u.n)) + 1, name));
    },
    "unit-remove"(c, el) {
      c.units = c.units.filter((x) => x !== unitBy(c, el.dataset.id));
    },
    "unit-below"(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.below = !u.below;
    },
    "unit-double"(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.double = !u.double;
    },
    "unit-arrive"(c, el) {
      unitBy(c, el.dataset.id).below = false;
    },
    "unit-dead"(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.dead = !u.dead;
    },
    // Endless Legions and Endless Legions of Bone: once per battle round.
    "unit-raise"(c, el) {
      if (c.raised !== roundNow(c) && raise(c, el)) c.raised = roundNow(c);
    }
  };

  const endlessRaise = (c, name, can) => ({
    action: "unit-raise", name, can, per: "battle round",
    when: "once per battle round, in any movement phase", used: c.raised === roundNow(c)
  });

  // ---------- Cursed Sepulchres ----------

  // c.tombs lists the Cursed Sepulchres set up: { health, damage }.
  const freshTomb = (health) => ({ health, damage: 0 });
  const standing = (c) => c.tombs.filter((t) => t.damage < t.health);

  const tombRows = (c, name) => (c.tombs.length ? `<div class="units">${c.tombs.map((t, i) => {
    const left = t.health - t.damage;
    const label = c.tombs.length > 1 ? `${name} ${i + 1}` : name;
    const step = (n) => button("tomb", i, n > 0 ? `+${n}` : `−${-n}`, `${n > 0 ? "Heal" : "Damage"} ${label} by ${Math.abs(n)}`, { value: n, off: n > 0 ? !t.damage : !left });
    return row(label, left ? `${left} of ${t.health} Health` : "Demolished", [-3, -1, 1].map(step).join(""), left ? "lit" : "dead",
      `<div class="health" aria-hidden="true"><i style="width:${Math.round((left / t.health) * 100)}%"></i></div>`);
  }).join("")}</div>` : "");

  const tombActions = {
    tomb(c, el) {
      const t = c.tombs[Number(el.dataset.id)];
      t.damage = clamp(t.damage - Number(el.dataset.value), 0, t.health);
    }
  };

  function tombPanel(c) {
    const max = DATA.tomb.max;
    const up = standing(c).length;
    const amulet = T.pickedRules(DATA.options, "battle", c).find((x) => x.id === "graves");
    let body;
    if (c.deploy) {
      body = `<div class="segs">${c.tombs.length ? '<button data-action="tomb-remove">Remove one</button>' : ""}${c.tombs.length < max
        ? `<button data-action="tomb-add">${c.tombs.length ? "Set up another: Ancient Burial Sites" : "Set up a Cursed Sepulchre"}</button>` : ""}</div>`;
    } else {
      const ready = amulet && !c.opb.used.graves && !T.silenced(amulet, c) && up < max;
      body = `${tombRows(c, DATA.tomb.name)}
        ${ready ? '<button class="primary" data-action="tomb-amulet">Set one up: Amulet of Graves</button>' : ""}
        <div class="stack explain">${plain(DATA.soil)}${plain(DATA.locus)}</div>`;
    }
    return `<section class="feature">
        <h2>Cursed Sepulchres: ${up} <small>on the battlefield</small></h2>
        ${body}
      </section>`;
  }

  Object.assign(tombActions, {
    "tomb-add"(c) {
      if (c.tombs.length >= DATA.tomb.max) return;
      if (c.tombs.length) c.opb.used[TR.burial.id] = labelNow(c);
      c.tombs.push(freshTomb(DATA.tomb.health));
    },
    "tomb-remove"(c) {
      c.tombs.pop();
      if (c.tombs.length < 2) delete c.opb.used[TR.burial.id];
    },
    "tomb-amulet"(c) {
      if (c.opb.used.graves || standing(c).length >= DATA.tomb.max) return;
      c.tombs.push(freshTomb(DATA.tomb.health));
      c.opb.used.graves = labelNow(c);
    }
  });

  // ---------- Battletome ----------

  // Rules that change once a chosen model dies. c.marks has the ids of those
  // that have.
  const watchPanel = (c) => T.held(DATA.options.flatMap((g) => g.items))
    .filter((x) => x.watch && c.opb.enabled[x.id] && !T.silenced(x, c))
    .map((x) => {
      const gone = !!c.marks[x.id];
      return `<div class="always"><span class="tag">${esc(x.name)}</span>
        ${status(gone ? x.watch.after : x.watch.before)}
        <button class="small${gone ? " active" : ""}" data-action="mark" data-id="${esc(x.id)}" aria-pressed="${gone}">${esc(x.watch.target)}: ${gone ? "destroyed" : "mark destroyed"}</button></div>`;
    }).join("");

  // Ancient Burial Sites is only shown in deployment.
  const onceItems = (c) => (c.deploy ? [TR.burial] : []).concat(T.pickedRules(DATA.options, "battle", c));
  const perTurnItems = (c) => [DATA.invocation].concat(T.formationTurn(DATA.formations, c), T.pickedRules(DATA.options, "turn", c), [DATA.hunger]);
  const armyPanel = (c) => fold("army", "Your army", !!c.deploy, T.armyPicks(DATA, c));

  const gravePanel = (c) => unitPanel(c, {
    title: "The restless dead",
    list: DATA.units.filter((x) => x.grave),
    reserve: { name: "the grave", button: "Grave", arrive: true },
    raise: endlessRaise(c, DATA.endless.name, (x) => x.size > 1),
    hint: "Add your DEATHRATTLE and DEADWALKERS units. Tap Grave for those that start in the grave, and ×2 for reinforced units. The list is kept for your next battle.",
    rules: plain(TR.unquiet) + plain(TR.rising) + plain(DATA.endless)
  });

  const battletome = {
    id: "battletome",
    slot: "bt",
    picks: DATA, // battle formations and options, for the season dropdown
    name: "Battletome",
    fresh: (prev) => ({
      deploy: true,
      turn: 1,
      perTurn: {},
      tombs: [freshTomb(DATA.tomb.health)],
      units: keepUnits(prev),
      raised: 0,
      marks: {},
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => labelNow(c),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Set up your Cursed Sepulchres and units, then pick your battle formation and enhancements below.") +
          tombPanel(c) + gravePanel(c) + armyPanel(c) + T.loresPanel(DATA.lores);
      }
      return `${tombPanel(c)}
        <section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${T.onceReminder(once, c, battletome)}
          ${watchPanel(c)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${gravePanel(c)}${T.oncePanel(once, c, battletome)}${armyPanel(c)}${T.loresPanel(DATA.lores)}`;
    },
    actions: Object.assign({
      turn: stepTurn(T.TURNS),
      mark(c, el) {
        const { id } = el.dataset;
        if (c.marks[id]) delete c.marks[id];
        else c.marks[id] = true;
      }
    }, unitActions, tombActions)
  };

  // ---------- Armies of Renown ----------

  const ability = (army, id) => army.abilities.find((x) => x.id === id);
  // The rule of a ticked heroic trait or artefact whose holder is alive.
  function ticked(army, c, id) {
    const [x] = T.held([ability(army, id)]);
    return c.opb.enabled[id] && !T.silenced(x, c) ? x : null;
  }

  // Barrow Legion: c.tombs has The Royal Crypt, and c.aegis is the keyword
  // picked for Lord of the Arcane Aegis.
  function barrowPanel(army, c) {
    const up = standing(c).length > 0;
    const dust = ability(army, "dust");
    const dusty = up && roundNow(c) >= army.dustRound;
    const crypt = inPlay(c) ? `<section class="feature">
        <h2>${esc(ability(army, "crypt").name)}</h2>
        ${tombRows(c, DATA.tomb.name)}
        ${status(!up ? "Grave Sentinels and All to Dust have no effect without it."
          : dusty ? "All to Dust is active: subtract 1 from save rolls for enemy units."
          : `All to Dust starts in battle round ${army.dustRound}.`)}
        <div class="stack explain">${plain(ability(army, "sentinels"))}${plain(dust)}${plain(DATA.soil)}</div>
      </section>` : "";
    const aegis = ticked(army, c, "aegis") ? `<section class="panel"><h2>Lord of the Arcane Aegis</h2>
        ${status(c.aegis ? `Unmodified saves of 4+ always succeed against ${c.aegis} units.` : "Pick a keyword in the deployment phase.")}
        <div class="segs wrap">${DATA.aegis.map((x) => seg("aegis", x, esc(x), c.aegis === x)).join("")}</div></section>` : "";
    return crypt + aegis + unitPanel(c, {
      title: "Your legion",
      list: DATA.units.filter((x) => x.barrow),
      raise: endlessRaise(c, ability(army, "endless").name, (x) => !!x.barrow),
      hint: "Add your units, to track who can be raised again. ×2 means reinforced. The list is kept for your next battle.",
      rules: plain(ability(army, "endless"))
    });
  }

  // Knights of the Crimson Keep: c.prowess is the martial prowess tokens of
  // Immortal Dedication: { turn, left }. They are gone in any other turn.
  function keepPanel(army, c) {
    const quarter = ability(army, "quarter");
    const used = c.opb.used.quarter;
    const spent = used && used !== labelNow(c);
    const round = roundNow(c);
    const below = waiting(c);
    const why = spent ? `${quarter.name}: used ${used}` : round < 2 ? "Not in battle round 1" : "";
    const top = inPlay(c) && below.length
      ? `<button class="primary" data-action="quarter" ${why ? "disabled" : ""}>${esc(why || `${quarter.name}: set up ${below.length === 1 ? "it" : `all ${below.length}`}`)}</button>` : "";
    const free = inPlay(c) && c.freeCarve === c.turn && used;
    const prowess = ticked(army, c, "dedication");
    const left = c.prowess.turn === c.turn ? c.prowess.left : 0;
    return `${unitPanel(c, {
      title: "Your knights",
      list: DATA.units.filter((x) => x.keep),
      reserve: { name: "the Crimson Keep", button: "Keep" },
      hint: "Add your units, and tap Keep for those that start in the Crimson Keep. ×2 means reinforced. The list is kept for your next battle.",
      top: `${top}${free ? status("Carve a Bloody Path costs no command points this turn.") : ""}`,
      rules: plain(ability(army, "keep")) + plain(quarter)
    })}${inPlay(c) && prowess ? `<section class="panel"><h2>Martial prowess tokens: ${left}</h2>
        <p class="hint">Tap the D3 you rolled for ${esc(prowess.name)}. Each token re-rolls 1 hit, wound or save roll. They are lost when the turn ends.</p>
        <div class="segs">${[1, 2, 3].map((n) => seg("prowess", n, `Rolled ${n}`, false)).join("")}
          <button data-action="prowess-roll" title="Roll a D3 for me" aria-label="Roll a D3 for me">🎲</button>
          <button data-action="prowess-spend" ${left ? "" : "disabled"}>Spend 1</button></div></section>` : ""}`;
  }

  // Scions of Nulahmia: c.plot is the last EXQUISITE PLOT used:
  // { turn, id, who }, where `who` is the number of a unit or 0. If it paid
  // off, the unit has it in `gifts` with the same turn.
  const plotNow = (c) => (c.plot && c.plot.turn === c.turn ? c.plot : null);
  const giftOf = (u, p) => u.gifts.find((g) => g.id === p.id && g.turn === p.turn);

  function dropGift(c, p) {
    c.units.forEach((u) => {
      u.gifts = u.gifts.filter((g) => !(g.id === p.id && g.turn === p.turn));
    });
  }

  function plotPanel(army, c) {
    const plots = army.abilities.filter((x) => x.plot);
    const p = plotNow(c);
    let body = "";
    if (inPlay(c)) {
      const x = p && plots.find((y) => y.id === p.id);
      const who = p && p.who ? unitBy(c, p.who) : null;
      const able = x ? c.units.filter((u) => u === who || (!u.dead && (x.plot.target !== "wizard" || UNITS[u.name].wizard))) : [];
      const won = who && !!giftOf(who, p);
      body = `<section class="feature">
        <h2>Exquisite Plot${x ? `: ${esc(x.name)}` : ""}</h2>
        ${x ? "" : status("Pick 1 in your hero phase.")}
        <div class="stack">${plots.filter((y) => !x || y === x).map((y) => plain(y, { select: "plot", selected: y === x })).join("")}</div>
        ${x ? `<h3>Who is it for?</h3>
          ${able.length ? `<div class="segs wrap">${able.map((u) => seg("plot-who", u.n, esc(unitName(c, u)), u === who)).join("")}</div>` : status(`Add ${x.plot.target === "wizard" ? "a WIZARD" : "a unit"} below first.`)}
          ${who ? `${status(`${x.plot.won}, it keeps ${x.plot.bonus} for the rest of the battle.`)}
            <button class="${won ? "small active" : "primary"}" data-action="plot-won" aria-pressed="${won}">${won ? `Kept ${esc(x.plot.bonus)}. Tap to take it back` : `It worked: keep ${esc(x.plot.bonus)}`}</button>` : ""}
          <p class="hint">Tap the plot again to pick a different one.</p>` : ""}
      </section>`;
    }
    const keeper = ticked(army, c, "keeper");
    return body + unitPanel(c, {
      title: "Your scions",
      list: DATA.units.filter((x) => x.scion),
      raise: keeper ? {
        action: "unit-recall", name: keeper.name, per: "turn", when: "in your hero phase",
        can: (x) => !!x.pet, used: !!c.perTurn.keeper
      } : null,
      tags: (u) => plots.map((x) => {
        const n = u.gifts.filter((g) => g.id === x.id).length;
        return n ? x.plot.bonus + (n > 1 ? ` (won ${n} times)` : "") : "";
      }),
      hint: "Add your units, to track the bonuses they keep from your Exquisite Plots. ×2 means reinforced. The list is kept for your next battle.",
      rules: keeper ? plain(keeper) : ""
    });
  }

  const WIDGETS = {
    barrow: {
      fresh: (army, prev) => ({ units: keepUnits(prev), raised: 0, tombs: [freshTomb(army.cryptHealth)], aegis: "" }),
      panel: barrowPanel
    },
    keep: { fresh: (army, prev) => ({ units: keepUnits(prev), prowess: { turn: 0, left: 0 }, freeCarve: 0 }), panel: keepPanel },
    plots: { fresh: (army, prev) => ({ units: keepUnits(prev), plot: null }), panel: plotPanel }
  };

  const CRIMSON = DATA.armies.find((x) => x.widget === "keep");
  function setProwess(c, left) {
    c.prowess = { turn: c.turn, left };
    c.perTurn.dedication = true;
  }

  const armyActions = Object.assign({
    aegis(c, el) {
      c.aegis = c.aegis === el.dataset.value ? "" : el.dataset.value;
    },
    quarter(c) {
      const used = c.opb.used.quarter;
      if ((used && used !== labelNow(c)) || roundNow(c) < 2) return;
      waiting(c).forEach((u) => {
        u.below = false;
      });
      c.opb.used.quarter = labelNow(c);
      c.freeCarve = roundNow(c) >= CRIMSON.freeRound ? c.turn : 0;
    },
    prowess: (c, el) => setProwess(c, clamp(Number(el.dataset.value), 1, 3)),
    "prowess-roll": (c) => setProwess(c, d3()),
    "prowess-spend"(c) {
      if (c.prowess.turn === c.turn && c.prowess.left) c.prowess.left -= 1;
    },
    plot(c, el) {
      const p = plotNow(c);
      if (p) dropGift(c, p);
      c.plot = p && p.id === el.dataset.id ? null : { turn: c.turn, id: el.dataset.id, who: 0 };
    },
    "plot-who"(c, el) {
      const n = Number(el.dataset.value);
      dropGift(c, c.plot);
      c.plot.who = c.plot.who === n ? 0 : n;
    },
    "plot-won"(c) {
      const u = unitBy(c, c.plot.who);
      if (giftOf(u, c.plot)) dropGift(c, c.plot);
      else u.gifts.push({ id: c.plot.id, turn: c.plot.turn });
    },
    // Keeper of the Royal Menagerie: once per turn.
    "unit-recall"(c, el) {
      if (!c.perTurn.keeper && raise(c, el)) c.perTurn.keeper = true;
    }
  }, unitActions, tombActions);

  // ---------- Spearhead widgets ----------

  // The unit that arrives late: c.arrived.
  function latePanel(S, c) {
    if (c.deploy) return "";
    const { unit, round, rule } = S.late;
    const open = T.roundOf(c.turn) >= round;
    return `<section class="feature">
        <h2>${esc(unit)}: ${c.arrived ? "arrived" : "not here yet"}</h2>
        ${c.arrived ? "" : status(open ? `${rule.name} can bring them on in your movement phase.` : `They can arrive from battle round ${round}.`)}
        ${open || c.arrived ? `<button class="small${c.arrived ? " active" : ""}" data-action="arrived" aria-pressed="${c.arrived}">Arrived</button>` : ""}
        ${c.arrived ? "" : `<div class="stack explain">${plain(rule)}</div>`}
      </section>`;
  }

  // c.skeletons is the 2 units of Deathrattle Skeletons: { size, slain, last,
  // again }. `size` is what the unit started with, `last` says what the last
  // Skeleton Legion did, and `again` that it is already a replacement.
  const freshSkeletons = (S) => [0, 1].map(() => ({ size: S.skeletons.size, slain: 0, last: "", again: false }));

  // The bonus to legion rolls that is still there to use.
  const shardReady = (S, c) => S.skeletons.roll === "legion" && c.enhancement === "e-shard" && !c.opb.used["e-shard"] &&
    !T.silenced(T.held(S.enhancements).find((x) => x.id === "e-shard"), c);
  const endlessReady = (c) => c.regiment === "sh-endless" && !c.opb.used["sh-endless"];

  function skeletonPanel(S, c) {
    if (c.deploy) return "";
    const K = S.skeletons;
    return `<section class="panel">
        <h2>Deathrattle Skeletons</h2>
        <p class="hint">Count the slain models of each unit, then roll for ${esc(K.rule.name)}.</p>
        <div class="units">${c.skeletons.map((u, i) => {
          const name = `Deathrattle Skeletons ${i + 1}`;
          if (S.late.skeleton === i && !c.arrived) return row(name, "Not on the battlefield yet", "");
          const left = u.size - u.slain;
          const tags = [left ? `${left} of ${u.size} models` : "Destroyed", u.again ? "Replacement" : "", u.last].filter(Boolean).join(" · ");
          return row(name, tags,
            button("slain", i, "−1", `1 model of ${name} slain`, { value: 1, off: !left }) +
            button("slain", i, "+1", `1 model of ${name} back`, { value: -1, off: !u.slain }) +
            (left ? button("legion", i, K.roll === "d3" ? "Return D3" : "Roll", `${K.rule.name} for ${name}`, { value: 0, off: !u.slain }) : "") +
            (left && u.slain && shardReady(S, c) ? button("legion", i, "Roll with Shard", `${K.rule.name} for ${name} with the Grave-sand Shard`, { value: 1 }) : "") +
            (!left && !u.again && endlessReady(c) ? button("replace", i, "Return D6", `Endless Legions for ${name}`) : ""),
            left ? "" : "dead");
        }).join("")}</div>
        <div class="stack explain">${plain(K.rule)}</div>
      </section>`;
  }

  const spearheadActions = (S) => ({
    arrived(c) {
      c.arrived = !c.arrived;
    },
    slain(c, el) {
      const u = c.skeletons[Number(el.dataset.id)];
      u.slain = clamp(u.slain + Number(el.dataset.value), 0, u.size);
      u.last = "";
    },
    legion(c, el) {
      const u = c.skeletons[Number(el.dataset.id)];
      const bonus = Number(el.dataset.value) && shardReady(S, c) ? 1 : 0;
      const dice = S.skeletons.roll === "d3" ? [] : Array.from({ length: u.slain }, T.d6);
      const back = Math.min(u.slain, S.skeletons.roll === "d3" ? d3() : dice.filter((n) => n + bonus >= 6).length);
      u.slain -= back;
      u.last = `${dice.length ? `Rolled ${dice.join(", ")}${bonus ? " (+1 each)" : ""}: ` : ""}${back} returned`;
      if (bonus) c.opb.used["e-shard"] = labelNow(c);
    },
    replace(c, el) {
      if (!endlessReady(c)) return;
      const size = T.d6();
      c.skeletons[Number(el.dataset.id)] = { size, slain: 0, last: "", again: true };
      c.opb.used["sh-endless"] = labelNow(c);
    }
  });

  // ---------- Spearhead ----------

  function spearheadMode(id, slot) {
    const S = DATA.spearheads[id];
    const REG = T.byId(S.regiment);
    const ENH = T.byId(T.held(S.enhancements)); // held by your general
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const once = (c) => picked(c).filter((x) => x.kind === "battle");
    const perTurn = (c) => S.traits.concat(picked(c)).filter((x) => x.kind === "turn");
    const passives = S.traits.filter((x) => x.kind === "passive");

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
      fresh: (prev) => ({
        deploy: true,
        turn: 1,
        perTurn: {},
        regiment: (prev && prev.regiment) || "",
        enhancement: (prev && prev.enhancement) || "",
        arrived: false,
        skeletons: freshSkeletons(S),
        opb: T.freshOnce(prev)
      }),
      turnLabel: (c) => labelNow(c),
      render(c) {
        const items = once(c);
        if (c.deploy) {
          return T.deployPanel(items, c, mode, `Pick your regiment ability and enhancement below. Don't set up ${S.late.skeleton ? "1 of your Deathrattle Skeletons units" : `your ${S.late.unit}`}: they arrive later.`) + choose(c);
        }
        return `${latePanel(S, c)}
          <section class="panel turn">
            ${turnHead(c, SPEARHEAD_TURNS)}
            ${T.onceReminder(items, c, mode)}
            ${passives.length ? `<div class="stack explain">${passives.map((x) => plain(x)).join("")}</div>` : ""}
            ${T.perTurnList(perTurn(c), c)}
            ${turnNav(c.turn, SPEARHEAD_TURNS)}
          </section>
          ${skeletonPanel(S, c)}${T.oncePanel(items, c, mode)}${choose(c)}`;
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
      }, spearheadActions(S))
    };
    return mode;
  }

  T.start({
    faction: "Soulblight Gravelords",
    key: "soulblight-tracker-v1",
    undoKey: "soulblight-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Soulblight Gravelords ones, so Deathly Invocation, The Unquiet Dead, The Hunger, and the battletome's formations, enhancements and lores don't apply.",
    freshArmy: (army, prev) => WIDGETS[army.widget].fresh(army, prev),
    // An old save can list units that are no longer in DATA.
    upgradeArmy: (army, c) => {
      c.units = c.units.filter((u) => UNITS[u.name]);
    },
    armyPanel: (army, c) => WIDGETS[army.widget].panel(army, c),
    armyActions,
    modes: [battletome, spearheadMode("bloodcrave", "bh"), spearheadMode("tombhost", "th")]
  });
})();
