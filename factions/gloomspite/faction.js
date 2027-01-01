// Gloomspite Gitz: the Faces of the Bad Moon (battletome) and the Bad Moon
// Madmob (Spearhead). Armies of Renown and the Snarlpack
// Huntaz come from data.js through the core.
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.GG_DATA;
  const SP = DATA.spearhead;
  const { esc, seg, fold, check } = T;

  const FACES = T.byId(DATA.faces);
  const FACE_IDS = DATA.faces.map((f) => f.id);

  const nextFace = (id, steps) => FACE_IDS[(FACE_IDS.indexOf(id) + (steps == null ? 1 : steps)) % FACE_IDS.length];
  const faceName = (id) => (FACES[id] ? FACES[id].name : "—");
  const passive = " ph ph-black";

  // ---------- The moon ----------

  // Small SVG moon with a face for each mood. The gradient is in index.html.
  function moonSvg(face, size) {
    const mouths = {
      grinnin: '<path d="M30 60 Q50 80 70 60 Q50 70 30 60Z" fill="#2b2a12"/><path d="M36 64 L40 68 L44 65 L48 69 L52 65 L56 69 L60 65 L64 67" stroke="#f3e9a0" stroke-width="2" fill="none"/>',
      scowlin: '<path d="M33 68 L67 66" stroke="#2b2a12" stroke-width="5" stroke-linecap="round"/>',
      sulkin: '<path d="M34 72 Q50 58 66 72" stroke="#2b2a12" stroke-width="5" fill="none" stroke-linecap="round"/>',
      cacklin: '<ellipse cx="50" cy="66" rx="16" ry="12" fill="#2b2a12"/><path d="M38 60 L42 65 L46 60 L50 65 L54 60 L58 65 L62 60" stroke="#f3e9a0" stroke-width="2" fill="none"/>'
    };
    const brows = {
      grinnin: '<path d="M28 34 L44 38 M72 34 L56 38" stroke="#2b2a12" stroke-width="3" stroke-linecap="round"/>',
      scowlin: '<path d="M26 30 L44 42 M74 30 L56 42" stroke="#2b2a12" stroke-width="4" stroke-linecap="round"/>',
      sulkin: '<path d="M28 40 L44 34 M72 40 L56 34" stroke="#2b2a12" stroke-width="3" stroke-linecap="round"/>',
      cacklin: '<path d="M28 32 Q36 26 44 32 M56 32 Q64 26 72 32" stroke="#2b2a12" stroke-width="3" fill="none" stroke-linecap="round"/>'
    };
    const eyes =
      face === "cacklin"
        ? '<path d="M30 46 Q37 40 44 46 M56 46 Q63 40 70 46" stroke="#2b2a12" stroke-width="4" fill="none" stroke-linecap="round"/>'
        : '<circle cx="37" cy="46" r="5" fill="#2b2a12"/><circle cx="63" cy="46" r="5" fill="#2b2a12"/>';
    return `<svg class="moon-svg" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="url(#moonglow)"/>
      <circle cx="72" cy="24" r="6" fill="#c9bd5a" opacity=".6"/><circle cx="22" cy="62" r="4" fill="#c9bd5a" opacity=".6"/><circle cx="78" cy="74" r="5" fill="#c9bd5a" opacity=".6"/>
      ${FACES[face] ? brows[face] + eyes + mouths[face] : ""}
    </svg>`;
  }

  const effectsFor = (face, keywords) => DATA.effects.filter((e) => e.faces.includes(face) && keywords[e.keyword]);

  function effectCard(e, opts) {
    const o = opts || {};
    return `<div class="card${o.dim ? " dim" : ""}${passive}">
      <div class="card-head"><span class="card-name">${esc(e.name)}</span><span class="card-src">${esc(e.who)}</span></div>
      <p class="card-effect">${esc(e.effect)}</p>
      <p class="card-when">${esc(o.when || e.faces.map(faceName).join(" or "))}</p>
      ${T.ruleRef(e)}
    </div>`;
  }

  // The round an effect is next active in, counting from the current face.
  function nextActive(e, face, round) {
    for (let i = 1; i <= 4 && round + i <= T.ROUNDS; i++) {
      if (e.faces.includes(nextFace(face, i))) return round + i;
    }
    return null;
  }

  // ---------- Battletome ----------
  // Turns count from 1 to 10 while `deploy` says whether deployment is on.

  function log(c, text) {
    c.log.push({ turn: c.turn, text });
  }

  const onceItems = (c) => T.pickedRules(DATA.options, "battle", c);
  const perTurnItems = (c) => T.formationTurn(DATA.formations, c).concat(T.pickedRules(DATA.options, "turn", c));

  function renderRoundBar(c) {
    const title = c.finished
      ? "Battle over"
      : c.deploy
        ? "Deployment <small>before battle round 1</small>"
        : `Battle round ${T.roundOf(c.turn)} <small>turn ${T.turnInRound(c.turn)} of 2</small>`;
    return `<section class="panel roundbar"><h2>${title}</h2>${T.pips(c.deploy ? 0 : c.finished ? T.TURNS + 1 : c.turn, T.TURNS, true)}</section>`;
  }

  function renderStartFace(c) {
    const cards = DATA.faces
      .map((f) => {
        const eff = effectsFor(f.id, c.keywords);
        const list = eff.length
          ? `<ul class="effect">${eff.map((e) => `<li><strong>${esc(e.name)}</strong>: ${esc(e.effect)}</li>`).join("")}</ul>`
          : '<p class="muted">No effects for your army.</p>';
        return `<div class="card selectable face-pick" data-action="start-face" data-id="${esc(f.id)}" role="button" tabindex="0">
          <div class="face-row">${moonSvg(f.id, 56)}<span class="card-name">${esc(f.name)}</span></div>
          ${list}
        </div>`;
      })
      .join("");
    return `<section class="moonlight">
      <span class="tag">The Faces of the Bad Moon</span>
      <h2>Pick the starting face</h2>
      <p class="hint">At the start of the first battle round, pick the face the Bad Moon starts on. Each later round it moves on one face: Grinnin' → Scowlin' → Sulkin' → Cacklin' → Grinnin'. If both players have Gloomspite Gitz, roll off and the winner picks.</p>
      <div class="options faces">${cards}</div>
    </section>`;
  }

  function renderTimeline(c) {
    const round = T.roundOf(c.turn);
    const cells = [];
    for (let r = 1; r <= T.ROUNDS; r++) {
      let face, cls;
      if (r < round || c.finished) {
        face = c.roundFaces[r - 1];
        cls = "past";
      } else if (r === round) {
        face = c.face;
        cls = "now";
      } else {
        face = nextFace(c.face, r - round);
        cls = "future";
      }
      cells.push(`<li class="${cls}"><span class="r">R${r}</span>${moonSvg(face, 28)}<span class="f">${esc(faceName(face))}</span></li>`);
    }
    return `<ol class="timeline" aria-label="Bad Moon by battle round">${cells.join("")}</ol>`;
  }

  function renderMalevolent(c) {
    const m = DATA.malevolentMoon;
    // Effects already active from the current face apply everywhere, so only
    // list the extra ones Lurid Light adds.
    const extra = DATA.effects.filter((e) => c.keywords[e.keyword] && !e.faces.includes(c.face));
    const body = c.malevolent
      ? `<p class="hint"><span class="accent">${esc(m.ability)}:</span> ${esc(m.effect)}</p>
         <h3>Extra effects wholly within 12" of it</h3>
         ${extra.length
           ? `<div class="options">${extra.map((e) => effectCard(e, { when: "Lurid Light" })).join("")}</div>`
           : '<p class="muted">Every effect for your army is already active this round.</p>'}
         <p class="footnote explain">${esc(m.stats)}<br>${esc(m.weapon)}</p>`
      : `<p class="hint">${esc(m.summon)} ${esc(m.ability)}: ${esc(m.effect)}</p>`;
    return `<section class="panel${c.malevolent ? " lurid" : ""}${passive}">
      <h2>${esc(m.name)} <small>manifestation</small></h2>
      <label class="check">
        <input type="checkbox" data-action="malevolent" ${c.malevolent ? "checked" : ""} ${c.finished ? "disabled" : ""}>
        <span><strong>Malevolent Moon is on the battlefield</strong><small>Untick it when it's banished or destroyed.</small></span>
      </label>
      ${body}
    </section>`;
  }

  function renderMoon(c) {
    if (!c.face) return renderStartFace(c);
    const round = T.roundOf(c.turn);
    const active = effectsFor(c.face, c.keywords);
    const inactive = DATA.effects.filter((e) => !e.faces.includes(c.face) && c.keywords[e.keyword]);
    const upcoming = !c.finished && round < T.ROUNDS
      ? `<p class="footnote">Next round: <strong>${esc(faceName(nextFace(c.face)))}</strong> (unless Bad Portents moves it).</p>`
      : "";
    return `<section class="moonlight">
      <span class="tag">Under the Light of the Bad Moon</span>
      <div class="moon-now">${moonSvg(c.face, 96)}<div><p class="face-name">${esc(faceName(c.face))}</p>${upcoming}</div></div>
      ${renderTimeline(c)}
      <h3>Active now</h3>
      ${active.length
        ? `<div class="options">${active.map((e) => effectCard(e)).join("")}</div>`
        : "<p class=\"muted\">None of your army's keywords benefit from this face.</p>"}
      ${inactive.length
        ? `<h3>Not active this round</h3><div class="options">${inactive
            .map((e) => {
              const r = c.finished ? null : nextActive(e, c.face, round);
              return effectCard(e, { dim: true, when: `${e.faces.map(faceName).join(" or ")}${r ? ` · next in round ${r}` : ""}` });
            })
            .join("")}</div>`
        : ""}
    </section>
    ${renderMalevolent(c)}`;
  }

  function renderPortents(c) {
    if (!c.face || c.finished) return "";
    const p = DATA.badPortents;
    const rolls = c.portents.length
      ? `<p class="footnote">This turn: ${c.portents.map((r) => `<span class="roll">${esc(r)}</span>`).join(" ")}</p>`
      : "";
    const body = c.portentPick
      ? `<div class="outcome outcome-first"><strong>Rolled a 6.</strong> Pick the Bad Moon's face for the rest of this battle round.
          <div class="segs wrap face-segs">${DATA.faces.map((f) => seg("portent-face", f.id, esc(f.name), c.face === f.id)).join("")}</div></div>`
      : T.dice("portent", "portent-roll", null);
    return `<section class="panel${T.phaseClass(p)}">
      <h2>${esc(p.name)} <small>Lore of the Clammy Dank</small></h2>
      <p class="hint">${esc(p.effect)} Casting value 6, unlimited. If it's cast, enter the dice roll for its effect.</p>
      ${body}${rolls}
    </section>`;
  }

  function renderTurn(c) {
    if (c.finished) {
      return `<section class="panel"><h2>The battle is over</h2>
        <p class="hint">Press New battle to start again. Your army options are kept.</p></section>`;
    }
    if (!c.face) return "";
    const g = DATA.creepingGloom;
    const label = c.turn >= T.TURNS
      ? "End battle"
      : T.turnInRound(c.turn) === 2 ? `End round · Bad Moon moves to ${esc(faceName(nextFace(c.face)))}` : "End turn";
    return `<section class="panel turn">
      <h2>This turn <small>${esc(T.turnLabel(c.turn))}</small></h2>
      ${T.onceReminder(onceItems(c), c, battletome)}
      <label class="check${T.phaseClass(g)}">
        <input type="checkbox" data-action="gloom" ${c.gloom ? "checked" : ""}>
        <span><strong>${esc(g.name)} used</strong><small>${esc(g.timing)}. ${esc(g.effect)}</small></span>
      </label>
      ${T.ruleRef(g)}
      ${T.perTurnList(perTurnItems(c), c)}
      <button class="primary" data-action="end-turn">${label}</button>
    </section>`;
  }

  const renderOptions = (c) =>
    fold("army", "Army options", !!c.deploy,
      T.armyPicks(DATA, c, T.pickSection("Units", DATA.keywords.filter((k) => c.keywords[k.id]).map((k) => k.name).join(", "),
        `<p class="hint">Only Bad Moon effects for these keywords are shown.</p>
        <div class="checks cols">${DATA.keywords.map((k) => check("kw", k.id, c.keywords[k.id], k.name, k.note)).join("")}</div>`)));

  function renderLog(c) {
    if (!c.log.length) return "";
    return fold("log", "Battle log", false, T.history(["Turn", "What happened"], c.log.map((h) => [T.turnLabel(h.turn), h.text])));
  }

  function applyPortent(c, n) {
    c.portents.push(n);
    if (n <= 2) {
      log(c, `Bad Portents rolled ${n}: no effect.`);
    } else if (n <= 5) {
      const from = c.face;
      c.face = nextFace(from);
      log(c, `Bad Portents rolled ${n}: ${faceName(from)} → ${faceName(c.face)}.`);
    } else {
      c.portentPick = true;
      log(c, "Bad Portents rolled 6: pick a face.");
    }
  }

  // The old site counted turns from 0 and kept once-per-battle choices in
  // `options.once` with turn numbers in `used`. `options` marks that shape.
  function upgradeOld(c) {
    const used = c.used || {};
    c.keywords = c.options.keywords;
    c.opb = {
      enabled: Object.fromEntries((c.options.once || []).map((id) => [id, true])),
      used: Object.fromEntries(Object.keys(used).map((id) => [id, c.deploy ? "Deployment" : T.turnLabel(used[id] + 1)]))
    };
    c.turn += 1;
    c.log = (c.log || []).map((h) => ({ turn: h.turn + 1, text: h.text }));
    delete c.options;
    delete c.used;
  }

  const battletome = {
    id: "battletome",
    slot: "bt",
    picks: DATA, // battle formations and options, for the season dropdown
    name: "Battletome",
    fresh: (prev) => ({
      deploy: true,
      turn: 1,
      finished: false,
      keywords: prev ? prev.keywords : Object.fromEntries(DATA.keywords.map((k) => [k.id, true])),
      face: null,
      roundFaces: [], // face at the end of each finished round
      portents: [], // Bad Portents rolls this turn
      portentPick: false, // rolled a 6 and still choosing
      gloom: false, // Creeping Gloom used this turn
      malevolent: false, // Malevolent Moon on the battlefield
      formation: (prev && prev.formation) || "",
      perTurn: {},
      opb: T.freshOnce(prev),
      log: [] // { turn, text }
    }),
    upgrade(c) {
      if (c.options) upgradeOld(c);
      if (!c.perTurn) c.perTurn = {};
      T.upgradeFormation(DATA.formations, c);
    },
    turnLabel: (c) => (c.deploy ? "Deployment" : T.turnLabel(c.turn)),
    render(c) {
      if (c.deploy) {
        return T.deployPanel(onceItems(c), c, battletome, "Pick your battle formation and tick your units and enhancements under Army options below. At the start of battle round 1 you'll pick the Bad Moon's starting face.") +
          renderRoundBar(c) + renderOptions(c) + T.loresPanel(DATA.lores);
      }
      const once = onceItems(c);
      return [
        renderRoundBar(c),
        renderMoon(c),
        renderPortents(c),
        renderTurn(c),
        once.length ? T.oncePanel(once, c, battletome) : "",
        renderOptions(c),
        T.loresPanel(DATA.lores),
        renderLog(c)
      ].join("");
    },
    actions: {
      "start-battle"(c) {
        c.deploy = false;
        log(c, "Deployment finished.");
        return "top";
      },
      "once-toggle"(c, el) {
        const id = el.dataset.id;
        if (c.opb.used[id]) {
          delete c.opb.used[id];
        } else {
          c.opb.used[id] = battletome.turnLabel(c);
          log(c, `${onceItems(c).find((x) => x.id === id).name} used.`);
        }
      },
      kw(c, el) {
        c.keywords[el.dataset.id] = el.checked;
      },
      "start-face"(c, el) {
        c.face = el.dataset.id;
        log(c, `The Bad Moon starts ${faceName(c.face)}.`);
      },
      portent: (c, el) => applyPortent(c, Number(el.dataset.value)),
      "portent-roll": (c) => applyPortent(c, T.d6()),
      "portent-face"(c, el) {
        c.face = el.dataset.value;
        c.portentPick = false;
        log(c, `Bad Portents: the Bad Moon is now ${faceName(c.face)} for the rest of the round.`);
      },
      malevolent(c, el) {
        c.malevolent = el.checked;
        log(c, el.checked ? "Malevolent Moon summoned." : "Malevolent Moon removed.");
      },
      gloom(c, el) {
        c.gloom = el.checked;
      },
      "end-turn"(c) {
        if (c.gloom) log(c, "Creeping Gloom used.");
        c.gloom = false;
        c.perTurn = {};
        c.portents = [];
        c.portentPick = false;
        if (T.turnInRound(c.turn) === 2) c.roundFaces[T.roundOf(c.turn) - 1] = c.face;
        if (c.turn >= T.TURNS) {
          c.finished = true;
          return "top";
        }
        c.turn += 1;
        if (T.turnInRound(c.turn) === 1) {
          const from = c.face;
          c.face = nextFace(from);
          log(c, `Round ${T.roundOf(c.turn)} starts: the Bad Moon moves from ${faceName(from)} to ${faceName(c.face)}.`);
        }
        return "top";
      }
    }
  };

  // ---------- Spearhead: Bad Moon Madmob ----------
  // Saved without a `deploy` flag, as on the old site: round 0 is deployment.

  function litTerritory(s) {
    if (!s.lit) return null;
    if (s.round <= 2) return s.lit;
    return s.lit === "friendly" ? "enemy" : "friendly";
  }

  function renderEnhancement(s) {
    let detail = "";
    if (s.enhancement) {
      const e = T.held(SP.enhancements).find((x) => x.id === s.enhancement); // held by your general
      detail = T.heldCard(e, s, { src: e.timing });
      if (T.silenced(e, s)) {
        // Its card says the holder is dead.
      } else if (e.id === "brew") {
        detail += s.round
          ? `<p class="big-stat">Ward (${esc(SP.fungusBrew.wards[s.round])}) <small>this round</small></p>`
          : '<p class="footnote explain">Ward (4+) in round 1, (5+) in round 2, (6+) in rounds 3 and 4.</p>';
      } else if (e.id === "nightshade") {
        detail += `<p class="hint">${esc(SP.nightshade.effect)}</p>` +
          (!s.round
            ? ""
            : s.nightshade != null
              ? `<p class="footnote">Used in round ${esc(s.nightshade)}. <button class="link" data-action="sp-night" data-value="">undo</button></p>`
              : `<button class="small" data-action="sp-night" data-value="${s.round}">Use Nightshade Mushroom</button>`);
      }
    }
    return `<section class="panel">
      <h2>Enhancement</h2>
      <div class="segs wrap">${SP.enhancements.map((e) => seg("sp-enh", e.id, esc(e.name), s.enhancement === e.id)).join("")}</div>
      ${detail}
    </section>`;
  }

  function renderRegiment(s) {
    const picked = SP.regiment.find((x) => x.id === s.regiment);
    return `<section class="panel">
      <h2>Regiment ability</h2>
      <div class="segs wrap">${SP.regiment.map((e) => seg("sp-reg", e.id, esc(e.name), s.regiment === e.id)).join("")}</div>
      ${picked ? `<p class="hint">${esc(picked.effect)}</p>${T.ruleRef(picked)}` : ""}
    </section>`;
  }

  function renderSpearhead(s) {
    const sq = SP.squigalanche;
    const L = SP.light;
    const rounds = [seg("sp-round", 0, "Deployment", s.round === 0)];
    for (let r = 1; r <= SP.rounds; r++) rounds.push(seg("sp-round", r, `Round ${r}`, s.round === r));
    const bar = `<section class="panel roundbar">
        <h2>${esc(SP.name)} <small>Spearhead</small></h2>
        <div class="segs wrap">${rounds.join("")}</div>
      </section>`;

    if (s.round === 0) {
      return `<section class="panel turn">
          <h2>Deployment <small>before battle round 1</small></h2>
          <div class="options">
            <div class="card${T.phaseClass({ timing: "Deployment phase" })}">
              <div class="card-head"><span class="card-name">${esc(sq.name)}</span><span class="card-src">Battle trait · deployment</span></div>
              <p class="card-effect">Don't set up one Squig Hoppers unit. It can arrive from battle round ${esc(sq.fromRound)}.</p>
              ${T.ruleRef(sq)}
            </div>
          </div>
          <p class="footnote">Pick your enhancement and regiment ability below. At the start of battle round 1 you'll pick the territory under the Light of the Bad Moon.</p>
          <button class="primary" data-action="sp-round" data-value="1">Start battle round 1</button>
        </section>
        ${bar}${renderEnhancement(s)}${renderRegiment(s)}`;
    }

    const lit = litTerritory(s);
    const light = s.lit
      ? `<div class="moon-now">${moonSvg("grinnin", 72)}<div><p class="face-name">${lit === "friendly" ? "Your territory" : "Enemy territory"}</p>
          <p class="footnote">${s.round <= 2 ? `Switches to ${lit === "friendly" ? "enemy" : "your"} territory in round 3.` : "Lit for the rest of the battle."}</p></div></div>
         <div class="options">${L.effects.map((e) => `<div class="card${passive}"><div class="card-head"><span class="card-name">${esc(e.name)}</span></div><p class="card-effect">${esc(e.effect)}</p></div>`).join("")}</div>
         <p class="footnote"><span class="explain">${esc(L.note)} </span><button class="link" data-action="sp-lit" data-value="">change</button></p>`
      : `<p class="hint">${esc(L.rule)}</p>
         <div class="segs">${seg("sp-lit", "friendly", "Light my territory", false)}${seg("sp-lit", "enemy", "Light enemy territory", false)}</div>`;

    const squig = s.squigIn != null
      ? `<p class="footnote">Squig Hoppers arrived in round ${esc(s.squigIn)}. <button class="link" data-action="sp-squig" data-value="">undo</button></p>`
      : s.round >= sq.fromRound
        ? `<button class="small" data-action="sp-squig" data-value="${s.round}">Squig Hoppers arrived this round</button>`
        : `<p class="footnote">In reserve. Can arrive from round ${esc(sq.fromRound)}.</p>`;

    return `${bar}
      <section class="moonlight">
        <span class="tag">${esc(L.name)}</span>
        ${light}
      </section>
      <section class="panel${T.phaseClass(sq)}">
        <h2>${esc(sq.name)} <small>once per battle</small></h2>
        <p class="hint">${esc(sq.effect)}</p>
        ${T.ruleRef(sq)}
        ${squig}
      </section>
      ${renderEnhancement(s)}${renderRegiment(s)}`;
  }

  const numberOrNull = (v) => (v ? Number(v) : null);

  const spearhead = {
    id: "spearhead",
    slot: "sp",
    name: SP.name,
    group: "Spearhead",
    fresh: () => ({ round: 0, lit: null, enhancement: null, regiment: null, squigIn: null, nightshade: null, opb: T.freshOnce() }),
    // Fight Another Day used to be listed as a regiment ability.
    upgrade(s) {
      if (s.regiment !== "fight") return;
      s.regiment = null;
      if (!s.enhancement) s.enhancement = "fight";
    },
    turnLabel: (s) => (s.round ? `Round ${s.round}` : "Deployment"),
    render: renderSpearhead,
    actions: {
      "sp-round"(s, el) {
        s.round = Number(el.dataset.value);
      },
      "sp-lit"(s, el) {
        s.lit = el.dataset.value || null;
      },
      "sp-squig"(s, el) {
        s.squigIn = numberOrNull(el.dataset.value);
      },
      "sp-night"(s, el) {
        s.nightshade = numberOrNull(el.dataset.value);
      },
      "sp-enh"(s, el) {
        if (s.enhancement) T.revive(s, s.enhancement);
        s.enhancement = s.enhancement === el.dataset.value ? null : el.dataset.value;
      },
      "sp-reg"(s, el) {
        s.regiment = s.regiment === el.dataset.value ? null : el.dataset.value;
      }
    }
  };

  T.start({
    faction: "Gloomspite Gitz",
    key: "gloomspite-bad-moon-tracker-v1", // same as the old site, so saved battles carry over
    undoKey: "gloomspite-bad-moon-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown replaces the Gloomspite Gitz battle traits, so the Faces of the Bad Moon don't apply. That also means no Creeping Gloom.",
    modes: [battletome, spearhead, T.spearheadMode(DATA.snarlpack, { id: "snarlpack", slot: "sh" })]
  });
})();
