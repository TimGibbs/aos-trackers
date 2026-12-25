// Khazalite Holds: grudge marks and Ancestral Vows (battletome), wrongdoers
// (Valankrom's War Throng), ur-gold runes (Fyrd of Fyrepeak and Saga Axeband),
// the STONE AND SKY pair (Throngankor Alliance), and the marks, hurt units and
// reserves of the other Spearheads.
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg, check } = T;
  const TR = DATA.traits;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const MAX_MARKS_A_TURN = 3; // from Thorgrim's Beard!
  const MAX_TOKENS = 3; // Sworn to Vengeance
  const KHARADRON = DATA.kharadron.map((u) => Object.assign({ kharadron: true }, u));
  const UNITS = Object.fromEntries(DATA.units.concat(KHARADRON).map((u) => [u.name, u]));

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const srcOf = (x) => `${x.source} · ${x.timing}`;
  const plain = (x, opts) => card(x, Object.assign({ src: x.timing }, opts));
  const info = (u) => UNITS[u.name] || {};

  const turnNav = (turn, last) => `<div class="turn-nav">
      <button data-action="turn" data-value="-1">${turn === 1 ? "Back to deployment" : "Previous turn"}</button>
      <button class="primary" data-action="turn" data-value="1" ${turn >= last ? "disabled" : ""}>Next turn</button>
    </div>`;

  // Moves the turn on and clears what only lasts for a turn.
  const stepTurn = (last, clear) => (c, el) => {
    const step = Number(el.dataset.value);
    const turn = clamp(c.turn + step, 0, last);
    c.perTurn = {};
    if (clear) clear(c);
    if (turn === 0) {
      c.deploy = true;
      c.turn = 1;
    } else c.turn = turn;
    return step > 0 ? "top" : undefined;
  };

  const turnHead = (c, last) => `<h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${last})</small></h2>
    ${T.pips(c.turn, last, true)}`;

  // ---------- One each battle round, each once per battle ----------

  // For Ancestral Vows and ur-gold runes. `used` maps an item's id to the turn
  // it was used in.
  const usedThisRound = (items, used, turn) => items.find((x) => used[x.id] && T.roundOf(used[x.id]) === T.roundOf(turn)) || null;

  function roundPick(items, used, turn, action) {
    const now = usedThisRound(items, used, turn);
    return `<div class="stack">${items.map((x) => {
      if (x === now) return plain(x, { src: x.lasts ? "In effect this battle round" : `Used ${T.turnLabel(used[x.id])}`, select: action, selected: true });
      if (used[x.id]) return plain(x, { src: `Used ${T.turnLabel(used[x.id])}`, cls: "dim" });
      return now ? plain(x, { cls: "dim" }) : plain(x, { select: action });
    }).join("")}</div>`;
  }

  const leftOf = (items, used) => `${items.filter((x) => !used[x.id]).length} <small>of ${items.length} left</small>`;

  // Tap to use one, and tap again in the same battle round to take it back.
  function toggleRound(items, used, turn, id) {
    const now = usedThisRound(items, used, turn);
    if (now) {
      if (now.id === id) delete used[id];
    } else if (!used[id]) used[id] = turn;
  }

  // ---------- Units and their grudge marks ----------

  // c.units lists the player's units: { n, name, marks, known, half, dead }.
  // `known` is the turn Let It Be Known! was used on it, or 0, `half` that at
  // least half of it is slain, and `dead` the turn it was destroyed in, or 0.
  const freshUnit = (n, name) => ({ n, name, marks: 0, known: 0, half: false, dead: 0 });
  const keepUnits = (prev) => ((prev && prev.units) || []).map((u) => freshUnit(u.n, u.name));
  const unitBy = (c, n) => c.units.find((x) => x.n === Number(n));

  function unitName(c, u) {
    const same = c.units.filter((x) => x.name === u.name);
    return u.name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }

  // Let It Be Known! lasts until your next turn starts. That is in the next
  // battle round, and could be either turn of it.
  const knownUntil = (u) => T.roundOf(u.known) * 2 + 1;
  const isKnown = (c, u) => u.known > 0 && c.turn >= u.known && c.turn <= knownUntil(u);
  const marksOn = (c, u) => u.marks + (isKnown(c, u) ? 1 : 0);

  const unitButton = (u, action, label, aria, on, extra) =>
    `<button class="small${on ? " active" : ""}" data-action="${action}" data-id="${u.n}" aria-label="${esc(aria)}"${extra || ""}>${esc(label)}</button>`;

  const unitForm = (names) => `<form class="inline" data-action="unit-add">
      <select name="unit" aria-label="Unit to add">${names.map((x) => `<option>${esc(x)}</option>`).join("")}</select>
      <button type="submit" class="small">Add unit</button>
    </form>`;

  // `shown` is the total, with any mark that + and − don't change.
  const markCounter = (id, value, name, canAdd, shown) => `<span class="marks">
      <button class="small" data-action="mark" data-id="${id}" data-value="-1" ${value > 0 ? "" : "disabled"} aria-label="Remove a grudge mark from ${esc(name)}">−</button>
      <b aria-live="polite">${shown === undefined ? value : shown}</b>
      <button class="small" data-action="mark" data-id="${id}" data-value="1" ${canAdd ? "" : "disabled"} aria-label="Give ${esc(name)} a grudge mark">+</button>
    </span>`;

  const effectLines = (x, marks) =>
    `${marks && x.grudge ? `<p class="explain">${esc(x.grudge)}</p>` : ""}${x.note ? `<p class="explain note">${esc(x.note)}</p>` : ""}`;

  // One unit during the battle. opts: { tags, buttons } add to the row.
  function battleRow(c, u, opts) {
    const o = opts || {};
    const x = info(u);
    const name = unitName(c, u);
    const marks = marksOn(c, u);
    const tags = (u.dead ? ["Destroyed"] : (o.tags || [])).join(" · ");
    const alive = u.dead ? "" : `${x.none ? "" : markCounter(u.n, u.marks, name, true, marks)}${o.buttons || ""}`;
    return `<div class="unit${u.dead ? " dead" : marks ? " marked" : ""}">
        <strong>${esc(name)}${tags ? ` <small>${esc(tags)}</small>` : ""}</strong>${alive}
        ${unitButton(u, "unit-dead", "Dead", `${name} is destroyed`, !!u.dead, ` aria-pressed="${!!u.dead}"`)}
        ${u.dead ? (x.note && /^If destroyed/.test(x.note) ? `<p class="explain note">${esc(x.note)}</p>` : "") : effectLines(x, marks)}
      </div>`;
  }

  const setupRow = (c, u, buttons) => {
    const name = unitName(c, u);
    return `<div class="unit"><strong>${esc(name)}</strong>${buttons || ""}${unitButton(u, "unit-remove", "Remove", `Remove ${name}`)}</div>`;
  };

  const unitActions = {
    "unit-add"(c, el) {
      const name = el.elements.unit.value;
      if (UNITS[name]) c.units.push(freshUnit(Math.max(0, ...c.units.map((u) => u.n)) + 1, name));
    },
    "unit-remove"(c, el) {
      c.units = c.units.filter((x) => x !== unitBy(c, el.dataset.id));
    },
    "unit-dead"(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.dead = u.dead ? 0 : c.turn;
    },
    mark(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.marks = Math.max(0, u.marks + Number(el.dataset.value));
    }
  };

  // ---------- Battletome: grudge marks ----------

  // c.general is the general's `n`. c.slights holds the reasons ticked this
  // turn, and c.given the `n` of each unit given a mark for them.
  const slightOn = (c, id) => !!c.slights[id];

  function marksToGive(c) {
    const on = DATA.slights.filter((x) => slightOn(c, x.id));
    const kills = on.some((x) => x.kills);
    const earned = kills ? MAX_MARKS_A_TURN : Math.min(MAX_MARKS_A_TURN, on.length);
    const left = Math.max(0, earned - c.given.length);
    const generalMax = kills ? 0 : on.filter((x) => !x.notGeneral).length;
    const canGet = (u) => {
      if (!left || u.dead || info(u).none) return false;
      if (u.n === c.general && c.given.filter((n) => n === u.n).length >= generalMax) return false;
      return !kills || !c.given.includes(u.n);
    };
    return { kills, earned, left, canGet };
  }

  function grudgePanel(c) {
    if (c.deploy) {
      return `<section class="feature">
          <h2>Your throng${c.units.length ? ` <small>${c.units.length} units</small>` : ""}</h2>
          <p class="hint status">Add your units to track their grudge marks, and tap General on the HERO leading your army. The list is kept for your next battle.</p>
          ${c.units.length ? `<div class="units">${c.units.map((u) => setupRow(c, u, info(u).hero || !info(u).tribe ? unitButton(u, "general", "General", `${unitName(c, u)} is your general`, c.general === u.n, ` aria-pressed="${c.general === u.n}"`) : "")).join("")}</div>` : ""}
          ${unitForm(DATA.units.map((x) => x.name))}
        </section>`;
    }
    const total = c.units.filter((u) => !u.dead).reduce((n, u) => n + marksOn(c, u), 0);
    const knownUsed = !!c.perTurn[TR.known.id];
    const row = (u) => {
      const x = info(u);
      const name = unitName(c, u);
      const known = isKnown(c, u);
      const tags = [
        u.n === c.general ? "General" : "",
        known ? (c.turn === knownUntil(u) ? "+1 from Let It Be Known! until your turn starts" : "+1 from Let It Be Known!") : "",
        u.half ? "+1 Attacks in melee: half slain" : ""
      ].filter(Boolean);
      const buttons = (!x.hero && (known || !knownUsed) ? unitButton(u, "known", "Known", `Let It Be Known! on ${name}`, known, ` aria-pressed="${known}"`) : "") +
        (x.half ? unitButton(u, "half", "Half", `At least half of ${name} is slain`, u.half, ` aria-pressed="${u.half}"`) : "");
      return battleRow(c, u, { tags, buttons });
    };
    return `<section class="feature">
        <h2>Grudge marks: ${total}</h2>
        ${c.units.length ? `<p class="hint">Tap − after a unit uses Retreat. Known is Let It Be Known!, and Half means at least half its models are slain.</p>
        <div class="units">${c.units.map(row).join("")}</div>` : '<p class="hint status">Add units to track their grudge marks.</p>'}
        ${unitForm(DATA.units.map((x) => x.name))}
        <div class="stack explain">${plain(TR.reclaim)}${plain(TR.gazul)}</div>
      </section>`;
  }

  function beardPanel(c) {
    const m = marksToGive(c);
    const eligible = c.units.filter(m.canGet);
    return `<h3>End of this turn: new grudges</h3>
      <p class="hint">${esc(TR.beard.effect)}</p>
      <div class="checks">${DATA.slights.map((x) => check("slight", x.id, slightOn(c, x.id), x.name, x.note, "", m.kills && !x.kills)).join("")}</div>
      ${m.earned ? `<p class="hint status">${m.left ? `${m.left} of ${m.earned} grudge mark${m.earned > 1 ? "s" : ""} left to give${eligible.length ? ". Give one to:" : "."}` : "All given."}</p>` : ""}
      ${eligible.length ? `<div class="segs wrap">${eligible.map((u) => seg("give", u.n, esc(unitName(c, u)), false)).join("")}</div>` : ""}`;
  }

  const clearTurn = (c) => {
    c.slights = {};
    c.given = [];
  };

  const grudgeActions = Object.assign({}, unitActions, {
    "unit-remove"(c, el) {
      unitActions["unit-remove"](c, el);
      if (!unitBy(c, c.general)) c.general = 0;
    },
    // A death this turn is also a reason for a grudge.
    "unit-dead"(c, el) {
      unitActions["unit-dead"](c, el);
      const u = unitBy(c, el.dataset.id);
      const others = c.units.some((x) => x !== u && x.dead === c.turn);
      const set = (id, on) => (on ? (c.slights[id] = true) : delete c.slights[id]);
      if (u.dead || !others) set("unit", !!u.dead);
      if (u.n === c.general) set("general", !!u.dead);
    },
    general(c, el) {
      const n = Number(el.dataset.id);
      c.general = c.general === n ? 0 : n;
    },
    known(c, el) {
      const u = unitBy(c, el.dataset.id);
      if (isKnown(c, u)) {
        if (u.known === c.turn) delete c.perTurn[TR.known.id];
        u.known = 0;
        return;
      }
      c.units.forEach((x) => (x.known = 0));
      u.known = c.turn;
      c.perTurn[TR.known.id] = true;
    },
    half(c, el) {
      const u = unitBy(c, el.dataset.id);
      u.half = !u.half;
    },
    slight(c, el) {
      if (el.checked) c.slights[el.dataset.id] = true;
      else delete c.slights[el.dataset.id];
    },
    give(c, el) {
      const u = unitBy(c, el.dataset.value);
      if (!marksToGive(c).canGet(u)) return;
      u.marks += 1;
      c.given.push(u.n);
    }
  });

  // ---------- Battletome: Ancestral Vows ----------

  const VOWS = DATA.vows.items;
  const vowsPanel = (c) => {
    const now = usedThisRound(VOWS, c.vows, c.turn);
    return fold("vows", `${esc(DATA.vows.name)}: ${leftOf(VOWS, c.vows)}`, true,
      `<p class="hint">${esc(DATA.vows.hint)}</p>
      <p class="hint status">${now ? `Used this battle round: ${esc(now.name)}` : "None used this battle round."}</p>
      ${roundPick(VOWS, c.vows, c.turn, "vow")}`);
  };

  // ---------- Battletome: Sworn to Vengeance and the runic weapon ----------

  const OPTIONS = T.byId(T.held(DATA.options.flatMap((g) => g.items)));
  const hasOption = (c, id) => c.opb.enabled[id] && !T.silenced(OPTIONS[id], c);

  // c.tokens is { count, turn }: the vengeance tokens, and the turn the last
  // one was gained in. The Attacks last until the end of the turn after that.
  function vengeancePanel(c) {
    if (c.deploy || !hasOption(c, "vengeance")) return "";
    const { count, turn } = c.tokens;
    const on = count > 0 && c.turn - turn <= 1;
    return `<div class="always"><span class="tag">Sworn to Vengeance</span>
        <p class="hint status">${count} of ${MAX_TOKENS} vengeance tokens. ${!count ? "" : on ? `+${count} Attacks until the end of ${c.turn === turn ? "the next" : "this"} turn.` : "No bonus now. Using the ability again brings it back."}</p>
        <div class="segs">
          <button class="small" data-action="token" data-value="-1" ${count ? "" : "disabled"} aria-label="Remove a vengeance token">−1</button>
          <button class="small" data-action="token" data-value="1" ${count === MAX_TOKENS && turn === c.turn ? "disabled" : ""}>Enemy unit destroyed</button>
        </div></div>`;
  }

  // c.runic is { how, roll } for the Deep-earth Runic Weapon.
  const RUNIC = {
    once: { name: "Strike a Rune", from: 3, result: "+1 Rend and +1 Attacks" },
    many: { name: "Repeatedly Strike a Rune", from: 5, result: "+1 Rend, +1 Attacks and +1 Damage" }
  };
  function runicPanel(c) {
    if (!hasOption(c, "runic")) return "";
    const { how, roll } = c.runic;
    const pick = RUNIC[how];
    const result = roll ? (roll >= pick.from ? pick.result : "+1 Rend only") : "";
    if (!c.deploy) return result ? `<div class="always"><span class="tag">Deep-earth Runic Weapon</span><p class="hint status">${result} for the rest of the battle.</p></div>` : "";
    return `<section class="panel"><h2>Deep-earth Runic Weapon</h2>
        <div class="segs wrap">${Object.keys(RUNIC).map((id) => seg("runic", id, `${RUNIC[id].name} (${RUNIC[id].from}+)`, how === id)).join("")}</div>
        ${pick ? T.dice("runic-roll", "runic-random", roll) : ""}
        ${result ? `<p class="hint status">${result} for the rest of the battle.</p>` : ""}
      </section>`;
  }

  const heroActions = {
    token(c, el) {
      const step = Number(el.dataset.value);
      c.tokens.count = clamp(c.tokens.count + step, 0, MAX_TOKENS);
      if (step > 0) c.tokens.turn = c.turn;
    },
    runic(c, el) {
      c.runic = { how: el.dataset.value, roll: 0 };
    },
    "runic-roll"(c, el) {
      c.runic.roll = Number(el.dataset.value);
    },
    "runic-random"(c) {
      c.runic.roll = T.d6();
    }
  };

  // ---------- Battletome ----------

  const FORGE = DATA.forge;
  const onceItems = (c) => T.pickedRules(DATA.options, "battle", c).concat(c.opb.enabled[FORGE.spend.id] ? [FORGE.spend] : []);
  const perTurnItems = (c) => [TR.known].concat(
    c.opb.enabled[FORGE.spend.id] && !c.opb.used[FORGE.spend.id] ? [FORGE.bless] : [],
    T.formationTurn(DATA.formations, c),
    T.pickedRules(DATA.options, "turn", c)
  );
  const armyPanel = (c) => fold("army", "Your army", !!c.deploy,
    T.armyPicks(DATA, c, T.pickSection("Faction terrain", c.opb.enabled[FORGE.spend.id] ? "Magmic Battleforge" : "",
      `<div class="checks">${check("once-enable", FORGE.spend.id, c.opb.enabled[FORGE.spend.id], "Magmic Battleforge", "Moves to Warhammer Legends on 1 June 2027")}</div>`)));

  const battletome = {
    id: "battletome",
    slot: "bt",
    picks: DATA, // battle formations and options, for the season dropdown
    name: "Battletome",
    fresh: (prev) => ({
      deploy: true,
      turn: 1,
      perTurn: {},
      units: keepUnits(prev),
      general: (prev && prev.general) || 0,
      slights: {},
      given: [],
      vows: {},
      tokens: { count: 0, turn: 0 },
      runic: { how: "", roll: 0 },
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Add your units, then pick your battle formation and enhancements below.") +
          grudgePanel(c) + armyPanel(c) + runicPanel(c) + T.loresPanel(DATA.lores);
      }
      return `${grudgePanel(c)}
        <section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${T.onceReminder(once, c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${beardPanel(c)}
          ${vengeancePanel(c)}${runicPanel(c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${vowsPanel(c)}${once.length ? T.oncePanel(once, c, battletome) : ""}${armyPanel(c)}${T.loresPanel(DATA.lores)}`;
    },
    actions: Object.assign({
      turn: stepTurn(T.TURNS, clearTurn),
      vow(c, el) {
        toggleRound(VOWS, c.vows, c.turn, el.dataset.id);
      }
    }, grudgeActions, heroActions)
  };

  // ---------- Spearhead widgets ----------

  // Each has { fresh, panel(S, c), actions }. The panel also shows in
  // deployment.
  const SPEARHEAD_WIDGETS = {
    // Drakkblud's Clanguard: c.marks has each unit's grudge marks, and
    // c.honoured is the last unit given one, by its place in S.units.
    clanguard: {
      fresh: () => ({ marks: [0, 0, 0, 0, 0], honoured: -1 }),
      panel(S, c) {
        if (c.deploy) return "";
        const honour = S.traits[0];
        const used = !!c.perTurn[honour.id];
        return `<section class="feature">
            <h2>Grudge marks: ${c.marks.reduce((a, b) => a + b, 0)}</h2>
            <p class="hint status">${used ? "You have given this turn's grudge mark." : "In your hero phase, give 1 grudge mark to a unit."}</p>
            <div class="units">${S.units.map((u, i) => `<div class="unit${c.marks[i] ? " marked" : ""}"><strong>${esc(u.name)}</strong>${markCounter(i, c.marks[i], u.name, !used)}${effectLines(u, c.marks[i])}</div>`).join("")}</div>
            <p class="hint">Clanshields that come back with Call for Reinforcements are a new unit, so set them to 0.</p>
          </section>`;
      },
      actions: {
        mark(c, el) {
          const i = Number(el.dataset.id);
          const step = Number(el.dataset.value);
          const id = "t-honour";
          if (step > 0) {
            if (c.perTurn[id]) return;
            c.perTurn[id] = true;
            c.honoured = i;
          } else if (c.perTurn[id] && c.honoured === i) {
            delete c.perTurn[id]; // taking back this turn's mark
            c.honoured = -1;
          }
          c.marks[i] = Math.max(0, c.marks[i] + step);
        }
      }
    },
    // Magmic Fyrd: c.hurt says which units have the Fury for the Fallen bonus,
    // c.flamed the turn each used Flaming Runes, and c.arrived if the Auric
    // Hearthguard have come out of reserve.
    magmic: {
      fresh: () => ({ hurt: {}, flamed: {}, arrived: false }),
      panel(S, c) {
        const round = T.roundOf(c.turn);
        if (c.deploy) return `<section class="feature"><h2>In reserve: Auric Hearthguard</h2><p class="hint status">Don't set them up. They can arrive from battle round ${S.reservesRound}.</p></section>`;
        const flaming = c.regiment === "sh-flaming";
        const row = (u) => {
          const waiting = u.reserve && !c.arrived;
          const hurt = !!c.hurt[u.id];
          const flamed = c.flamed[u.id];
          const btn = (action, label, on, aria, off) => `<button class="small${on ? " active" : ""}" data-action="${action}" data-id="${u.id}" aria-pressed="${!!on}" aria-label="${esc(aria)}"${off ? " disabled" : ""}>${label}</button>`;
          const tags = [
            waiting ? (round >= S.reservesRound ? "In reserve, can arrive at the start of your turn" : `In reserve until battle round ${S.reservesRound}`) : "",
            hurt ? "+1 Attacks in melee" : "",
            flaming && flamed ? `Flaming Runes used ${T.turnLabel(flamed)}` : ""
          ].filter(Boolean).join(" · ");
          const buttons = waiting ? btn("arrived", "Arrived", false, `${u.name} arrived`, round < S.reservesRound)
            : btn("hurt", "Hurt", hurt, `${u.name}: ${u.hurt}`) +
              (flaming ? btn("flame", "Flaming Runes", !!flamed, `Flaming Runes with ${u.name}`, !flamed && !!c.perTurn["sh-flaming"]) : "") +
              (u.reserve ? btn("arrived", "Arrived", true, `${u.name} arrived`) : "");
          return `<div class="unit${hurt ? " marked" : ""}"><strong>${esc(u.name)}${tags ? ` <small>${esc(tags)}</small>` : ""}</strong>${buttons}${waiting ? "" : `<p class="explain note">Hurt: ${esc(u.hurt)}</p>`}</div>`;
        };
        return `<section class="feature">
            <h2>${esc(S.fallen.name)}</h2>
            <p class="hint">Tap Hurt when a unit is hurt enough for +1 Attacks with its melee weapons.</p>
            <div class="units">${S.units.map(row).join("")}</div>
            ${c.arrived ? "" : `<div class="stack explain">${plain(S.reserves)}</div>`}
          </section>`;
      },
      actions: {
        hurt(c, el) {
          c.hurt[el.dataset.id] = !c.hurt[el.dataset.id];
        },
        arrived(c) {
          c.arrived = !c.arrived;
        },
        flame(c, el) {
          const { id } = el.dataset;
          if (c.flamed[id]) {
            if (c.flamed[id] === c.turn) delete c.perTurn["sh-flaming"];
            delete c.flamed[id];
          } else {
            c.flamed[id] = c.turn;
            c.perTurn["sh-flaming"] = true;
          }
        }
      }
    },
    // Saga Axeband: c.runes maps a rune to the turn it was used in, and
    // c.rolls to its activation roll.
    axeband: {
      fresh: () => ({ runes: {}, rolls: {} }),
      panel(S, c) {
        if (c.deploy) return "";
        const R = S.runes;
        const now = usedThisRound(R.items, c.runes, c.turn);
        const roll = now ? c.rolls[now.id] : 0;
        return `<section class="feature">
            <h2>${esc(R.name)}: ${leftOf(R.items, c.runes)}</h2>
            <p class="hint">${esc(R.hint)}</p>
            ${now ? `<p class="hint status">${esc(now.name)}: activation roll</p>${T.dice("rune-roll", "rune-random", roll)}
            ${roll ? `<p>${esc(now.effect)}${roll === 6 ? ` <strong>Enhanced: ${esc(now.enhanced)}</strong>` : ""}</p>` : ""}` : '<p class="hint status">Pick a rune at the start of your turn.</p>'}
            ${roundPick(R.items.map((x) => Object.assign({}, x, { effect: `${x.effect} On a 6: ${x.enhanced}` })), c.runes, c.turn, "rune")}
          </section>`;
      },
      actions: {
        rune(c, el) {
          const { id } = el.dataset;
          toggleRound(DATA.spearheads.axeband.runes.items, c.runes, c.turn, id);
          delete c.rolls[id];
        },
        "rune-roll"(c, el) {
          c.rolls[usedThisRound(DATA.spearheads.axeband.runes.items, c.runes, c.turn).id] = Number(el.dataset.value);
        },
        "rune-random"(c) {
          c.rolls[usedThisRound(DATA.spearheads.axeband.runes.items, c.runes, c.turn).id] = T.d6();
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
      }, W.fresh()),
      turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
      render(c) {
        const once = ofKind(c, "battle");
        if (c.deploy) {
          return T.deployPanel(once, c, mode, "Pick your regiment ability and enhancement below.") + W.panel(S, c) + choose(c);
        }
        return `${W.panel(S, c)}
          <section class="panel turn">
            ${turnHead(c, SPEARHEAD_TURNS)}
            ${T.onceReminder(once, c, mode)}
            ${T.perTurnList(ofKind(c, "turn"), c)}
            ${turnNav(c.turn, SPEARHEAD_TURNS)}
          </section>
          ${T.oncePanel(once, c, mode)}${choose(c)}`;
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

  // The units and grudge marks panel. opts: { row(u) returns the extras for
  // battleRow, top, bottom: HTML }.
  function armyUnits(c, pool, opts) {
    const o = opts || {};
    const rows = c.units.map((u) => (c.turn ? battleRow(c, u, o.row && o.row(u)) : setupRow(c, u))).join("");
    return `<section class="feature">
        <h2>Units and grudge marks</h2>
        ${!c.units.length || !c.turn ? '<p class="hint status">Add your units. The list is kept for your next battle.</p>' : ""}
        ${(c.turn && o.top) || ""}
        ${rows ? `<div class="units">${rows}</div>` : ""}
        ${unitForm(pool.map((x) => x.name))}
        ${(c.turn && o.bottom) || ""}
      </section>`;
  }
  const inTribe = (...tribes) => DATA.units.filter((u) => tribes.includes(u.tribe) || u.name === "Another unit");

  // Valankrom's War Throng: c.wrong lists the wrongdoers, { n, name, dead },
  // and c.fallen says if High Kyng Valankrom has been destroyed.
  function wrongdoersPanel(army, c) {
    const live = c.wrong.filter((x) => !x.dead).length;
    return `<section class="feature">
        <h2>Wrongdoers: ${live}</h2>
        <p class="hint">Your units count as having 1 grudge mark while in combat with a wrongdoer.</p>
        ${c.wrong.length ? `<div class="units">${c.wrong.map((x) => `<div class="unit${x.dead ? " dead" : " marked"}"><strong>${esc(x.name)}</strong>
          ${unitButton(x, "wrong-dead", "Destroyed", `${x.name} is destroyed`, x.dead, ` aria-pressed="${x.dead}"`)}${unitButton(x, "wrong-remove", "Remove", `Remove ${x.name}`)}</div>`).join("")}</div>` : ""}
        <form class="inline" data-action="wrong-add">
          <input name="names" maxlength="400" placeholder="Enemy units, split by commas" aria-label="Enemy units to add, split by commas" autocomplete="off">
          <button type="submit" class="small">Add</button>
        </form>
        ${c.turn ? `<div class="always"><span class="tag">Dreng Tromm!</span>
          <p class="hint status">${c.fallen ? "Your units' melee weapons have +1 Attacks for the rest of the battle." : "No bonus until High Kyng Valankrom is destroyed."}</p>
          <button class="small${c.fallen ? " active" : ""}" data-action="fallen" aria-pressed="${c.fallen}">High Kyng Valankrom: ${c.fallen ? "destroyed" : "mark destroyed"}</button></div>` : ""}
      </section>${armyUnits(c, inTribe("kromdron", "gholem"))}`;
  }

  // Fyrd of Fyrepeak: c.runes maps an UR-GOLD RUNE to the turn it was used in.
  const armyRunes = (army) => army.abilities.filter((x) => x.rune);
  function urgoldPanel(army, c) {
    const runes = armyRunes(army);
    const foe = T.held(army.abilities.filter((x) => x.id === "foeseeker"))[0];
    const hunting = c.opb.enabled.foeseeker && !T.silenced(foe, c);
    const now = c.turn ? usedThisRound(runes, c.runes, c.turn) : null;
    return `${c.turn ? `<section class="feature">
        <h2>Ur-gold runes: ${leftOf(runes, c.runes)}</h2>
        <p class="hint">One each battle round, in any hero phase. Each can be used once per battle.</p>
        <p class="hint status">${now ? `This battle round: ${esc(now.name)}` : "None used this battle round."}</p>
        ${roundPick(runes, c.runes, c.turn, "army-rune")}
      </section>` : ""}${armyUnits(c, inTribe("grimmdron"), {
      top: '<p class="hint">Tap + when a unit destroys an enemy unit.</p>',
      bottom: hunting ? `<div class="always"><span class="tag">Foeseeker</span>
          <p class="hint status">${c.nemesis ? "The nemesis is destroyed." : "If this HERO destroys the nemesis, every unit on the battlefield gets 1 grudge mark."}</p>
          <button class="small" data-action="nemesis" ${c.nemesis ? "disabled" : ""}>Nemesis destroyed by this HERO</button></div>` : ""
    })}`;
  }

  // Throngankor Alliance: c.pair is the STONE AND SKY pair, { round, khazalite,
  // kharadron }, and c.grudgement the battle round Allied Grudgement was last
  // used in.
  const pairNow = (c) => (c.turn && c.pair.round === T.roundOf(c.turn) ? c.pair : { khazalite: 0, kharadron: 0 });
  const sideOf = (u) => (info(u).kharadron ? "kharadron" : "khazalite");
  function alliancePanel(army, c) {
    const rule = T.byId(army.abilities);
    const pair = pairNow(c);
    const names = ["khazalite", "kharadron"].map((side) => unitBy(c, pair[side])).filter((u) => u && !u.dead);
    const used = c.turn > 0 && c.grudgement === T.roundOf(c.turn);
    const row = (u) => {
      const side = sideOf(u);
      const on = pair[side] === u.n;
      return {
        tags: on ? ["Stone and Sky"] : [],
        buttons: info(u).infantry && (on || !pair[side]) ? unitButton(u, "pair", "Pair", `${unitName(c, u)} is in the Stone and Sky pair`, on, ` aria-pressed="${on}"`) : ""
      };
    };
    return armyUnits(c, DATA.units.concat(KHARADRON), {
      row,
      top: `<p class="hint status">${names.length === 2 ? `Stone and Sky this battle round: ${esc(names.map((u) => unitName(c, u)).join(" and "))}.` : "At the start of the battle round, tap Pair on a Khazalite Holds INFANTRY unit and a Kharadron Overlords one."}</p>`,
      bottom: `<div class="always"><button class="small${used ? " active" : ""}" data-action="grudgement" aria-pressed="${used}">Allied Grudgement: ${used ? "used this battle round" : "available"}</button>
        <p class="hint">Tap it when you use it, then tap + on the unit that gets the grudge mark.</p></div>
        <div class="stack explain">${plain(rule.stonesky)}${plain(rule.grudgement)}</div>`
    });
  }

  const WIDGETS = {
    wrongdoers: { fresh: (prev) => ({ units: keepUnits(prev), wrong: [], fallen: false }), panel: wrongdoersPanel },
    urgold: { fresh: (prev) => ({ units: keepUnits(prev), runes: {}, nemesis: false }), panel: urgoldPanel },
    alliance: { fresh: (prev) => ({ units: keepUnits(prev), pair: { round: 0, khazalite: 0, kharadron: 0 }, grudgement: 0 }), panel: alliancePanel },
    grudges: {
      fresh: (prev) => ({ units: keepUnits(prev) }),
      panel: (army, c) => armyUnits(c, DATA.units.filter((u) => u.lofnir), { top: '<p class="hint">When a MONSTER is slain, tap + on each unit within 6" of it.</p>' })
    },
    none: { fresh: () => ({}), panel: () => "" }
  };

  T.start({
    faction: "Khazalite Holds",
    key: "khazalite-tracker-v1",
    undoKey: "khazalite-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Khazalite Holds ones, so Thorgrim's Beard!, the Ancestral Vows, and the battletome's formations, enhancements and lores don't apply.",
    freshArmy: (army, prev) => WIDGETS[army.widget].fresh(prev),
    armyPanel: (army, c) => WIDGETS[army.widget].panel(army, c),
    armyActions: Object.assign({}, unitActions, {
      "wrong-add"(c, el) {
        const names = el.elements.names.value.split(",").map((x) => x.trim()).filter(Boolean);
        (names.length ? names : [""]).forEach((name) => {
          const n = Math.max(0, ...c.wrong.map((x) => x.n)) + 1;
          c.wrong.push({ n, name: name || `Enemy unit ${n}`, dead: false });
        });
      },
      "wrong-dead"(c, el) {
        const x = c.wrong.find((y) => y.n === Number(el.dataset.id));
        x.dead = !x.dead;
      },
      "wrong-remove"(c, el) {
        c.wrong = c.wrong.filter((x) => x.n !== Number(el.dataset.id));
      },
      fallen(c) {
        c.fallen = !c.fallen;
      },
      "army-rune"(c, el) {
        toggleRound(armyRunes(DATA.armies.find((a) => a.widget === "urgold")), c.runes, c.turn, el.dataset.id);
      },
      nemesis(c) {
        c.nemesis = true;
        c.units.forEach((u) => {
          if (!u.dead) u.marks += 1;
        });
      },
      pair(c, el) {
        const u = unitBy(c, el.dataset.id);
        const side = sideOf(u);
        const now = pairNow(c);
        c.pair = { round: T.roundOf(c.turn), khazalite: now.khazalite, kharadron: now.kharadron };
        c.pair[side] = c.pair[side] === u.n ? 0 : u.n;
      },
      grudgement(c) {
        const round = T.roundOf(c.turn);
        c.grudgement = c.grudgement === round ? 0 : round;
      }
    }),
    modes: [battletome, spearheadMode("clanguard", "dc"), spearheadMode("magmic", "mf"), spearheadMode("axeband", "sa")]
  });
})();
