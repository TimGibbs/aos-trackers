# Working on this repo

Read README.md first for the layout and the steps to add a faction.

- If a change should apply to every faction, make it in `core/`. Never copy shared code into a faction folder.
- If a faction needs something the core lacks, and another faction could use it, add it to the core as an option.
- Keep faction rules out of `core/`.
- No frameworks, build step, web fonts or runtime dependencies. The pages must stay quick on weak phones: avoid blur, large shadows and constant animation.
- Never change a released `key`, `undoKey`, mode `id` or `slot`, or ability `id`. They hold players' saved battles. If saved data changes shape, handle the old shape in `upgrade`.
- Escape text from `data.js` with `esc()`.
- Paraphrase rules, and don't invent them. If a rule is unclear, ask.
- Core changes must also work in `factions/_template`.
- Run `node tools/check.mjs` before finishing.
