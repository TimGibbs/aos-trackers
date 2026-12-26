// Loads every faction page, taps its controls at random and fails on any
// error. Run with: npm install --no-save jsdom@26 && node tools/check.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { JSDOM, VirtualConsole } from "jsdom";

const TAPS = 1500;
const factions = readdirSync("factions");
const picker = readFileSync("index.html", "utf8");
const pickerLinks = new JSDOM(picker).window.document;
const keys = new Map();
let failed = false;
const fail = (f, msg) => {
  failed = true;
  console.error(`FAIL ${f}: ${msg}`);
};

// Repeatable random numbers, so a failure can be reproduced.
let seed = 1;
const random = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);

// Every page has the site icon, and its files exist.
for (const page of ["index.html", ...factions.map((f) => `factions/${f}/index.html`)]) {
  const doc = new JSDOM(readFileSync(page, "utf8"), { url: `https://example.test/${page}` }).window.document;
  for (const rel of ["icon", "apple-touch-icon"]) {
    const links = [...doc.querySelectorAll(`link[rel="${rel}"]`)];
    if (!links.length) fail(page, `no ${rel} link`);
    for (const l of links) {
      const path = new URL(l.href).pathname.slice(1);
      if (!existsSync(path)) fail(page, `missing file ${path}`);
    }
  }
}

for (const f of factions) {
  const dir = `factions/${f}/`;
  if (f !== "_template" && !picker.includes(`${dir}index.html`)) fail(f, "not linked from index.html");
  // The picker's link repeats four of the theme's colours. They must match.
  const link = pickerLinks.querySelector(`#factions a[href="${dir}index.html"]`);
  if (link) {
    const theme = readFileSync(`${dir}theme.css`, "utf8");
    for (const name of ["--accent", "--strong", "--strong-bright", "--feature"]) {
      const want = theme.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1].trim();
      const got = link.style.getPropertyValue(name).trim();
      if (got !== want) fail(f, `${name} is ${got || "missing"} on its index.html link, but ${want} in theme.css`);
    }
  }
  const html = readFileSync(`${dir}index.html`, "utf8");
  const errors = [];
  const open = (store) => {
    const vc = new VirtualConsole();
    vc.on("jsdomError", (e) => errors.push((e.cause || e.detail || e).stack || String(e)));
    const dom = new JSDOM(html, { url: `https://example.test/${dir}index.html`, runScripts: "outside-only", virtualConsole: vc });
    const w = dom.window;
    w.scrollTo = () => {};
    w.confirm = () => true;
    Object.entries(store).forEach(([k, v]) => w.localStorage.setItem(k, v));
    for (const s of w.document.querySelectorAll("script[src]")) {
      const path = new URL(s.src).pathname.slice(1);
      if (!existsSync(path)) errors.push(`missing file ${path}`);
      else w.eval(readFileSync(path, "utf8"));
    }
    return w;
  };

  try {
    let w = open({});
    const seen = new Set();
    for (let i = 0; i < TAPS && !errors.length; i++) {
      const els = [...w.document.querySelectorAll("#app [data-action]:not([disabled])")];
      // Mostly play on; only now and then undo, restart or switch mode.
      const play = els.filter((x) => !["compact", "undo", "undo-turn", "new", "mode", "army-pick", "mode-pick"].includes(x.dataset.action));
      const from = play.length && random() < 0.92 ? play : els;
      const el = from[Math.floor(random() * from.length)];
      seen.add(el.dataset.action);
      const pick = (sel) => (sel.selectedIndex = Math.floor(random() * sel.options.length));
      if (el.tagName === "SELECT") {
        pick(el);
        el.dispatchEvent(new w.Event("change", { bubbles: true }));
      } else if (el.tagName === "FORM") {
        el.querySelectorAll("select").forEach(pick);
        el.dispatchEvent(new w.Event("submit", { bubbles: true, cancelable: true }));
      } else el.click();
      const text = w.document.getElementById("app").textContent;
      const bad = text.match(/undefined|NaN|\[object/);
      if (bad) errors.push(`"${bad[0]}" on the page after ${el.dataset.action}`);
      if (w.document.querySelector("#app .over-limit")) errors.push(`too many enhancements of one type after ${el.dataset.action}`);
    }
    // Reload from the save: the page must come back the same.
    const store = Object.fromEntries(Object.keys(w.localStorage).map((k) => [k, w.localStorage.getItem(k)]));
    if (!Object.keys(store).length) errors.push("nothing was saved");
    for (const k of Object.keys(store)) {
      if (k === "aos-trackers-compact") continue; // shared on purpose
      if (keys.has(k)) errors.push(`save name ${k} is also used by ${keys.get(k)}`);
      keys.set(k, f);
    }
    const words = (x) => x.document.getElementById("app").textContent.replace(/\s+/g, " ");
    if (words(open(store)) !== words(w)) errors.push("page differs after a reload");
    // Every mode and Army of Renown must say where its latest rules are published.
    const q = (sel) => w.document.querySelector(sel);
    const hasSource = (page) => {
      if (!q("#app .rules-src")) errors.push(`no rules source shown for ${page}`);
    };
    const tabCount = w.document.querySelectorAll('#app [data-action="mode"]').length;
    for (let i = 0; i < tabCount; i++) {
      const tab = w.document.querySelectorAll('#app [data-action="mode"]')[i];
      tab.click();
      const pickSel = '#app [data-action="army-pick"], #app [data-action="mode-pick"]';
      if (!q(pickSel)) {
        hasSource(tab.textContent);
        continue;
      }
      for (const id of [...q(pickSel).options].map((o) => o.value)) {
        const sel = q(pickSel);
        sel.value = id;
        sel.dispatchEvent(new w.Event("change", { bubbles: true }));
        hasSource(id);
      }
    }
    // The season dropdown: None hides the season rules and takes them out of
    // the army, and a save from before it opens on the season it had picked.
    const change = (win, sel, value) => {
      sel.value = value;
      sel.dispatchEvent(new win.Event("change", { bubbles: true }));
    };
    const seasonal = (win) => [...win.document.querySelectorAll('#app [data-action="once-enable"]')].filter((x) =>
      /^(Scourge|Sparks) of (Aqshy|Ghyran)(, not current)?( · |$)/.test(x.parentElement.querySelector("small")?.textContent || ""));
    let seasons = 0;
    for (let i = 0; i < tabCount; i++) {
      w.document.querySelectorAll('#app [data-action="mode"]')[i].click();
      const get = (win = w) => win.document.querySelector('#app [data-action="season"]');
      if (!get()) continue;
      for (const id of [...get().options].map((o) => o.value).filter(Boolean)) {
        change(w, get(), "");
        if (seasonal(w).length) errors.push(`season rules on show with the season set to None`);
        change(w, get(), id);
        const box = seasonal(w).find((x) => !x.disabled);
        if (!box) continue; // this season only has battle formations
        seasons++;
        box.click();
        const old = Object.fromEntries(Object.keys(w.localStorage).map((k) => [k, w.localStorage.getItem(k).replace(/,"season":"\w*"/g, "")]));
        if (get(open(old)).value !== id) errors.push(`an older save doesn't open on season ${id}`);
        change(w, get(), "");
        change(w, get(), id);
        if (seasonal(w).some((x) => x.checked)) errors.push(`season ${id} picks survive a change to None`);
      }
    }
    if (!seasons) errors.push("the season dropdown was not checked");
    if (!q("footer.site .sources li")) errors.push("no list of rules sources in the footer");
    if (!errors.length) console.log(`ok   ${f} (${TAPS} taps, ${seen.size} kinds of control)`);
  } catch (e) {
    errors.push(e.stack);
  }
  errors.slice(0, 3).forEach((e) => fail(f, e));
  // Let the event loop turn. Until it does, Node can't free this faction's
  // pages, and the check runs out of memory as factions are added.
  await new Promise((done) => setTimeout(done));
}
// The picker: the grand alliances, and the trackers in each, are in
// alphabetical order. Pinning shows a tracker again at the top, and it is still
// there after a reload. Unpinning takes it away.
try {
  const errors = [];
  const open = (pins) => {
    const vc = new VirtualConsole();
    vc.on("jsdomError", (e) => errors.push((e.cause || e.detail || e).stack || String(e)));
    const w = new JSDOM(picker, { url: "https://example.test/index.html", runScripts: "outside-only", virtualConsole: vc }).window;
    if (pins) w.localStorage.setItem("aos-trackers-pinned", pins);
    w.eval(readFileSync("core/picker.js", "utf8"));
    return w;
  };
  const order = (w) => [...w.document.querySelectorAll("#factions a.card")].map((a) => a.getAttribute("href"));
  const same = (a, b, what) => {
    if (a.join() !== b.join()) errors.push(`${what}: ${a.join(", ")}`);
  };
  const shown = (w) => [...w.document.querySelectorAll("#factions section:not([hidden]) h2")].map((x) => x.textContent);
  const w = open();
  const before = order(w);
  const alliances = ["Chaos", "Death", "Destruction", "Order"];
  same(shown(w), alliances, "wrong headings");
  for (const x of w.document.querySelectorAll("#factions section")) {
    const names = [...x.querySelectorAll(".card-name")].map((n) => n.textContent);
    same(names, [...names].sort((a, b) => a.localeCompare(b)), `${x.querySelector("h2").textContent} is not in alphabetical order`);
  }
  const last = before[before.length - 1];
  const pin = (w, href) => w.document.querySelector(`#factions a[href="${href}"]`).parentElement.querySelector("button").click();
  // Pinned last to first, so that they only match if they get sorted.
  pin(w, last);
  pin(w, before[0]);
  const after = [before[0], last, ...before];
  same(order(w), after, "wrong order after pinning");
  same(shown(w), ["Pinned", ...alliances], "wrong headings after pinning");
  same(order(open(w.localStorage.getItem("aos-trackers-pinned"))), after, "pin lost after a reload");
  pin(w, last);
  pin(w, before[0]);
  same(order(w), before, "wrong order after unpinning");
  same(shown(w), alliances, "wrong headings after unpinning");
  same(order(open("broken")), before, "wrong order with a broken save");
  errors.forEach((e) => fail("picker", e));
  if (!errors.length) console.log(`ok   picker (${before.length} trackers)`);
} catch (e) {
  fail("picker", e.stack);
}
process.exit(failed ? 1 : 0);
