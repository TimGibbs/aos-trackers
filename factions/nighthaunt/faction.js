// Nighthaunt: Mounting Dread, Nexuses of Grief and the condemned enemy unit
// (battletome), and the units in reserve (Cursed Shacklehorde).
(function () {
  "use strict";

  const T = window.Tracker;
  const DATA = window.FACTION_DATA;
  const { esc, fold, card, seg } = T;
  const TR = DATA.traits;
  const SPEARHEAD_TURNS = 8; // Spearhead battles last 4 battle rounds
  const TOME = "soa-tome"; // the artefact that sets up another Nexus of Grief

  // ---------- Shared bits ----------

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const srcOf = (x) => `${x.source} · ${x.timing}`;
  const plain = (x) => card(x, { src: x.timing });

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

  // ---------- Battletome: Mounting Dread ----------

  function dreadPanel(c) {
    if (c.deploy) return "";
    const round = T.roundOf(c.turn);
    return `<section class="feature">
        <h2>Mounting Dread: −${round}</h2>
        <p class="hint status">Enemy units in combat with your NIGHTHAUNT units have −${round} to their control scores this battle round.</p>
        <div class="stack explain">${plain(TR.dread)}${plain(TR.ethereal)}</div>
      </section>`;
  }

  // ---------- Battletome: Nexuses of Grief ----------

  // c.nexuses is how many Nexuses of Grief are on the battlefield.
  function nexusPanel(c) {
    const max = DATA.maxNexuses;
    const n = c.nexuses;
    const tome = T.pickedRules(DATA.options, "battle", c).find((x) => x.id === TOME);
    const canTome = !c.deploy && n < max && tome && !c.opb.used[TOME] && !T.silenced(tome, c);
    const hint = c.deploy
      ? n ? "Count the ones you set up with Sepulchral Apparitions too." : "Without a Nexus of Grief, you can't use Sepulchral Apparitions."
      : canTome ? `${tome.name} can set up another. Mark it used, then tap +1.`
      : n ? "If one is destroyed, tap −1." : "";
    return `<section class="feature">
        <h2>Nexuses of Grief: ${n} <small>of ${max}</small></h2>
        <div class="crypts" aria-hidden="true">${Array.from({ length: max }, (_, i) => `<i${i < n ? ' class="on"' : ""}></i>`).join("")}</div>
        <div class="counter">
          <button data-action="nexus" data-value="-1" ${n > 0 ? "" : "disabled"} aria-label="Remove one Nexus of Grief">−1</button>
          <span class="count-value" aria-live="polite">${n}</span>
          <button data-action="nexus" data-value="1" ${n < max ? "" : "disabled"} aria-label="Add one Nexus of Grief">+1</button>
        </div>
        ${hint ? `<p class="hint status">${esc(hint)}</p>` : ""}
        <div class="stack explain">${c.deploy ? plain(TR.apparitions) : ""}${plain(DATA.screams)}</div>
      </section>`;
  }

  // ---------- Battletome: the condemned enemy unit (Death Stalkers) ----------

  // c.condemned says if there is a condemned enemy unit on the battlefield.
  function condemnPanel(c) {
    const f = T.formationOf(DATA.formations, c);
    if (!f || !f.condemn) return "";
    const used = !!c.perTurn[f.ability.id];
    const status = c.condemned ? "Friendly NIGHTHAUNT units' melee weapons have +1 Rend against the condemned unit."
      : used ? "You can condemn another enemy unit from the next turn."
      : "Pick an enemy unit to condemn in any hero phase.";
    return `<div class="always"><span class="tag">${esc(f.ability.name)}</span>
        <p class="hint status">${status}</p>
        ${c.condemned
          ? '<button class="small active" data-action="condemned-dead">Condemned unit: mark destroyed</button>'
          : `<button class="small" data-action="condemn" data-id="${esc(f.ability.id)}" ${used ? "disabled" : ""}>Condemn a unit</button>`}</div>`;
  }

  // ---------- Battletome ----------

  const onceItems = (c) => T.pickedRules(DATA.options, "battle", c);
  function perTurnItems(c) {
    const f = T.formationOf(DATA.formations, c);
    const formation = f && f.nexus && !c.nexuses ? [] : T.formationTurn(DATA.formations, c);
    return [DATA.translocation].concat(c.nexuses ? DATA.nexusTurn : [], formation, T.pickedRules(DATA.options, "turn", c));
  }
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
      nexuses: 1,
      condemned: false,
      formation: (prev && prev.formation) || "",
      opb: T.freshOnce(prev)
    }),
    turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
    render(c) {
      const once = onceItems(c);
      if (c.deploy) {
        return T.deployPanel(once, c, battletome, "Set up your Nexuses of Grief and units, then pick your battle formation and enhancements below.") +
          nexusPanel(c) + armyPanel(c) + T.loresPanel(DATA.lores);
      }
      return `${dreadPanel(c)}
        <section class="panel turn">
          ${turnHead(c, T.TURNS)}
          ${T.onceReminder(once, c, battletome)}
          ${condemnPanel(c)}
          ${T.perTurnList(perTurnItems(c), c)}
          ${turnNav(c.turn, T.TURNS)}
        </section>
        ${nexusPanel(c)}${T.oncePanel(once, c, battletome)}${armyPanel(c)}${T.loresPanel(DATA.lores)}`;
    },
    actions: {
      turn: stepTurn(T.TURNS),
      nexus(c, el) {
        c.nexuses = clamp(c.nexuses + Number(el.dataset.value), 0, DATA.maxNexuses);
      },
      condemn(c, el) {
        c.condemned = true;
        c.perTurn[el.dataset.id] = true;
      },
      "condemned-dead"(c) {
        c.condemned = false;
      }
    }
  };

  // ---------- Spearhead ----------

  // Cursed Shacklehorde: c.arrived has the turn each unit in reserve was set
  // up in, or 0. One can arrive each turn from battle round S.reserveFrom.
  function reservePanel(S, c) {
    if (!S.reserve) return "";
    const early = c.deploy || T.roundOf(c.turn) < S.reserveFrom;
    const left = c.arrived.filter((t) => !t).length;
    const usedNow = c.arrived.includes(c.turn);
    const status = !left ? "Both have arrived."
      : early ? `They can arrive from battle round ${S.reserveFrom}, one each turn.`
      : usedNow ? "One has arrived this turn. The other must wait."
      : "One can arrive in your movement phase.";
    return `<section class="feature">
        <h2>In reserve: ${left} <small>of ${S.reserve.length}</small></h2>
        <p class="hint status">${status}</p>
        <div class="units">${S.reserve.map((name, i) => {
          const turn = c.arrived[i];
          const off = !turn && (early || usedNow);
          return `<div class="unit${turn ? "" : " waiting"}"><strong>${esc(name)} <small>${turn ? `Arrived ${T.turnLabel(turn)}` : "In reserve"}</small></strong>${c.deploy ? "" :
            `<button class="small${turn ? " active" : ""}" data-action="arrive" data-id="${i}" aria-pressed="${!!turn}" aria-label="${esc(name)} arrived" ${off ? "disabled" : ""}>Arrived</button>`}</div>`;
        }).join("")}</div>
        <div class="stack explain">${plain(S.arrival)}</div>
      </section>`;
  }

  function spearheadMode(id, slot) {
    const S = DATA.spearheads[id];
    const REG = T.byId(S.regiment);
    const ENH = T.byId(T.held(S.enhancements)); // held by your general
    const picked = (c) => [REG[c.regiment], ENH[c.enhancement]].filter(Boolean);
    const rules = (kind, c) => S.traits.concat(picked(c)).filter((x) => x.kind === kind);

    const choose = (c) => fold("army", "Your Spearhead", !!c.deploy,
      `<h3>Regiment ability</h3>
      <div class="segs wrap">${S.regiment.map((x) => seg("regiment", x.id, esc(x.name), c.regiment === x.id)).join("")}</div>
      <h3>Enhancement for your general</h3>
      <div class="segs wrap">${S.enhancements.map((x) => seg("enhancement", x.id, esc(x.name), c.enhancement === x.id)).join("")}</div>
      <div class="options picked">${picked(c).map((x) => T.heldCard(x, c, { src: srcOf(x) })).join("")}</div>
      <div class="explain"><h3>Battle traits</h3>
        <div class="options">${S.traits.filter((x) => x.kind === "passive").map(plain).join("")}</div></div>`);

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
      }, S.reserve ? { arrived: S.reserve.map(() => 0) } : {}),
      turnLabel: (c) => T.turnLabel(c.deploy ? 0 : c.turn),
      render(c) {
        const items = rules("battle", c);
        if (c.deploy) {
          return T.deployPanel(items, c, mode, "Pick your regiment ability and enhancement below.") + reservePanel(S, c) + choose(c);
        }
        return `${reservePanel(S, c)}
          <section class="panel turn">
            ${turnHead(c, SPEARHEAD_TURNS)}
            ${T.onceReminder(items, c, mode)}
            ${T.perTurnList(rules("turn", c), c)}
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
        arrive(c, el) {
          const i = Number(el.dataset.id);
          c.arrived[i] = c.arrived[i] ? 0 : c.turn;
        },
        turn: stepTurn(SPEARHEAD_TURNS)
      }
    };
    return mode;
  }

  T.start({
    faction: "Nighthaunt",
    key: "nighthaunt-tracker-v1",
    undoKey: "nighthaunt-tracker-undo-v1",
    armies: DATA.armies,
    sources: DATA.sources,
    rulesUpdates: DATA.rulesUpdates,
    armyNote: "This Army of Renown uses its own faction rules instead of the Nighthaunt ones, so Mounting Dread, Ethereal Translocation, Sepulchral Apparitions, and the battletome's formations, enhancements and lores don't apply.",
    modes: [battletome, spearheadMode("slasher", "sl"), spearheadMode("shacklehorde", "cs")]
  });
})();
