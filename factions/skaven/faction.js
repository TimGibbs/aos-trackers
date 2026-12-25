// Skaven: Gnawholes, units in the tunnels below and destroyed units to bring
// back (battletome), WARPSHATTER THROES (The Great-Grand Gnawhorde), mutated
// and rampaging beasts (Thanquol's Mutated Menagerie), the unit in the tunnels
// (Gnawfeast Clawpack) and Bomb Rats (Crixxit's Kill-Pack).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const TR = DATA.traits;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const MAX_ROLLS = 3; // targets of a formation's dice table
  // Units still in reserve at the start of this battle round are destroyed
  // (core rules 24.1).
  const RESERVES_LOST = 4;
  const UNITS = Object.fromEntries(DATA.units.map((u) => [u.name, u]));
  const BEASTS = Object.fromEntries(DATA.beasts.map((u) => [u.name, u]));

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const srcOf = (x) => `${x.source} · ${x.timing}`;
  const plain = (x, opts) => card(x, Object.assign({ src: x.timing }, opts));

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

  // Lists of units, { n, name, ... }: the battletome's and the Menagerie's.
  const unitBy = (c, n) => c.units.find((x) => x.n === Number(n));
  const nextN = (c) => Math.max(0, ...c.units.map((u) => u.n)) + 1;
  function unitName(c, u) {
    const same = c.units.filter((x) => x.name === u.name);
    return u.name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }
  const unitRow = (name, tags, buttons, cls) =>
    `<div class="unit${cls || ""}"><strong>${esc(name)}${tags ? ` <small>${esc(tags)}</small>` : ""}</strong>${buttons}</div>`;
  const unitButton = (u, action, label, aria, on, extra) =>
    `<button class="small${on ? " active" : ""}" data-action="${action}" data-id="${u.n}" aria-label="${esc(aria)}"${extra || ""}>${esc(label)}</button>`;
  const unitForm = (names) => `<form class="inline" data-action="unit-add">
      <select name="unit" aria-label="Unit to add">${names.map((x) => `<option>${esc(x)}</option>`).join("")}</select>
      <button type="submit" class="small">Add unit</button>
    </form>`;

  // ---------- Battletome: Gnawholes ----------

  // c.holes is how many Gnawholes are on the battlefield, and c.rift the
  // battle round Splinters of the Vermindoom was last used in.
  function gnawholePanel(c) {
    const max = DATA.maxGnawholes;
    const round = T.roundOf(c.turn);
    const used = c.rift === round;
    const splinters = c.deploy ? "" : `<button class="${used || c.holes >= max ? "small" : "primary"} rift" data-action="splinters" ${used || c.holes >= max ? "disabled" : ""}>${used ? `Opened one in battle round ${round}` : "Open a Gnawhole: Splinters"}</button>`;
    const hint = c.deploy ? "If you didn't bring a Gnawhole, set this to 0."
      : c.holes >= max ? "You have the most you can have."
      : used ? "" : "At the start of each battle round, you can set up another.";
    return `<section class="feature">
        <h2>Gnawholes: ${c.holes} <small>of ${max}</small></h2>
        <div class="holes" aria-hidden="true">${Array.from({ length: max }, (_, i) => `<i${i < c.holes ? ' class="on"' : ""}></i>`).join("")}</div>
        ${counter("holes", c.holes, max, "Gnawhole")}
        ${splinters}
        ${hint ? `<p class="hint status">${hint}</p>` : ""}
        ${!c.deploy && c.holes < 2 ? `<p class="hint status">You need ${c.holes ? "another" : "2"} for Tunnels Through Reality.</p>` : ""}
        <div class="stack explain">${plain(TR.splinters)}${plain(DATA.gnawhole.tunnels)}${plain(DATA.gnawhole.volatile)}
          <p class="hint">A Scourge of Aqshy Grey Seer on Screaming Bell that casts Pealing Portal counts as a Gnawhole for some abilities until your next turn. Don't count it here.</p></div>
      </section>`;
  }

  // ---------- Battletome: the swarm ----------

  // c.units lists the player's units: { n, name, double, below, dead, again }.
  // `double` means reinforced, `below` in the tunnels below, and `again` that
  // it is already a replacement, so it can't be replaced.
  const freshUnit = (n, name, double) => ({ n, name, double: !!double, below: false, dead: false, again: false });

  const fullSize = (u) => ((UNITS[u.name] || {}).size || 0) * (u.double ? 2 : 1);
  const halfSize = (u) => Math.ceil(fullSize(u) / 2);
  const canReturn = (u) => u.dead && !u.again && fullSize(u) > 0;

  function swarmPanel(c) {
    const below = c.units.filter((u) => u.below && !u.dead);
    const round = T.roundOf(c.turn);
    const lost = !c.deploy && round >= RESERVES_LOST && below.length > 0;
    const usedEndless = !!c.perTurn[DATA.endless.id];
    const back = c.units.filter(canReturn);
    const row = (u) => {
      const name = unitName(c, u);
      const size = fullSize(u);
      const models = u.again ? halfSize(u) : size;
      const tags = [
        u.below && !u.dead ? "In the tunnels below" : "",
        u.again ? "Replacement" : "",
        models > 1 ? `${models} models` : ""
      ].filter(Boolean).join(" · ");
      const buttons = c.deploy
        ? unitButton(u, "unit-below", "Tunnels", `${name} is in the tunnels below`, u.below) +
          (size && !UNITS[u.name].single ? unitButton(u, "unit-double", "×2", `${name} is reinforced`, u.double) : "") +
          unitButton(u, "unit-remove", "Remove", `Remove ${name}`)
        : (u.below && !u.dead ? unitButton(u, "unit-arrive", "Arrived", `${name} arrived from the tunnels`) : "") +
          (canReturn(u) ? unitButton(u, "unit-return", `Return ${halfSize(u)}`, `Bring back ${name} with ${halfSize(u)} models`, false, usedEndless ? " disabled" : "") : "") +
          unitButton(u, "unit-dead", "Dead", `${name} is dead`, u.dead);
      return unitRow(name, tags, buttons, `${u.below && !u.dead ? " below" : ""}${u.dead ? " dead" : ""}`);
    };
    const hint = c.deploy ? "Add your units, and tap Tunnels for the ones that start in the tunnels below. ×2 means reinforced. The list is kept for your next battle."
      : !c.units.length ? "Add units to track who is in the tunnels and who can come back." : "";
    return `<section class="panel">
        <h2>The swarm${below.length ? ` <small>${below.length} in the tunnels below</small>` : ""}</h2>
        ${hint ? `<p class="hint status">${hint}</p>` : ""}
        ${lost ? `<p class="warn">Units still in the tunnels at the start of battle round ${RESERVES_LOST} are destroyed. Mark them Dead.</p>` : ""}
        ${!c.deploy && round === RESERVES_LOST - 1 && below.length ? `<p class="warn">Last battle round to bring units out of the tunnels. Any still there when battle round ${RESERVES_LOST} starts are destroyed.</p>` : ""}
        ${!c.deploy && back.length ? `<p class="hint status">${usedEndless ? "The Endless Vermintide is used this turn." : "The Endless Vermintide can return a destroyed unit at the end of your turn, for 1 command point."}</p>` : ""}
        ${c.units.length ? `<div class="units">${c.units.map(row).join("")}</div>` : ""}
        ${unitForm(DATA.units.map((x) => x.name))}
        <div class="stack explain">${plain(TR.lurking)}${plain(TR.ambush)}${plain(DATA.endless)}${plain(TR.quick)}
          <p class="hint">A replacement can't itself be replaced.</p></div>
      </section>`;
  }

  const swarmActions = {
    holes(c, el) {
      c.holes = clamp(c.holes + Number(el.dataset.value), 0, DATA.maxGnawholes);
    },
    splinters(c) {
      const round = T.roundOf(c.turn);
      if (c.rift === round || c.holes >= DATA.maxGnawholes) return;
      c.holes += 1;
      c.rift = round;
    },
    "unit-add"(c, el) {
      const name = el.elements.unit.value;
      if (UNITS[name]) c.units.push(freshUnit(nextN(c), name));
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
    "unit-return"(c, el) {
      const u = unitBy(c, el.dataset.id);
      if (!canReturn(u) || c.perTurn[DATA.endless.id]) return;
      Object.assign(u, { dead: false, below: false, again: true });
      c.perTurn[DATA.endless.id] = true;
    }
  };

  // ---------- Battletome: formation dice and marked targets ----------

  // c.rolls holds the last dice for the formation's table: { id, turn, dice }.
  const rowFor = (table, n) => table.rows.find((x) => n >= x.from);

  function tablePanel(c) {
    const f = T.formationOf(DATA.formations, c);
    if (!f || !f.table) return "";
    const r = c.rolls;
    // "Until the start of your next turn" ends in the next battle round, which
    // could be in either turn of it.
    const last = r && (f.table.long ? T.roundOf(r.turn) * 2 + 1 : r.turn);
    const on = r && r.id === f.id && r.turn <= c.turn && c.turn <= last;
    return `<div class="table-roll"><h3>${esc(f.ability.name)}: roll for</h3>
        <div class="segs">${Array.from({ length: MAX_ROLLS }, (_, i) => seg("table-roll", i + 1, `${i + 1} unit${i ? "s" : ""}`, false)).join("")}</div>
        ${on ? `<ul class="rolls" aria-live="polite">${r.dice.map((n) => {
          const x = rowFor(f.table, n);
          return `<li><b>${n}</b> <strong>${esc(x.name)}</strong>: ${esc(x.effect)}</li>`;
        }).join("")}</ul>
        ${f.table.long ? '<p class="hint status">The bonuses last until your next turn starts.</p>' : ""}
        <button class="small" data-action="table-clear">Clear</button>` : ""}
      </div>`;
  }

  // Rules that change once a chosen model dies. c.marks has the ids of those
  // that have.
  function watched(c) {
    const f = T.formationOf(DATA.formations, c);
    const list = f && f.watch ? [{ rule: f.ability, watch: f.watch }] : [];
    T.held(DATA.options.flatMap((g) => g.items)).forEach((x) => {
      if (x.watch && c.opb.enabled[x.id] && !T.silenced(x, c)) list.push({ rule: x, watch: x.watch });
    });
    return list;
  }

  const watchPanel = (c) => watched(c).map(({ rule, watch }) => {
    const done = !!c.marks[rule.id];
    return `<div class="always"><span class="tag">${esc(rule.name)}</span>
        <p class="hint status">${esc(done ? watch.after : watch.before)}</p>
        <button class="small${done ? " active" : ""}" data-action="mark" data-id="${esc(rule.id)}" aria-pressed="${done}">${esc(watch.target)}: ${done ? "destroyed" : "mark destroyed"}</button></div>`;
  }).join("");

  const formationActions = {
    "table-roll"(c, el) {
      const f = T.formationOf(DATA.formations, c);
      c.rolls = { id: f.id, turn: c.turn, dice: Array.from({ length: clamp(Number(el.dataset.value), 1, MAX_ROLLS) }, T.d6) };
      c.perTurn[f.ability.id] = true;
    },
    "table-clear"(c) {
      c.rolls = null;
    },
    mark(c, el) {
      const { id } = el.dataset;
      if (c.marks[id]) delete c.marks[id];
      else c.marks[id] = true;
    }
  };

  // ---------- Battletome ----------

  const onceItems = (c) => T.pickedRules(DATA.options, "battle", c);
  const perTurnItems = (c) => [DATA.clawsteps].concat(T.formationTurn(DATA.formations, c), T.pickedRules(DATA.options, "turn", c), [DATA.endless]);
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
      holes: 1,
      rift: 0,
      units: ((prev && prev.units) || []).map((u) => freshUnit(u.n, u.name, u.double)),
      rolls: null,
      marks: {},
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    // An old save can list units that are no longer in DATA.
    upgrade(c) {
      c.units = c.units.filter((u) => UNITS[u.name]);
    },
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Set up your Gnawhole and units, then pick your battle formation and enhancements below.") +
          gnawholePanel(c) + swarmPanel(c) + armyPanel(c) + T.loresPanel(DATA.lores);
      }
      return `${gnawholePanel(c)}
        <section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${T.onceReminder(once, c, battletome)}
          ${watchPanel(c)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${tablePanel(c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${swarmPanel(c)}${T.oncePanel(once, c, battletome)}${armyPanel(c)}${T.loresPanel(DATA.lores)}`;
    },
    actions: Object.assign({ turn: stepTurn(T.TURNS) }, swarmActions, formationActions)
  };

  // ---------- Spearhead widgets ----------

  // Each has { fresh, panel(S, c), actions }. The panel also shows in
  // deployment.
  const SPEARHEAD_WIDGETS = {
    // Gnawfeast Clawpack: c.below is the unit in the tunnels below, and
    // c.arrived says if it has come out.
    tunnels: {
      fresh: () => ({ below: "", arrived: false }),
      panel(S, c) {
        if (c.deploy) {
          return `<section class="feature">
              <h2>In the tunnels below</h2>
              <p class="hint">Pick up to 1 unit to start in reserve.</p>
              <div class="segs wrap">${S.units.map((x) => seg("below", x, esc(x), c.below === x)).join("")}</div>
              <div class="stack explain">${plain(S.lurking)}</div>
            </section>`;
        }
        if (!c.below) return "";
        const round = T.roundOf(c.turn);
        const status = c.arrived ? "It has arrived."
          : round > S.lastRound ? "It didn't arrive in time, so it is destroyed."
          : round === S.lastRound ? "It must arrive this battle round, or it is destroyed."
          : `It must arrive by the end of battle round ${S.lastRound}.`;
        return `<section class="feature">
            <h2>${c.arrived ? "Out of the tunnels" : "In the tunnels below"}: ${esc(c.below)}</h2>
            <p class="${!c.arrived && round >= S.lastRound ? "warn" : "hint status"}">${status}</p>
            <button class="small${c.arrived ? " active" : ""}" data-action="arrived" aria-pressed="${c.arrived}">Arrived</button>
            ${c.arrived ? "" : `<div class="stack explain">${plain(S.ambush)}</div>`}
          </section>`;
      },
      actions: {
        below(c, el) {
          c.below = c.below === el.dataset.value ? "" : el.dataset.value;
          c.arrived = false;
        },
        arrived(c) {
          c.arrived = !c.arrived;
        }
      }
    },
    // Crixxit's Kill-Pack: c.bombs says which of the two Gutter Runners units
    // still have their Bomb Rat.
    bombrats: {
      fresh: () => ({ bombs: [true, true] }),
      panel(S, c) {
        if (c.deploy) return "";
        const left = c.bombs.filter(Boolean).length;
        return `<section class="feature">
            <h2>Bomb Rats: ${left} <small>of ${c.bombs.length}</small></h2>
            <div class="units">${c.bombs.map((on, i) => unitRow(`Gutter Runners ${i + 1}`, on ? "Has its Bomb Rat" : "Bomb Rat lost",
              `<button class="small${on ? "" : " active"}" data-action="bomb" data-id="${i}" aria-pressed="${!on}" aria-label="Gutter Runners ${i + 1} lost their Bomb Rat">Lost</button>`)).join("")}</div>
            <p class="hint">Reinforcements are a new unit, so they come with a new Bomb Rat. Tap Lost again to give it back.</p>
          </section>`;
      },
      perTurn: (S, c) => (c.bombs.some(Boolean) ? [S.bombRats] : []),
      actions: {
        bomb(c, el) {
          const i = Number(el.dataset.id);
          c.bombs[i] = !c.bombs[i];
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
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const once = (c) => picked(c).filter((x) => x.kind === "battle");
    const perTurn = (c) => S.traits.concat(W.perTurn ? W.perTurn(S, c) : [], picked(c)).filter((x) => x.kind === "turn" || x === S.bombRats);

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

  // The Great-Grand Gnawhorde: c.throes is the WARPSHATTER THROES abilities
  // used in turn c.throesTurn. You can use 1 a turn, or 2 in the turn you use
  // Harbinger of the Great Ascendancy.
  const throesNow = (c) => (c.throesTurn === c.turn ? c.throes : []);
  const throesMax = (c) => (c.opb.enabled.harbinger && c.opb.used.harbinger === T.turnLabel(c.turn) ? 2 : 1);

  function throesPanel(army, c) {
    if (!c.turn) return "";
    const used = throesNow(c);
    const max = throesMax(c);
    const list = army.abilities.filter((x) => x.throe);
    return `<section class="feature">
        <h2>Warpshatter Throes: ${used.length} <small>of ${max} this turn</small></h2>
        ${used.length > max ? '<p class="warn">You can only use 2 in the turn you use Harbinger of the Great Ascendancy.</p>' : ""}
        <p class="hint">Tap the one you use.</p>
        <div class="stack">${list.map((x) => {
          const on = used.includes(x.id);
          const off = !on && used.length >= max;
          return off ? plain(x, { cls: "dim" }) : plain(x, { select: "throe", selected: on });
        }).join("")}</div>
      </section>`;
  }

  // Thanquol's Mutated Menagerie: c.units lists the beasts:
  // { n, name, mutated, innards, rampage, dead }. `mutated` is the turn More-more
  // Mutation! was used on it, or 0, and `rampage` is { id, turn } for the last
  // RAMPAGE ability.
  const freshBeast = (n, name) => ({ n, name, mutated: 0, innards: false, rampage: null, dead: false });
  const rampaging = (c, u) => (u.rampage && u.rampage.turn === c.turn ? u.rampage.id : "");

  const hasInnards = (c, u) => u.innards && !!c.opb.enabled.innards;

  function beastsPanel(army, c) {
    const rampages = army.abilities.filter((x) => x.rampage);
    const mutatedNow = c.units.some((u) => u.mutated && u.mutated === c.turn);
    const live = c.units.filter((u) => !u.dead);
    const innardsOn = c.units.some((u) => hasInnards(c, u));
    const row = (u) => {
      const name = unitName(c, u);
      const now = rampaging(c, u);
      const monster = BEASTS[u.name].monster;
      const tags = [
        u.mutated ? "Mutated" : "",
        hasInnards(c, u) ? "Warpstone Innards" : "",
        now && !u.dead ? `${rampages.find((x) => x.id === now).name}, destroyed at the end of this turn` : ""
      ].filter(Boolean).join(" · ");
      let buttons = "";
      if (!c.turn) buttons = unitButton(u, "unit-remove", "Remove", `Remove ${name}`);
      else {
        if (!u.dead) {
          if (u.mutated === c.turn || (!u.mutated && !mutatedNow)) buttons += unitButton(u, "mutate", "Mutate", `More-more Mutation! on ${name}`, !!u.mutated);
          if (monster && c.opb.enabled.innards && (u.innards || !innardsOn)) buttons += unitButton(u, "innards", "Innards", `Warpstone Innards in ${name}`, u.innards);
          if (monster) {
            rampages.filter((x) => (now ? x.id === now : !c.units.some((y) => rampaging(c, y) === x.id))).forEach((x) => {
              buttons += unitButton(u, "rampage", x.rampage, `${x.name} with ${name}`, now === x.id, ` data-value="${x.id}"`);
            });
          }
        }
        buttons += unitButton(u, "beast-dead", "Dead", `${name} is dead`, u.dead);
      }
      return unitRow(name, tags, buttons, `${u.mutated ? " mutated" : ""}${u.dead ? " dead" : ""}`);
    };
    const names = (list) => esc(list.map((u) => unitName(c, u)).join(", "));
    const mutated = live.filter((u) => u.mutated);
    const innards = live.filter((u) => hasInnards(c, u));
    const doomed = live.filter((u) => rampaging(c, u));
    const end = [
      mutated.length ? `<li>D3+2 damage points to each: ${names(mutated)}</li>` : "",
      innards.length ? `<li>D3 damage points: ${names(innards)}</li>` : "",
      doomed.length ? `<li>Destroyed: ${names(doomed)}. Resolve the rampage, then mark ${doomed.length > 1 ? "them" : "it"} Dead.</li>` : ""
    ].join("");
    return `<section class="feature">
        <h2>The menagerie${mutated.length ? ` <small>${mutated.length} mutated</small>` : ""}</h2>
        ${!c.turn || !c.units.length ? '<p class="hint status">Add your beasts. They are kept for your next battle.</p>' : ""}
        ${c.turn && live.length && !mutatedNow && live.some((u) => !u.mutated) ? '<p class="hint status">More-more Mutation! can pick a new unit in your hero phase.</p>' : ""}
        ${c.units.length ? `<div class="units">${c.units.map(row).join("")}</div>` : ""}
        ${unitForm(DATA.beasts.map((x) => x.name))}
        ${c.turn && end ? `<div class="always"><span class="tag">End of this turn</span><ul class="end">${end}</ul></div>` : ""}
        <p class="hint">Swarms is Spiteful Swarms and Demise is Rampaging Demise. A beast that used a RAMPAGE ability from its warscroll this turn can't use either.</p>
      </section>`;
  }

  const WIDGETS = {
    throes: { fresh: () => ({ throes: [], throesTurn: 0 }), panel: throesPanel },
    beasts: { fresh: (prev) => ({ units: ((prev && prev.units) || []).map((u) => freshBeast(u.n, u.name)) }), panel: beastsPanel }
  };

  T.start({
    faction: "Skaven",
    key: "skaven-tracker-v1",
    undoKey: "skaven-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Skaven ones, so Gnawholes, The Lurking Vermintide, and the battletome's formations, enhancements and lores don't apply.",
    freshArmy: (army, prev) => WIDGETS[army.widget].fresh(prev),
    armyPanel: (army, c) => WIDGETS[army.widget].panel(army, c),
    armyActions: {
      throe(c, el) {
        const { id } = el.dataset;
        const now = throesNow(c);
        if (now.includes(id)) c.throes = now.filter((x) => x !== id);
        else if (now.length < throesMax(c)) c.throes = now.concat(id);
        c.throesTurn = c.turn;
      },
      "unit-add"(c, el) {
        const name = el.elements.unit.value;
        if (BEASTS[name]) c.units.push(freshBeast(nextN(c), name));
      },
      "unit-remove"(c, el) {
        c.units = c.units.filter((x) => x !== unitBy(c, el.dataset.id));
      },
      mutate(c, el) {
        const u = unitBy(c, el.dataset.id);
        u.mutated = u.mutated ? 0 : c.turn;
      },
      innards(c, el) {
        const u = unitBy(c, el.dataset.id);
        u.innards = !u.innards;
        if (u.innards) c.opb.used.innards = T.turnLabel(c.turn);
        else delete c.opb.used.innards;
      },
      rampage(c, el) {
        const u = unitBy(c, el.dataset.id);
        u.rampage = rampaging(c, u) ? null : { id: el.dataset.value, turn: c.turn };
      },
      "beast-dead"(c, el) {
        const u = unitBy(c, el.dataset.id);
        u.dead = !u.dead;
      }
    },
    modes: [battletome, spearheadMode("gnawfeast", "gf"), spearheadMode("warpspark", "ws"), spearheadMode("crixxit", "ck")]
  });
})();
