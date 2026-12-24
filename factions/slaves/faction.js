// Slaves to Darkness: Dark Apotheosis points and Pledge to Chaos keywords
// (battletome), the Eye of the Gods table (Bloodwind Legion), oaths (Darkoath
// Raiders and Tribes of the Snow Peaks) and the Swords of Chaos' Demands.
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const TR = DATA.traits;
  const NEXUS = DATA.nexus;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const APOTHEOSIS = 8; // Dark Apotheosis points needed
  const FAVOURED = 3; // points from Favoured of the Pantheon
  const MAX_POINTS = 99;
  const MAX_DEFILED = 12;
  const HEIR = "Bearer of the Head of the Unworthy";
  const GODS = T.byId(DATA.gods);
  const ITEMS = T.held(DATA.options.flatMap((g) => g.items));
  const RULES = T.byId(ITEMS);

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const srcOf = (x) => `${x.source} · ${x.timing}`;
  const d3 = () => Math.ceil(T.d6() / 2);

  // A ticked option whose holder, if it has one, is alive.
  const active = (c, id) => !!c.opb.enabled[id] && !T.silenced(RULES[id], c);

  // −1 / value / +1 counter.
  const counter = (action, value, max, label) => `<div class="counter">
      <button data-action="${action}" data-value="-1" ${value > 0 ? "" : "disabled"} aria-label="Remove one ${label}">−1</button>
      <span class="count-value" aria-live="polite">${value}</span>
      <button data-action="${action}" data-value="1" ${value < max ? "" : "disabled"} aria-label="Add one ${label}">+1</button>
    </div>`;

  // A card with a button that pays points for it. `why` says why it can't.
  const spendCard = (x, action, why, unit, src) => card(x, {
    src,
    extra: `<button class="${why ? "" : "primary"}" data-action="${action}" data-id="${esc(x.id)}" ${why ? "disabled" : ""}>${why ? esc(why) : `Spend ${plural(x.cost, unit)}`}</button>`
  });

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

  const options = (list) => list.map((x) => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join("");
  const asOptions = (names) => names.map((name) => ({ id: name, name }));

  // ---------- Battletome: the champion of the Eye of the Gods ----------

  // c.champion is null or { name, earned, last, favoured, dead, done, turn,
  // god }. `earned` is the points from D3 rolls, `last` the latest of them,
  // `done` is "aura" or "prince" once Dark Apotheosis is used, in `turn`, and
  // `chose` is true if Daemonhood picked the god. When the Head of the
  // Unworthy takes over from a dead champion, `heir` holds the old name.
  const newChampion = (name) => ({ name, earned: 0, last: 0, favoured: false, dead: false, done: "", turn: 0, god: "", chose: false });
  const pointsOf = (c) => c.champion.earned + (c.champion.favoured && c.opb.enabled.favoured ? FAVOURED : 0);
  const championName = (c) => (c.champion.done === "prince" ? "Daemon Prince" : c.champion.name);

  function championPanel(c) {
    const ch = c.champion;
    if (!ch) {
      return `<section class="feature">
          <h2>Eye of the Gods</h2>
          <p class="hint">${esc(TR.eye.effect)}</p>${T.ruleRef(TR.eye)}
          <form class="inline" data-action="champion">
            <select name="hero" aria-label="Your champion">${options(asOptions(DATA.champions))}</select>
            <button type="submit" class="small">Pick champion</button>
          </form>
        </section>`;
    }
    const points = pointsOf(c);
    const ready = !ch.done && !ch.dead && points >= APOTHEOSIS;
    const title = ch.done ? (ch.done === "aura" ? `${ch.name}: Aura of Chaos` : `${ch.name} is now a Daemon Prince`)
      : ch.dead ? `${ch.name} is dead`
      : `${ch.name}: ${plural(points, "point")}`;
    const meter = ch.done ? "" : `<div class="meter" role="img" aria-label="${points} of ${APOTHEOSIS} Dark Apotheosis points">${Array.from({ length: APOTHEOSIS }, (_, i) => `<i class="${i < points ? "on" : ""}"></i>`).join("")}</div>`;
    const favoured = c.opb.enabled.favoured && !ch.done && !ch.heir
      ? `<div class="segs">${seg("favoured", "1", `Favoured of the Pantheon (+${FAVOURED})`, ch.favoured)}</div>` : "";

    let body = "";
    if (c.deploy) {
      body = `<p class="hint">${esc(TR.eye.effect)}</p>${T.ruleRef(TR.eye)}${favoured}
        <button class="secondary" data-action="champion-clear">Pick a different champion</button>`;
    } else if (ch.done) {
      body = `${card(TR[ch.done], { src: `Used · ${T.turnLabel(ch.turn)}` })}
        <div class="segs"><button class="secondary" data-action="apotheosis-undo">Take back Dark Apotheosis</button></div>`;
    } else if (ch.dead) {
      body = points > 0 && active(c, "sog-head")
        ? `<p class="hint status">The bearer of the Head of the Unworthy gains ${APOTHEOSIS} Dark Apotheosis points.</p>
          <button class="primary" data-action="inherit">Give the bearer ${APOTHEOSIS} points</button>`
        : '<p class="hint status">No more Dark Apotheosis points this battle.</p>';
    } else {
      const gain = `<p class="hint">Add D3 each time it uses a FIGHT ability, and at the end of your turn if it is contesting an objective wholly outside your territory. Tap what you rolled.</p>
        <div class="gain"><span>Add D3</span>${[1, 2, 3].map((n) => `<button data-action="gain" data-value="${n}" aria-label="Add ${plural(n, "point")}">+${n}</button>`).join("")}
          <button data-action="gain-random" title="Roll a D3 for me" aria-label="Roll a D3 for me">🎲</button>
          <button data-action="gain" data-value="-1" ${ch.earned > 0 ? "" : "disabled"} aria-label="Remove 1 point">−1</button>
          ${ch.last ? `<span class="muted" aria-live="polite">Last: +${ch.last}</span>` : ""}</div>${favoured}`;
      const choose = ready
        ? `<div class="always"><span class="tag">Dark Apotheosis is ready</span>
            <p class="hint">Once per battle, in any hero phase. Pick one.</p>${T.ruleRef(TR.apotheosis)}
            <div class="stack">
              ${card(TR.aura, { src: TR.aura.timing, extra: '<button class="primary" data-action="apotheosis" data-id="aura">Aura of Chaos</button>' })}
              ${card(TR.prince, { src: TR.prince.timing, extra: ch.god
                ? '<button class="primary" data-action="apotheosis" data-id="prince">Daemonhood</button>'
                : `<form class="inline" data-action="daemonhood"><select name="god" aria-label="Pledge to Chaos keyword for the Daemon Prince">${options(DATA.gods)}</select><button type="submit" class="small">Daemonhood</button></form>` })}
            </div></div>`
        : `<p class="footnote">${plural(APOTHEOSIS - points, "more point")} for Dark Apotheosis.</p>`;
      body = gain + choose;
    }
    const dead = c.deploy ? "" : `<div class="holder"><button class="small${ch.dead ? " active" : ""}" data-action="champion-dead" aria-pressed="${ch.dead}">${ch.dead ? "Champion is back" : "Mark champion dead"}</button></div>`;
    return `<section class="feature"><h2>${esc(title)}</h2>${meter}${body}${dead}</section>`;
  }

  function apotheosis(c, done, god) {
    const ch = c.champion;
    if (!ch || c.deploy || ch.done || ch.dead || pointsOf(c) < APOTHEOSIS) return;
    if (done === "prince" && !ch.god) {
      if (!GODS[god]) return;
      ch.god = god;
      ch.chose = true;
    }
    ch.done = done;
    ch.turn = c.turn;
  }

  const championActions = {
    champion(c, el) {
      const name = el.elements.hero.value;
      if (DATA.champions.includes(name)) c.champion = newChampion(name);
    },
    "champion-clear"(c) {
      c.champion = null;
    },
    "champion-dead"(c) {
      c.champion.dead = !c.champion.dead;
    },
    favoured(c) {
      c.champion.favoured = !c.champion.favoured;
    },
    gain(c, el) {
      const n = Number(el.dataset.value);
      c.champion.earned = clamp(c.champion.earned + n, 0, MAX_POINTS);
      c.champion.last = Math.max(0, n);
    },
    "gain-random"(c) {
      const n = d3();
      c.champion.earned = clamp(c.champion.earned + n, 0, MAX_POINTS);
      c.champion.last = n;
    },
    apotheosis: (c, el) => apotheosis(c, el.dataset.id === "prince" ? "prince" : "aura", ""),
    daemonhood: (c, el) => apotheosis(c, "prince", el.elements.god.value),
    "apotheosis-undo"(c) {
      const ch = c.champion;
      if (ch.chose) ch.god = "";
      Object.assign(ch, { done: "", turn: 0, chose: false });
    },
    inherit(c) {
      const old = c.champion;
      if (!old.dead || old.done || pointsOf(c) < 1 || !active(c, "sog-head")) return;
      c.champion = Object.assign(newChampion(HEIR), { earned: APOTHEOSIS, heir: old.heir || old.name });
    }
  };

  // ---------- Battletome: Pledges to Chaos ----------

  // c.units lists the units with a Pledge to Chaos keyword:
  // { n, name, god, turn, dead }. `turn` is 0 if it was picked before the
  // battle. The champion's keyword is in c.champion.god, a banner's comes
  // from the banner, and c.brand lists the Brand of the Unaligned's:
  // { god, turn }.
  function unitName(c, u) {
    const same = c.units.filter((x) => x.name === u.name);
    return u.name + (same.length > 1 ? ` ${same.indexOf(u) + 1}` : "");
  }

  const brandNow = (c) => c.brand[c.brand.length - 1] || null;
  const banners = (c) => ITEMS.filter((x) => x.god && c.opb.enabled[x.id]);
  const pledgedChampion = (c) => !!(c.champion && c.champion.god);

  // The gods that at least one living unit is pledged to.
  function godsPresent(c) {
    const on = new Set(c.units.filter((u) => !u.dead).map((u) => u.god));
    if (pledgedChampion(c) && !c.champion.dead) on.add(c.champion.god);
    banners(c).forEach((x) => active(c, x.id) && on.add(x.god));
    if (active(c, "soa-unaligned") && brandNow(c)) on.add(brandNow(c).god);
    return DATA.gods.filter((g) => on.has(g.id));
  }

  // One unit's line. `id` is its number, or "champion".
  function unitRow(name, note, god, id, dead, deploy) {
    const pick = `<select data-action="god" data-id="${id}" aria-label="Keyword of ${esc(name)}">${DATA.gods.map((g) => `<option value="${g.id}"${g.id === god ? " selected" : ""}>${esc(g.name)}</option>`).join("")}<option value="">Remove</option></select>`;
    const button = deploy ? "<span></span>"
      : `<button class="small${dead ? " active" : ""}" data-action="unit-dead" data-id="${id}" aria-pressed="${dead}" aria-label="${esc(name)} is dead">Dead</button>`;
    return `<div class="unit god-${god}${dead ? " dead" : ""}"><strong>${esc(name)}${note ? `<small>${esc(note)}</small>` : ""}</strong>${pick}${button}</div>`;
  }

  // A line for a keyword that comes from an enhancement.
  const fixedRow = (name, note, god, dead) =>
    `<div class="unit god-${god}${dead ? " dead" : ""}"><strong>${esc(name)}<small>${esc(note)}</small></strong><span>${esc(GODS[god].name)}</span><span></span></div>`;

  function brandPicker(c) {
    if (c.deploy || !active(c, "soa-unaligned")) return "";
    const now = brandNow(c);
    return `<div class="always"><span class="tag">Brand of the Unaligned</span>
        <p class="hint">In your hero phase, swap this unit's keyword for one you haven't picked for it this battle.</p>
        <div class="segs wrap">${DATA.gods.map((g) => {
          const mine = now && now.god === g.id;
          const off = mine ? now.turn !== c.turn : c.perTurn.brand || c.brand.some((x) => x.god === g.id);
          return seg("brand", g.id, esc(g.name), mine, off ? " disabled" : "");
        }).join("")}</div></div>`;
  }

  function pledgePanel(c) {
    const ch = c.champion;
    const rows = [
      pledgedChampion(c) ? unitRow(championName(c), "Your champion", ch.god, "champion", ch.dead, c.deploy) : "",
      ...c.units.map((u) => unitRow(unitName(c, u), u.turn ? T.turnLabel(u.turn) : "Before the battle", u.god, u.n, u.dead, c.deploy)),
      ...banners(c).map((x) => fixedRow(x.name, "Ensorcelled Banner", x.god, !active(c, x.id))),
      c.opb.enabled["soa-unaligned"] && brandNow(c) ? fixedRow("Brand of the Unaligned", T.turnLabel(brandNow(c).turn), brandNow(c).god, !active(c, "soa-unaligned")) : ""
    ].join("");
    const canPledge = ch && !ch.god && !ch.dead && ch.done !== "prince";
    const who = c.deploy ? asOptions([DATA.prince])
      : (canPledge ? [{ id: "champion", name: `Your champion (${ch.name})` }] : []).concat(asOptions([...DATA.units.slice(0, -1), ...DATA.champions.slice(0, -1), DATA.prince].sort()), asOptions(DATA.units.slice(-1)));
    const form = !c.deploy && c.perTurn.pledge
      ? '<p class="hint status">Pledge to Chaos used this turn.</p>'
      : `<form class="inline" data-action="pledge">
          <select name="unit" aria-label="Unit to pledge">${options(who)}</select>
          <select name="god" aria-label="Pledge to Chaos keyword">${options(DATA.gods)}</select>
          <button type="submit" class="small">${c.deploy ? "Add" : "Pledge"}</button>
        </form>`;
    const present = godsPresent(c);
    return fold("pledges", "Pledges to Chaos", true,
      `<p class="hint">${esc(c.deploy ? "Daemon Princes can have a keyword before the battle. Add yours here. Other units pledge during the battle." : `${TR.pledge.timing}. ${TR.pledge.effect}`)}</p>${c.deploy ? "" : T.ruleRef(TR.pledge)}
      ${rows ? `<div class="units">${rows}</div>` : c.deploy ? "" : '<p class="hint status">No units pledged yet.</p>'}
      ${form}${brandPicker(c)}
      ${present.length && !c.deploy ? `<div class="stack explain">${present.map((g) => card(g.rule, { src: srcOf(g.rule) })).join("")}</div>` : ""}`);
  }

  const pledgeActions = {
    pledge(c, el) {
      const name = el.elements.unit.value;
      const god = el.elements.god.value;
      if (!GODS[god] || (!c.deploy && c.perTurn.pledge)) return;
      if (name === "champion") {
        if (!c.champion || c.champion.god || c.champion.dead) return;
        c.champion.god = god;
        c.champion.pledged = c.turn;
      } else c.units.push({ n: Math.max(0, ...c.units.map((u) => u.n)) + 1, name, god, turn: c.deploy ? 0 : c.turn, dead: false });
      if (!c.deploy) c.perTurn.pledge = true;
    },
    // Changes a unit's keyword, or takes it away. Taking back this turn's
    // pledge lets you make it again.
    god(c, el) {
      const god = el.value;
      if (el.dataset.id === "champion") {
        c.champion.god = god;
        if (!god && c.champion.pledged === c.turn) delete c.perTurn.pledge;
        return;
      }
      const u = c.units.find((x) => x.n === Number(el.dataset.id));
      if (!u) return;
      if (GODS[god]) {
        u.god = god;
        return;
      }
      c.units = c.units.filter((x) => x !== u);
      if (u.turn === c.turn && !c.deploy) delete c.perTurn.pledge;
    },
    "unit-dead"(c, el) {
      const u = el.dataset.id === "champion" ? c.champion : c.units.find((x) => x.n === Number(el.dataset.id));
      if (u) u.dead = !u.dead;
    },
    brand(c, el) {
      const god = el.dataset.value;
      const now = brandNow(c);
      if (now && now.god === god) {
        if (now.turn !== c.turn) return;
        c.brand.pop();
        delete c.perTurn.brand;
      } else if (GODS[god] && !c.perTurn.brand && !c.brand.some((x) => x.god === god)) {
        c.brand.push({ god, turn: c.turn });
        c.perTurn.brand = true;
      }
    }
  };

  // ---------- Battletome: Nexus Chaotica ----------

  function nexusPanel(c) {
    if (!c.opb.enabled.nexus || c.deploy) return "";
    const drawn = c.perTurn["n-draw"];
    return `<section class="panel">
        <h2>Nexus Chaotica: ${c.power} of ${NEXUS.max} power points</h2>
        <p class="hint">${esc(NEXUS.draw.effect)} In your hero phase.</p>
        ${drawn ? `<p class="hint status">Drew ${drawn} this turn.</p>` : T.dice("draw", "draw-random", 0)}
        ${counter("power", c.power, NEXUS.max, "power point")}
        <div class="stack">${NEXUS.spend.map((x) => spendCard(x, "nexus-spend",
          c.perTurn[x.id] ? "Used this turn" : c.power < x.cost ? `Needs ${x.cost - c.power} more` : "", "power point", x.timing)).join("")}</div>
      </section>`;
  }

  const draw = (c, n) => {
    if (c.perTurn["n-draw"]) return;
    c.power = clamp(c.power + n, 0, NEXUS.max);
    c.perTurn["n-draw"] = n;
  };

  const nexusActions = {
    draw: (c, el) => draw(c, Number(el.dataset.value)),
    "draw-random": (c) => draw(c, T.d6()),
    power(c, el) {
      c.power = clamp(c.power + Number(el.dataset.value), 0, NEXUS.max);
    },
    "nexus-spend"(c, el) {
      const x = NEXUS.spend.find((y) => y.id === el.dataset.id);
      if (!x || c.perTurn[x.id] || c.power < x.cost) return;
      c.power -= x.cost;
      c.perTurn[x.id] = true;
    }
  };

  // ---------- Battletome ----------

  const onceItems = (c) => T.pickedRules(DATA.options, "battle", c);
  const perTurnItems = (c) => godsPresent(c).filter((g) => g.perTurn).map((g) => g.rule)
    .concat(T.formationTurn(DATA.formations, c), T.pickedRules(DATA.options, "turn", c));

  const defiledPanel = (c) => (c.formation === "godswrath"
    ? `<div class="always"><span class="tag">Objectives with a defiled token</span><div>${counter("defiled", c.defiled, MAX_DEFILED, "defiled token")}</div></div>` : "");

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
      champion: prev && prev.champion ? newChampion(prev.champion.heir || prev.champion.name) : null,
      units: ((prev && prev.units) || []).filter((u) => u.turn === 0).map((u) => Object.assign({}, u, { dead: false })),
      brand: [],
      power: 0,
      defiled: 0,
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Pick your champion for Eye of the Gods, then your battle formation and enhancements below.") +
          championPanel(c) + pledgePanel(c) + armyPanel(c) + T.loresPanel(DATA.lores);
      }
      return `${championPanel(c)}
        <section class="panel turn">
          <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${T.TURNS})</small></h2>
          ${T.pips(c.turn, T.TURNS, true)}
          ${T.onceReminder(once, c, battletome)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${defiledPanel(c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${pledgePanel(c)}${nexusPanel(c)}${once.length ? T.oncePanel(once, c, battletome) : ""}${armyPanel(c)}${T.loresPanel(DATA.lores)}`;
    },
    actions: Object.assign({
      turn: stepTurn(T.TURNS),
      defiled(c, el) {
        c.defiled = clamp(c.defiled + Number(el.dataset.value), 0, MAX_DEFILED);
      }
    }, championActions, pledgeActions, nexusActions)
  };

  // ---------- Bloodwind Legion: the Eye of the Gods table ----------

  // c.gifts is unit id -> the abilities it has. c.roll is the roll being set
  // up, { why, unit }, and c.result the last one, { unit, n, gift }, where
  // `gift` is empty on a 1, or on a 6 until it is chosen.
  function eyeWidget(S) {
    const GIFTS = T.byId(S.gifts);
    const UNITS = T.byId(S.units);
    const ROLLS = T.byId(S.rolls);
    const alive = (c, u) => !T.silenced(u, c);
    const used = (c, r) => (r.regiment ? c.opb.used[r.id] : c.perTurn[r.id]);
    const rolls = (c) => S.rolls.filter((r) => !r.regiment || c.regiment === r.regiment);
    const canRoll = (c, r) => !used(c, r) && (!r.unit || alive(c, UNITS[r.unit]));
    const unitsFor = (c, r) => S.units.filter((u) => alive(c, u) && (!r.unit || u.id === r.unit) && (!r.regiment || u.warriors));
    const waiting = (c) => !!(c.result && c.result.n === 6 && !c.result.gift);
    const why = (c) => rolls(c).find((r) => r.id === c.roll.why && canRoll(c, r)) || null;
    const unit = (c, r) => {
      const list = unitsFor(c, r);
      return list.find((u) => u.id === c.roll.unit) || (list.length === 1 ? list[0] : null);
    };
    const give = (c, id, gift) => {
      c.gifts[id] = (c.gifts[id] || []).filter((g) => g !== gift).concat(gift);
    };

    function roll(c, n) {
      const r = !c.deploy && !waiting(c) && why(c);
      const u = r && unit(c, r);
      if (!u) return;
      const gift = S.gifts.find((g) => g.roll === n);
      if (gift) give(c, u.id, gift.id);
      c.result = { unit: u.id, n, gift: gift ? gift.id : "" };
      if (r.regiment) c.opb.used[r.id] = T.turnLabel(c.turn);
      else c.perTurn[r.id] = true;
      c.roll = { why: "", unit: "" };
    }

    function rollPanel(c) {
      if (waiting(c)) {
        return `<div class="outcome"><strong>Champion of Chaos.</strong> Pick any ability for the ${esc(UNITS[c.result.unit].name)}.
            <div class="segs wrap">${S.gifts.map((g) => seg("gift", g.id, esc(g.name), false)).join("")}</div></div>`;
      }
      const r = why(c);
      const u = r && unit(c, r);
      const last = c.result
        ? `<p class="outcome">${esc(UNITS[c.result.unit].name)} rolled ${c.result.n}: <strong>${esc(c.result.gift ? GIFTS[c.result.gift].name : "Snubbed by the Gods")}</strong>.</p>` : "";
      return `<div class="segs wrap">${rolls(c).map((x) => seg("roll-why", x.id, `${esc(x.name)} <small>${esc(used(c, x) ? "Used" : x.timing)}</small>`, r === x, canRoll(c, x) ? "" : " disabled")).join("")}</div>
        ${r ? `${r.need ? `<p class="hint status">${esc(r.need)}</p>` : ""}
          <h3>Unit</h3><div class="segs wrap">${unitsFor(c, r).map((x) => seg("roll-unit", x.id, esc(x.name), u === x)).join("")}</div>` : ""}
        ${u ? `<h3>Roll for the ${esc(u.name)}</h3>${T.dice("eye-roll", "eye-random", 0)}` : ""}
        ${r ? "" : last}`;
    }

    return {
      fresh: () => ({ gifts: {}, roll: { why: "", unit: "" }, result: null }),
      panel(c) {
        const row = (u) => {
          const dead = !alive(c, u);
          const gifts = (c.gifts[u.id] || []).map((id) => `<span class="gift god-${id}">${esc(GIFTS[id].name)}: ${esc(GIFTS[id].effect)}</span>`).join("");
          return `<div class="unit short${dead ? " dead" : ""}"><strong>${esc(u.name)}</strong>
              <button class="small${dead ? " active" : ""}" data-action="holder-dead" data-id="${u.id}" aria-pressed="${dead}" aria-label="${esc(u.name)} is dead">Dead</button></div>
            ${gifts && !dead ? `<div class="gifts">${gifts}</div>` : ""}`;
        };
        return `<section class="feature">
            <h2>Eye of the Gods</h2>
            <p class="hint">${esc(S.eyeHint)}</p>
            <ul class="effect"><li>1: nothing</li>${S.gifts.map((g) => `<li>${g.roll}: ${esc(g.name)}, ${esc(g.effect)}</li>`).join("")}<li>6: pick any</li></ul>
            ${c.deploy ? "" : rollPanel(c)}
            ${c.deploy ? "" : `<div class="units">${S.units.map(row).join("")}</div>`}
          </section>`;
      },
      actions: {
        "roll-why"(c, el) {
          const id = el.dataset.value;
          c.roll = { why: ROLLS[id] && c.roll.why !== id ? id : "", unit: "" };
        },
        "roll-unit"(c, el) {
          c.roll.unit = el.dataset.value;
        },
        "eye-roll": (c, el) => roll(c, Number(el.dataset.value)),
        "eye-random": (c) => roll(c, T.d6()),
        gift(c, el) {
          const id = el.dataset.value;
          if (!GIFTS[id] || !waiting(c)) return;
          give(c, c.result.unit, id);
          c.result.gift = id;
        }
      }
    };
  }

  // ---------- Darkoath Raiders: Oaths of Darkness ----------

  // c.perTurn.oath is this turn's oath: "sworn", "scored" or "spent". c.kept
  // counts the scored cards set aside with their command still to use.
  function oathWidget(S) {
    const NOTES = {
      sworn: "Your oath is sworn for this turn.",
      scored: "Oath fulfilled. The card is set aside.",
      spent: "You used the command on your oath, so the card is discarded."
    };
    return {
      fresh: () => ({ kept: 0 }),
      panel(c) {
        const oath = c.perTurn.oath;
        const buttons = c.deploy ? ""
          : !oath ? '<button class="primary" data-action="oath" data-value="sworn">Swear an oath</button>'
          : `<p class="hint status">${esc(NOTES[oath])}</p>${oath === "sworn"
              ? '<div class="segs wrap"><button data-action="oath" data-value="scored">Battle tactic scored</button><button data-action="oath" data-value="spent">Command used</button><button data-action="oath" data-value="">Take back</button></div>'
              : ""}`;
        return `<section class="feature">
            <h2>Oaths of Darkness</h2>
            <p class="hint">${esc(S.oathHint)}</p>
            ${buttons}
            ${c.deploy ? "" : `<div class="always"><span class="tag">Fulfilled oaths set aside: ${c.kept}</span>
              <div><button data-action="kept" ${c.kept ? "" : "disabled"}>Use the command on one</button></div></div>`}
          </section>`;
      },
      actions: {
        oath(c, el) {
          const next = el.dataset.value;
          if (next === "sworn" ? c.perTurn.oath : c.perTurn.oath !== "sworn") return;
          if (next) c.perTurn.oath = next;
          else delete c.perTurn.oath;
          if (next === "scored") c.kept += 1;
        },
        kept(c) {
          c.kept = Math.max(0, c.kept - 1);
        }
      }
    };
  }

  // ---------- Spearhead ----------

  function spearheadMode(id, slot, widgetOf) {
    const S = DATA.spearheads[id];
    const W = widgetOf(S);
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

    // The Chaos Knights that arrive later in the battle.
    function reserve(c) {
      if (!S.reserve) return "";
      const arrived = c.opb.used[S.once[0].id];
      const ready = T.roundOf(c.turn) >= S.reserve.from;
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
          return T.deployPanel(items, c, mode, `Pick your regiment ability and enhancement below.${S.reserve ? ` ${S.reserve.waiting}` : ""}`) + choose(c) + W.panel(c);
        }
        return `${W.panel(c)}
          <section class="panel turn">
            <h2>Battle round ${T.roundOf(c.turn)} · Turn ${T.turnInRound(c.turn)} <small>(turn ${c.turn} of ${SPEARHEAD_TURNS})</small></h2>
            ${T.pips(c.turn, SPEARHEAD_TURNS, true)}
            ${reserve(c)}
            ${T.onceReminder(items, c, mode)}
            ${T.perTurnList(perTurn(c), c)}
            ${turnNav(c.turn, SPEARHEAD_TURNS)}
          </section>
          ${items.length ? T.oncePanel(items, c, mode) : ""}${choose(c)}`;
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

  // The Swords of Chaos: c.demands is battle round -> the Demand picked.
  function demandsPanel(army, c) {
    const round = T.roundOf(c.turn);
    if (!round) return "";
    const picked = army.demands.find((x) => x.id === c.demands[round]);
    return `<section class="feature">
        <h2>${picked ? esc(picked.rule.name) : `Pick a Demand for battle round ${round}`}</h2>
        <div class="segs wrap">${army.demands.map((x) => seg("demand", x.id, esc(x.name), picked === x)).join("")}</div>
        ${picked ? `<div class="options picked">${card(picked.rule, { src: picked.rule.timing })}</div>` : ""}
      </section>`;
  }

  // Tribes of the Snow Peaks: c.points is the oath points left.
  function oathsPanel(army, c) {
    if (!c.turn) return "";
    return `<section class="feature">
        <h2>Oath points: ${c.points}</h2>
        <p class="hint">Gain 1 each time a unit fulfils an oath from its warscroll. A unit can be picked for only one OATH ability each turn.</p>
        ${counter("oath-points", c.points, MAX_POINTS, "oath point")}
        <div class="stack">${army.oaths.map((x) => spendCard(x, "oath-spend",
          c.perTurn[x.id] ? "Used this turn" : c.points < x.cost ? `Needs ${x.cost - c.points} more` : "", "oath point", x.repeat ? `Once per phase · ${x.timing}` : x.timing)).join("")}</div>
      </section>`;
  }

  const OATHS = T.byId(DATA.armies.flatMap((a) => a.oaths || []));

  T.start({
    faction: "Slaves to Darkness",
    key: "slaves-tracker-v1",
    undoKey: "slaves-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Slaves to Darkness ones, so Eye of the Gods, Dark Apotheosis, Pledge to Chaos, and the battletome's formations, enhancements and lores don't apply.",
    freshArmy: (army) => (army.widget === "demands" ? { demands: {} } : army.widget === "oaths" ? { points: 0 } : {}),
    armyPanel: (army, c) => (army.widget === "demands" ? demandsPanel(army, c) : army.widget === "oaths" ? oathsPanel(army, c) : ""),
    armyActions: {
      demand(c, el) {
        const round = T.roundOf(c.turn);
        if (c.demands[round] === el.dataset.value) delete c.demands[round];
        else c.demands[round] = el.dataset.value;
      },
      "oath-points"(c, el) {
        c.points = clamp(c.points + Number(el.dataset.value), 0, MAX_POINTS);
      },
      "oath-spend"(c, el) {
        const x = OATHS[el.dataset.id];
        if (!x || c.perTurn[x.id] || c.points < x.cost) return;
        c.points -= x.cost;
        if (!x.repeat) c.perTurn[x.id] = true;
      }
    },
    modes: [battletome, spearheadMode("bloodwind", "bw", eyeWidget), spearheadMode("raiders", "dr", oathWidget)]
  });
})();
