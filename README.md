# Everybody Lies · 人人有鬼

A bilingual murder mystery game with procedural cases, private player screens and NPC guests. Investigate a hotel, opening night or a midnight wedding. Play solo or with up to seven people, each on a separate screen.

## Start here

**Hosting your own multiplayer game?** Follow [HOSTING.md](HOSTING.md) for Cloudflare, staging, GitHub releases and recovery. Use the production build for players. The truth lab is local only.

With Node 24 installed, run `npm start` from this folder and visit http://127.0.0.1:4173/. No dependencies to install. For a fresh copy on GitHub, see [the handoff notes](GITHUB.md). Codex project instructions live in [AGENTS.md](AGENTS.md).

## Private files and scandals

Start a fresh case for the new dossier fields. Your Quick file shows your role, what you did, your real location, your confidant and one optional tactic. The killer also gets the traces left behind in the full dossier. Protecting the person who confided in you is a separate personal outcome. Public correspondence and threats count as exposure. Typed accusations alone do not.

Look under Evidence for Linked letters. A single letter identifies the intermediary. The other one connects three guests. During discussion you can question the intermediary directly from this panel. An NPC holding the companion letter may disclose it under pressure. Expressions track public challenges. Human players choose their own words.

## Season One
Open dist/index.html for solo play, or dist/lab.html to inspect generated truth. Solo saves contain the entire mystery. Online rooms keep the solution on the server until the reveal.

## Mystery generation
A seed, episode and difficulty reproduce a case for this version. dist/engine.js builds the cast, meetings and timeline. dist/season.js combines authored story fragments with shuffled assignments, witnesses and evidence. Hotel cases use timed photographs and stationery. Theatre cases use costumes and masks. Wedding cases use ribbons and lapel pins. Each of two evidence trails can identify the culprit independently. The solver checks clue combinations, not the meaning of free text.

## Play
Pin two to four known clues to test a deduction privately. Each player has four searches in round one and three in round two. NPCs investigate, share, testify and vote. The online host selects the episode and difficulty for everyone.

## Checks
Run npm test for the build, two through seven player room simulations, role tests and 2,700 generation checks. The latter cover all three episodes and all three difficulties, including removal of each required clue from each trail.

## Online tables

Use Node 24 at the repository root. Run `npm start` for SQLite-backed play, or `npm run dev` for a temporary database with the lab enabled. Open http://127.0.0.1:4173/ in separate browser profiles. The server rebuilds browser files at startup. Restart after editing. The persistent database defaults to rooms.sqlite. Keep it private.

Set an optional room password when creating or joining. The invitation contains the code, so send the password separately. Lock the lobby to prevent new arrivals. Removing a guest locks the lobby and blocks that browser ID for this room. Browser IDs are resettable. Once the game starts, new guests cannot join. A disconnected player should choose Reconnect in the same browser. The host can replace a missing human with an NPC. A host who chooses Leave transfers ownership to another human if available.

Rooms expire after 24 hours without writes. Expired rows are cleaned up hourly and at room creation. Solo and online use the same game engine. A static server can serve `public/` after `npm run build` for solo play only. Cloudflare hosts the browser files and API together.

## Create a case without editing code

Open Case Creator (案件工坊) from the main menu. Use the same origin and browser for creating and hosting cases. For local use, start the server as described above. File URLs may have separate storage between pages.

1. Pick a template. Loading a template replaces the draft. The three evidence buttons change only the clue mechanics and background. Portraits and scent require a photographic sitting, two clocks and personal stationery. Capes and masks require a masked performance and costume fittings. Ribbons and pins use the wedding rehearsal, a wrist ribbon and a jewelled lapel pin for every guest.
2. Change the title, venue, victim and public introduction. The incident happens at 9:30 PM. The victim knew a damaging secret about everyone. The engine picks one of the suspects for each seed.
3. Give each suspect a name, role, portrait, private history, a distinct secret phrase and a description of the consequences. The phrase appears in generated clues. Write it as a noun phrase. Anyone can become the killer.
4. Edit all nine rooms and 27 search spots. Rooms 1 through 6 correspond to cast order. The last three host meetings. Players begin searching in room 8. Mark the murder scene with the star control.
5. Run Test 60 seeds to check the timeline, evidence and both deduction paths on three difficulties. Read your own story through as well. Validation cannot check whether your prose agrees with the physical clues.
6. Save and play, or return to Play online and choose the case in the host menu. Guests join via room code. The host sends a snapshot to the server when creating the room. Later edits do not change an active room. A custom solo save also carries a snapshot.
7. Export JSON to back up the case or share it with another author. The file contains every scandal. Players do not need it. Import opens an unsaved copy. Save to keep it on this device. Clearing browser storage removes the local library.

## Languages

Use the language control to switch between English and Simplified Chinese on the game or creator. The choice is local and does not alter shared room state. The optional Chinese briefing and private backstory and scandal fields override their English equivalents in Chinese mode. Use bilingual labels for original names, rooms, objects and short secrets when appropriate. Chat and player-written testimony are not machine translated. The developer lab remains in English.

## Developer notes

dist/packs.js validates version 1 JSON on import and at room creation. dist/custom.js registers cases for solo and online menus. dist/creator.js handles editing. dist/zh.js localizes the player interface and built-in story templates. When adding new clue wording, update the corresponding translation patterns. The developer lab covers built-in episodes. Use the creator for custom pack validation. New evidence mechanics still require engine work.

The server and solo game share engine.js, season.js and round.js. rooms.mjs validates online actions and filters the room for each seat. online.js sends actions and updates the UI. build.cjs copies browser files into public/ or public-dev/. Wrangler bundles rooms.mjs independently. Edit dist/ and dist/cases/, never the generated outputs.

## During discussion

End the first discussion with a suspicion vote. Each player chooses one suspect other than themselves. NPCs vote using their own clues, beliefs and public contradictions. The game discards individual picks and shows the totals before the second search. A tie has no special consequences. No one is eliminated. The final accusation uses a separate ballot. The reveal compares early totals with the first accusation round.

Each player can issue two public challenges per discussion. Choose a guest and a record, preview it privately, then type your question. Sending it shares that evidence. Every guest has an entry at 8:30 and a second at 9:00 in the final discussion. Photographs, notes, threats and item lists unlock other lines of questioning.

Human guests type their own testimony and replies. Reply before ending the discussion. Replies are free. Players who have finished can no longer receive challenges. Ask in chat opens ordinary table chat.

The shared exam.js rules compare photographs and timed entries with explicit room claims. NPCs respond to the chosen topic and evidence. Players interpret free text themselves. A lie can hide a scandal unrelated to the murder.

## The string board

Start a fresh case to generate individual attitudes. In Connections, click a portrait to isolate a guest, then a string or link row to see its sources. Murder filters to threats, alibis, disputed locations and related suspicions. Solid lines are known connections. Dashed lines include challenges and player interpretations. The final Truth board uncovers both sides of each relationship.

Drag between two photos or choose New theory. A personal note can have up to four known exhibits. You can mark a suspect, cross out or edit a note and publish a copy to the table. Only public exhibits can be attached to a published theory. Editing or crossing out the original does not change a published copy. Update or withdraw that copy separately. In online rooms the server saves private pins on the owning seat. Solo saves contain the whole game.

Each suspect has two confidential meetings and at most one three-person side story. Casual has one story. Standard and Devious have two. The most difficult rules still require corrections to the physical trails. Loyalties steer questions, disclosure and votes. A confidant who is attacked may retaliate with evidence in their possession. A theory never counts as proof.

## The Last Guest

Start a fresh hotel case to see the revised invitation and dossier. Existing saves keep their generated evidence. Replaying an older seed in the new generator can give different evidence.

Edit dist/cases/hotel/victor.js for bilingual speeches, eligible scandals in seat order, related subplots and the physical traces for dinner and the conservatory. The study uses the portrait clock in dist/season.js. All rooms also have a stationery trail. The speech explains the stakes and is optional for deduction. Only the murderer receives the private reconstruction before the verdict.

Run node victor-test.cjs to check the 72 combinations of four announcements, three scenes and six culprits on each difficulty. Run npm test for the full suite.

## A Performance to Die For and the closing story

Start a fresh theatre game. Three possible curtain speeches and three possible attacks combine with the six suspects. The cast leaves at 9:25, five minutes before the attack. The recording, glove print or velvet sighting can identify the attacker independently of the mask trail. Each performer retains a fixed personal scandal.

Edit dist/cases/theatre/aurelia.js for the bilingual theatre scenes, evidence and plots. The new dist/ending.js renders a short story from the completed case and last ballot on the results screen. Online games use the same renderer after the server releases the solution. Creator packs use a general ending with their own names, motive, location and clues. Existing games retain their original case data.

## A Wedding at Midnight

Start a fresh built-in wedding case. The funeral is a fixed historical mystery. Open Funeral during the first discussion for three records. Three more arrive after the suspicion vote. Each human seat can seal one private answer set during the second search or final confrontation. All three answers must be correct to earn The Empty Coffin at the reveal. This award lasts for the case and costs no searches. Online rooms validate and store each submission independently of the murder vote.

Edit dist/cases/wedding/wedding.js for the six dossiers and dist/cases/wedding/chapel.js for the three scenes, four plans and their clues. The six archive records and family endings live in dist/ending.js. The English and Chinese story text is paired. The scene-specific proof uses the existing matching and correction rules, with the lapel pin as a second independent trail. Run node chapel-test.cjs to check all 72 combinations. Older saves retain their generated evidence and lack the new archive. Start a new case to use the updated character history and rules together.
