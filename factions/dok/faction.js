// Daughters of Khaine: anointed hero, blood rites and Blessings of Khaine
// (battletome), Armies of Renown counters, and Heartflayer Troupe (Spearhead).
// The Khainite Shadow Coven comes from data.js through the core.
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.DOK_DATA;
  const { esc, card, seg, fold, check } = T;

  const RITES = T.byId(DATA.rites);
  const BLESSINGS = T.byId(DATA.blessings);
  const HEROES = T.byId(DATA.heroes);

  // Battletome turns are saved counting from 0, as on the old site, so turn
  // `t` here is core turn `t + 1`.
  const label = (t) => T.turnLabel(t + 1);

  // ---------- Battletome ----------

  const maxPicks = (bt) => (bt.options.bloodHags && bt.current.hagOffering ? 2 : 1);
  const inactiveBlessings = (bt) => DATA.blessings.filter((b) => !bt.active.includes(b.id));

  // Older saves stored the hero's name instead of its id.
  function heroOf(entry) {
    if (!entry) return null;
    return HEROES[entry.hero] || DATA.heroes.find((h) => h.name === entry.name) || HEROES.other;
  }

  // Once-per-battle abilities in the army. Ones that need Blessings of Khaine
  // used a number of times say how many so far.
  const onceItems = (bt) =>
    DATA.oncePerBattle
      .filter((a) => bt.opb.enabled[a.id])
      .map((a) =>
        a.needsUses
          ? Object.assign({}, a, { effect: `${a.effect} Used so far: ${bt.uses} of ${a.needsUses}${bt.uses >= a.needsUses ? " (ready)" : ""}.` })
          : a
      )
      .concat(T.pickedRules(DATA.options, "battle", bt));
  const perTurnItems = (bt) => DATA.perTurn.concat(T.formationTurn(DATA.formations, bt), T.pickedRules(DATA.options, "turn", bt));

  function renderActive(bt) {
    const active = bt.active.map((id) => BLESSINGS[id]);
    const notes = [`Blessings of Khaine used <strong>${bt.uses}</strong> time${bt.uses === 1 ? "" : "s"} · ${active.length} of ${DATA.blessings.length} blessings active.`];
    if (bt.anointed && bt.anointed.honoured) {
      notes.push(`<span class="accent">Honoured Among Sects:</span> ${esc(heroOf(bt.anointed).name)} treats all seven blessings as active.`);
    }
    return `<section class="feature">
      <span class="tag">Active Blessings of Khaine</span>
      ${active.length
        ? `<div class="options">${active.map((b) => card(b)).join("")}</div>`
        : '<p class="muted">No blessings active yet.<span class="explain"> Perform a blood rite, then activate a blessing at the end of the turn.</span></p>'}
      <p class="footnote">${notes.join("<br>")}</p>
    </section>`;
  }

  // Exalted abilities the anointed hero has: its own, plus those of every
  // destroyed anointed hero (Anointed Ritualist).
  function exaltedList(bt) {
    const seen = new Set();
    const out = [];
    const add = (entry, inherited) => {
      const h = heroOf(entry);
      if (!h || !h.exalted || seen.has(h.id)) return;
      seen.add(h.id);
      out.push({ hero: h, inherited });
    };
    add(bt.anointed, false);
    bt.anointedLog.forEach((e) => add(e, true));
    return out;
  }

  function exaltedCard(x, bt) {
    const a = x.hero.exalted;
    let extra = `<p class="card-when">${esc(a.timing)}</p>`;
    if (a.scalesWithUses) {
      const on = bt.uses >= a.scalesWithUses;
      extra += `<p class="footnote">${on ? '<span class="accent">Upgraded:</span> ' : ""}Blessings of Khaine used ${bt.uses} of ${a.scalesWithUses} times${on ? ", so pick two effects" : ""}.</p>`;
    }
    return card(a, { src: x.inherited ? `Inherited from ${x.hero.name}` : x.hero.name, cls: x.inherited ? "inherited" : "", extra });
  }

  function renderAnointed(bt) {
    const past = bt.anointedLog.length
      ? `<p class="footnote">Fallen anointed: ${bt.anointedLog
          .map((a) => `${esc(heroOf(a).name)} (${esc(label(a.from))} → slain ${esc(label(a.to))})`)
          .join("; ")}</p>`
      : "";
    if (!bt.anointed) {
      const inherited = exaltedList(bt);
      const hint = bt.anointedLog.length
        ? "Bloody Succession: your anointed hero was destroyed. Anoint a new non-Unique Daughters of Khaine Hero now. They inherit the Exalted abilities listed below."
        : "Anointed Ritualist: at the start of the first battle round, pick a non-Unique Daughters of Khaine Hero to anoint.";
      const options = DATA.heroes
        .map((h) => `<option value="${esc(h.id)}">${esc(h.name)}${h.exalted ? ` · ${esc(h.exalted.name)}` : ""}</option>`)
        .join("");
      return `<section class="panel">
        <h2>Anointed hero</h2>
        <p class="hint">${hint}</p>
        <form class="inline" data-action="anoint">
          <select name="hero" required aria-label="Hero to anoint"><option value="">Pick a hero…</option>${options}</select>
          <button type="submit" class="small">Anoint</button>
        </form>
        ${inherited.length ? `<h3>Exalted abilities waiting for a successor</h3><div class="options">${inherited.map((x) => exaltedCard(x, bt)).join("")}</div>` : ""}
        ${past}
      </section>`;
    }
    const ex = exaltedList(bt);
    return `<section class="panel">
      <h2>Anointed hero</h2>
      <p class="anointed-name">${esc(heroOf(bt.anointed).name)} <small>since ${esc(label(bt.anointed.from))}</small></p>
      ${ex.length
        ? `<h3>Exalted abilities <small>${ex.length}</small></h3>
          <p class="hint">Your anointed hero uses its own Exalted ability and the Exalted abilities of every anointed hero that has been destroyed.</p>
          <div class="options">${ex.map((x) => exaltedCard(x, bt)).join("")}</div>`
        : '<p class="hint">This hero has no Exalted ability in the tracker.</p>'}
      ${check("honoured", "honoured", bt.anointed.honoured, "Has Honoured Among Sects", "Heroic trait: while anointed, all blessings apply to this hero as if active.")}
      <button class="danger" data-action="anointed-slain" ${bt.finished ? "disabled" : ""}>Anointed hero destroyed</button>
      <p class="footnote explain">Logs a blood rite for this turn and lets you anoint a successor (Bloody Succession).</p>
      ${past}
    </section>`;
  }

  function renderTurn(bt) {
    if (bt.finished) {
      return `<section class="panel turn"><h2>The battle is over</h2>
        ${T.pips(T.TURNS + 1, T.TURNS, true)}
        <p class="hint">Press New battle to start again. Your army options are kept.</p></section>`;
    }
    const cur = bt.current;
    const n = bt.turn + 1;
    const rites = DATA.rites
      .filter((r) => r.id !== "anointed-slain")
      .map((r) => `<button class="rite" data-action="rite" data-id="${esc(r.id)}"><strong>${esc(r.name)}</strong><small>${esc(r.text)}</small></button>`)
      .join("");
    const logged = cur.rites.length
      ? `<ol class="rites-logged">${cur.rites
          .map((id, i) => `<li>${esc(RITES[id].name)} <button class="link" data-action="unrite" data-value="${i}" aria-label="Remove ${esc(RITES[id].name)}">remove</button></li>`)
          .join("")}</ol>`
      : '<p class="muted">No blood rites yet this turn.</p>';

    const inactive = inactiveBlessings(bt);
    let blessings;
    if (!cur.rites.length) {
      blessings = '<p class="hint status">Perform at least one blood rite this turn to activate a blessing at the end of it.</p>';
    } else if (!inactive.length) {
      blessings = '<p class="hint status">All seven blessings are already active.</p>';
    } else {
      const two = maxPicks(bt) === 2;
      blessings = `<p class="hint status">Pick ${two ? "up to two blessings that are" : "one blessing that is"} not already active.</p>
        ${bt.options.bloodHags ? check("hag", "hag", cur.hagOffering, "Crimson Offerings", "A Blood Hags unit's combat attacks destroyed an enemy unit this turn: pick two blessings instead of one.") : ""}
        <div class="options">${inactive.map((b) => card(b, { select: "pick", selected: cur.picks.includes(b.id) })).join("")}</div>`;
    }

    const last = n === T.TURNS;
    const names = cur.picks.map((id) => BLESSINGS[id].name).join(" and ");
    const end = `${last ? "End battle" : "End turn"}${names ? ` and activate ${esc(names)}` : ""}`;

    return `<section class="panel turn">
      <h2>Battle round ${T.roundOf(n)} · Turn ${T.turnInRound(n)} <small>(turn ${n} of ${T.TURNS})</small></h2>
      ${T.pips(n, T.TURNS, true)}
      ${T.onceReminder(onceItems(bt), bt, battletome)}
      ${T.perTurnList(perTurnItems(bt), bt)}
      <h3>Blood rites performed</h3>
      <p class="hint">Tap a rite each time you perform one. Only one blood rite per destroyed unit.</p>
      ${T.ruleRef(DATA.ritesRule)}
      <div class="rites">${rites}</div>
      ${logged}
      <h3>End of turn: Blessings of Khaine</h3>
      ${blessings}
      <button class="primary" data-action="end-turn">${end}</button>
    </section>`;
  }

  const renderArmy = (bt) =>
    fold("army", "Your army", !!bt.deploy,
      T.armyPicks(DATA, bt,
        T.pickSection("Units", bt.options.bloodHags && "Blood Hags",
          check("opt", "bloodHags", bt.options.bloodHags, "Blood Hags in my army", "Adds the Crimson Offerings option to pick two blessings in one turn.")) +
        T.pickSection("Once-per-battle abilities", DATA.oncePerBattle.filter((a) => bt.opb.enabled[a.id]).map((a) => a.name).join(", "),
          `<div class="checks">${DATA.oncePerBattle.map((a) => check("once-enable", a.id, bt.opb.enabled[a.id], a.name, a.source)).join("")}</div>`)));

  function renderHistory(bt) {
    if (!bt.history.length) return "";
    const names = (ids, lookup) => (ids.length ? ids.map((id) => lookup[id].name).join(", ") : "—");
    const rows = bt.history.map((h) => [label(h.turn), names(h.rites, RITES), names(h.blessings, BLESSINGS)]);
    return fold("log", "Battle log", false, T.history(["Turn", "Blood rites", "Blessing"], rows));
  }

  function endTurn(bt) {
    const cur = bt.current;
    const picks = cur.rites.length ? cur.picks.slice(0, maxPicks(bt)) : [];
    bt.history.push({ turn: bt.turn, rites: cur.rites.slice(), blessings: picks });
    picks.forEach((id) => {
      if (!bt.active.includes(id)) bt.active.push(id);
    });
    if (picks.length) bt.uses += 1;
    bt.current = { rites: [], hagOffering: false, picks: [] };
    bt.perTurn = {};
    if (bt.turn >= T.TURNS - 1) bt.finished = true;
    else bt.turn += 1;
  }

  const battletome = {
    id: "battletome",
    slot: "bt",
    picks: DATA, // battle formations and options, for the season dropdown
    name: "Battletome",
    fresh: (prev) => ({
      deploy: true,
      options: prev ? Object.assign({}, prev.options) : { bloodHags: false },
      formation: (prev && prev.formation) || "",
      perTurn: {},
      opb: T.freshOnce(prev),
      turn: 0,
      finished: false,
      anointed: null, // { hero, honoured, from }
      anointedLog: [], // { hero, from, to }
      current: { rites: [], hagOffering: false, picks: [] },
      active: [],
      uses: 0,
      history: [] // { turn, rites, blessings }
    }),
    // Old saves: `once` held the abilities in the army, and `used` the turn
    // number each was used in.
    upgrade(bt) {
      if (bt.once) {
        Object.keys(bt.once).forEach((id) => {
          if (!(id in bt.opb.enabled)) bt.opb.enabled[id] = !!bt.once[id];
        });
        delete bt.once;
      }
      if (bt.used) {
        Object.keys(bt.used).forEach((id) => {
          const t = bt.used[id];
          if (t != null) bt.opb.used[id] = typeof t === "number" ? label(t) : String(t);
        });
        delete bt.used;
      }
      if (!bt.options) bt.options = { bloodHags: false };
      if (!bt.perTurn) bt.perTurn = {};
      T.upgradeFormation(DATA.formations, bt);
    },
    turnLabel: (bt) => (bt.deploy ? T.turnLabel(0) : label(bt.turn)),
    render(bt) {
      const once = onceItems(bt);
      if (bt.deploy) {
        return T.deployPanel(once, bt, battletome, "Pick your battle formation and tick your enhancements below. You anoint a hero at the start of battle round 1.") + renderArmy(bt) + T.loresPanel(DATA.lores);
      }
      return renderActive(bt) + renderAnointed(bt) + renderTurn(bt) + T.oncePanel(once, bt, battletome) + renderHistory(bt) + renderArmy(bt) + T.loresPanel(DATA.lores);
    },
    actions: {
      opt(bt, el) {
        bt.options[el.dataset.id] = el.checked;
      },
      anoint(bt, el) {
        const hero = el.elements.hero.value;
        if (!HEROES[hero] || bt.anointed) return;
        bt.anointed = { hero, honoured: false, from: bt.turn };
      },
      honoured(bt, el) {
        if (bt.anointed) bt.anointed.honoured = el.checked;
      },
      "anointed-slain"(bt) {
        if (!bt.anointed || bt.finished) return;
        bt.anointedLog.push({ hero: heroOf(bt.anointed).id, from: bt.anointed.from, to: bt.turn });
        bt.anointed = null;
        bt.current.rites.push("anointed-slain");
      },
      rite(bt, el) {
        bt.current.rites.push(el.dataset.id);
      },
      unrite(bt, el) {
        bt.current.rites.splice(Number(el.dataset.value), 1);
        if (!bt.current.rites.length) bt.current.picks = [];
      },
      hag(bt, el) {
        bt.current.hagOffering = el.checked;
        bt.current.picks = bt.current.picks.slice(0, maxPicks(bt));
      },
      pick(bt, el) {
        const cur = bt.current;
        const id = el.dataset.id;
        const max = maxPicks(bt);
        if (cur.picks.includes(id)) cur.picks = cur.picks.filter((p) => p !== id);
        else if (max === 1) cur.picks = [id];
        else if (cur.picks.length < max) cur.picks.push(id);
        else cur.picks = [cur.picks[1], id];
      },
      "end-turn"(bt) {
        if (bt.finished) return;
        const cur = bt.current;
        if (cur.rites.length && !cur.picks.length && inactiveBlessings(bt).length &&
          !window.confirm("You performed a blood rite but haven't picked a blessing. End the turn anyway?")) return;
        endTurn(bt);
        return "top";
      }
    }
  };

  // ---------- Armies of Renown: own counters ----------

  function renderArena(c) {
    const range = DATA.bloodFlowRange[Math.min(Math.max(T.roundOf(c.turn), 1), T.ROUNDS) - 1];
    return `<section class="panel">
      <h2>Arena of Slaughter</h2>
      <p class="hint">Count every unit destroyed, friendly or enemy. Bonuses apply to friendly Champions of the Arena units for the rest of the battle.</p>
      <div class="counter">
        <button class="small" data-action="arena" data-value="-1" aria-label="One fewer destroyed unit" ${c.arena ? "" : "disabled"}>−</button>
        <span class="count">${c.arena}</span><span class="muted">units destroyed</span>
        <button class="small" data-action="arena" data-value="1" aria-label="One more destroyed unit">+</button>
      </div>
      <ul class="ladder">${DATA.arena.map((a) => `<li class="${c.arena >= a.at ? "on" : ""}"><span class="badge">${a.at}</span> <span class="explain">${esc(a.effect)}</span></li>`).join("")}</ul>
      <p class="footnote">Let the Blood Flow: ${c.turn ? "this round" : "in battle round 1"} the effects also apply to Champions wholly within <strong>${range}"</strong> of a friendly Shrine of Dark Tribute.</p>
    </section>`;
  }

  function renderCauldrons(c) {
    const rows = c.cauldrons
      .map((x, i) => `<div class="status-row">
          <span>${esc(x.type)}</span>
          <span class="segs">${seg("cauldron-set", i, "Empty", !x.full, ' data-full="0"')}${seg("cauldron-set", i, "Full", x.full, ' data-full="1"')}
            <button class="link" data-action="cauldron-remove" data-value="${i}">remove</button>
          </span>
        </div>`)
      .join("");
    const full = c.cauldrons.filter((x) => x.full).length;
    return `<section class="panel">
      <h2>Cauldrons of Blood <small>${full} of ${c.cauldrons.length} full</small></h2>
      <p class="hint">Plumes of Auspicious Smoke: cauldrons start empty. ${esc(DATA.cauldronFull)}</p>
      ${rows || '<p class="muted">Add the cauldrons in your army.</p>'}
      <div class="segs wrap add-row">${DATA.cauldronTypes
        .map((t) => `<button class="small" data-action="cauldron-add" data-value="${esc(t)}">+ ${esc(t)}</button>`)
        .join("")}</div>
    </section>`;
  }

  const freshArmy = (army, prev) => {
    if (army.widget === "arena") return { arena: 0 };
    if (army.widget === "cauldrons") {
      return { cauldrons: prev && prev.cauldrons ? prev.cauldrons.map((x) => ({ type: x.type, full: false })) : [] };
    }
    return {};
  };

  // Old saves kept `enabled` and `used` (turn numbers) on the army itself,
  // and gave every army both an arena count and a cauldron list.
  function upgradeArmy(army, c) {
    if (c.enabled) {
      Object.keys(c.enabled).forEach((id) => {
        if (!(id in c.opb.enabled)) c.opb.enabled[id] = !!c.enabled[id];
      });
      delete c.enabled;
    }
    if (c.used) {
      Object.keys(c.used).forEach((id) => {
        const t = c.used[id];
        if (t != null) c.opb.used[id] = typeof t === "number" ? T.turnLabel(t) : String(t);
      });
      delete c.used;
    }
    if (army.widget === "arena") {
      if (typeof c.arena !== "number") c.arena = 0;
    } else delete c.arena;
    if (army.widget === "cauldrons") {
      if (!Array.isArray(c.cauldrons)) c.cauldrons = [];
    } else delete c.cauldrons;
    if (typeof c.turn !== "number") c.turn = 0;
  }

  // ---------- Spearhead: Heartflayer Troupe ----------

  function spearheadLevel(sp) {
    const fromEpiphany = sp.epiphanyRound != null && sp.round === sp.epiphanyRound ? sp.round + 1 : 0;
    return Math.min(DATA.spearhead.rites.length, Math.max(sp.round, fromEpiphany));
  }

  // Your general has one enhancement: the Flask, unless you tick another.
  const spearheadOnce = (sp) =>
    DATA.spearhead.oncePerBattle.filter((x) => x.id !== "shademist" || !T.pickedOf([DATA.spearhead.enhancements], "Enhancement", sp));

  const spearhead = {
    id: "spearhead",
    slot: "sp",
    name: DATA.spearhead.name,
    group: "Spearhead",
    fresh: (prev) => ({ deploy: true, round: 1, epiphanyRound: null, opb: T.freshOnce(prev) }),
    // Old saves: `used` held the round each ability was used in.
    upgrade(sp) {
      if (sp.used) {
        Object.keys(sp.used).forEach((id) => {
          const r = sp.used[id];
          if (r != null) sp.opb.used[id] = typeof r === "number" ? `Round ${r}` : String(r);
        });
        delete sp.used;
      }
      if (sp.epiphanyRound === undefined) sp.epiphanyRound = null;
    },
    turnLabel: (sp) => (sp.deploy ? "Deployment" : `Round ${sp.round}`),
    render(sp) {
      const S = DATA.spearhead;
      const army = T.fold("army", "Your Spearhead", !!sp.deploy, T.pickList(S.enhancements, sp));
      if (sp.deploy) return T.deployPanel(spearheadOnce(sp), sp, spearhead, `Set up your ${S.name}.`) + army;
      const level = spearheadLevel(sp);
      const rounds = [];
      for (let r = 1; r <= T.ROUNDS; r++) rounds.push(seg("sp-round", r, `Round ${r}`, sp.round === r));
      const rites = S.rites
        .map((r) => {
          const on = r.round <= level;
          const early = on && r.round > sp.round;
          return card(r, { src: early ? "Murderous Epiphany" : `Round ${r.round}`, cls: on ? "" : "dim" });
        })
        .join("");
      const canEpiphany = sp.epiphanyRound == null && sp.round < S.rites.length;
      return `<section class="feature">
          <h2>${esc(S.name)} <small>Spearhead</small></h2>
          ${T.pips(sp.round, T.ROUNDS)}
          <div class="segs wrap">${rounds.join("")}</div>
        </section>
        <section class="panel">
          <span class="tag">Blood Rites · cumulative</span>
          <div class="options">${rites}</div>
        </section>
        <section class="panel">
          <h2>Murderous Epiphany</h2>
          <p class="hint">${esc(S.epiphany)}</p>
          <button class="small" data-action="epiphany" ${canEpiphany ? "" : "disabled"}>Use Murderous Epiphany now</button>
          ${sp.epiphanyRound != null ? `<p class="footnote">Murderous Epiphany used in round ${sp.epiphanyRound}.</p>` : ""}
        </section>
        ${T.oncePanel(spearheadOnce(sp), sp, spearhead)}${army}`;
    },
    actions: {
      "sp-round"(sp, el) {
        sp.round = Number(el.dataset.value);
      },
      epiphany(sp) {
        if (sp.epiphanyRound == null && sp.round < DATA.spearhead.rites.length) sp.epiphanyRound = sp.round;
      }
    }
  };

  T.start({
    faction: "Daughters of Khaine",
    key: "dok-blood-rites-tracker-v1", // same as the old site, so saved battles carry over
    undoKey: "dok-blood-rites-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown replaces the Daughters of Khaine battle traits, so there is no anointed hero, no blood rites and no Blessings of Khaine.",
    freshArmy,
    upgradeArmy,
    armyPanel: (army, c) => (army.widget === "arena" ? renderArena(c) : army.widget === "cauldrons" ? renderCauldrons(c) : ""),
    armyActions: {
      arena(c, el) {
        c.arena = Math.max(0, c.arena + Number(el.dataset.value));
      },
      "cauldron-add"(c, el) {
        c.cauldrons.push({ type: el.dataset.value, full: false });
      },
      "cauldron-remove"(c, el) {
        c.cauldrons.splice(Number(el.dataset.value), 1);
      },
      "cauldron-set"(c, el) {
        const x = c.cauldrons[Number(el.dataset.value)];
        if (x) x.full = el.dataset.full === "1";
      }
    },
    modes: [battletome, spearhead, T.spearheadMode(DATA.coven, { id: "coven", slot: "kc" })]
  });
})();
