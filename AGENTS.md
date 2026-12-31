# Everybody Lies · 人人有鬼

A bilingual social deduction game. Keep the 1930s theatrical style, character-driven humor and the distinction between private certainty and public suspicion. A guest should know what they did and why they might lie. A scandal is never proof of murder.

## Run and verify

Use Node 24. Node play and the engine tests need no dependencies. Use npm ci for the Cloudflare CLI. Run npm test before shipping and npm start for a local session on port 4173. Restart after edits. Test multiplayer in separate browser profiles. For temporary rooms use npm run dev. Avoid committing databases, credentials, room codes and generated server output.

## Source map

- dist/ is the editable browser source. build.cjs emits public/ for players and public-dev/ for local lab sessions. New asset types need build inclusion and a local MIME mapping in preview.mjs. rooms.mjs is the Worker entry point.
- dist/engine.js and dist/season.js create seeded cases. dist/cases/ and dist/packs.js supply case content. Preserve the six stable actor IDs and the detective across cases. Use an isolated seeded random stream for new independent mechanics.
- dist/round.js owns phases and NPC search and voting. dist/exam.js owns structured challenges, typed replies and NPC reactions. Never choose a reaction from guilt. Never generate words for a human seat.
- rooms.mjs validates online commands and projects each player's private view. dist/online.js is the client. Keep the solution, undiscovered clues, other dossiers and ballots off the wire until reveal. Check both online and solo.
- dist/briefing.js contains bilingual defenses in seat and secret order. dist/cases/hotel/stories.js and dist/chapters.js carry scene text. dist/zh.js translates labels and authored passages. Preserve player text verbatim. The cast sheets are six columns in seat order and three expression rows in composed, rattled and furious order.
- dist/creator.html edits portable case packs. dist/lab.html is for truth inspection. Keep both functional when changing the engine.
- Add targeted tests for each rule and run existing cases across all three difficulties. For UI changes check scrolling, mobile layout, keyboard use, both languages and a typed exchange. Keep saved sessions readable or document migration.

## Relationship board

dist/ties.js is shared by the worker, browser and Node tests. Derive edges from the seat projection until phase 15. Never use a private document ID as a public hint. Store private notes and flags on the actor and publish independent snapshots through the room command. dist/web.js and dist/web.css render the same graph in both play modes. Run ties-test.cjs and rooms-test.mjs alongside the full suite.

## Releases

Read HOSTING.md first. Run npm test and npm run cloud:check before releases. Keep staging and production databases separate. Leave wrangler.generated.json, .wrangler, credentials, personal data and built files untracked. Review the effect on active rooms before changing dist/version.js.
