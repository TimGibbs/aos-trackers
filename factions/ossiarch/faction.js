// Ossiarch Bonereapers: relentless discipline points and the HEROES they come
// from (battletome and The Lance of Ossia), the Bone-tithe Nexus (battletome
// and The Null Myriad), Ossiarch command points and bone-tithe points
// (Tithe-Reaper Echelon) and discipline rolls (Mortisan Elite).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const MAX_POINTS = 99;
  const MAX_GAIN = 12; // choices in the dropdown for points gained from a roll
  const OPTIONS = T.byId(T.held(DATA.options.flatMap((g) => g.items)));

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const srcOf = (x) => `${x.source} · ${x.timing}`;
  const plain = (x, opts) => card(x, Object.assign({ src: x.timing }, opts));
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const range = (n) => Array.from({ length: n }, (_, i) => i + 1);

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

  // Modes have `deploy`. Armies of Renown are on turn 0 during deployment.
  const started = (c) => ("deploy" in c ? !c.deploy : c.turn > 0);

  // How often each ability was used, by turn: c.uses is { turn: { id: n } }.
  const usesOf = (c, id) => (c.uses[c.turn] || {})[id] || 0;
  function addUse(c, id) {
    const now = (c.uses[c.turn] = c.uses[c.turn] || {});
    now[id] = (now[id] || 0) + 1;
  }
  const usedNote = (c, id) => (usesOf(c, id) ? `<small>Used ×${usesOf(c, id)} this turn</small>` : "");

  // ---------- Relentless discipline ----------

  // c.heroes lists the player's HEROES: { n, name, hurt, dead }.
  // c.rounds has what happened in each battle round, so going back a turn
  // brings its points back: { round: { from, gain, points, free } }. `from` is
  // the n of the HERO picked for Immortal Elite and `gain` what it gave. `free`
  // says Utterly Unquestioning has been used.
  const NO_ROUND = { from: 0, gain: 0, points: 0, free: false };
  const roundNow = (c) => c.rounds[T.roundOf(c.turn)] || NO_ROUND;
  const openRound = (c) => (c.rounds[T.roundOf(c.turn)] = c.rounds[T.roundOf(c.turn)] || Object.assign({}, NO_ROUND));
  function addPoints(c, n) {
    const r = openRound(c);
    r.points = clamp(r.points + n, 0, MAX_POINTS);
  }

  const freshHero = (n, name) => ({ n, name, hurt: false, dead: false });
  const freshDiscipline = (prev, start) => ({
    heroes: ((prev && prev.heroes) || start || []).map((h) => freshHero(h.n, h.name)),
    rounds: {},
    uses: {}
  });

  // What differs between the battletome and The Lance of Ossia.
  const BATTLETOME = { elite: DATA.elite, list: DATA.heroes, spends: DATA.discipline, hint: DATA.disciplineHint };
  const LANCE = DATA.armies.find((a) => a.id === "lance");
  const LANCE_RULES = { elite: LANCE.elite, list: LANCE.heroes, spends: LANCE.abilities.filter((x) => x.spend), hint: LANCE.disciplineHint };
  // A new Lance of Ossia battle starts with Zandtos, who must be included.
  const LANCE_START = [freshHero(1, LANCE.heroes[0].name)];

  const HEROES = Object.fromEntries(DATA.heroes.concat(LANCE.heroes).map((h) => [h.name, h]));
  const valueOf = (h) => (h.hurt && HEROES[h.name].hurt ? HEROES[h.name].hurt.value : HEROES[h.name].value);
  const heroBy = (c, n) => c.heroes.find((h) => h.n === Number(n));
  function heroName(c, h) {
    const same = c.heroes.filter((x) => x.name === h.name);
    return h.name + (same.length > 1 ? ` ${same.indexOf(h) + 1}` : "");
  }

  // Manufactured Mind, used this battle round, lets the player pick a dead HERO.
  const mindOn = (c) => !!c.opb.enabled.mind && (c.opb.used.mind || "").startsWith(`R${T.roundOf(c.turn)} `);
  const canPick = (c, h) => !h.dead || mindOn(c);
  const freeLeft = (c) => !!c.opb.enabled["soa-unquestioning"] && !T.silenced(OPTIONS["soa-unquestioning"], c) && !roundNow(c).free;

  // The rules in play that spend or gain points, by id.
  const heroRules = (c) => [...new Set(c.heroes.filter((h) => !h.dead).flatMap((h) => HEROES[h.name].rules || []))];
  const findRule = (c, id) => DATA.discipline.concat(LANCE_RULES.spends, heroRules(c)).find((x) => x.id === id);
  const usedUp = (c, x) => !!x.once && usesOf(c, x.id) > 0;

  // Buttons under a rule that spends or gains points.
  function pointButtons(x, c, canFree) {
    const { points } = roundNow(c);
    const off = usedUp(c, x);
    const button = (value, label, disabled) =>
      `<button class="small" data-action="points-use" data-id="${esc(x.id)}" data-value="${value}" aria-label="${esc(`${x.name}: ${label}`)}"${disabled ? " disabled" : ""}>${esc(label)}</button>`;
    const form = (verb, max) => (max < 1 || off ? "" : `<form class="inline" data-action="points-form" data-id="${esc(x.id)}">
        <select name="points" aria-label="${esc(`${x.name}: points to ${verb.toLowerCase()}`)}">${range(max).map((n) => `<option>${n}</option>`).join("")}</select>
        <button type="submit" class="small">${verb}</button>
      </form>`);
    let html = "";
    if (x.spend === "any") html = form("Spend", points) || "<small>No points to spend.</small>";
    else if (x.gain === "any") html = form("Gain", MAX_GAIN);
    else if (x.gain) html = button("gain", `Gain ${x.gain}`, off);
    else {
      html = button("spend", `Spend ${x.spend || 1}`, off || points < (x.spend || 1));
      if (x.free) html += button("zero", x.free, off);
      if (canFree && freeLeft(c)) html += button("free", "Free: Utterly Unquestioning", off);
    }
    return `<div class="spend">${html}${usedNote(c, x.id)}</div>`;
  }

  function pointsPanel(rules, c) {
    if (!started(c)) return "";
    const now = roundNow(c);
    const round = T.roundOf(c.turn);
    const from = now.from && heroBy(c, now.from);
    const choices = c.heroes.filter((h) => canPick(c, h));
    const pick = now.from
      ? `<p class="hint status">${esc(rules.elite.name)}: ${from ? `${esc(heroName(c, from))}, ` : ""}${plural(now.gain, "point")}. <button class="link" data-action="elite-clear">Change</button></p>`
      : choices.length
        ? `<p class="hint status">Pick a HERO for ${esc(rules.elite.name)}.</p>
          <div class="picks">${choices.map((h) => `<button class="small" data-action="elite" data-id="${h.n}">${esc(heroName(c, h))} <b>+${valueOf(h)}</b></button>`).join("")}</div>`
        : `<p class="hint status">${c.heroes.length ? `None of your HEROES are alive, so ${esc(rules.elite.name)} gives no points.` : "Add your HEROES below to gain points from them."}</p>`;
    const extra = heroRules(c);
    return `<section class="feature">
        <h2>Relentless discipline <small>battle round ${round}</small></h2>
        <div class="points">
          <button data-action="points" data-value="-1" ${now.points > 0 ? "" : "disabled"} aria-label="Remove one point">−1</button>
          <b aria-live="polite">${now.points}</b>
          <button data-action="points" data-value="1" ${now.points < MAX_POINTS ? "" : "disabled"} aria-label="Add one point">+1</button>
          <small>${now.points === 1 ? "point" : "points"} left</small>
        </div>
        ${pick}
        <p class="hint">${esc(rules.hint)}</p>
        <div class="stack">${rules.spends.map((x) => plain(x, { extra: pointButtons(x, c, rules === BATTLETOME) })).join("")}</div>
        ${extra.length ? `<h3>From your HEROES</h3><div class="stack">${extra.map((x) => plain(x, { extra: pointButtons(x, c, false) })).join("")}</div>` : ""}
        <div class="stack explain">${plain(rules.elite)}</div>
      </section>`;
  }

  function heroesPanel(rules, c) {
    const live = started(c);
    const row = (h) => {
      const name = heroName(c, h);
      const { hurt } = HEROES[h.name];
      const picked = live && roundNow(c).from === h.n;
      const button = (action, label, aria, on) =>
        `<button class="small${on ? " active" : ""}" data-action="${action}" data-id="${h.n}" aria-label="${esc(aria)}"${on === undefined ? "" : ` aria-pressed="${on}"`}>${esc(label)}</button>`;
      const buttons = live
        ? (hurt && !h.dead ? button("hero-hurt", `${hurt.at}+ damage`, `${name} has ${hurt.at} or more damage points`, h.hurt) : "") +
          button("hero-dead", "Dead", `${name} is dead`, h.dead)
        : button("hero-remove", "Remove", `Remove ${name}`);
      return `<div class="unit${picked ? " source" : ""}${h.dead ? " dead" : ""}"><strong>${esc(name)} <small>Relentless Discipline (${valueOf(h)})${picked ? " · picked this battle round" : ""}</small></strong>${buttons}</div>`;
    };
    return `<section class="panel">
        <h2>Your HEROES</h2>
        ${live && c.heroes.length ? "" : `<p class="hint status">Add your HEROES. The list is kept for your next battle.</p>`}
        ${c.heroes.length ? `<div class="units">${c.heroes.map(row).join("")}</div>` : ""}
        <form class="inline" data-action="hero-add">
          <select name="hero" aria-label="HERO to add">${rules.list.map((h) => `<option value="${esc(h.name)}">${esc(h.name)} (${h.value})</option>`).join("")}</select>
          <button type="submit" class="small">Add HERO</button>
        </form>
      </section>`;
  }

  const disciplineActions = {
    "hero-add"(c, el) {
      const name = el.elements.hero.value;
      if (HEROES[name]) c.heroes.push(freshHero(Math.max(0, ...c.heroes.map((h) => h.n)) + 1, name));
    },
    "hero-remove"(c, el) {
      c.heroes = c.heroes.filter((h) => h !== heroBy(c, el.dataset.id));
    },
    "hero-hurt"(c, el) {
      const h = heroBy(c, el.dataset.id);
      h.hurt = !h.hurt;
    },
    "hero-dead"(c, el) {
      const h = heroBy(c, el.dataset.id);
      h.dead = !h.dead;
    },
    elite(c, el) {
      const h = heroBy(c, el.dataset.id);
      const r = openRound(c);
      if (r.from || !canPick(c, h)) return;
      r.from = h.n;
      r.gain = valueOf(h);
      addPoints(c, r.gain);
    },
    "elite-clear"(c) {
      const r = openRound(c);
      addPoints(c, -r.gain);
      r.from = 0;
      r.gain = 0;
    },
    points(c, el) {
      addPoints(c, Number(el.dataset.value));
    },
    "points-use"(c, el) {
      const x = findRule(c, el.dataset.id);
      const how = el.dataset.value;
      if (!x || usedUp(c, x)) return;
      if (how === "gain") addPoints(c, x.gain);
      else if (how === "free") openRound(c).free = true;
      else if (how === "spend") addPoints(c, -(x.spend || 1));
      addUse(c, x.id);
    },
    "points-form"(c, el) {
      const x = findRule(c, el.dataset.id);
      if (!x || usedUp(c, x)) return;
      const n = Number(el.elements.points.value);
      addPoints(c, x.gain ? n : -n);
      addUse(c, x.id);
    }
  };

  // ---------- Bone-tithe Nexus ----------

  // c.nexus says if it is on the battlefield.
  function nexusPanel(c) {
    const { ranges } = DATA.nexus;
    const round = started(c) ? T.roundOf(c.turn) : 1;
    const next = ranges[round];
    return `<section class="panel">
        <h2>Bone-tithe Nexus${c.nexus ? `: ${ranges[round - 1]}" <small>in battle round ${round}</small>` : " <small>not on the battlefield</small>"}</h2>
        ${c.nexus ? `<p class="hint status">Enemy units can't be set up within ${ranges[round - 1]}" of it.${next ? ` Next battle round: ${next}".` : ""}</p>` : ""}
        <button class="small" data-action="nexus" aria-pressed="${c.nexus}">${c.nexus ? "Take it off the battlefield" : "Put it on the battlefield"}</button>
        <div class="stack explain">${plain(DATA.nexus)}</div>
      </section>`;
  }
  const nexusActions = {
    nexus(c) {
      c.nexus = !c.nexus;
    }
  };

  // ---------- Battletome ----------

  // Hekatos Drillmasters: c.choice is the effect picked, { id, value, turn }.
  // "Until the start of your next turn" ends in the next battle round, which
  // could be in either turn of it.
  function choicePanel(c) {
    const f = T.formationOf(DATA.formations, c);
    if (!f || !f.choices) return "";
    const x = c.choice;
    const on = x && x.id === f.id && x.turn <= c.turn && c.turn <= T.roundOf(x.turn) * 2 + 1 ? x.value : -1;
    return `<h3>${esc(f.ability.name)}</h3>
        <div class="segs wrap">${f.choices.map((name, i) => seg("choice", i, esc(name), i === on)).join("")}</div>
        ${on >= 0 ? '<p class="hint status">Lasts until your next turn starts.</p>' : ""}`;
  }

  const onceItems = (c) => T.pickedRules(DATA.options, "battle", c);
  const perTurnItems = (c) => T.formationTurn(DATA.formations, c).concat(T.pickedRules(DATA.options, "turn", c));
  const armyPanel = (c) => fold("army", "Your army", !!c.deploy, T.armyPicks(DATA, c));

  const battletome = {
    id: "battletome",
    slot: "bt",
    picks: DATA, // battle formations and options, for the season dropdown
    name: "Battletome",
    fresh: (prev) => Object.assign({
      deploy: true,
      turn: 1,
      perTurn: {},
      nexus: true,
      choice: null,
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }, freshDiscipline(prev)),
    // An old save can list HEROES that are no longer in DATA.
    upgrade(c) {
      c.heroes = c.heroes.filter((h) => HEROES[h.name]);
    },
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Add your HEROES and set up your Bone-tithe Nexus, then pick your battle formation and enhancements below.") +
          heroesPanel(BATTLETOME, c) + nexusPanel(c) + armyPanel(c) + T.loresPanel(DATA.lores);
      }
      return `<section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${T.onceReminder(once, c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${choicePanel(c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${pointsPanel(BATTLETOME, c)}${heroesPanel(BATTLETOME, c)}${nexusPanel(c)}${T.oncePanel(once, c, battletome)}${armyPanel(c)}${T.loresPanel(DATA.lores)}`;
    },
    actions: Object.assign({
      turn: stepTurn(T.TURNS),
      choice(c, el) {
        const f = T.formationOf(DATA.formations, c);
        c.choice = { id: f.id, value: Number(el.dataset.value), turn: c.turn };
        c.perTurn[f.ability.id] = true;
      }
    }, disciplineActions, nexusActions)
  };

  // ---------- Spearhead widgets ----------

  // Tithe-Reaper Echelon: c.spent is the Ossiarch command points spent, by
  // battle round. c.tithe is the Harvester's bone-tithe points, and c.repair
  // the last Repair Construct dice, { turn, dice }.
  const commandsLeft = (S, c) => S.commandPoints - (c.spent[T.roundOf(c.turn)] || 0);
  function spendCommand(S, c, n) {
    const round = T.roundOf(c.turn);
    c.spent[round] = clamp((c.spent[round] || 0) + n, 0, S.commandPoints);
  }

  // Each has { fresh, panel(S, c), perTurn(S, c), actions(S) }.
  const SPEARHEAD_WIDGETS = {
    commands: {
      fresh: () => ({ spent: {}, uses: {}, tithe: 0, repair: null }),
      panel(S, c) {
        if (c.deploy) return "";
        const left = commandsLeft(S, c);
        const roll = c.repair && c.repair.turn === c.turn ? c.repair.dice : null;
        const back = roll ? roll.filter((n) => n >= 4).length : 0;
        return `<section class="feature">
            <h2>Ossiarch command points: ${left} <small>of ${S.commandPoints} this battle round</small></h2>
            <p class="hint">${esc(S.commandHint)}</p>
            <div class="stack">${S.commands.map((x) => card(x, {
              src: srcOf(x),
              extra: `<div class="spend"><button class="small" data-action="command" data-id="${esc(x.id)}" aria-label="${esc(x.name)}: spend 1"${left > 0 ? "" : " disabled"}>Spend 1</button>${usedNote(c, x.id)}</div>`
            })).join("")}</div>
            ${c.regiment ? '<p class="hint status">Your regiment ability costs a point too. Marking it used spends one.</p>' : ""}
          </section>
          <section class="panel">
            <h2>Bone-tithe points <small>on the Gothizzar Harvester</small></h2>
            <div class="points">
              <button data-action="tithe" data-value="-1" ${c.tithe > 0 ? "" : "disabled"} aria-label="Remove one bone-tithe point">−1</button>
              <b aria-live="polite">${c.tithe}</b>
              <button data-action="tithe" data-value="1" ${c.tithe < S.maxTithe ? "" : "disabled"} aria-label="Add one bone-tithe point">+1</button>
              <small>of ${S.maxTithe}</small>
            </div>
            <button class="small" data-action="repair" ${c.tithe ? "" : "disabled"}>Repair Construct: roll ${c.tithe || ""} dice</button>
            ${roll ? `<div class="rolled">${roll.map((n) => `<i${n >= 4 ? ' class="hit"' : ""}>${n}</i>`).join("")}</div>
            <p class="hint status" aria-live="polite">${back ? `Return up to ${plural(back, "slain model")} to the Mortek Guard unit.` : "No models return."}</p>` : ""}
            <div class="stack explain">${plain(S.harvest)}${plain(S.repair)}</div>
          </section>`;
      },
      actions: (S) => ({
        command(c, el) {
          if (commandsLeft(S, c) < 1) return;
          spendCommand(S, c, 1);
          addUse(c, el.dataset.id);
        },
        // The regiment abilities, the only ones in the once-per-battle list,
        // are OSSIARCH COMMANDS.
        "once-toggle"(c, el) {
          const { id } = el.dataset;
          if (c.opb.used[id]) {
            if (c.opb.used[id].startsWith(`R${T.roundOf(c.turn)} `)) spendCommand(S, c, -1);
            delete c.opb.used[id];
          } else {
            spendCommand(S, c, 1);
            c.opb.used[id] = T.turnLabel(c.turn);
          }
        },
        tithe(c, el) {
          c.tithe = clamp(c.tithe + Number(el.dataset.value), 0, S.maxTithe);
        },
        repair(c) {
          if (!c.tithe) return;
          c.repair = { turn: c.turn, dice: range(c.tithe).map(T.d6) };
          c.tithe = 0;
        }
      })
    },
    // Mortisan Elite: what a discipline roll needs. The uses are in the
    // once-per-turn list, one for each phase.
    rolls: {
      fresh: () => ({}),
      panel(S, c) {
        const bonus = (S.regiment.find((x) => x.id === c.regiment) || {}).rollBonus || 0;
        const need = S.target - bonus;
        return `<section class="feature">
            <h2>Discipline rolls: ${need - 1}+ <small>or ${need}+ without your general</small></h2>
            <p class="hint status">${need - 1}+ for a unit wholly within 12" of your general, and always for your Morghast Archai. ${need}+ for the rest.</p>
            <div class="stack explain">${plain(S.rule)}</div>
          </section>`;
      },
      perTurn: (S) => S.rolls,
      actions: () => ({})
    }
  };
  const NO_WIDGET = { fresh: () => ({}), panel: () => "", actions: () => ({}) };

  // The unit that arrives later. c.arrived says if it has.
  function reservePanel(S, c) {
    if (!S.reserve) return "";
    const { unit, from, rule } = S.reserve;
    const ready = !c.deploy && T.roundOf(c.turn) >= from;
    const status = c.arrived ? "It has arrived." : ready ? "It can arrive in your movement phase." : `It can arrive from battle round ${from}.`;
    return `<section class="panel">
        <h2>${c.arrived ? "Arrived" : "Not set up yet"}: ${esc(unit)}</h2>
        <p class="hint status">${status}</p>
        ${ready || c.arrived ? `<button class="small seg${c.arrived ? " active" : ""}" data-action="arrived" aria-pressed="${c.arrived}">Arrived</button>` : ""}
        ${c.arrived ? "" : `<div class="stack explain">${plain(rule)}</div>`}
      </section>`;
  }

  // ---------- Spearhead ----------

  function spearheadMode(id, slot) {
    const S = DATA.spearheads[id];
    const W = SPEARHEAD_WIDGETS[S.widget] || NO_WIDGET;
    const REG = T.byId(S.regiment);
    const ENH = T.byId(T.held(S.enhancements)); // held by your general
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const once = (c) => picked(c).filter((x) => x.kind === "battle");
    const perTurn = (c) => (W.perTurn ? W.perTurn(S, c) : []).concat(S.traits.concat(picked(c)).filter((x) => x.kind === "turn"));
    const passives = S.traits.filter((x) => x.kind === "passive");

    const choose = (c) => fold("army", "Your Spearhead", !!c.deploy,
      `<h3>Regiment ability</h3>
      <div class="segs wrap">${S.regiment.map((x) => seg("regiment", x.id, esc(x.name), c.regiment === x.id)).join("")}</div>
      <h3>Enhancement for your general</h3>
      <div class="segs wrap">${S.enhancements.map((x) => seg("enhancement", x.id, esc(x.name), c.enhancement === x.id)).join("")}</div>
      <div class="options picked">${picked(c).map((x) => T.heldCard(x, c, { src: srcOf(x) })).join("")}</div>
      ${passives.length ? `<div class="stack explain">${passives.map((x) => card(x, { src: srcOf(x) })).join("")}</div>` : ""}`);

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
        arrived: false,
        regiment: (prev && prev.regiment) || "",
        enhancement: (prev && prev.enhancement) || "",
        opb: T.freshOnce(prev)
      }, W.fresh()),
      turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
      render(c) {
        const items = once(c);
        if (c.deploy) {
          return T.deployPanel(items, c, mode, "Pick your regiment ability and enhancement below.") + W.panel(S, c) + choose(c) + reservePanel(S, c);
        }
        return `<section class="panel turn">
            ${turnHead(c, SPEARHEAD_TURNS)}
            ${T.onceReminder(items, c, mode)}
            ${T.perTurnList(perTurn(c), c)}
            ${turnNav(c.turn, SPEARHEAD_TURNS)}
          </section>
          ${W.panel(S, c)}${reservePanel(S, c)}${T.oncePanel(items, c, mode)}${choose(c)}`;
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
        arrived(c) {
          c.arrived = !c.arrived;
        },
        turn: stepTurn(SPEARHEAD_TURNS)
      }, W.actions(S))
    };
    return mode;
  }

  // ---------- Armies of Renown ----------

  const WIDGETS = {
    discipline: {
      fresh: (prev) => freshDiscipline(prev, LANCE_START),
      panel: (c) => pointsPanel(LANCE_RULES, c) + heroesPanel(LANCE_RULES, c)
    },
    nexus: { fresh: () => ({ nexus: true }), panel: nexusPanel }
  };

  T.start({
    faction: "Ossiarch Bonereapers",
    key: "ossiarch-tracker-v1",
    undoKey: "ossiarch-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Ossiarch Bonereapers ones, so Immortal Elite and the battletome's RELENTLESS DISCIPLINE abilities, formations, enhancements and lores don't apply.",
    freshArmy: (army, prev) => (army.widget ? WIDGETS[army.widget].fresh(prev) : {}),
    armyPanel: (army, c) => (army.widget ? WIDGETS[army.widget].panel(c) : ""),
    armyActions: Object.assign({
      // Ticking an ability with `gain` adds its points, and unticking it takes
      // them back.
      "turn-toggle"(c, el) {
        const { id } = el.dataset;
        c.perTurn[id] = !c.perTurn[id];
        const x = LANCE.abilities.find((a) => a.id === id);
        if (x && x.gain && c.rounds) addPoints(c, c.perTurn[id] ? x.gain : -x.gain);
      }
    }, disciplineActions, nexusActions),
    modes: [battletome, spearheadMode("vanguard", "kv"), spearheadMode("echelon", "tr"), spearheadMode("mortisan", "me")]
  });
})();
