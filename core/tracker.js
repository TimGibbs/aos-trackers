// Shared core for every faction tracker. No faction rules belong in here.
// A faction page loads this file, then its own data.js and faction.js, and
// faction.js calls Tracker.start({...}). See README.md for the options.
(function () {
  "use strict";

  const ROUNDS = 5;
  // Games Workshop posts Rules Updates, Battle Profiles, FAQs, Spearhead rules
  // and Rules of Renown here, and replaces them with each new version.
  const DOWNLOADS = "https://www.warhammer-community.com/en-gb/downloads/warhammer-age-of-sigmar/";
  const TURNS = ROUNDS * 2;
  const UNDO_LIMIT = 50;
  // One setting for every tracker: they share this browser's storage.
  const COMPACT_KEY = "aos-trackers-compact";

  // ---------- Small helpers ----------

  const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ESCAPES[c]);
  const byId = (list) => Object.fromEntries(list.map((x) => [x.id, x]));

  // Turns count from 1 to 10. Turn 0 is the deployment phase.
  const roundOf = (n) => Math.ceil(n / 2);
  const turnInRound = (n) => ((n - 1) % 2) + 1;
  const turnLabel = (n) => (n === 0 ? "Deployment" : `R${roundOf(n)} T${turnInRound(n)}`);

  function d6() {
    if (window.crypto && crypto.getRandomValues) {
      const a = new Uint32Array(1);
      do {
        crypto.getRandomValues(a);
      } while (a[0] >= 4294967292); // avoid modulo bias
      return (a[0] % 6) + 1;
    }
    return Math.floor(Math.random() * 6) + 1;
  }

  // AoS 4 timing colours. An ability can set `phase` to override the guess.
  function phaseOf(x) {
    if (x.phase) return x.phase;
    const t = String(x.timing || "").toLowerCase();
    if (!t) return "";
    if (/enemy|reaction/.test(t)) return "defensive";
    if (/hero phase/.test(t)) return "hero";
    if (/movement phase/.test(t)) return "movement";
    if (/shooting phase/.test(t)) return "shooting";
    if (/charge phase/.test(t)) return "charge";
    if (/combat phase/.test(t)) return "combat";
    if (/end of/.test(t)) return "end";
    return "black";
  }
  function phaseClass(x) {
    const p = phaseOf(x);
    return p ? ` ph ph-${p}` : "";
  }

  // ---------- Compact mode ----------

  // Compact mode leaves only what is tracked. The `compact` class on the page
  // hides the rules text (see the end of tracker.css); everything stays in
  // the HTML. `compact` is only for labels that get shorter.
  let compact = false;
  function setCompact(on) {
    compact = on;
    document.documentElement.classList.toggle("compact", on);
  }

  // ---------- Official changes to a single rule ----------

  // The Rules Updates document the faction's notes were checked against, set
  // from the `rulesUpdates` option in start().
  let updatesDoc = "";

  // Any rule object can carry `page` (where it is printed, such as
  // "Battletome p. 87") and `updates`: a list of { page, faq }, each an
  // errata or FAQ entry in that Rules Updates document that changes the rule.
  // The paraphrased effect already follows the latest wording.
  function ruleRef(x) {
    if (!x) return "";
    const lines = (x.updates || []).map((u) =>
      `<p class="rule-ref"><span class="tag">${u.faq ? "FAQ" : "Errata"}</span> Rules Updates${updatesDoc ? `, ${esc(updatesDoc)}` : ""}${u.page ? `, p. ${esc(u.page)}` : ""}</p>`);
    if (x.page) lines.push(`<p class="rule-ref"><small>Printed in ${esc(x.page)}</small></p>`);
    return lines.join("");
  }

  // ---------- Shared pieces of UI (each returns an HTML string) ----------

  function seg(action, value, label, active, extra) {
    return `<button class="seg${active ? " active" : ""}" data-action="${action}" data-value="${esc(value)}"${extra || ""}>${label}</button>`;
  }

  function check(action, id, checked, title, note, cls, disabled) {
    return `<label class="check${cls || ""}${disabled ? " off" : ""}">
      <input type="checkbox" data-action="${action}" data-id="${esc(id)}" ${checked ? "checked" : ""}${disabled ? " disabled" : ""}>
      <span><strong>${esc(title)}</strong>${note ? `<small>${esc(note)}</small>` : ""}</span>
    </label>`;
  }

  // A panel that folds away. `key` lets the core remember if it is open.
  function fold(key, title, open, body) {
    return `<details class="panel" data-key="${esc(key)}" ${open ? "open" : ""}><summary>${title}</summary>${body}</details>`;
  }

  // opts: { src, effect (string or list), select: action name, selected, cls, extra }
  function card(x, opts) {
    const o = opts || {};
    const effect = x.effect || "";
    const body = Array.isArray(effect)
      ? `<ul class="effect">${effect.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>`
      : effect ? `<p class="card-effect">${esc(effect)}</p>` : "";
    const attrs = o.select
      ? ` data-action="${o.select}" data-id="${esc(x.id)}" role="button" tabindex="0" aria-pressed="${!!o.selected}"`
      : "";
    return `<div class="card${o.select ? " selectable" : ""}${o.selected ? " selected" : ""}${o.cls ? ` ${o.cls}` : ""}${phaseClass(x)}"${attrs}>
      <div class="card-head"><span class="card-name">${esc(x.name)}</span>${o.src ? `<span class="card-src">${esc(o.src)}</span>` : ""}</div>
      ${body}${ruleRef(x)}${o.extra || ""}
    </div>`;
  }

  const abilitySrc = (x) => `${x.source || "Battle trait"} · ${x.timing}`;

  // ---------- Rules held by one unit ----------

  // A rule with `holder: true` belongs to a single unit, such as an artefact
  // or a warscroll ability. The player can mark that unit dead, which silences
  // the rule until it comes back. `whenDead` is a note for the rare rule that
  // still works then, so it is marked but not silenced.
  // Dead holders live in `opb.dead` (id -> true), which is only there while
  // there are any.
  const held = (list) => list.map((x) => ("holder" in x ? x : Object.assign({ holder: true }, x)));
  const holderDead = (x, c) => !!(x.holder && c && c.opb && c.opb.dead && c.opb.dead[x.id]);
  const silenced = (x, c) => holderDead(x, c) && !x.whenDead;

  function revive(c, id) {
    if (!c.opb.dead) return;
    delete c.opb.dead[id];
    if (!Object.keys(c.opb.dead).length) delete c.opb.dead;
  }

  function holderToggle(x, c) {
    if (!x.holder) return "";
    const dead = holderDead(x, c);
    return `<div class="holder">${dead ? `<span class="tag">Holder dead</span>${x.whenDead ? `<small>${esc(x.whenDead)}</small>` : ""}` : ""}
      <button class="small${dead ? " active" : ""}" data-action="holder-dead" data-id="${esc(x.id)}" aria-label="${dead ? `Bring back the holder of ${esc(x.name)}` : `Mark the holder of ${esc(x.name)} as dead`}">${compact ? "Dead" : dead ? "Holder is back" : "Mark holder dead"}</button>
    </div>`;
  }

  // A card with the holder's button, faded while the rule is silenced.
  function heldCard(x, c, opts) {
    const o = opts || {};
    const cls = silenced(x, c) ? "silenced" : o.cls || "";
    return card(x, Object.assign({}, o, { cls, extra: (o.extra || "") + holderToggle(x, c) }));
  }

  // `c` is the battle state, needed for rules with a holder.
  function abilityRow(x, used, action, label, meta, c) {
    const off = silenced(x, c);
    return `<div class="opb${used ? " used" : ""}${off ? " silenced" : ""}${phaseClass(x)}">
      <button class="opb-toggle" data-action="${action}" data-id="${esc(x.id)}" aria-pressed="${!!used}"${off ? " disabled" : ""}>${esc(off && !used ? "Silenced" : label)}</button>
      <div class="opb-body">
        <div class="opb-name">${esc(x.name)}</div>
        <div class="opb-meta">${esc(compact ? x.timing : meta)}</div>
        ${x.effect ? `<div class="opb-effect">${esc(x.effect)}</div>` : ""}${ruleRef(x)}${holderToggle(x, c)}
      </div>
    </div>`;
  }

  function dice(action, randomAction, current) {
    let html = '<div class="dice">';
    for (let i = 1; i <= 6; i++) {
      html += `<button class="die${current === i ? " active" : ""}" data-action="${action}" data-value="${i}" aria-label="Rolled ${i}">${i}</button>`;
    }
    return `${html}<button class="die random" data-action="${randomAction}" title="Roll a D6 for me" aria-label="Roll a D6 for me">🎲</button></div>`;
  }

  // Progress strip. `now` is the current turn or round, counting from 1.
  function pips(now, total, paired) {
    let html = "";
    for (let i = 1; i <= total; i++) html += `<span class="pip${i < now ? " done" : i === now ? " now" : ""}"></span>`;
    return `<div class="pips${paired ? " paired" : ""}" aria-hidden="true">${html}</div>`;
  }

  function history(headings, rows) {
    return `<table class="history"><thead><tr>${headings.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows
      .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
      .join("")}</tbody></table>`;
  }

  // Once-per-battle state: which optional abilities are in the army, and
  // which have been used (id -> label of the turn it was used in).
  // The season picked under Your army is kept for the next battle too.
  const freshOnce = (prev) => {
    const old = (prev && prev.opb) || {};
    return Object.assign({ enabled: old.enabled || {}, used: {} }, "season" in old ? { season: old.season } : {});
  };

  // Take a rule out of the army.
  function untick(c, id) {
    c.opb.enabled[id] = false;
    delete c.opb.used[id];
    revive(c, id);
  }

  // Not used yet, and its holder, if it has one, is alive.
  const isLeft = (mode, c, x) => !usedOf(mode, c, x) && !silenced(x, c);
  const usedOf = (mode, c, x) => (mode && mode.usedLabel ? mode.usedLabel(c, x) : c.opb.used[x.id]) || null;
  const isDeployment = (x) => /^Deployment/.test(x.timing || "");

  function onceRow(mode, c, x) {
    const used = usedOf(mode, c, x);
    return abilityRow(x, used, "once-toggle", used ? (used === "Used" ? "Used" : `Used · ${used}`) : "Available", abilitySrc(x), c);
  }

  function oncePanel(items, c, mode) {
    if (compact && !items.length) return "";
    const left = items.filter((x) => isLeft(mode, c, x)).length;
    return fold("once", `Once per battle <small class="count">${left} of ${items.length} left</small>`, true,
      `<p class="hint">Tap an ability to mark it used. It records the turn you used it in.</p>
      <div class="opb-list">${items.map((x) => onceRow(mode, c, x)).join("") || '<p class="hint">Nothing tracked yet.</p>'}</div>`);
  }

  function onceReminder(items, c, mode) {
    const left = items.filter((x) => isLeft(mode, c, x));
    if (!left.length) return "";
    return `<p class="reminder">Still available once per battle: ${left
      .map((x) => `<span class="chip" title="${esc(x.timing)}">${esc(x.name)}</span>`)
      .join(" ")}</p>`;
  }

  // Once-per-turn checklist. The state needs `perTurn: {}`, which the core
  // "turn-toggle" action fills in; clear it when the turn moves on.
  function perTurnList(items, c) {
    if (!items.length) return "";
    return `<h3>Once per turn</h3><p class="hint">These reset when you move to the next turn.</p><div class="opb-list">${items
      .map((x) => abilityRow(x, c.perTurn[x.id], "turn-toggle", c.perTurn[x.id] ? "Used" : "Available", x.timing, c))
      .join("")}</div>`;
  }

  // Cards for the ticked ones of a list of enhancements.
  function heldCards(items, c) {
    const on = held(items).filter((x) => c.opb.enabled[x.id]);
    return on.length ? `<div class="options picked">${on.map((x) => heldCard(x, c, { src: abilitySrc(x) })).join("")}</div>` : "";
  }

  // ---------- One enhancement of each type ----------

  // An army takes one enhancement of each type: one heroic trait, one artefact
  // and so on, whichever table it comes from. The type is the item's `source`
  // without anything in brackets, so "Artefact (Scourge of Aqshy)" is an
  // Artefact. Set `type` on an item to override that.
  const typeOf = (x) => x.type || String(x.source || "").replace(/\s*\(.*$/, "");

  // The ticked item of a type, or null. `groups` is a list of pickList groups.
  const pickedOf = (groups, type, c) => groups.flatMap((g) => g.items).find((x) => typeOf(x) === type && c.opb.enabled[x.id]) || null;

  // Works out what can still be ticked. `rules` are the army's own rules: one
  // with `extraPicks: { count, types }` lets it take that many more, of any
  // type if `types` is left out.
  function pickLimits(items, c, rules) {
    const grants = (rules || []).filter((x) => x.extraPicks);
    const ticked = {};
    items.forEach((x) => {
      if (c.opb.enabled[x.id]) (ticked[typeOf(x)] = ticked[typeOf(x)] || []).push(x.name);
    });
    const count = (type) => (ticked[type] || []).length;
    const limit = (type) => 1 + grants.reduce((n, x) => n + (x.extraPicks.types && x.extraPicks.types.includes(type) ? x.extraPicks.count : 0), 0);
    const spare = grants.reduce((n, x) => n + (x.extraPicks.types ? 0 : x.extraPicks.count), 0);
    const over = (skip) => Object.keys(ticked).reduce((n, type) => n + (type === skip ? 0 : Math.max(0, count(type) - limit(type))), 0);
    const max = (type) => limit(type) + Math.max(0, spare - over(type));
    return {
      over: (x) => count(typeOf(x)) > max(typeOf(x)),
      full: (x) => !c.opb.enabled[x.id] && count(typeOf(x)) >= max(typeOf(x)),
      names: (x) => ticked[typeOf(x)].join(", "),
      // Saves from before this limit can have too many ticked. They are left
      // for the player to sort out.
      warning: Object.keys(ticked)
        .filter((type) => count(type) > max(type))
        .map((type) => `<p class="warn over-limit">${esc(type)}: you have ${count(type)} ticked (${esc(ticked[type].join(", "))}), but your army can take ${max(type)}.</p>`)
        .join(""),
      hint: grants.map((x) => `<p class="hint">${esc(x.name)} lets you tick up to ${x.extraPicks.count} more${x.extraPicks.types ? ` (${esc(x.extraPicks.types.join(", "))})` : ""}.</p>`).join("")
    };
  }

  const pickCheck = (x, c, limits, note) => {
    const full = limits.full(x);
    return check("once-enable", x.id, c.opb.enabled[x.id], x.name, [note, full && `You already have ${limits.names(x)}`].filter(Boolean).join(" · "), "", full);
  };

  // A short list of extra rules to tick, such as a Spearhead's enhancements.
  // Each group is { name, hint, items }. Ticked items show as cards. Each
  // belongs to one unit, so it gets the holder's button, unless it sets
  // `holder: false`. The ticks live in the once-per-battle `enabled` list, so
  // they carry over to a new battle: give items ids that don't clash with
  // `oncePerBattle`. A battletome army uses armyPicks instead.
  function pickList(groups, c) {
    const list = [].concat(groups || []);
    const limits = pickLimits(list.flatMap((g) => g.items), c);
    return limits.warning + list.map((g) => `<h3>${esc(g.name)}</h3>${g.hint ? `<p class="hint">${esc(g.hint)}</p>` : ""}
      <div class="checks">${g.items.map((x) => pickCheck(x, c, limits, x.source)).join("")}</div>
      ${heldCards(g.items, c)}`).join("");
  }

  // ---------- Battle formations, enhancements and lores ----------

  // `formations` is a list of { id, name, ability }. The state keeps the
  // picked one in `formation`, and the core "formation" action changes it.
  // Give each ability an id starting "f-".
  const formationOf = (formations, c) => formations.find((x) => x.id === c.formation) || null;

  function setFormation(c, id) {
    c.formation = id;
    Object.keys(c.perTurn || {}).forEach((k) => {
      if (/^f-/.test(k)) delete c.perTurn[k];
    });
  }

  // The rules that change what the army can take, for pickLimits: the faction's
  // own (`rules` in the mode's `picks`) and the picked formation's.
  const armyRules = (picks, c) => {
    const f = formationOf(picks.formations, c);
    return (picks.rules || []).concat(f ? [f.ability] : []);
  };

  // Changes formation. If the old one had `extraPicks`, the enhancements it no
  // longer allows are taken out of the army.
  function changeFormation(picks, c, id) {
    const old = formationOf(picks.formations, c);
    const extra = old && old.ability.extraPicks;
    setFormation(c, id);
    if (!extra) return;
    const items = optionItems(picks);
    items.slice().reverse().forEach((x) => {
      if (c.opb.enabled[x.id] && pickLimits(items, c, armyRules(picks, c)).over(x)) untick(c, x.id);
    });
  }

  // For saves from before a mode had `formation`: a formation that used to be
  // a tick under Your army names its old id in `was`.
  function upgradeFormation(formations, c) {
    if (typeof c.formation !== "string") c.formation = "";
    formations.forEach((x) => {
      if (!x.was || !(x.was in c.opb.enabled)) return;
      if (c.opb.enabled[x.was] && !c.formation) c.formation = x.id;
      delete c.opb.enabled[x.was];
    });
  }

  // ---------- Your army: the season dropdown and one accordion per choice ----------

  // Rules that come with a General's Handbook season. A rule's `source` names
  // its season in brackets, such as "Artefact (Scourge of Aqshy)". A rule that
  // was in more than one lists them in `seasons`.
  const SEASONS = [
    { id: "aqshy", name: "Scourge/Sparks of Aqshy" },
    { id: "ghyran", name: "Scourge of Ghyran (old)" }
  ];
  function seasonsOf(x) {
    if (x.seasons) return x.seasons;
    const m = /\((?:Scourge|Sparks) of (Aqshy|Ghyran)\b/.exec(x.source || "");
    return m ? [m[1].toLowerCase()] : [];
  }
  const inSeason = (x, season) => !seasonsOf(x).length || seasonsOf(x).includes(season);

  // `picks` is a mode's { formations, options }.
  const optionItems = (picks) => picks.options.flatMap((g) => g.items);

  // For saves from before the dropdown: start on the season of what the player
  // had picked. With picks from both, the rest stay on show until unticked.
  function upgradeSeason(picks, c) {
    if (typeof c.opb.season === "string") return;
    const f = formationOf(picks.formations, c);
    const picked = optionItems(picks).filter((x) => c.opb.enabled[x.id]).concat(f ? [f.ability] : []);
    const found = SEASONS.find((s) => picked.some((x) => seasonsOf(x).includes(s.id)));
    c.opb.season = found ? found.id : "";
  }

  // Changing season takes the other season's rules out of the army.
  function setSeason(picks, c, season) {
    c.opb.season = season;
    optionItems(picks).forEach((x) => {
      if (c.opb.enabled[x.id] && !inSeason(x, season)) untick(c, x.id);
    });
    const f = formationOf(picks.formations, c);
    if (f && !inSeason(f.ability, season)) changeFormation(picks, c, "");
  }

  function seasonPick(picks, c) {
    const all = optionItems(picks).concat(picks.formations.map((x) => x.ability));
    const list = SEASONS.filter((s) => all.some((x) => seasonsOf(x).includes(s.id)));
    if (!list.length) return "";
    const option = (id, name) => `<option value="${id}"${c.opb.season === id ? " selected" : ""}>${esc(name)}</option>`;
    return `<label class="army-pick season">Season rules
        <select data-action="season">${option("", "None")}${list.map((s) => option(s.id, s.name)).join("")}</select>
      </label>`;
  }

  // One accordion under Your army. `picked` (text) shows next to the title, so
  // the choice can be read while it is closed.
  function pickSection(title, picked, body) {
    return `<details class="pick-section" data-key="${esc(`pick-${title}`)}"><summary>${esc(title)} <small class="count">${esc(picked || "None")}</small></summary>${body}</details>`;
  }

  // What an option is, and anything its `source` adds in brackets.
  const kindOf = (x) => String(x.source || "Other").replace(/\s*\(.*$/, "");
  const bracketOf = (x) => (/\((.*)\)/.exec(x.source || "") || ["", ""])[1];

  // Sorts groups of options into accordions: one for each kind, whichever
  // group it comes from. A group with `whole: true` keeps its own accordion.
  function pickSections(groups, c, limits, note) {
    const sections = new Map();
    groups.forEach((g) => g.items.forEach((x) => {
      const title = g.whole ? g.name : kindOf(x);
      if (!sections.has(title)) sections.set(title, { hints: new Set(), items: [] });
      const s = sections.get(title);
      const hint = g.hint && typeof g.hint === "object" ? g.hint[title] : g.hint;
      if (hint) s.hints.add(hint);
      s.items.push([x, note(x, g)]);
    }));
    return [...sections].map(([title, s]) => {
      const items = s.items.map(([x]) => x);
      const picked = items.filter((x) => c.opb.enabled[x.id]).map((x) => x.name).join(", ");
      return pickSection(title, picked,
        `${[...s.hints].map((h) => `<p class="hint">${esc(h)}</p>`).join("")}
        <div class="checks">${s.items.map(([x, n]) => pickCheck(x, c, limits, n)).join("")}</div>`) + heldCards(items, c);
    }).join("");
  }

  // Everything a battletome army picks: the season, the battle formation and
  // the enhancements. Pass the mode's `picks`, and in `extra` the faction's
  // own accordions (from pickSection), which go after the formation.
  // The cards of what is picked stay outside the accordions, in view.
  function armyPicks(picks, c, extra) {
    const f = formationOf(picks.formations, c);
    const season = c.opb.season;
    const formations = picks.formations.filter((x) => x === f || inSeason(x.ability, season));
    const groups = picks.options.map((g) => Object.assign({}, g, { items: g.items.filter((x) => c.opb.enabled[x.id] || inSeason(x, season)) }));
    const limits = pickLimits(optionItems(picks), c, armyRules(picks, c));
    return `${seasonPick(picks, c)}${limits.hint}${limits.warning}
      ${pickSection("Battle formation", f && f.name,
        `<div class="segs wrap">${formations.map((x) => seg("formation", x.id, esc(x.name), x === f)).join("")}</div>`)}
      ${f ? `<div class="options picked">${card(f.ability, { src: abilitySrc(f.ability) })}</div>` : ""}
      ${extra || ""}
      ${pickSections(groups, c, limits, (x, g) => (g.whole ? x.source : bracketOf(x)))}`;
  }

  // The ticked rules of one kind ("battle" or "turn") from a list of
  // pickList groups, for the once-per-battle and once-per-turn lists.
  const pickedRules = (groups, kind, c) => held(groups.flatMap((g) => g.items)).filter((x) => x.kind === kind && c.opb.enabled[x.id]);

  // The once-per-turn ability of the picked formation, as a list.
  const formationTurn = (formations, c) => {
    const f = formationOf(formations, c);
    return f && f.perTurn ? [f.ability] : [];
  };

  // Spell, prayer and manifestation lores, for reference. Each lore is
  // { name, hint, items }.
  function loresPanel(lores) {
    return fold("lores", "Spells, prayers and manifestations", false,
      lores.map((l) => `<h3>${esc(l.name)}</h3>${l.hint ? `<p class="hint">${esc(l.hint)}</p>` : ""}
        <div class="options">${l.items.map((x) => card(x, { src: abilitySrc(x) })).join("")}</div>`).join(""));
  }

  // Deployment step. The mode's state needs `deploy: true` when fresh.
  function deployPanel(items, c, mode, hint) {
    const rows = items.filter(isDeployment).map((x) => onceRow(mode, c, x)).join("");
    return `<section class="panel turn">
      <h2>Deployment <small>before battle round 1</small></h2>
      <p class="hint">${esc(hint)}</p>
      ${rows ? `<div class="opb-list">${rows}</div>` : ""}
      <button class="primary" data-action="start-battle">Start battle round 1</button>
    </section>`;
  }

  // ---------- A Spearhead with its own regiment ability and enhancement ----------

  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds

  // Makes a mode from data alone. `S` is { name, traits, regiment,
  // enhancements }, three lists of rules with a `kind`: "battle", "turn" or
  // "passive". The player picks one regiment ability and one enhancement,
  // which their general holds. `opts` has `id` and `slot`, and optionally a
  // counter of the faction's own: `fresh()` for its state, `panel(c)` for its
  // HTML (also shown at deployment) and its `actions`.
  function spearheadMode(S, opts) {
    const REG = byId(S.regiment);
    const ENH = byId(held(S.enhancements));
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const rules = (kind, c) => S.traits.concat(picked(c)).filter((x) => x.kind === kind);
    const passives = S.traits.filter((x) => x.kind === "passive");
    const panel = opts.panel || (() => "");

    const choices = (action, list, now) =>
      `<div class="segs wrap">${list.map((x) => seg(action, x.id, esc(x.name), now === x.id)).join("")}</div>`;
    const choose = (c) => fold("army", "Your Spearhead", !!c.deploy,
      `<h3>Regiment ability</h3>${choices("regiment", S.regiment, c.regiment)}
      <h3>Enhancement for your general</h3>${choices("enhancement", S.enhancements, c.enhancement)}
      <div class="options picked">${picked(c).map((x) => heldCard(x, c, { src: abilitySrc(x) })).join("")}</div>
      ${passives.length ? `<div class="explain"><h3>Battle traits</h3><div class="options">${passives.map((x) => card(x, { src: x.timing })).join("")}</div></div>` : ""}`);

    // Swapping a choice clears its ticks. Tapping it again takes it off.
    const pick = (key, list) => (c, el) => {
      list.forEach((x) => {
        delete c.opb.used[x.id];
        delete c.perTurn[x.id];
        revive(c, x.id);
      });
      c[key] = c[key] === el.dataset.value ? "" : el.dataset.value;
    };

    const mode = {
      id: opts.id,
      slot: opts.slot,
      name: S.name,
      group: "Spearhead",
      fresh: (prev) => Object.assign({
        deploy: true,
        turn: 1,
        perTurn: {},
        regiment: (prev && prev.regiment) || "",
        enhancement: (prev && prev.enhancement) || "",
        opb: freshOnce(prev)
      }, opts.fresh ? opts.fresh() : {}),
      turnLabel: (c) => turnLabel(c.deploy ? 0 : c.turn),
      render(c) {
        const once = rules("battle", c);
        if (c.deploy) return deployPanel(once, c, mode, "Pick your regiment ability and enhancement below.") + choose(c) + panel(c);
        return `${panel(c)}
          <section class="panel turn">
            <h2>Battle round ${roundOf(c.turn)} · Turn ${turnInRound(c.turn)} <small>(turn ${c.turn} of ${SPEARHEAD_TURNS})</small></h2>
            ${pips(c.turn, SPEARHEAD_TURNS, true)}
            ${onceReminder(once, c, mode)}
            ${perTurnList(rules("turn", c), c)}
            <div class="turn-nav">
              <button data-action="turn" data-value="-1">${c.turn === 1 ? "Back to deployment" : "Previous turn"}</button>
              <button class="primary" data-action="turn" data-value="1" ${c.turn >= SPEARHEAD_TURNS ? "disabled" : ""}>Next turn</button>
            </div>
          </section>
          ${oncePanel(once, c, mode)}${choose(c)}`;
      },
      actions: Object.assign({
        regiment: pick("regiment", S.regiment),
        enhancement: pick("enhancement", S.enhancements),
        turn(c, el) {
          const step = Number(el.dataset.value);
          const turn = Math.min(SPEARHEAD_TURNS, c.turn + step);
          c.perTurn = {};
          c.deploy = turn < 1;
          c.turn = Math.max(1, turn);
          return step > 0 ? "top" : undefined;
        }
      }, opts.actions)
    };
    return mode;
  }

  // ---------- Where the latest rules are published ----------

  function sourceName(x) {
    return x.download ? `<a href="${DOWNLOADS}" target="_blank" rel="noopener">${esc(x.name)}</a>` : esc(x.name);
  }

  // One line under each mode or army naming the publications it comes from.
  function sourceLine(list) {
    if (!list.length) return "";
    return `<p class="rules-src">Rules from ${list.map(sourceName).join(", ")}. Check the latest <a href="${DOWNLOADS}" target="_blank" rel="noopener">Rules Updates and FAQs</a> for changes since.</p>`;
  }

  function sourceList(list) {
    const items = list.map((x) => `<li><strong>${sourceName(x)}</strong>${x.covers ? `: ${esc(x.covers)}` : ""}.${x.where ? ` ${esc(x.where)}.` : ""}</li>`);
    items.push(`<li><strong><a href="${DOWNLOADS}" target="_blank" rel="noopener">Rules Updates, Battle Profiles and FAQs</a></strong>: errata, points and answers that change the rules above. Free downloads from Warhammer Community; the newest version wins.${updatesDoc ? ` Rules marked Errata or FAQ on this page were checked against Rules Updates, ${esc(updatesDoc)}.` : ""}</li>`);
    return `<details class="sources"><summary>Where to find the latest rules</summary><ul>${items.join("")}</ul></details>`;
  }

  // ---------- Armies of Renown (the same in every faction) ----------

  const freshArmy = (prev) => ({ turn: 0, opb: freshOnce(prev), perTurn: {} });
  const armyRounds = (x) => x.rounds || (x.round ? [x.round] : null);

  function renderArmy(army, c, config) {
    const n = c.turn;
    const round = roundOf(n);
    // Heroic traits and artefacts belong to one unit each.
    const optional = held(army.abilities.filter((x) => x.optional));
    const own = byId(optional);
    const abilities = army.abilities.map((x) => own[x.id] || x).filter((x) => !x.optional || c.opb.enabled[x.id]);
    const once = abilities.filter((x) => x.kind === "battle");
    const now = abilities.filter((x) => armyRounds(x) && armyRounds(x).includes(round));

    // The picker already names the army, so compact mode only needs this
    // panel for the rules of the current battle round.
    const header = `<section class="feature${now.length ? "" : " explain"}">
      <h2>${esc(army.name)}</h2>
      <p class="hint">${esc(army.requirement)}</p>
      <p class="army-note">${esc(config.armyNote)}</p>
      ${now.length ? `<div class="always"><span class="tag">This battle round</span>${now.map((x) => heldCard(x, c, { src: abilitySrc(x) })).join("")}</div>` : ""}
    </section>${config.armyPanel ? config.armyPanel(army, c) : ""}`;

    let turn;
    if (n === 0) {
      const rows = abilities
        .filter(isDeployment)
        .map((x) => (x.kind === "battle" ? onceRow(null, c, x) : heldCard(x, c, { src: abilitySrc(x) })))
        .join("");
      turn = `<section class="panel turn">
        <h2>Deployment <small>before battle round 1</small></h2>
        ${rows
          ? `<p class="hint">Abilities used in the deployment phase.</p><div class="opb-list">${rows}</div>`
          : '<p class="hint">No deployment abilities for this army. Tick your heroic traits and artefacts under Your army.</p>'}
        <button class="primary" data-action="army-turn" data-value="1">Start battle round 1</button>
      </section>`;
    } else {
      const perTurn = abilities.filter((x) => x.kind === "turn" && (!armyRounds(x) || armyRounds(x).includes(round)));
      turn = `<section class="panel turn">
        <h2>Battle round ${round} · Turn ${turnInRound(n)} <small>(turn ${n} of ${TURNS})</small></h2>
        ${pips(n, TURNS, true)}
        ${onceReminder(once, c)}
        ${perTurnList(perTurn, c)}
        <div class="turn-nav">
          <button data-action="army-turn" data-value="-1">${n === 1 ? "Back to deployment" : "Previous turn"}</button>
          <button class="primary" data-action="army-turn" data-value="1" ${n >= TURNS ? "disabled" : ""}>Next turn</button>
        </div>
      </section>`;
    }

    const limits = pickLimits(optional, c, army.abilities);
    const setup = optional.length
      ? fold("army", "Your army", n === 0,
          `<p class="hint">Tick the heroic traits and artefacts you took. Once-per-battle ones are added to the tracker. If the unit holding one dies, mark it here to silence the rule.</p>${limits.hint}${limits.warning}
          ${pickSections([{ items: optional }], c, limits, (x) => [bracketOf(x), x.timing].filter(Boolean).join(" · "))}`)
      : "";

    const kinds = { passive: "Passive", turn: "Once per turn", battle: "Once per battle" };
    const rules = fold("rules", `All ${esc(army.short)} rules`, false,
      `<div class="options">${abilities
        .map((x) => {
          const rs = armyRounds(x);
          return heldCard(x, c, {
            src: abilitySrc(x),
            cls: rs && round ? (rs.includes(round) ? "selected" : "dim") : "",
            extra: kinds[x.kind] ? `<span class="tag">${kinds[x.kind]}</span>` : ""
          });
        })
        .join("")}</div>`);

    return (n === 0 ? turn + header : header + turn) + oncePanel(once, c) + setup + rules;
  }

  // ---------- Start a tracker ----------

  function start(config) {
    const MODES = byId(config.modes);
    const ARMIES = byId(config.armies || []);
    const armyList = config.armies || [];
    const undoKey = config.undoKey;
    const root = document.getElementById("app");
    let opened = {}; // folding panels the player has opened or closed

    const isArmy = (mode) => Object.prototype.hasOwnProperty.call(ARMIES, mode);
    const isMode = (mode) => Object.prototype.hasOwnProperty.call(MODES, mode);
    // Modes that share a `group` (such as several Spearheads) get one tab and
    // a dropdown, like the Armies of Renown.
    const groups = {};
    config.modes.forEach((m) => {
      if (m.group) (groups[m.group] = groups[m.group] || []).push(m);
    });
    const groupOf = (mode) => (isMode(mode) && MODES[mode].group) || null;
    const sources = config.sources || [];
    updatesDoc = config.rulesUpdates || "";
    sources.forEach((x) =>
      (x.for || []).forEach((id) => {
        if (!isMode(id) && !isArmy(id)) throw new Error(`Source "${x.name}" is for unknown mode or army "${id}"`);
      })
    );
    const sourcesFor = (id) => sources.filter((x) => (x.for || []).includes(id));

    // Fill in anything missing, so saves from older versions keep working.
    function upgrade(s) {
      config.modes.forEach((m) => {
        if (!s[m.slot]) s[m.slot] = m.fresh();
        if (!s[m.slot].opb) s[m.slot].opb = freshOnce();
        if (m.upgrade) m.upgrade(s[m.slot]);
        if (m.picks) upgradeSeason(m.picks, s[m.slot]);
      });
      s.aor = s.aor || {};
      armyList.forEach((a) => {
        const c = s.aor[a.id];
        if (!c) return (s.aor[a.id] = freshFor(a));
        if (!c.opb) c.opb = freshOnce();
        if (!c.perTurn) c.perTurn = {};
        if (config.upgradeArmy) config.upgradeArmy(a, c);
      });
      if (armyList.length && !isArmy(s.lastAor)) s.lastAor = armyList[0].id;
      if (!isMode(s.mode) && !isArmy(s.mode)) s.mode = config.modes[0].id;
      s.lastPick = s.lastPick || {};
      Object.keys(groups).forEach((g) => {
        if (!groups[g].some((m) => m.id === s.lastPick[g])) s.lastPick[g] = groups[g][0].id;
      });
      return s;
    }

    function freshFor(army, prev) {
      return Object.assign(freshArmy(prev), config.freshArmy ? config.freshArmy(army, prev) : {});
    }

    function read(key) {
      try {
        return JSON.parse(localStorage.getItem(key));
      } catch (e) {
        return null;
      }
    }

    setCompact(read(COMPACT_KEY) === true);
    const saved = read(config.key);
    let state = upgrade(saved && typeof saved === "object" ? saved : {});
    const savedUndo = read(undoKey);
    const undoStack = Array.isArray(savedUndo) ? savedUndo : [];

    function save() {
      try {
        localStorage.setItem(config.key, JSON.stringify(state));
        localStorage.setItem(undoKey, JSON.stringify(undoStack));
      } catch (e) {
        /* storage full or blocked: keep playing without saving */
      }
    }

    const current = () => (isArmy(state.mode) ? state.aor[state.mode] : state[MODES[state.mode].slot]);

    // Run a change. It becomes one undo step, unless nothing changed.
    function update(fn, undoable) {
      const before = JSON.stringify(state);
      const result = fn();
      if (JSON.stringify(state) === before) return render();
      if (undoable !== false) {
        undoStack.push(before);
        if (undoStack.length > UNDO_LIMIT) undoStack.shift();
      }
      save();
      render();
      if (result === "top") window.scrollTo(0, 0);
    }

    function setMode(mode) {
      opened = {};
      update(() => {
        state.mode = mode;
        if (isArmy(mode)) state.lastAor = mode;
        if (groupOf(mode)) state.lastPick[groupOf(mode)] = mode;
      }, false);
    }

    function newBattle() {
      const c = current();
      const fresh = isArmy(state.mode) ? freshFor(ARMIES[state.mode], c) : MODES[state.mode].fresh(c);
      if (JSON.stringify(fresh) === JSON.stringify(c)) return;
      if (!window.confirm("Start a new battle? This clears the current battle, but keeps your army.")) return;
      opened = {};
      update(() => {
        if (isArmy(state.mode)) state.aor[state.mode] = fresh;
        else state[MODES[state.mode].slot] = fresh;
        return "top";
      });
    }

    // Actions every mode gets. A mode can replace one in its own `actions`.
    const coreActions = {
      "start-battle": (c) => {
        c.deploy = false;
        return "top";
      },
      "once-toggle": (c, el) => {
        const id = el.dataset.id;
        if (c.opb.used[id]) delete c.opb.used[id];
        else c.opb.used[id] = isArmy(state.mode) ? turnLabel(c.turn) : MODES[state.mode].turnLabel(c);
      },
      "once-enable": (c, el) => {
        if (el.checked) c.opb.enabled[el.dataset.id] = true;
        else untick(c, el.dataset.id);
      },
      "holder-dead": (c, el) => {
        const id = el.dataset.id;
        if (c.opb.dead && c.opb.dead[id]) return revive(c, id);
        c.opb.dead = Object.assign({}, c.opb.dead, { [id]: true });
      },
      "turn-toggle": (c, el) => {
        c.perTurn[el.dataset.id] = !c.perTurn[el.dataset.id];
      },
      formation: (c, el) => {
        const id = el.dataset.value;
        changeFormation(MODES[state.mode].picks, c, c.formation === id ? "" : id);
      },
      season: (c, el) => setSeason(MODES[state.mode].picks, c, el.value),
      "army-turn": (c, el) => {
        const step = Number(el.dataset.value);
        c.turn = Math.max(0, Math.min(TURNS, c.turn + step));
        c.perTurn = {};
        return step > 0 ? "top" : undefined;
      }
    };

    function handle(el) {
      const name = el.dataset.action;
      if (name === "mode") return setMode(el.dataset.value);
      if (name === "army-pick" || name === "mode-pick") return setMode(el.value);
      if (name === "new") return newBattle();
      if (name === "compact") {
        setCompact(!compact);
        try {
          localStorage.setItem(COMPACT_KEY, JSON.stringify(compact));
        } catch (e) {
          /* storage full or blocked: it lasts until the page is closed */
        }
        return render();
      }
      if (name === "undo") {
        if (!undoStack.length) return;
        state = upgrade(JSON.parse(undoStack.pop()));
        save();
        return render();
      }
      const own = isArmy(state.mode) ? config.armyActions : MODES[state.mode].actions;
      const fn = (own && own[name]) || coreActions[name];
      if (!fn) throw new Error(`No handler for action "${name}"`);
      update(() => fn(current(), el));
    }

    function render() {
      const army = isArmy(state.mode);
      const focus = document.activeElement && root.contains(document.activeElement) ? document.activeElement.dataset : null;
      const refocus = focus && focus.action ? { action: focus.action, id: focus.id, value: focus.value } : null;

      const group = groupOf(state.mode);
      const tabs = [];
      config.modes.forEach((m) => {
        if (!m.group) return tabs.push(seg("mode", m.id, esc(m.name), state.mode === m.id));
        if (groups[m.group][0] !== m) return;
        tabs.push(seg("mode", state.lastPick[m.group], esc(m.group), group === m.group));
      });
      const picker = group && groups[group].length > 1
        ? `<label class="army-pick">${esc(group)}
            <select data-action="mode-pick">${groups[group]
              .map((m) => `<option value="${esc(m.id)}"${m.id === state.mode ? " selected" : ""}>${esc(m.name)}</option>`)
              .join("")}</select>
          </label>`
        : "";
      if (armyList.length) tabs.splice(1, 0, seg("mode", state.lastAor, "Army of Renown", army));
      root.innerHTML = `<div class="modebar">
        <div class="segs">${tabs.join("")}</div>
        <div class="segs">
          <button class="small" data-action="undo" ${undoStack.length ? "" : "disabled"}>Undo</button>
          <button class="small" data-action="new">New battle</button>
          <button class="small seg${compact ? " active" : ""}" data-action="compact" aria-pressed="${compact}">Compact</button>
        </div>
      </div>${army
        ? `<label class="army-pick">Army of Renown
            <select data-action="army-pick">${armyList
              .map((a) => `<option value="${esc(a.id)}"${a.id === state.mode ? " selected" : ""}>${esc(a.name)}</option>`)
              .join("")}</select>
          </label>`
        : picker}${army ? renderArmy(ARMIES[state.mode], current(), config) : MODES[state.mode].render(current())}${sourceLine(sourcesFor(state.mode))}`;

      root.querySelectorAll("details[data-key]").forEach((d) => {
        if (d.dataset.key in opened) d.open = opened[d.dataset.key];
      });
      if (refocus) {
        const same = Array.from(root.querySelectorAll("[data-action]")).find(
          (el) => el.dataset.action === refocus.action && el.dataset.id === refocus.id && el.dataset.value === refocus.value
        );
        if (same) same.focus({ preventScroll: true });
      }
    }

    document.addEventListener("click", (e) => {
      const summary = e.target.closest("summary");
      if (summary) {
        const d = summary.parentElement;
        if (d.dataset.key) opened[d.dataset.key] = !d.open;
        return;
      }
      const el = e.target.closest("[data-action]");
      if (el && el.tagName !== "INPUT" && el.tagName !== "SELECT" && el.tagName !== "FORM") handle(el);
    });
    // A <form data-action> runs its action on submit. The action reads the
    // form's fields from `el.elements`.
    document.addEventListener("submit", (e) => {
      if (!e.target.dataset.action) return;
      e.preventDefault();
      handle(e.target);
    });
    document.addEventListener("change", (e) => {
      if (e.target.dataset.action) handle(e.target);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const el = e.target.closest('[role="button"][data-action]');
      if (!el) return;
      e.preventDefault();
      handle(el);
    });

    const legend = [["hero", "Hero"], ["movement", "Movement"], ["shooting", "Shooting"], ["charge", "Charge"], ["combat", "Combat"], ["end", "End of turn"], ["defensive", "Defensive"], ["black", "Passive / other"]];
    const footer = document.createElement("footer");
    footer.className = "site";
    footer.innerHTML = `<p class="legend" aria-label="Ability timing colours">${legend.map(([p, l]) => `<span class="ph-${p}"><i></i>${l}</span>`).join("")}</p>
      <p>Unofficial fan tool. Rules are paraphrased; check the publications below for exact wording. Your army and battle are saved in this browser only.</p>
      ${sourceList(sources)}
      <p>Warhammer, Age of Sigmar and ${esc(config.faction)} are trademarks of Games Workshop Ltd. This site is not affiliated with Games Workshop.</p>
      <p><a href="../../index.html">All faction trackers</a></p>`;
    root.after(footer);

    render();
  }

  window.Tracker = {
    ROUNDS, TURNS, start, esc, byId, d6, roundOf, turnInRound, turnLabel,
    seg, check, fold, card, dice, pips, history, phaseClass, ruleRef,
    freshOnce, oncePanel, onceReminder, deployPanel, perTurnList, pickList, pickedOf,
    held, heldCard, silenced, revive, spearheadMode,
    armyPicks, pickSection, formationTurn, formationOf, upgradeFormation, pickedRules, loresPanel
  };
})();
