# AoS Faction Trackers

Static web pages that track faction mechanics for Warhammer Age of Sigmar 4th edition. Plain HTML, CSS and JavaScript: no framework and no build step.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Faction picker |
| `core/` | Shared logic and styles. A change here reaches every faction. |
| `factions/<name>/data.js` | Rules data, paraphrased |
| `factions/<name>/faction.js` | The faction's own mechanic |
| `factions/<name>/theme.css` | The faction's colours |
| `factions/_template/` | Working example to copy. It is not published. |
| `tools/check.mjs` | Opens every page and taps through it before each deploy |

Each page loads only `core/` and its own folder, so adding factions doesn't slow the others down.

## Add a faction

1. Copy `factions/_template` to `factions/<name>`.
2. `index.html`: change the title, description, heading and theme colour.
3. `theme.css`: set the colours.
4. `data.js`: replace all the example data. Armies of Renown need only data. Fill in `sources` with the publications you checked; don't guess.
5. `faction.js`: replace the example points counter with the faction's mechanic. Set `faction`, a unique `key` and `undoKey`, and `armyNote`.
6. Add a link to the root `index.html`.
7. Run the check.

## What the core does

Mode tabs, saving, undo, New battle, the deployment step, Armies of Renown, once-per-turn and once-per-battle tracking, timing colours, dice and the footer. `faction.js` calls `Tracker.start` with:

| Option | Meaning |
| --- | --- |
| `faction` | Name for the trademark line |
| `key`, `undoKey` | Names of the saved data. Unique, and never changed after release. |
| `modes` | Battletome, Spearhead and so on |
| `armies`, `armyNote` | Armies of Renown data, and the line saying which battle traits they replace |
| `sources` | Where the latest official rules are published. Each has `name`, `covers`, `where`, `for` (the mode and army ids it covers) and optionally `download: true` to link the free downloads on Warhammer Community. Every mode and Army of Renown needs one. The core shows them under each page and in the footer, with a line pointing to the latest Rules Updates, Battle Profiles and FAQs. |
| `rulesUpdates` | The Rules Updates document (such as "November 2026") that the rules' `updates` notes were checked against |
| `freshArmy(army, prev)`, `armyPanel(army, c)`, `armyActions` | Optional. Extra state, panel and controls for Armies of Renown with their own counter |
| `upgradeArmy(army, c)` | Optional. Fixes up an old Army of Renown save, like a mode's `upgrade`. Must be safe to run twice. |

A mode has `id`, `slot`, `name`, `fresh(prev)`, `turnLabel(c)`, `render(c)` and `actions`, and optionally `upgrade(c)` to fix up old saves, `usedLabel(c, ability)`, and `group` (such as "Spearhead"): modes with the same group share one tab with a dropdown, like the Armies of Renown. The template shows each one in use.

A mode can also list once-per-turn abilities with `T.perTurnList(items, c)`. Give its state `perTurn: {}`; the core's `turn-toggle` action ticks them, and the mode clears `c.perTurn` when the turn moves on.

Rules a player switches on under Your army, such as a campaign supplement's battle formations or spell lore, can go in a `{ name, hint, items }` list shown with `T.pickList(group, c)`. Ticked items show as cards and are kept for the next battle.

Any rule in `data.js` can have `page` (where it is printed, such as "Battletome: Gloomspite Gitz p. 72") and `updates`, a list of `{ page, faq }` for each errata or FAQ entry in the Rules Updates that changes it. `card()` and the once-per-battle list show them; a faction's own panels show them with `T.ruleRef(rule)`. Keep the effect text paraphrasing the latest wording.

An action runs when its `data-action` control is tapped or changed. A `<form data-action="...">` runs its action when submitted, and the action reads the fields from `el.elements`. `form.inline` lays out a dropdown and its button on one line.

## Run it locally

Open `index.html` in a browser. To run the check:

```
npm install --no-save jsdom@26
node tools/check.mjs
```

## Deploy

Pushing to `main` runs the check, then deploys to GitHub Pages. If the first deploy fails, open **Settings → Pages**, set **Source** to **GitHub Actions** and re-run it.

## Disclaimer

Unofficial fan tool. Rules are paraphrased; check your battletome, warscrolls and the latest errata for exact wording. Warhammer and Age of Sigmar are trademarks of Games Workshop Ltd. This project is not affiliated with Games Workshop.
