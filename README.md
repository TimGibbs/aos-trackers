# AoS Faction Trackers

Static web pages that track faction mechanics for Warhammer Age of Sigmar 4th edition. Plain HTML, CSS and JavaScript: no framework and no build step.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Faction picker |
| `core/picker.js` | Shows pinned trackers again at the top of the faction picker, above the grand alliances. Pins are saved by folder name, so don't rename a released faction folder. |
| `core/` | Shared logic and styles. A change here reaches every faction. |
| `core/icons/` | The site icon. `icon.svg` is for browser tabs and `home-screen.svg` for phone home screens. If you change one, export its PNG again: `icon-32.png` or `home-screen-180.png`. |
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
4. `data.js`: replace all the example data. Armies of Renown need only data. Fill in `sources` with the publications you checked; don't guess. Leave out Warhammer Legends content: the latest Battle Profiles list it at the end.
5. `faction.js`: replace the example points counter with the faction's mechanic. Set `faction`, a unique `key` and `undoKey`, and `armyNote`.
6. Add a link to the root `index.html`, under its grand alliance and in alphabetical order. Its `style` repeats `--accent`, `--strong`, `--strong-bright` and `--feature` from `theme.css`, so change both together. The check compares them.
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

Most Spearheads need only data: `T.spearheadMode(S, { id, slot })` makes the mode from `{ name, traits, regiment, enhancements }`, with the player picking one regiment ability and one enhancement. Each rule has a `kind`: "battle", "turn" or "passive". If the Spearhead has a counter of its own, also pass `fresh()`, `panel(c)` and `actions`.

A mode can also list once-per-turn abilities with `T.perTurnList(items, c)`. Give its state `perTurn: {}`; the core's `turn-toggle` action ticks them, and the mode clears `c.perTurn` when the turn moves on.

Everything an army can take that isn't on a warscroll goes in `data.js`:

Give the battletome mode `picks: DATA` (an object with `formations` and `options`) and show both with `T.armyPicks(DATA, c, extra)` inside the "Your army" panel. It draws the season dropdown and an accordion for each choice. `extra` is for the faction's own accordions, made with `T.pickSection(title, picked, body)`.

- Season rules: a `source` with "(Scourge of Aqshy)", "(Sparks of Aqshy)" or "(Scourge of Ghyran)" in it only shows when the player picks that season. The dropdown starts on None, and changing it unticks the other season's rules. A rule that was in both sets `seasons: ["aqshy", "ghyran"]`. The pick is saved in `c.opb.season`. The list of seasons is `SEASONS` in `core/tracker.js`.
- `formations`: `T.formationTurn(formations, c)` gives the picked one's ability for the once-per-turn list. The pick is saved in `c.formation`. If a formation used to be a tick, name its old id in `was` and call `T.upgradeFormation(formations, c)` in the mode's `upgrade`.
- `options`: heroic traits, artefacts and other enhancements, in `{ name, hint, items }` groups. Items are sorted into accordions by `source` without its brackets, such as "Artefact", whichever group they are in; `whole: true` keeps a group together under its own `name`. `hint` can also be an object with a hint for each of those. Ticked items show as cards and are kept for the next battle. An army takes one enhancement of each type, so once one is ticked the others of that type are greyed out. The type is `source` without its brackets, such as "Artefact" for "Artefact (Scourge of Aqshy)", or `type` if you set it. Put `extraPicks: { count, types }` on an Army of Renown ability, on a formation's `ability`, or on a battle trait listed in `rules` in the battletome's `DATA`, that lets the army take more. `T.pickedOf(groups, type, c)` gives the ticked one. `T.pickedRules(options, "battle", c)` and `T.pickedRules(options, "turn", c)` give the ticked ones for the once-per-battle and once-per-turn lists. A short list elsewhere, such as a Spearhead's enhancements, can use `T.pickList(groups, c)`.
- `lores`: spells, prayers and manifestations for reference, shown with `T.loresPanel(lores)`.

A rule that belongs to one unit gets a "Mark holder dead" button, which silences it until the unit is back. The core adds it to everything in `options` and to the `optional` abilities of Armies of Renown. Elsewhere, set `holder: true` on the rule, or wrap a list in `T.held(list)`, and show its card with `T.heldCard(rule, c, opts)`. Set `holder: false` on an option that no single unit holds, and `whenDead` to a short note on a rule that still works once its holder is dead. `T.silenced(rule, c)` says if it is silenced, for a faction's own controls. Dead holders are saved in `c.opb.dead` and cleared by New battle.

Any rule in `data.js` can have `page` (where it is printed, such as "Battletome: Gloomspite Gitz p. 72") and `updates`, a list of `{ page, faq }` for each errata or FAQ entry in the Rules Updates that changes it. `card()` and the once-per-battle list show them; a faction's own panels show them with `T.ruleRef(rule)`. Keep the effect text paraphrasing the latest wording.

The Compact button hides the rules text on every tracker, leaving only what is tracked. The setting is shared by all the factions. The core hides effects, `.hint` lines, errata notes, the notes under ticks, and the reference panels. In a faction's own panels, add `explain` to any other text that only explains a rule, and `status` to a `.hint` that says something about the battle so far, so that it stays.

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
