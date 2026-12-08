# Nova Fox Total Immersion ledger — graded against demo345

**from Grok Bot (Grok/xAI lane).** This identifies the source only and does not speak for xAI.

**Graded:** demo345, exo `42e6084`, stamp NF_SHIP_EE:3153. exo tip when this was written was `e52e4d5`, a cadence commit that does not change the build. **Shipped: 0 of 168.** This pass does not mark anything shipped.

## What the senses mean

The ledger names the six senses and does not define a cell of each one.

Will, verbatim, from the ledger and from RESULT.md:

> nothing is shipped until it passes the immersion test of 6 senses and is hosted on github on the exo branch
>
> the 6 senses: sight, sound, touch, smell, taste, and time
>
> all current features must pass the immersion test.

The second of those is the whole of Will's per-sense text in the repo. RESULT.md then records what the program treats as law, and that paragraph is the program's, not a further sentence of Will's:

> FULLY PRESENT — all six channels engaged (touch→sound · smell→color · sight→visuals · sound→as-is · taste→shape · TIME), strict reading (gameplay AND visuals AND audio impact; INDIRECT does not count)

GROK-1B (smell→color) and GROK-1C (taste→shape) are Grok drafts. The code cites them. They are not Will's definitions.

**Working definition used for every cell below. Mine, for Will to confirm.**

- The unit is the cadence item's own substance in demo345. The world around it does not fill a channel the item does not have.
- PRESENT: a direct player-facing mechanism of that channel, with a file:line.
- PARTIAL: some of the channel, not all of it. A batch is partial when only some of its named parts have the channel. A travel sound that fires on the wrong word is partial. A shared breath with no law of the item's own is partial on time.
- ABSENT: no player-facing mechanism. Stamps, packages, pushes, harness asserts, and file splits are absent on the channels they do not show.
- Sight is a mesh, HUD, menu, text, or geometry of this item. A scent-class halo is smell. A built body is sight even when it also wears that halo.
- Sound is as-is audio (voice, UI, travel, narration, music, hum, chirp, whistle). The impact grammar is touch, not sound.
- Touch is touch→sound: material, action, force, through impactSound.
- Smell is smell→color on a halo, emissive, or UI accent. Fog, sky, and terrain are not smell.
- Taste is taste→shape: a built silhouette or shapeRecipe geometry.
- Time is the item's own duration, decay, tick, locomotion, or cadence. A toast timer, a harness wait, and a cosmetic shimmer do not count.
- INDIRECT does not count as PRESENT.

## Scoreboard

Cells: 362 PRESENT, 129 PARTIAL, 517 ABSENT, of 1008. Shipped marks: 0.

| Sense | PRESENT | PARTIAL | ABSENT |
|---|---:|---:|---:|
| sight | 120 | 22 | 26 |
| sound | 70 | 30 | 68 |
| touch | 47 | 21 | 100 |
| smell | 30 | 9 | 129 |
| taste | 25 | 17 | 126 |
| time | 70 | 30 | 68 |

The six sound grades that were already partial (C-041, C-043, C-046, C-078, C-133, C-147) stay PARTIAL. `travelRecipe` at game3.js:763 is still portal ticks and an 82 Hz body, and rift gain 0.15 with `pitchHz` null. There is no `transitPitchFor`. `beginTransit` still calls `sfx.portal()` at game3.js:14024. `doCross` still calls `travelSound("portal", {code})` at game3.js:14658 after the realm change.

Ten items grade PRESENT on all six and are not marked shipped: C-036, C-044, C-054, C-058, C-063, C-066, C-089, C-091, C-096, C-098.

The cadence tip's "FULLY PRESENT 26/129" is the census, a different unit. It is not a count out of these 168.

Play, one profile, real CDP input, is in REPLAY.md. Screenshots are in `shots/`.

## Items

### C-001 — Sellable core

Tree demo4. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/game3.js:20701 — "if (minted.tokensMinted) { coinFloater(`+${minted.tokensMinted} flux`, scentSurfaceClass("coin")); sfx.coin..." — coinFloater('+N flux') on ecoTick when tokens mint; :20704 the same for credits
- **sound: PRESENT.** builds/demo345/game3.js:20701 — "if (minted.tokensMinted) { coinFloater(`+${minted.tokensMinted} flux`, scentSurfaceClass("coin")); sfx.coin..." — sfx.coinDrop on a token mint; :20704 sfx.creditFanfare on a whole credit
- **touch: PARTIAL.** builds/demo345/game3.js:20702 — "if (minted.tokensSpewed) { coinFloater(`+${minted.tokensSpewed} flux spewed for the world`, scentSurfaceCla..." — only the spew calls m5Seam impact M4/A7. The drip at :20701 is coinDrop, not impactSound
- **smell: PRESENT.** builds/demo345/game3.js:20701 — "if (minted.tokensMinted) { coinFloater(`+${minted.tokensMinted} flux`, scentSurfaceClass("coin")); sfx.coin..." — scentSurfaceClass('coin'); :20704 scentSurfaceClass('credit'); world.js:436 both are S-METAL
- **taste: PARTIAL.** builds/demo345/game3.js:968 — "return { ...base, primitive: "disc", proportions: { r: 1, h: 0.18 } };" — shapeRecipe flux is a disc; :970 credit is a shield-hex. The player sees coinFloater text at :20701, not that geometry
- **time: PRESENT.** builds/demo345/game3.js:20690 — "const elapsed = Math.min((now - lastEcoTickAt) / 1000, 30); // a stalled tab grants no backlog" — ecoTick uses elapsed seconds, caps 30s, and returns if idle over 30s; economy.js:21 drip is per active hour

Work still open: Touch lacks impactSound on the token drip (only the spew ticks). Taste lacks a built disc and shield; shapeRecipe is not drawn on the purse.

### C-002 — Ladder shop

Tree demo5. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:16522 — "function renderShop() {" — renderShop writes each LADDER_RUNGS row into #board-shop with price and a buy button
- **sound: PARTIAL.** builds/demo345/game3.js:16577 — "sfx.uiSound(show ? "open" : "close"); // Q3 (EE 2482): the board panel's open/close" — sfx.uiSound is toggleBoard, the whole board. buyRungFromPanel (:16554) only calls ecoNote, no shop sfx
- **touch: PARTIAL.** builds/demo345/game3.js:16578 — "m4Touch(115, {}); // M4 (EE 2869): row 115 — the hand on the board panel" — m4Touch(115) is the board open, not the rung. buyRungFromPanel (:16554) never calls impactSound
- **smell: ABSENT.** builds/demo345/economy.js:699 — "export const GEAR_TIERS = [" — GEAR_TIERS are #f2f2f2/#9aa0a6/#57d957/#e5484d/#5b8def. No scentColorFor, scentClassFor, or scentUiAccent on a rung
- **taste: PRESENT.** builds/demo345/economy.js:707 — "const TIER_MARKER_BODY = {" — TIER_MARKER_BODY draws circle, square, triangle, diamond, hexagon; game3.js:16527 bandTierMarkers in the shop
- **time: ABSENT.** builds/demo345/game3.js:16530 — "const locked = r.beat > LADDER_BEAT;" — locked rungs say 'not yet on the shelf' from r.beat > LADDER_BEAT. Buy is instant; no shop tick, decay, or expiry

Work still open: Sound needs a rung-buy voice of its own, not the shared board uiSound. Touch needs impactSound on the buy, not only board-open row 115. Smell needs a scent class on the rung, not gear-tier CSS colors. Time needs a duration on the shelf; the beat lock does not move.

### C-003 — Form editor

Tree demo6. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:17064 — "function formEditorRefresh() {" — formEditorRefresh fills #form-meter and #form-status from the phext in #form-text
- **sound: ABSENT.** builds/demo345/game3.js:17064 — "function formEditorRefresh() {" — formEditorRefresh writes text only. No uiSound, signatureVoice, or narration.play on the editor
- **touch: ABSENT.** builds/demo345/game3.js:17064 — "function formEditorRefresh() {" — typing and the meter never call impactSound, materialForKind, or m4Touch
- **smell: ABSENT.** builds/demo345/game3.js:17064 — "function formEditorRefresh() {" — meter class is 'over' or 'warn'. No scentUiAccent or scentClassFor on the editor
- **taste: PRESENT.** builds/demo345/game3.js:17016 — "const idx = frameIndexAt(formEdit.parsed, formEdit.previewT);" — preview calls frameIndexAt then drawFormPreview; forms.js:743 frameIndexAt walks the form's own frames
- **time: PRESENT.** builds/demo345/game3.js:17015 — "formEdit.previewT += dt * 1000;" — formEdit.previewT += dt*1000 and frameIndexAt advances the preview while the board is open

Work still open: Sound needs the editor's own uiSound or voice. Touch needs impactSound on an editor contact. Smell needs a scent class on the meter or the form, not a warn color.

### C-004 — Portals — diagnosis + fix

Tree demo7. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PARTIAL.** builds/demo345/game3.js:13820 — "new THREE.TorusGeometry(geo.radius, geo.tube, 10, geo.segments)" and beginTransit :14004 walks the bore. Play correction: Played lite.html, WASD, dismiss then Begin. After the 900 ms forward hold, #comms read: "A hop opens — a far place in ${realmName(state.realm)} · this realm. Walk through the tunnel." That is the double-quoted fallback at game3.js:13906, not an interpolated sentence. The torus at :13820 is still built. Sight is partial: the ring exists, the hop sentence does not.
- **sound: PARTIAL.** builds/demo345/game3.js:763 — travelRecipe; :769 "noiseShare: 0.60, bodyHz: 82". openRift :13895 travelSound("rift"); beginTransit :14024 sfx.portal(); doCross :14658 travelSound("portal"). No workshop branch, no transitPitchFor.
- **touch: PARTIAL.** builds/demo345/game3.js:14659 — "m4Touch(10, { surface: landingSurfaceMaterial() }); m4Touch(23, { surface: landingSurfaceMaterial() }); m4T..." — m4Touch impact only when target.code is set inside doCross. beginTransit :14022 plays sfx.portal and builds the bore with no impactSound
- **smell: PRESENT.** builds/demo345/game3.js:13821 — "new THREE.MeshBasicMaterial({ color: scentSurfaceTint(paletteFor(other.realmId).accent, scentSurfaceClass("..." — ring color is scentSurfaceTint(palette accent, scentSurfaceClass('rift')); world.js:436 rift is S-GLIMMER
- **taste: PRESENT.** builds/demo345/game3.js:13818 — "const geo = riftRingGeometry(end.realmId, other.realmId);" — riftRingGeometry sets radius, tube, and segments from the two realms' coordinates, then TorusGeometry is built
- **time: PRESENT.** builds/demo345/game3.js:14020 — "state.transit = { link, fromEnd, other, carried, tunnel, approach, t0: performance.now(), crossed: false };" — transit stores t0 and the fox walks the bore; :13993 'the fox steps into the ring and WALKS the bore'

Work still open: Sight: the hop open toast is still the double-quoted source string at game3.js:13906; this session printed it in #comms. Sound is the shared travelRecipe (portal and rift verbs), not a portal-only instrument. Touch needs impactSound on the walked bore; only a coded doCross calls m4Touch.

### C-005 — Loading word trail

Tree demo9. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:4638 — "function trailRender() {" — trailRender writes trail.next() into #trail-line; page3.html:1251 is that div on the splash Play: The saved splash frame (shots/01-loader-or-splash.png) is the sign-in card over "the world is here". The trail interval is in the loader, and this shot was taken once #splash-btn existed, so the trail words are not in the saved frame.
- **sound: ABSENT.** builds/demo345/game3.js:4638 — "function trailRender() {" — trailRender only sets textContent. No sfx call in the trail block
- **touch: ABSENT.** builds/demo345/game3.js:4638 — "function trailRender() {" — no impactSound, materialForKind, or m4Touch on the trail
- **smell: ABSENT.** builds/demo345/game3.js:4645 — "el.textContent = trailShown.join(" ");" — el.textContent = trailShown.join(' '). No scentUiAccent or scentClassFor
- **taste: ABSENT.** builds/demo345/world.js:7858 — "export function trailWordsFrom(text) {" — trailWordsFrom splits text into words. No shapeRecipe or built silhouette for the trail
- **time: PRESENT.** builds/demo345/game3.js:4656 — "trailTimer = setInterval(trailRender, 110);" — setInterval(trailRender, 110) and setTimeout(trailDone, 30000); the trail stops when the load ends

Work still open: Sound needs the trail's own voice. Touch needs an impact on the line. Smell needs a scent class on #trail-line. Taste needs a silhouette built for the trail, not a word split.

### C-006 — Gravity in subspace + wooze

Tree demo10. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:15223 — "const dir = sub.flipGravity(state.realm, sx, sy);" — flipGravityHere writes the gravity scroll and calls startInvertFx; :14831 the wooze blurs and hue-rotates the canvas for both the shift and the wooze
- **sound: PRESENT.** builds/demo345/game3.js:15232 — "sfx.flip();" — sfx.flip() on the shift; :14809 sfx.degauss() inside startInvertFx. flip :2111 and degauss :2115 are their own tones, not impact
- **touch: ABSENT.** builds/demo345/game3.js:15223 — "const dir = sub.flipGravity(state.realm, sx, sy);" — flipGravityHere and startInvertFx never call impactSound or materialForKind
- **smell: ABSENT.** builds/demo345/game3.js:14831 — "canvas.style.filter =" — hue-rotate is a canvas filter. No scentColorFor, scentClassFor, or scentSurfaceTint on the shift or the wooze
- **taste: ABSENT.** builds/demo345/game3.js:14831 — "canvas.style.filter =" — blur, translate, and scale. No shapeRecipe or built silhouette for the shift or the wooze
- **time: PRESENT.** builds/demo345/game3.js:14804 — "const INVERT_FX_MS = 5000; // the wooze lasts five seconds" — INVERT_FX_MS = 5000 and INVERT_SLOW = 0.5; :15198 one shift per realm per day. Both the scroll gate and the wooze are timed

Work still open: Touch needs impactSound on the inversion or the wooze. Smell needs a scent class, not a hue-rotate filter. Taste needs a silhouette built for the shift or the wooze.

### C-007 — Fox Vision

Tree demo11. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:13477 — "function foxVisionActive() {" — foxVisionActive is the Hall toggle; :13490 familiarSeen uses visionReveals; :8283 materials note Fox Vision scales their glow
- **sound: ABSENT.** builds/demo345/game3.js:13493 — "function toggleFoxVision() {" — toggleFoxVision only assigns state.foxVision. No uiSound or voice
- **touch: ABSENT.** builds/demo345/game3.js:13493 — "function toggleFoxVision() {" — the N key does not call impactSound or materialForKind
- **smell: ABSENT.** builds/demo345/game3.js:13477 — "function foxVisionActive() {" — vision reveals by phase, and :10143 boosts emissiveIntensity. It does not call scentColorFor for the vision itself
- **taste: ABSENT.** builds/demo345/game3.js:13477 — "function foxVisionActive() {" — no shapeRecipe or mesh branch for Fox Vision
- **time: ABSENT.** builds/demo345/game3.js:13493 — "function toggleFoxVision() {" — the toggle is a predicate. No duration, decay, or tick of the vision

Work still open: Sound needs the vision's own voice. Touch needs impactSound on the toggle. Smell needs a scent hex applied by the vision, not a monster halo. Taste needs a silhouette of the vision. Time needs a duration; the key is a predicate.

### C-008 — Strike hint

Tree demo12. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:11935 — "function syncStrikeHint() {" — syncStrikeHint writes F, CLICK, or STRIKE into #striker-cap; :11951 shows #striker while the guardian encounter lasts
- **sound: ABSENT.** builds/demo345/game3.js:11943 — "function setGuardianEncounter(on) {" — setGuardianEncounter shows and hides the element. No sfx call
- **touch: ABSENT.** builds/demo345/game3.js:11930 — "function strikeBindingLabel(scheme, touch) {" — strikeBindingLabel names a key. It does not call impactSound
- **smell: ABSENT.** builds/demo345/game3.js:11947 — "const el = $("striker");" — #striker display only. No scentUiAccent
- **taste: ABSENT.** builds/demo345/game3.js:11935 — "function syncStrikeHint() {" — text in #striker-cap. No shapeRecipe or built silhouette
- **time: ABSENT.** builds/demo345/game3.js:11957 — "setGuardianEncounter._t = setTimeout(() => {" — a 480ms timeout only hides the node after the encounter ends. The stand itself is the 16-block leash at :11934, and a dismiss timer is not TIME

Work still open: Sound needs the hint's own voice. Touch needs impactSound on the hint. Smell needs a scent class on #striker. Taste needs a silhouette of the hint. Time needs a cadence of the hint; the 480ms hide does not count.

### C-009 — Esc menu

Tree demo13. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:17526 — "function toggleMenu(force) {" — toggleMenu calls openPanel('menu'); page3.html:1729 is #menu Play: Escape set #menu to display block. shots/04-escape-menu.png shows Menu, Start a New Game, Auto-attack on, Extras off, Save the world to .phext.
- **sound: PRESENT.** builds/demo345/game3.js:17528 — "sfx.uiSound(show ? "open" : "close"); // Q3 (EE 2482): the Esc menu's open/close edges" — sfx.uiSound('open' or 'close') on toggleMenu Play: The open click is a real Escape. uiSound is synthesized; no file was requested for the menu.
- **touch: PRESENT.** builds/demo345/game3.js:17529 — "m4Touch(116, {}); // M4 (EE 2869): row 116 — the hand on the menu rows" — m4Touch(116) calls impactSound through m4Touch at :548 on the menu open
- **smell: ABSENT.** builds/demo345/game3.js:17521 — "function openPanel(id) {" — openPanel sets display. No scentUiAccent on #menu
- **taste: ABSENT.** builds/demo345/game3.js:17512 — "const MENU_PANELS = ["menu", "bindings-panel", "video-panel", "audio-panel", "collect-panel"];" — MENU_PANELS is a list of panel ids. No shapeRecipe or silhouette for the menu
- **time: ABSENT.** builds/demo345/game3.js:17526 — "function toggleMenu(force) {" — toggleMenu shows or hides immediately. No menu duration, tick, or expiry

Work still open: Smell needs a scent class on the menu. Taste needs a silhouette built for the menu. Time needs a duration of the menu itself.

### C-010 — In-game console

Tree demo15. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:20772 — "function nfConsoleToggle(force) {" — nfConsoleToggle sets #nfconsole display; page3.html:1622 is that panel Play: The HUD #btn-console rect was 0×0 and the click hit the canvas. #nfconsole-out stayed empty. The console was not opened. Grade stays the code grade.
- **sound: ABSENT.** builds/demo345/game3.js:20772 — "function nfConsoleToggle(force) {" — nfConsoleToggle changes display and focus. No uiSound or other sfx
- **touch: ABSENT.** builds/demo345/game3.js:20772 — "function nfConsoleToggle(force) {" — no impactSound. Touch buttons at :20834 only focus and close
- **smell: ABSENT.** builds/demo345/game3.js:20781 — "nfCon.el.style.display = want ? "block" : "none";" — display and nfPrint. No scentUiAccent on #nfconsole
- **taste: ABSENT.** builds/demo345/game3.js:20772 — "function nfConsoleToggle(force) {" — a text pane. No shapeRecipe or built silhouette
- **time: ABSENT.** builds/demo345/game3.js:20772 — "function nfConsoleToggle(force) {" — open and close are immediate. A running probe is not a clock of the console

Work still open: Sound needs the console's own uiSound. Touch needs impactSound on the pane, not a finger button. Smell needs a scent class. Taste needs a silhouette. Time needs a duration of the console itself.

### C-011 — Speedrun modes

Tree demo16. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/page3.html:1636 — "<div class="overlay hudpanel" id="speedrun">" — #speedrun explains arm, clock, and splits; game3.js:21381 srRenderTimer writes the clock into #runtimer
- **sound: ABSENT.** builds/demo345/game3.js:21284 — "function speedrunTick(now) {" — speedrunTick records pos, cross, and death. No sfx call in the tick or srRenderTimer
- **touch: ABSENT.** builds/demo345/game3.js:21284 — "function speedrunTick(now) {" — no impactSound on arm, split, or finish
- **smell: ABSENT.** builds/demo345/game3.js:21381 — "function srRenderTimer(now) {" — textContent of the clock. No scentUiAccent
- **taste: ABSENT.** builds/demo345/page3.html:1636 — "<div class="overlay hudpanel" id="speedrun">" — a text panel. No shapeRecipe or silhouette for a run
- **time: PRESENT.** builds/demo345/game3.js:21388 — "else el.textContent = formatRunTime(now - sr.t0);" — while running, the clock is formatRunTime(now - sr.t0); :21288 samples the path every 250ms

Work still open: Sound needs the run's own voice on arm, split, or finish. Touch needs impactSound on those events. Smell needs a scent class on the clock. Taste needs a silhouette of the mode.

### C-014 — Joy recording (35 takes)

Tree narration-audio-joy. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PARTIAL.** builds/demo345/game3.js:3243 — "play(id) {" — narration.play queues a take id. The guide shows the current line, but no panel lists the 35 takes
- **sound: PRESENT.** builds/demo345/game3.js:3234 — "a = new window.Audio(src); // NOT bare Audio — see above" — element(id) does new window.Audio(src) from NARRATION_AUDIO; :3287 a.play() speaks the take Play: The page fetched n-01.mp3 through n-09.mp3, each HTTP 200, from assets/3153/. n-03 was n-03-wasd.mp3, matching the WASD coin.
- **touch: ABSENT.** builds/demo345/game3.js:3243 — "play(id) {" — play() queues audio. No impactSound on a take
- **smell: ABSENT.** builds/demo345/game3.js:3234 — "a = new window.Audio(src); // NOT bare Audio — see above" — an Audio element. No scent class on a take
- **taste: ABSENT.** builds/demo345/game3.js:3234 — "a = new window.Audio(src); // NOT bare Audio — see above" — no shapeRecipe or mesh for a recording
- **time: PRESENT.** builds/demo345/game3.js:3283 — "a.currentTime = 0;" — a.currentTime = 0 then play; :3313 onEnded clears speakingId and calls breath

Work still open: Sight needs a surface that is the 35 takes, not only the one line now speaking. Touch, smell, and taste need impact, a scent class, and a silhouette of a take.

### C-015 — Banter wiring

Tree demo17. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:3659 — "const el = $("banter-line");" — banterSay writes line.text into #banter-text and draws the Joy portrait
- **sound: PRESENT.** builds/demo345/game3.js:3673 — "narration.play(line.id); // the audio hook: attaches by ID when a take exists" — narration.play(line.id) attaches the take when one exists
- **touch: ABSENT.** builds/demo345/game3.js:3648 — "function banterSay(line) {" — banterSay sets text and plays audio. No impactSound
- **smell: ABSENT.** builds/demo345/game3.js:3659 — "const el = $("banter-line");" — text and a portrait. No scentUiAccent on the banter line
- **taste: ABSENT.** builds/demo345/game3.js:3664 — "if (bp) { bp.style.display = "inline-block"; drawPortraitFor("joy", bp, joyPortraitOpts()); }" — drawPortraitFor is a portrait bitmap, not shapeRecipe or a built silhouette
- **time: PRESENT.** builds/demo345/banter.js:140 — "globalGapMs: 20000, // minimum ms between any two banter lines (EE 1023, item 2: more frequent random dialo..." — globalGapMs 20000 and groupGapMs 40000 between lines; game3.js:3666 holds the line for max(4200, length*95)

Work still open: Touch needs impactSound on a banter line. Smell needs a scent class on the line. Taste needs a geometric silhouette of the banter, not a portrait bitmap.

### C-016 — Warp text

Tree demo18. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:14861 — "function showGravityWarp() {" — showGravityWarp shows #warpcard with class 'show'; page3.html:1293 is the card. Text is GRAVITY INVERSION!!
- **sound: ABSENT.** builds/demo345/game3.js:14861 — "function showGravityWarp() {" — showGravityWarp only shows the card. sfx.flip and sfx.degauss belong to the gravity shift, not this card
- **touch: ABSENT.** builds/demo345/game3.js:14861 — "function showGravityWarp() {" — no impactSound on the card
- **smell: ABSENT.** builds/demo345/game3.js:14857 — "const WARP_TEXT = "GRAVITY INVERSION!!";" — WARP_TEXT is a string. No scentUiAccent on #warpcard
- **taste: ABSENT.** builds/demo345/game3.js:14861 — "function showGravityWarp() {" — a DOM card. No shapeRecipe or built silhouette of the warp text
- **time: PRESENT.** builds/demo345/game3.js:14858 — "const WARP_MS = 2600; // on screen: lands with the inversion, clears well inside the wooze's 5000" — WARP_MS = 2600; :14871 setTimeout hides the card after that hold, and the warpin keyframes run

Work still open: Sound needs the card's own voice, not the shift's flip or degauss. Touch needs impactSound on the card. Smell needs a scent class. Taste needs a silhouette built for the warp text.

### C-017 — Repo canonical home

Tree wbic16/nova-fox@exo. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/game3.js:23 — "const NF_SHIP_EE = "NF_SHIP_EE:3153";" — NF_SHIP_EE is a stamp string. Searched game3.js, page3.html, and world.js for a player panel of wbic16/nova-fox or the git home. None
- **sound: ABSENT.** builds/demo345/game3.js:23 — "const NF_SHIP_EE = "NF_SHIP_EE:3153";" — no uiSound, voice, or track for a canonical home. Searched the same three files
- **touch: ABSENT.** builds/demo345/game3.js:23 — "const NF_SHIP_EE = "NF_SHIP_EE:3153";" — no impactSound for a repo home. Searched game3.js for github/canonical player contact. None
- **smell: ABSENT.** builds/demo345/world.js:358 — "export const SCENT_COLORS = {" — SCENT_COLORS has no repo or github kind. Searched scent tables
- **taste: ABSENT.** builds/demo345/game3.js:924 — "function shapeRecipe(classId, state) {" — shapeRecipe has no repo class. Searched shapeRecipe and page3 for a home silhouette. None
- **time: ABSENT.** builds/demo345/game3.js:23 — "const NF_SHIP_EE = "NF_SHIP_EE:3153";" — the stamp does not tick. No duration of the repo home in the game

Work still open: Sight, sound, touch, smell, taste, and time each need a player-facing mechanism of the repo home. A git push and a ship stamp are not senses.

### C-018 — Scheme preference — AWEF (demo19)

Tree demo19. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:15289 — "AWEF: "Feet first, Fox — and your hands get the other layout. F walks forwards, A walks backwards, W strafe..." — MOVE_LINES.AWEF states F/A/W/E; :11932 the strike hint shows CLICK under AWEF
- **sound: PRESENT.** builds/demo345/game3.js:15524 — "beat = state.scheme === "AWEF" ? "N-03-AWEF" : "N-03-WASD";" — the move beat is N-03-AWEF when scheme is AWEF, and narration.play speaks that take Play: Scheme coin was WASD. The page fetched assets/3153/n-03-wasd.mp3 (200) and did not fetch n-03-awef.mp3. W, not F, was the forward key.
- **touch: ABSENT.** builds/demo345/game3.js:18582 — "const kF = state.scheme === "AWEF" ? "KeyF" : "KeyW";" — AWEF remaps KeyF/KeyA/KeyW/KeyE. No impactSound. A keyboard scheme is not touch
- **smell: ABSENT.** builds/demo345/game3.js:155 — "scheme: "WASD", // control scheme (feedback #5); the other is AWEF" — state.scheme is 'WASD' or 'AWEF'. No scent class on the preference
- **taste: ABSENT.** builds/demo345/game3.js:15287 — "const MOVE_LINES = {" — MOVE_LINES is text. No shapeRecipe for AWEF
- **time: ABSENT.** builds/demo345/game3.js:4322 — "flip: () => (Math.random() < 0.5 ? "AWEF" : "WASD")," — the unresolved scheme is a coin flip once. The map does not tick or expire

Work still open: Touch needs the impact grammar; key remaps do not count. Smell needs a scent class on the preference. Taste needs a silhouette of AWEF. Time needs a duration of the preference, not a one-time flip.

### C-019 — Current ship (merge + stage, demo20)

Tree integration -> awsbox staging. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/game3.js:23 — "const NF_SHIP_EE = "NF_SHIP_EE:3153";" — NF_SHIP_EE:3153 is a later stamp, and the comment says it stands nowhere on screen except a title hover. Searched game3.js and page3.html for a demo20 merge/stage panel. None. menu-merge is a save merge
- **sound: ABSENT.** builds/demo345/game3.js:23 — "const NF_SHIP_EE = "NF_SHIP_EE:3153";" — no sfx of the merge or the stage. Searched game3.js for a ship-act voice. None
- **touch: ABSENT.** builds/demo345/game3.js:23 — "const NF_SHIP_EE = "NF_SHIP_EE:3153";" — no impactSound of the stage. Searched the stamp and menu-merge
- **smell: ABSENT.** builds/demo345/world.js:358 — "export const SCENT_COLORS = {" — SCENT_COLORS has no ship or stage entry. Searched scent tables and the stamp
- **taste: ABSENT.** builds/demo345/game3.js:924 — "function shapeRecipe(classId, state) {" — shapeRecipe has no ship class. Searched page3 for a stage silhouette. None
- **time: ABSENT.** builds/demo345/game3.js:23 — "const NF_SHIP_EE = "NF_SHIP_EE:3153";" — the stamp is a constant. No duration of the demo20 merge

Work still open: Every channel is absent: the demo20 merge and stage have no player surface. A stamp, a title hover, and a save-merge are not that ship.

### C-020 — Idea door (dev-loop Item #1)

Tree demo8 -> demo14 -> demo23 -> demo24. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:16757 — "function toggleIdeas(force) {" — toggleIdeas shows #ideas and renderIdeas; page3.html:1683 is the panel
- **sound: PRESENT.** builds/demo345/game3.js:16763 — "if (show && !m5DoorWas) m5Seam(1, "ui", "door"); // M5 (EE 2869) row 1: the telling door sounds as it opens..." — m5Seam(1, 'ui', 'door') calls sfx.uiSound('door') when the panel opens
- **touch: ABSENT.** builds/demo345/game3.js:16757 — "function toggleIdeas(force) {" — toggleIdeas and submitIdea do not call impactSound
- **smell: ABSENT.** builds/demo345/game3.js:16762 — "el.style.display = show ? "block" : "none";" — display toggle only. No scentUiAccent on #ideas
- **taste: ABSENT.** builds/demo345/game3.js:16757 — "function toggleIdeas(force) {" — a text panel. No shapeRecipe or silhouette of the door
- **time: PARTIAL.** builds/demo345/game3.js:16771 — "let lastIdeaSubmitAt = 0;" — lastIdeaSubmitAt gates a double-tap. The panel itself does not tick, animate, or expire

Work still open: Touch needs impactSound on the door. Smell needs a scent class on #ideas. Taste needs a silhouette of the door. Time needs a real duration; the double-tap guard is not one.

### C-021 — Narration wiring (Joy script + Voice 1)

Tree demo22. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:15287 — "const MOVE_LINES = {" — MOVE_LINES is the script the guide shows, and :15524 picks the beat for that step. Both the script and Voice 1 share that line
- **sound: PRESENT.** builds/demo345/game3.js:3287 — "const pr = a.play();" — a.play() on the Audio element for the beat; :15524 N-03-AWEF or N-03-WASD is Voice 1 for the move line Play: Same narration fetches as C-014. n-03-wasd.mp3 is the Voice 1 move take for the scheme this session rolled.
- **touch: ABSENT.** builds/demo345/game3.js:3243 — "play(id) {" — narration.play queues audio. No impactSound on the script or the voice
- **smell: ABSENT.** builds/demo345/game3.js:3234 — "a = new window.Audio(src); // NOT bare Audio — see above" — Audio and guide text. No scent class on the script or Voice 1
- **taste: ABSENT.** builds/demo345/game3.js:15287 — "const MOVE_LINES = {" — MOVE_LINES is prose. No shapeRecipe for the script or the voice
- **time: PRESENT.** builds/demo345/game3.js:3286 — "try { a.playbackRate = entry.id && entry.id.startsWith("N-") ? this.OPENING_RATE : 1; } catch (e) { /* the ..." — N-* lines set playbackRate to OPENING_RATE; :3313 onEnded then breath(). The script and the voice share that clock

Work still open: Touch needs impactSound on a spoken line. Smell needs a scent class on the script or the voice. Taste needs a silhouette of the narration.

### C-022 — Everything ship (demo24)

Tree integration -> awsbox staging. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/game3.js:16644 — "function renderShipLog() {" — renderShipLog is the later ship log (W-5), not the demo24 merge. Searched game3.js and page3.html for an everything-ship panel. None
- **sound: ABSENT.** builds/demo345/game3.js:16644 — "function renderShipLog() {" — renderShipLog writes text nodes. No sfx of the demo24 ship. Searched both files
- **touch: ABSENT.** builds/demo345/game3.js:16644 — "function renderShipLog() {" — no impactSound of the everything-ship. Searched the stamp and the log
- **smell: ABSENT.** builds/demo345/world.js:358 — "export const SCENT_COLORS = {" — no ship class in SCENT_COLORS. Searched scent tables and page3
- **taste: ABSENT.** builds/demo345/game3.js:924 — "function shapeRecipe(classId, state) {" — shapeRecipe has no everything-ship class. Searched page3 for a ship silhouette. None
- **time: ABSENT.** builds/demo345/game3.js:23 — "const NF_SHIP_EE = "NF_SHIP_EE:3153";" — SHIP_EE is a constant. No duration of the demo24 merge in play

Work still open: Every channel is absent. The demo24 merge and stage have no player surface. The later ship log is a different item.

### C-024 — AWEF canonical mapping fix

Tree demo26. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:15289 — "AWEF: "Feet first, Fox — and your hands get the other layout. F walks forwards, A walks backwards, W strafe..." — the AWEF line says F forwards, A backwards, W left, E right; :18582 the live map is KeyF/KeyA/KeyW/KeyE Play: The splash button and the live keys agreed: scheme WASD, forward KeyW. This session did not flip the coin.
- **sound: PRESENT.** builds/demo345/game3.js:15524 — "beat = state.scheme === "AWEF" ? "N-03-AWEF" : "N-03-WASD";" — N-03-AWEF is the take for that corrected map, played by narration.play
- **touch: ABSENT.** builds/demo345/game3.js:18582 — "const kF = state.scheme === "AWEF" ? "KeyF" : "KeyW";" — the map is keys. No impactSound. A keyboard scheme is not touch
- **smell: ABSENT.** builds/demo345/game3.js:18582 — "const kF = state.scheme === "AWEF" ? "KeyF" : "KeyW";" — key codes only. No scent class on the mapping
- **taste: ABSENT.** builds/demo345/game3.js:15289 — "AWEF: "Feet first, Fox — and your hands get the other layout. F walks forwards, A walks backwards, W strafe..." — the mapping is a sentence. No shapeRecipe
- **time: ABSENT.** builds/demo345/game3.js:18582 — "const kF = state.scheme === "AWEF" ? "KeyF" : "KeyW";" — the four keys are a static table. No tick or expiry of the mapping

Work still open: Touch needs the impact grammar; the corrected keys do not play it. Smell, taste, and time need a scent class, a silhouette, and a duration of the mapping.

### C-025 — GTM snippet (fox.phext.io)

Tree demo26 index head. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/page3.html:104 — "<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WKWHLW6B"></script>" — script src googletagmanager.com/gtm.js?id=GTM-WKWHLW6B. A script tag is not a sense. Searched game3.js for a gtag player surface. None
- **sound: ABSENT.** builds/demo345/page3.html:104 — "<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WKWHLW6B"></script>" — the snippet has no sfx. Searched game3.js for gtag audio. None
- **touch: ABSENT.** builds/demo345/page3.html:107 — "function gtag(){dataLayer.push(arguments);}" — gtag() only pushes dataLayer. No impactSound
- **smell: ABSENT.** builds/demo345/page3.html:104 — "<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WKWHLW6B"></script>" — no scent class on the snippet. Searched world.js SCENT_COLORS for gtm. None
- **taste: ABSENT.** builds/demo345/page3.html:104 — "<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WKWHLW6B"></script>" — no shapeRecipe or silhouette of the tag
- **time: ABSENT.** builds/demo345/page3.html:108 — "gtag('js', new Date());" — gtag('js', new Date()) is a timestamp for the tag, not a player duration

Work still open: Every channel is absent. The GTM script tag is not a sight, sound, touch, smell, taste, or time mechanism.

### C-026 — Phone fix (console touch + tune entry + layout)

Tree demo28 -> demo30. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:19953 — "const TOUCH_UI = "#touchui, #bottombar, #bottomright, #readout, " +" — TOUCH_UI includes #nfconsole and the bars; :20834 tBtn on the console; page3.html:1419 #touchui and :357 .notepad for tune entry. All three parts are on screen
- **sound: PARTIAL.** builds/demo345/game3.js:13505 — "function playNote(n) {" — playNote calls sfx.pluck for tune entry. nfConsoleToggle :20772 and the layout have no sfx
- **touch: ABSENT.** builds/demo345/game3.js:20834 — "tBtn("nfconsole-close", () => nfConsoleToggle(false));" — tBtn focuses or closes. No impactSound. Finger UI is not the impact grammar
- **smell: ABSENT.** builds/demo345/page3.html:1419 — "<div id="touchui">" — #touchui has no scentUiAccent. Searched the touch block and the notepad CSS
- **taste: ABSENT.** builds/demo345/page3.html:357 — ".notepad {" — .notepad is a CSS button. No shapeRecipe built for console touch, tune entry, or the layout
- **time: PARTIAL.** builds/demo345/game3.js:13505 — "function playNote(n) {" — playNote sequences notes, so only tune entry has time. Console touch and the layout do not tick

Work still open: Sound is missing on console touch and the layout (only tune entry plucks). Touch needs impactSound; finger buttons do not count. Smell and taste need a scent class and a silhouette on all three parts. Time is missing on console touch and the layout.

### C-027 — EE 995 feedback batch (11 orders)

Tree demo29. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: PARTIAL.** builds/demo345/game3.js:11009 — "function buildJoy() {" — Joy mesh; :10894 the Small Sword; :14875 #powercard; :14004 the walked bore; :15555 guide saved once. Not every order was a picture: worlds and the spawn latch are not this batch's own panel
- **sound: PARTIAL.** builds/demo345/game3.js:11288 — "sfx.powerup(); // EE 995 (item 10): a found powerup SOUNDS..." — sfx.powerup on a found powerup; :13894 sfx.portal on a rift. Color schemes, the sword mesh, and Joy's body have no own call
- **touch: PARTIAL.** builds/demo345/game3.js:11289 — "sfx.impactSound(def.kind === "sword" || def.kind === "lance" ? "M4" : "M8", "A7", 0.5); // Q2 (EE 2469): th..." — pickup impactSound M4 for sword/lance, M8 otherwise. The guide, the palettes, and Joy's body do not strike
- **smell: PARTIAL.** builds/demo345/game3.js:13821 — "new THREE.MeshBasicMaterial({ color: scentSurfaceTint(paletteFor(other.realmId).accent, scentSurfaceClass("..." — only the rift ring uses scentSurfaceTint. Realm ROYGBIV is palette, and world.js:250 says palettes are not a scent
- **taste: PARTIAL.** builds/demo345/game3.js:10895 — "const blade = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.8, 0.17), glow(0xdfe9ff));" — sword blade, guard, and grip; :11012 Joy is an octahedron plus a torus. The guide, palettes, and menu have no silhouette
- **time: PARTIAL.** builds/demo345/game3.js:15555 — "localStorage.setItem("nova-phox-guide"," — the guide is saved so it plays once; :14020 the bore is walked. Palettes and the sword's placement do not tick

Work still open: No channel covers all eleven orders. Sound, touch, smell, taste, and time are missing on the orders that are only a palette, a menu, or a placed mesh. Sight is missing a single surface that is the batch.

### C-028 — EE 1023 feedback batch

Tree demo31. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: PARTIAL.** builds/demo345/game3.js:14004 — "function beginTransit() {" — the bore is in the world, and :13890 says no screen warp; :10145 struck things burn; :6890 the held sword; :11030 the Hall beacon. Dialogue speed and single-click carve are not pictures of their own
- **sound: PARTIAL.** builds/demo345/game3.js:3673 — "narration.play(line.id); // the audio hook: attaches by ID when a take exists" — banter plays more often (banter.js:140); :13894 a rift calls sfx.portal. The red flash and the beacon do not
- **touch: PARTIAL.** builds/demo345/game3.js:12847 — "sfx.impactSound(materialForKind(m.kind), "A1", swingLanded);" — a landed strike calls impactSound(materialForKind). The beacon, the dialogue gap, and the 40% rate do not
- **smell: PARTIAL.** builds/demo345/game3.js:8269 — "const RED_HOT = new THREE.Color(STRUCK_AIR_SCENT); // Q1 (EE 2460) S3: the hit-heat path burns in the struc..." — RED_HOT is STRUCK_AIR_SCENT and :10158 lerps a struck body toward it. The bore, the sword, and the beacon do not use a scent class of this batch
- **taste: PARTIAL.** builds/demo345/game3.js:6890 — "// EE 1023 (item 5): the held Small Sword — the world item's own" — the held sword is built; :11036 the beacon is a cylinder and an octahedron. Faster lines and the red flash have no silhouette
- **time: PARTIAL.** builds/demo345/game3.js:10148 — "const hitAge = now - (monsterHitAt.get(m.id) ?? -Infinity);" — hit heat decays over 700ms; banter.js:140 shortens the gaps; :3286 N-* lines play at OPENING_RATE. Not every order moves

Work still open: Every channel is only on some of the eight orders. The asked screen-warp is a walked bore (game3.js:13998 says no screen warp). Smell, taste, sound, touch, and time do not cover dialogue, the beacon, and the carve together.

### C-029 — Full/Lite packaging (two downloads, Lite default)

Tree demo32. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/page3.html:1269 — "<div id="nf-progress" hidden><div id="nf-progress-track"><div id="nf-progress-bar"></div></div><div id="nf-..." — #nf-progress is an in-game boot bar, not a download page. Searched page3.html and game3.js for a Full/Lite download choice. None
- **sound: ABSENT.** builds/demo345/page3.html:1269 — "<div id="nf-progress" hidden><div id="nf-progress-track"><div id="nf-progress-bar"></div></div><div id="nf-..." — the progress node has no sfx of a package choice. Searched both files
- **touch: ABSENT.** builds/demo345/game3.js:41 — "const bootProgress = {" — bootProgress only sets a bar width. No impactSound of a download
- **smell: ABSENT.** builds/demo345/world.js:358 — "export const SCENT_COLORS = {" — no package class in SCENT_COLORS. Searched page3 for a download scent. None
- **taste: ABSENT.** builds/demo345/game3.js:924 — "function shapeRecipe(classId, state) {" — shapeRecipe has no lite or full package class
- **time: ABSENT.** builds/demo345/game3.js:40 — "const BOOT_MIN_VISIBLE_MS = 5000;" — BOOT_MIN_VISIBLE_MS belongs to the boot bar, not to two downloads. Searched for a packaging clock. None

Work still open: Every channel is absent. Two downloads with Lite as the default are not a player surface in demo345. The boot bar is not that choice.

### C-030 — EE 1034 feedback batch (go-live gate 1 of 2)

Tree demo34. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: PARTIAL.** builds/demo345/game3.js:13891 — "ensureTunnelsForLink(state.riftLink); // EE 1034 (item 1): a standing wormhole serves this link, or this fo..." — ensureTunnelsForLink keeps a shared wormhole; :20701 mint floaters show coins; flightUnlocked is economy.js:258, a predicate with no picture of its own
- **sound: PARTIAL.** builds/demo345/game3.js:20701 — "if (minted.tokensMinted) { coinFloater(`+${minted.tokensMinted} flux`, scentSurfaceClass("coin")); sfx.coin..." — coinDrop and creditFanfare on mint. The tunnel reuses sfx.portal. Flight and item-purpose text have no own call
- **touch: PARTIAL.** builds/demo345/game3.js:20702 — "if (minted.tokensSpewed) { coinFloater(`+${minted.tokensSpewed} flux spewed for the world`, scentSurfaceCla..." — spew impact only. flightUnlocked (:economy.js:258) and the tunnel craft do not strike in the lines read
- **smell: PARTIAL.** builds/demo345/game3.js:20701 — "if (minted.tokensMinted) { coinFloater(`+${minted.tokensMinted} flux`, scentSurfaceClass("coin")); sfx.coin..." — the coin floater uses scentSurfaceClass('coin'). The tunnel and the flight gate do not
- **taste: ABSENT.** builds/demo345/game3.js:13818 — "const geo = riftRingGeometry(end.realmId, other.realmId);" — the rift torus is the portal, not this batch's five orders. No shapeRecipe for the flight gate, the coin account, or item purpose
- **time: PARTIAL.** builds/demo345/game3.js:20690 — "const elapsed = Math.min((now - lastEcoTickAt) / 1000, 30); // a stalled tab grants no backlog" — coins accrue on ecoTick. economy.js:258 flightUnlocked is an instant predicate, which is not TIME

Work still open: Sight, sound, touch, smell, and time cover coins or the tunnel, not the flight gate or item-purpose text. Taste needs a silhouette of this batch. The flight gate is still a predicate.

### C-031 — EE 1037 feedback batch (go-live gate 2 of 2)

Tree demo35 -> demo40. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: PARTIAL.** builds/demo345/game3.js:11976 — "// EE 1037 (item 3): the Shadow's slam, applied. subspace raises the" — the Shadow's slam draws a ring; Joy's fight line is playBeat. A heart mesh and an exo-dreams skin were not in the lines read (shapeRecipe heart-piece at :981 says wiring deferred)
- **sound: PARTIAL.** builds/demo345/game3.js:12855 — "playBeat(m.kind === "guardian" ? "BEAT-guardian-kill" : "BEAT-strike-kill");" — playBeat on a kill and :12856 windsOfChange when the guardian falls. Fight skills and the heart have no call in the lines read
- **touch: PARTIAL.** builds/demo345/game3.js:12847 — "sfx.impactSound(materialForKind(m.kind), "A1", swingLanded);" — a landed strike calls impactSound. The heart render and Joy's voice do not
- **smell: ABSENT.** builds/demo345/game3.js:981 — "case "heart-piece": { // DESIGNED (§6.3, D-19): wiring deferred — no seam exists yet" — heart-piece shape has no scent class, and the slam comment at :11976 names a ring, not scentColorFor
- **taste: PARTIAL.** builds/demo345/game3.js:981 — "case "heart-piece": { // DESIGNED (§6.3, D-19): wiring deferred — no seam exists yet" — shapeRecipe heart-piece returns heart-arc but says wiring deferred, no seam. The slam ring is not the heart
- **time: PARTIAL.** builds/demo345/game3.js:11976 — "// EE 1037 (item 3): the Shadow's slam, applied. subspace raises the" — the slam is a timed fall in the fight clock. The heart recipe does not tick

Work still open: The heart mesh is unwired (shapeRecipe says so) and exo-dreams was not found, so no channel covers every part. Smell needs a scent class on the heart, the slam, the skills, and Joy's fight voice.

### C-032 — Build 42 producer set (P-1..P-6, S-1..S-3)

Tree demo44-demo54. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: PARTIAL.** builds/demo345/game3.js:5951 — "function solverTick() {" — P-6 solverTick calls renderSolver; :15520 S-1 guide lines; :20701 S-2 mint floaters. S-3 copy/docs has no panel in the lines read
- **sound: PARTIAL.** builds/demo345/game3.js:3287 — "const pr = a.play();" — S-1 speaks takes; :20701 S-2 coinDrop. solverTick :5951 is silent, and S-3 has no call
- **touch: PARTIAL.** builds/demo345/game3.js:20702 — "if (minted.tokensSpewed) { coinFloater(`+${minted.tokensSpewed} flux spewed for the world`, scentSurfaceCla..." — S-2 spew can impact. P-6 solverTick and S-1 play() do not call impactSound
- **smell: PARTIAL.** builds/demo345/game3.js:20701 — "if (minted.tokensMinted) { coinFloater(`+${minted.tokensMinted} flux`, scentSurfaceClass("coin")); sfx.coin..." — S-2 floater uses scentSurfaceClass('coin'). P-6 and S-1 and S-3 do not
- **taste: ABSENT.** builds/demo345/game3.js:5951 — "function solverTick() {" — solverTick has no shapeRecipe. S-3 docs were not a silhouette. Searched shapeRecipe for solver, geometry scroll, and docs. None
- **time: PARTIAL.** builds/demo345/game3.js:5962 — "setInterval(solverTick, 1000);" — setInterval(solverTick, 1000); :20690 ecoTick. S-3 has no clock in the lines read

Work still open: S-3 copy/docs has no player surface, so no channel can be PRESENT for P-1..P-6 and S-1..S-3 together. Taste needs a silhouette of each named part. Sound, touch, smell, and time are missing on the solver and the docs.

### C-033 — Build 42 composition (consumer)

Tree demo55 -> demo65 -> demo66. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/game3.js:5951 — "function solverTick() {" — solverTick is P-6, not the consumer merge. Searched game3.js and page3.html for a composition panel. None
- **sound: ABSENT.** builds/demo345/game3.js:3287 — "const pr = a.play();" — narration.play is S-1, not the composition. Searched for a composition sfx. None
- **touch: ABSENT.** builds/demo345/game3.js:548 — "function m4Touch(row, ctx = {}) {" — m4Touch rows are later features, not a composition contact. Searched for a merge impact. None
- **smell: ABSENT.** builds/demo345/world.js:358 — "export const SCENT_COLORS = {" — no composition class in SCENT_COLORS
- **taste: ABSENT.** builds/demo345/game3.js:924 — "function shapeRecipe(classId, state) {" — shapeRecipe has no composition class
- **time: ABSENT.** builds/demo345/game3.js:23 — "const NF_SHIP_EE = "NF_SHIP_EE:3153";" — a stamp constant is not the consumer's clock. Searched for a composition duration. None

Work still open: Every channel is absent. The consumer merge is not a player surface. Do not credit the producers' pictures as this item.

### C-034 — F-1/F-2 Libby playtest fixes

Tree demo59 -> demo66 -> demo73. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PARTIAL.** builds/demo345/game3.js:11679 — "function unstickToArrival() {" — unstickToArrival moves the fox and toasts. F-1 skipLine :3342 only pauses audio. The voice cut has no picture of its own
- **sound: PARTIAL.** builds/demo345/game3.js:3348 — "try { a.pause(); } catch (e) { /* already silent */ }" — F-1 skipLine pauses the speaking take. unstickToArrival :11679 has no sfx
- **touch: ABSENT.** builds/demo345/game3.js:11679 — "function unstickToArrival() {" — unstickToArrival and skipLine do not call impactSound
- **smell: ABSENT.** builds/demo345/game3.js:11679 — "function unstickToArrival() {" — a toast and a pause. No scent class on F-1 or F-2
- **taste: ABSENT.** builds/demo345/game3.js:3342 — "skipLine() {" — skipLine and unstick build no silhouette
- **time: PRESENT.** builds/demo345/game3.js:3335 — "// while speaking — beats speak one at a time, each heard" — F-1 lets a speaking beat finish (heard through) ; :15209 F-2 gravityCorrection is the window that undoes a same-day softlock

Work still open: Sight is missing on F-1 (it only cuts audio). Sound is missing on F-2 (unstick is silent). Touch, smell, and taste need impact, a scent class, and a silhouette for both fixes.

### C-035 — Build 42 launch set (T-3, W-1..W-5, MP-1, gravity dial, T-2)

Tree demo56-demo64 -> demo65. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: PARTIAL.** builds/demo345/game3.js:44 — "show(frac, note) {" — T-3 boot bar; :16644 W-5 shiplog; :18311 W-2 opens a wiki tab; :17933 MP-1 buildRemoteFoxMesh; :14934 the dial reading. W-3's license dialog was only a comment at :396, not a panel read here
- **sound: PARTIAL.** builds/demo345/game3.js:15524 — "beat = state.scheme === "AWEF" ? "N-03-AWEF" : "N-03-WASD";" — W-1 speaks N-03. openFeedbackDoor :18311, renderShipLog :16644, and bootProgress :44 have no sfx
- **touch: ABSENT.** builds/demo345/game3.js:17928 — "function mpSyncMeshes(now) {" — mpSyncMeshes moves meshes and does not call impactSound. The license row at :396 is a table, not a call site read as playing
- **smell: ABSENT.** builds/demo345/game3.js:17884 — "const fur = mat(0xd9822b), cream = mat(0xf3e2c2), dark = mat(0x2a1a0e);" — remote fur is 0xd9822b, a mesh color, not scentColorFor. The log and the bar have no scent class
- **taste: PARTIAL.** builds/demo345/economy.js:707 — "const TIER_MARKER_BODY = {" — W-4 tier silhouettes; game3.js:17885 MP-1 fox boxes. The shiplog and the boot bar are text
- **time: PARTIAL.** builds/demo345/game3.js:40 — "const BOOT_MIN_VISIBLE_MS = 5000;" — T-3 holds the bar BOOT_MIN_VISIBLE_MS 5000; :17928 remote foxes lerp. renderShipLog :16644 is a static list

Work still open: W-3's license dialog was not found as a playing panel, so sight cannot cover every named part. Sound, touch, smell, taste, and time are missing on the log, the feedback door, or the bar.

### C-036 — Item #6 — The Cinder Husk

Tree demo67 -> demo68. On exo: yes. Shipped: no. Cells not PRESENT: 0.

- **sight: PRESENT.** builds/demo345/game3.js:8648 — "g.scale.setScalar(1.3);" near-black body, ember seams, point light. Eye :8305 is 0xff5a00, matching world.js:359 husk.
- **sound: PRESENT.** builds/demo345/game3.js:2045 — "else if (kind === "husk") this.huskCrackle();" — signatureVoice routes husk to huskCrackle; :1900 three low noise bursts under a 92 Hz body, once at scent reveal
- **touch: PRESENT.** builds/demo345/game3.js:12847 — "sfx.impactSound(materialForKind(m.kind), "A1", swingLanded);" — impactSound(materialForKind(m.kind), 'A1'). husk is absent from IMPACT_KIND_MATERIAL :296, so materialForKind :300 returns M1 flesh
- **smell: PRESENT.** builds/demo345/game3.js:10173 — "const scentHex = scentColorFor(m.kind);" — scentColorFor(m.kind) is lerped onto the body; world.js:359 husk 0xff5a00 and :413 class S-EMBER. The halo uses the scent hex, and the eye matches it
- **taste: PRESENT.** builds/demo345/game3.js:8648 — "g.scale.setScalar(1.3);" the branch is the shape. M6 key :1005 "near-black, ember seams, ×1.3".
- **time: PRESENT.** builds/demo345/world.js:6012 — "any window it takes exactly half the steps a glimmer takes." Fight ticks husk: 7 at :1480.

### C-037 — Play 1 feedback batch (build 42 playtest)

Tree demo69. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: PARTIAL.** builds/demo345/game3.js:25 — "document.title = `Nova Fox (EE${SHIP_EE})`; // A2-MOVE (Play 1, item 3): the titlebar carries the ship EE" — the title carries the ship EE; :15976 low-HP white overlay. The sky note in world.js:8059 is a comment, not a batch panel
- **sound: PARTIAL.** builds/demo345/game3.js:12843 — "if ((m.hurtSeq || 0) > hurtBefore) { sfx.monsterHurt(m.kind); if (m.kind === "mesa") m._lastSoundAt = perfo..." — sfx.monsterHurt(m.kind) on a landed strike (Play 1 hurt noise). Other Play 1 orders have no call in the lines read
- **touch: PARTIAL.** builds/demo345/game3.js:12847 — "sfx.impactSound(materialForKind(m.kind), "A1", swingLanded);" — the strike impact is the Q2 grammar beside the Play 1 tell, not a contact of every Play 1 order
- **smell: ABSENT.** builds/demo345/game3.js:15976 — "// A2-MONSTER (Play 1): "screen starts to go white when the player" — lowHpWhite sets opacity. No scent class on the Play 1 overlay or the title
- **taste: ABSENT.** builds/demo345/game3.js:25 — "document.title = `Nova Fox (EE${SHIP_EE})`; // A2-MOVE (Play 1, item 3): the titlebar carries the ship EE" — a title string and an overlay. No shapeRecipe of the Play 1 batch
- **time: PARTIAL.** builds/demo345/game3.js:10148 — "const hitAge = now - (monsterHitAt.get(m.id) ?? -Infinity);" — struck heat decays over 700ms (the Play 1 red). The title EE at :25 does not move

Work still open: Smell and taste are absent. Sight, sound, touch, and time are only on some Play 1 orders (white-out, hurt noise, strike tick, heat fade), not the whole batch.

### C-038 — Playtest-fix ship (Grok demo69 playtest fixes, F-GROK batch)

Tree demo71. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: PARTIAL.** builds/demo345/game3.js:15978 — "{ const lw = lowHpWhite(state.hp, state.maxHp); const el = $("lowhp"); if (el) { el.style.transition = "non..." — F-GROK-9 kills the low-HP transition so the wash hits at once; :12844 flashStrikeTell on a landed hit. Not every F-GROK number has a picture in the lines read
- **sound: PARTIAL.** builds/demo345/game3.js:3441 — "// gesture as the narration -- a keyboard start (any key, e.g." — F-GROK-11 unlocks sfx on the first key. F-GROK-13 sky work in the lines read has no sfx
- **touch: PARTIAL.** builds/demo345/game3.js:12847 — "sfx.impactSound(materialForKind(m.kind), "A1", swingLanded);" — impactSound on the strike next to the F-GROK-9 tell. The unlock and the sky do not strike
- **smell: ABSENT.** builds/demo345/game3.js:15978 — "{ const lw = lowHpWhite(state.hp, state.maxHp); const el = $("lowhp"); if (el) { el.style.transition = "non..." — opacity and a flash. No scent class on an F-GROK fix in the lines read
- **taste: ABSENT.** builds/demo345/game3.js:7408 — "// F-GROK-13 (EE 1286 rework): points alone read as pinpricks, so" — F-GROK-13 comment says points read as pinpricks. No shapeRecipe branch named for the F-GROK batch
- **time: PARTIAL.** builds/demo345/game3.js:10148 — "const hitAge = now - (monsterHitAt.get(m.id) ?? -Infinity);" — the 700ms heat sits beside the F-GROK tell. F-GROK-11 unlock is a one-shot

Work still open: Smell and taste are absent. The other channels cover only some F-GROK notes (the hit flash, the audio unlock, the heat), not the whole batch.

### C-039 — World geometry batch (F-GAME-7/8/9)

Tree demo72. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/world.js:260 — "// wg7 (F-GAME-7, WORLDGEO-DESIGN-EE1311 \§2): NON-COLOR constants only." — wg7 colors come from derivedPaletteFor; :2196 wg8 adds deltaH to height; :1909 wg9 places muffins and gummies. All three are in the world the player sees
- **sound: ABSENT.** builds/demo345/world.js:1909 — "// ---------- wg9: nature (F-GAME-9, WORLDGEO-DESIGN-EE1311 \u00a74/\u00a75) -------" — wg9 muffins use the shared pickup later. No sfx in the wg7, wg8, or wg9 blocks themselves
- **touch: PARTIAL.** builds/demo345/game3.js:11289 — "sfx.impactSound(def.kind === "sword" || def.kind === "lance" ? "M4" : "M8", "A7", 0.5); // Q2 (EE 2469): th..." — a muffin pickup can impactSound like any item. wg7 palettes and wg8 heightAt have no contact of their own
- **smell: ABSENT.** builds/demo345/world.js:250 — "// home — the starting realm — and keeps the palette-v4 identity" — wg7 palettes are fog, sky, and terrain color, which is not smell. :11286 in game3 says a muffin's glow stays the realm accent
- **taste: PARTIAL.** builds/demo345/game3.js:956 — "}" — shapeRecipe muffin is a fluted cup, and wg8's deltaH is ground. wg7 is color only, with no silhouette
- **time: PARTIAL.** builds/demo345/world.js:3766 — "_gummyTick(player) {" — _gummyTick steps gummies. wg7 derivedPaletteFor and wg8 heightAt are pure and do not move

Work still open: Sound is missing on all three. Touch is missing on wg7 and wg8. Smell is missing because palettes are not scent. Taste is missing on wg7. Time is missing on wg7 and wg8.

### C-040 — Music Wiring MW-1..MW-4

Tree demo73. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: ABSENT.** builds/demo345/music.js:1 — "// ---------- music core: the realm loops' pure heart (MW-1/MW-2) ----------" — the module is pure, no DOM. game3.js:423 says the wiring has no contact of its own, and playBase :2537 only assigns a file
- **sound: PRESENT.** builds/demo345/music.js:40 — "export function musicTrackForRealm(realmId) {" — musicTrackForRealm maps each realm; game3.js:2537 playBase crossfades that file. MW-3 bar math is music.js:77; MW-4 is the slot swap at game3.js:2567 Play: While the fox stood in Nova Prime, assets/3153/music/01-nova-prime.ogg returned 200 (612219 bytes). The session also requested 11-monster-fight, 12-rift-traversal, 13-guardian-boss, and 14-exploration, all 200. Which element was the playing track was not read.
- **touch: ABSENT.** builds/demo345/game3.js:498 — "7: { fam: "M4B-F4", feature: "Music wiring MW-1..MW-4", seam: null, why: "no contact event of its own: the ..." — the music controller never touches impactSound. playBase :2537 only crossfades
- **smell: ABSENT.** builds/demo345/music.js:28 — "export const MUSIC_TRACK_BY_REALM = {" — MUSIC_TRACK_BY_REALM is filenames. No scent class on a track
- **taste: ABSENT.** builds/demo345/music.js:40 — "export function musicTrackForRealm(realmId) {" — a filename. No shapeRecipe or silhouette of a track
- **time: PRESENT.** builds/demo345/music.js:25 — "export const MUSIC_XFADE_S = 2.5; // §1.2 realm crossfade, equal-power" — crossfade 2.5s, duck attack 0.12s; :77 musicBarPhase; :39 explore only after 10s. MW-4 swaps on that clock at game3.js:2567

Work still open: Sight needs a panel or mesh that is the wiring. Touch needs impactSound, which the music block explicitly does not call. Smell needs a scent class on a track. Taste needs a silhouette of the music.

### C-041 — EE 1338 ruling batch + collectibles encounter + X-factor surfaces

Tree demo73. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:5332 — buildCollectMesh builds a block person; :12364 state.flying = true with a sky toast; :15628 drawPortraitFor paints G-12; :16116 the HUD appends xCopyLineNow(); openRift :13893 shows the rift end.
- **sound: PARTIAL.** builds/demo345/game3.js:769 — portal returns bodyHz: 82, pitchHz: null; rift at :775 gain: 0.15, lowBody: 0.5, pitchHz: null. No transitPitchFor. doCross :14658 still sfx.travelSound("portal") after the realm change. Collectibles chime at :5294; flight only tones a locked denial at :12360.
- **touch: PARTIAL.** builds/demo345/game3.js:5295 — sfx.impactSound("M8", "A7", 0.5) on a first meeting; doCross :14659 m4Touch(10/23/119) on a coded landing. Flight :12350, portraits :15628, and the x-factor toast have no impactSound.
- **smell: PARTIAL.** builds/demo345/game3.js:5297 — coinFloater(meetFloater, scentSurfaceClass("collectible")) and :15839 paints that class as a border. Flight, portal codes, G-12 plates (:15645 palette fog), and x-factor text apply no scent class.
- **taste: PARTIAL.** builds/demo345/game3.js:5349 — shapeRecipe("collect", entry.id) scales the body and may add a hat brim. Flight, portal codes, portrait plates, and x-factor copy build no silhouette.
- **time: PARTIAL.** builds/demo345/game3.js:12368 — flight tells the fox to hold jump to rise; beginTransit :14020 stores t0 and the bore is walked. Portraits and the x-factor line do not decay, and a meeting toast is not a mechanism.

Work still open: Sound: portal ticks stay a generic 82 Hz body with pitchHz null, and flight, portraits, and x-factor do not each sound. Touch: only the meeting tick and the coded landing strike; flight, portraits, and x-factor have no impact. Smell: only the collectible floater wears a scent class. Taste: only the collectible figure has a shapeRecipe. Time: portraits, x-factor, and the meeting have no duration of their own.

### C-042 — Monster movement tuning v2 + THE FLICKER

Tree demo73 -> demo77. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:8675 — the flicker is rebuilt with round ears, jointed hands, and a tail chain; :10275 mesh.rotation.y = monsterMeshYaw so the tuning's heading is what you see. Eyes at :8305 use flicker 0xe8ffff, matching world.js:362.
- **sound: PARTIAL.** builds/demo345/game3.js:10219 — sfx.signatureVoice(m.kind) and :2055 routes flicker to whistlerWhistle. The turn cap and disengage ticks (world.js:1036 MONSTER_TURN_RAD_PER_TICK, :1030 DISENGAGE_TICKS) have no voice.
- **touch: PARTIAL.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind(m.kind), "A1", swingLanded); flicker is not in IMPACT_KIND_MATERIAL :296 so :303 falls through to M1. The tuning constants do not strike.
- **smell: PARTIAL.** builds/demo345/game3.js:10173 — const scentHex = scentColorFor(m.kind); :10187 lerps emissive to that hex. world.js:362 flicker is 0xe8ffff. The shared turn and disengage laws set no scent.
- **taste: PARTIAL.** builds/demo345/game3.js:8678 — "round ears on a round head" and :8874 stores whistlerTail; M6 key :1007 "round ears, jointed hands, tail chain". Tuning v2 builds no shape.
- **time: PRESENT.** builds/demo345/world.js:4148 — bursting = pos < FLICKER_BURST_TICKS and _flickerClock increments; :1036 the heading may turn at most 25 deg per tick. Both named parts are locomotion clocks, not the shared sin(now/260) breath.

Work still open: Sound: movement tuning v2 never speaks; only the flicker whistles. Touch: the tuning has no impact timbre; only a flicker strike uses M1. Smell: the tuning has no scent hex; only the flicker halo does. Taste: the tuning builds no silhouette; only the flicker mesh does.

### C-043 — Portal 168 Workshop + #24 harness hardening

Tree demo80. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/world.js:958 — workshopPalette returns void, fog, and accent all 0xffffff or 0x000000, and :111 names the realm The Workshop. The harness has no view.
- **sound: PARTIAL.** builds/demo345/game3.js:763 — travelRecipe has portal and rift only, no workshop branch; portal bodyHz 82 pitchHz null (:769), rift gain 0.15 lowBody 0.5 pitchHz null (:776). beginTransit :14024 still sfx.portal() on depart. No transitPitchFor. A dry arrive is not what plays.
- **touch: ABSENT.** builds/demo345/game3.js:14663 — entering workshop only sets state.workshopLights. No impactSound is keyed to the Workshop. The #24 harness is not a contact.
- **smell: ABSENT.** builds/demo345/world.js:960 — workshopPalette sets fog, void, sun, and accent to the same white or black. That is realm fog and sky, not a scent class on a halo, emissive, or UI accent.
- **taste: ABSENT.** builds/demo345/world.js:2089 — workshop gen is mode roll, amp 0, mix flat. No shapeRecipe builds a Workshop silhouette.
- **time: PARTIAL.** builds/demo345/game3.js:14020 — state.transit stores t0 and the bore is walked, the same rift clock as every realm. The Workshop record has no duration of its own, and a harness wait is not time.

Work still open: Sound: travelRecipe never plays a Workshop arrive; portal and rift stay generic and pitchless. Touch: nothing in the Workshop strikes or lands in its own material. Smell: the palette is fog and void, not a scent hex. Taste: the flat workshop has no built silhouette. Time: the only clock is the shared rift walk.

### C-044 — THE BRACEHOLD (new monster kind)

Tree demo81. On exo: yes. Shipped: no. Cells not PRESENT: 0.

- **sight: PRESENT.** builds/demo345/game3.js:8662 — "squat and wide, planted on a flat terrace-step plinth"; body.scale.set(1.35, 0.72, 1.15). Eyes at :8305 are 0xffd27a, the same hex as world.js:359.
- **sound: PRESENT.** builds/demo345/game3.js:10219 — sfx.signatureVoice(m.kind, bearingDeg); :2047 routes bracehold to braceholdSet, two planting thunks at :1924.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind(m.kind), "A1", swingLanded). bracehold is absent from IMPACT_KIND_MATERIAL :296, so :303 resolves M1 flesh, a real timbre.
- **smell: PRESENT.** builds/demo345/game3.js:10187 — emissive lerps to SCENT_TMP.set(scentHex) from scentColorFor at :10173. world.js:359 bracehold is 0xffd27a.
- **taste: PRESENT.** builds/demo345/game3.js:8668 — body.scale.set(1.35, 0.72, 1.15) and a terrace plinth at :8670. M6 key :1006 is "squat, wide, on a terrace plinth".
- **time: PRESENT.** builds/demo345/world.js:4191 — "THE BRACEHOLD: the slowest hunter — half pace by nature" via pace = steps * SNARE_FACTOR, and again on the drift home at :4263. That is its own locomotion, past the shared sin(now/260) breath.

### C-045 — crossHomeToNova per-attempt logging instrumentation

Tree demo82. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/cdp_test3.mjs:356 — await crossHomeSnap(`attempt ${attempt} start`) only console.logs. game3.js has no player readout of those attempts.
- **sound: ABSENT.** builds/demo345/cdp_test3.mjs:390 — console.log of a failed attempt. No travelSound or voice is added for the log line.
- **touch: ABSENT.** builds/demo345/cdp_test3.mjs:350 — the retry loop is harness CDP. No impactSound is tied to an attempt log.
- **smell: ABSENT.** builds/demo345/cdp_test3.mjs:356 — the attempt snap is a console string. No scent class is applied.
- **taste: ABSENT.** builds/demo345/cdp_test3.mjs:356 — no mesh or shapeRecipe is built for the log.
- **time: ABSENT.** builds/demo345/cdp_test3.mjs:350 — for (attempt = 1; attempt <= 3) is a harness retry. A harness wait is not the game's time.

Work still open: Sight: the attempt log never reaches the player. Sound: the log is silent. Touch: the log has no impact. Smell: the log has no scent class. Taste: the log has no shape. Time: a harness retry is not a player clock.

### C-046 — EE 1405 playtest batch (F-GAME-50/51/52)

Tree demo86. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:3524 — BEAT-barrow says "The Unexpected Hall"; world.js:1037 monsters accelerate so the body you see changes speed; doCross :14696 applyRealmSky and :14712 toasts the destination's own line.
- **sound: PARTIAL.** builds/demo345/game3.js:14658 — sfx.travelSound("portal", { code }) still runs after the realm swap, through travelRecipe :769 bodyHz 82 pitchHz null. F-GAME-51's accel law at world.js:1044 has no sound. No transitPitchFor.
- **touch: PARTIAL.** builds/demo345/game3.js:14659 — m4Touch(23) on the portal landing calls impactSound. The Hall name and the accel table do not.
- **smell: ABSENT.** builds/demo345/game3.js:14696 — applyRealmSky is the destination sky. world.js:351 scent on a realm is palette fog, which is not a halo, emissive, or UI scent class. The Hall line and the accel law set none.
- **taste: ABSENT.** builds/demo345/world.js:1044 — MONSTER_ACCEL is a rate table. The Hall name and the realm crossing build no shapeRecipe silhouette.
- **time: PARTIAL.** builds/demo345/world.js:1037 — velocity changes only through a bounded acceleration, the F-GAME-51 clock. The Hall name is a line, not a duration, so the batch is not all temporal.

Work still open: Sound: portal travel stays the generic pitchless recipe, and acceleration is silent. Touch: only the portal landing impacts; the Hall name and the accel law do not. Smell: none of the three parts puts a scent class on a halo or accent. Taste: none builds a silhouette. Time: the Hall name has no clock.

### C-047 — THE UNDERCUT (monster)

Tree demo85 -> demo86. On exo: yes. Shipped: no. Cells not PRESENT: 1.

- **sight: PRESENT.** builds/demo345/game3.js:8881 — "long, low" body.scale.set(1.6, 0.55, 0.9) plus a scored flank at :8891. Eyes at :8305 are 0xd8e2c8, matching world.js:359.
- **sound: PRESENT.** builds/demo345/game3.js:10219 — sfx.signatureVoice(m.kind, bearingDeg); :2048 routes undercut to undercutSlice.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind(m.kind), "A1", swingLanded). undercut is not in :296, so :303 uses M1.
- **smell: PRESENT.** builds/demo345/game3.js:10187 — emissive lerps to scentHex from scentColorFor (:10173). world.js:359 undercut is 0xd8e2c8.
- **taste: PRESENT.** builds/demo345/game3.js:8888 — body.scale.set(1.6, 0.55, 0.9) and a scored flank. M6 key :1008 is "long, low, sunk, scored flank".
- **time: PARTIAL.** builds/demo345/game3.js:10234 — the awake scale is 1 + Math.sin(now / 260) * 0.05, the shared breath. world.js has no undercut pace branch; it shares the pack hunt.

Work still open: Time: the undercut has no motion law of its own beyond the shared breath and the shared hunt.

### C-048 — PLAYER IDENTITY (F-GAME-45/46/54/55/56/57/58)

Tree demo87 -> demo91. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:16367 — renderIdentity always writes "Your account" plus home fields; :14612 viewportStep draws a look that can open a rift. Hardcore and the rescue relocate the same fox you see.
- **sound: PARTIAL.** builds/demo345/game3.js:14621 — a viewport step calls openRift, which :13894 sfx.portal() and :13895 travelSound("rift") through the pitchless recipe at :776. The account text, home fields, and hardcore toggle do not sound. Rescue arrival is silent (:14708).
- **touch: ABSENT.** builds/demo345/game3.js:16389 — "write this home" is a button click. No impactSound is called from renderIdentity, setHardcore, or the rescue.
- **smell: ABSENT.** builds/demo345/game3.js:16367 — the account block is plain text. No scent class is applied to the ID, the home fields, or a viewport.
- **taste: ABSENT.** builds/demo345/identity.js:291 — the account surface is numbers and a coordinate. No shapeRecipe builds an identity silhouette.
- **time: PARTIAL.** builds/demo345/game3.js:14614 — viewportStep returns while now - viewportCrossAt < 1500. The account, the home choice, and hardcore are static records.

Work still open: Sound: only a viewport crossing makes the generic rift noise; the account, home, hardcore, and silent rescue do not. Touch: no identity act calls impactSound. Smell: the account wears no scent class. Taste: the record has no silhouette. Time: only the viewport lock is a clock.

### C-049 — EE 1427 playtest batch (F-GAME-60/61/62/44 + slope/contact harness)

Tree demo88-demo91. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: PARTIAL.** builds/demo345/game3.js:11086 — Joy's station is joyAnchor, ahead of the fox; :11012 she is an octahedron and a torus. world.js:9464 the bubble mesh stands on edited ground. contactNoise :2293 adds no picture, and the slope harness has no view.
- **sound: PARTIAL.** builds/demo345/game3.js:2293 — contactNoise calls impactSound(materialForKind(kind), "A2", 0.55). :866 says Joy staying in view has site null, no sound. The slope harness is silent.
- **touch: PARTIAL.** builds/demo345/game3.js:2300 — contactNoise is impactSound A2 on the contacting kind. F-GAME-62's own note at :866 refuses a contact seam. The slope probe is not a hit.
- **smell: ABSENT.** builds/demo345/game3.js:11013 — Joy's core is 0xfff3c4 and the ring 0x00d9ff, fixed materials, not a scent class. The bubble, the Hall exits, and contact noise set none.
- **taste: PARTIAL.** builds/demo345/game3.js:11012 — Joy is an OctahedronGeometry plus a Torus. The dead-zone bubble, the Hall exit, and the contact noise build no shape.
- **time: PARTIAL.** builds/demo345/world.js:1744 — JOY_FOLLOW_RATE = 10 and stepJoy :11102 chases with 1 - exp(-dt * rate). Contact noise is instant. A slope-harness wait is not time.

Work still open: Sight: the contact-noise fix and the slope harness show nothing. Sound: Joy's station is deliberately silent, and the slope harness is silent. Touch: Joy staying in view has no impact, and the slope harness has none. Smell: no part wears a scent class. Taste: only Joy has a figure. Time: contact is instant and the slope harness is not a player clock.

### C-050 — THE STRATUM (monster)

Tree demo92. On exo: yes. Shipped: no. Cells not PRESENT: 1.

- **sight: PRESENT.** builds/demo345/game3.js:8896 — stacked bands, three shades, body a slab. Eyes at :8305 are 0xc8d4e0, matching world.js:359.
- **sound: PRESENT.** builds/demo345/game3.js:10219 — sfx.signatureVoice(m.kind, bearingDeg); :2049 routes stratum to stratumFault.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind(m.kind), "A1", swingLanded). IMPACT_KIND_MATERIAL :297 maps stratum to M3.
- **smell: PRESENT.** builds/demo345/game3.js:10187 — emissive lerps to scentHex from scentColorFor (:10173). world.js:359 stratum is 0xc8d4e0.
- **taste: PRESENT.** builds/demo345/game3.js:8905 — three stacked band meshes. M6 key :1009 is "stacked bands".
- **time: PARTIAL.** builds/demo345/game3.js:10234 — awake motion is the shared sin(now / 260) breath. world.js gives stratum no accel entry and no pace branch of its own.

Work still open: Time: the stratum has no motion law past the shared breath and the shared hunt.

### C-051 — crossHomeToNova second-call-site timeout follow-up

Tree demo93. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/game3.js:438 — the row's seam is null, "no timeout-landing event located". Nothing is drawn for the timeout.
- **sound: ABSENT.** builds/demo345/game3.js:438 — seam null, so no travelSound is wired to a timeout landing.
- **touch: ABSENT.** builds/demo345/game3.js:438 — seam null. m4Touch is not called for this follow-up.
- **smell: ABSENT.** builds/demo345/game3.js:438 — no scent class is named on the timeout follow-up.
- **taste: ABSENT.** builds/demo345/game3.js:438 — no shape is built for the timeout.
- **time: ABSENT.** builds/demo345/cdp_test3.mjs:334 — an attempt timeout retries the harness crossing. game3.js:438 found no in-game timeout landing. A harness wait is not time.

Work still open: Sight: there is no timeout landing to see. Sound: the follow-up plays nothing. Touch: it strikes nothing. Smell: it has no scent class. Taste: it has no shape. Time: the timeout is a harness wait.

### C-052 — THE THICKET (monster)

Tree demo94. On exo: yes. Shipped: no. Cells not PRESENT: 1.

- **sight: PRESENT.** builds/demo345/game3.js:8913 — close vertical stem strokes, five stems at :8922. Eyes at :8305 are 0xa8c686, matching world.js:360.
- **sound: PRESENT.** builds/demo345/game3.js:10219 — sfx.signatureVoice(m.kind, bearingDeg); :2050 routes thicket to thicketRustle.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind(m.kind), "A1", swingLanded). :297 maps thicket to M6.
- **smell: PRESENT.** builds/demo345/game3.js:10187 — emissive lerps to scentHex from scentColorFor (:10173). world.js:360 thicket is 0xa8c686.
- **taste: PRESENT.** builds/demo345/game3.js:8924 — stem boxes at close spacing. M6 key :1010 is "close vertical strokes".
- **time: PARTIAL.** builds/demo345/game3.js:10234 — the awake law is the shared sin(now / 260) breath. The day slug in world.js:1124 is the shared nocturnal factor, not a thicket clock.

Work still open: Time: the thicket has no motion law of its own; the day slug is the shared nocturnal factor and the view breath is shared.

### C-053 — classifyStroke closing-segment seam fix

Tree demo95. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:18860 — strokeTrailEl.style.display = "block" and the canvas strokes the points, including the closing segment counted at :18946 path = [...pts, pts[0]].
- **sound: PRESENT.** builds/demo345/game3.js:18900 — sfx.uiSound("press") when classifyStroke returns a shape; a triangle also playChord and a circle sfx.portal().
- **touch: ABSENT.** builds/demo345/game3.js:18900 — the classified stroke calls uiSound, not impactSound. Drawing is not an impact.
- **smell: ABSENT.** builds/demo345/game3.js:18864 — the trail is a 4px round stroke in canvas, with no scent class.
- **taste: PARTIAL.** builds/demo345/game3.js:18941 — the closing segment is counted so a triangle turns three times. The result is a name, not a shapeRecipe silhouette in the world.
- **time: PARTIAL.** builds/demo345/game3.js:18859 — the ghost clears when strokeTrailOpacity ages out, but :18927 stores gesture._ms and says no verdict below reads it.

Work still open: Touch: a classified stroke never calls impactSound. Smell: the trail has no scent class. Taste: the classifier names a shape and does not build one. Time: the stroke's duration is stored and then ignored by the verdict.

### C-054 — THE WITHE (monster)

Tree demo96. On exo: yes. Shipped: no. Cells not PRESENT: 0.

- **sight: PRESENT.** builds/demo345/game3.js:8930 — hanging strand meshes. Eyes at :8305 are still 0xb8c8a0 while world.js:360 withe scent is 0xcaf28d. The body itself is drawn.
- **sound: PRESENT.** builds/demo345/game3.js:10219 — sfx.signatureVoice(m.kind, bearingDeg); :2051 routes withe to witheFall.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind(m.kind), "A1", swingLanded). withe is not in :296, so :303 uses M1.
- **smell: PRESENT.** builds/demo345/game3.js:10187 — emissive lerps to scentHex from scentColorFor (:10173), so the halo is 0xcaf28d even though the eyes at :8305 stay 0xb8c8a0.
- **taste: PRESENT.** builds/demo345/game3.js:8943 — strand boxes of hanging length. M6 key :1011 is "hanging strands".
- **time: PRESENT.** builds/demo345/game3.js:9542 — syncWithe poses locomotion or sleep and swings each strand by KF_STRAND_LAG. That is the withe's own cycle, not only sin(now/260).

### C-055 — THE BLOOM (monster)

Tree demo97. On exo: yes. Shipped: no. Cells not PRESENT: 1.

- **sight: PRESENT.** builds/demo345/game3.js:8950 — petal planes around the throat. Eyes at :8305 are 0xf0b8d8, matching world.js:360.
- **sound: PRESENT.** builds/demo345/game3.js:10219 — sfx.signatureVoice(m.kind, bearingDeg); :2052 routes bloom to bloomOpen.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind(m.kind), "A1", swingLanded). :298 maps bloom to M1.
- **smell: PRESENT.** builds/demo345/game3.js:10187 — emissive lerps to scentHex from scentColorFor (:10173). world.js:360 bloom is 0xf0b8d8.
- **taste: PRESENT.** builds/demo345/game3.js:8961 — petal boxes rotated around the body. M6 key :1012 is "open petal planes".
- **time: PARTIAL.** builds/demo345/game3.js:10234 — awake motion is the shared sin(now / 260) breath. The petals are posed once at build and never driven.

Work still open: Time: the bloom has no motion law past the shared breath.

### C-056 — THE REACH (monster)

Tree demo98. On exo: yes. Shipped: no. Cells not PRESENT: 1.

- **sight: PRESENT.** builds/demo345/game3.js:8970 — long and low, body.scale.set(1.6, 0.45, 0.75), leading slabs. Eyes at :8305 are 0xe0d0a0, matching world.js:362.
- **sound: PRESENT.** builds/demo345/game3.js:10219 — sfx.signatureVoice(m.kind, bearingDeg); :2054 routes reach to reachLevel.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind(m.kind), "A1", swingLanded). reach is not in :296, so :303 uses M1.
- **smell: PRESENT.** builds/demo345/game3.js:10187 — emissive lerps to scentHex from scentColorFor (:10173). world.js:362 reach is 0xe0d0a0.
- **taste: PRESENT.** builds/demo345/game3.js:8977 — a long low body and leading slabs. M6 key :1013 is "long, low, level, leading end".
- **time: PARTIAL.** builds/demo345/game3.js:10234 — awake motion is the shared sin(now / 260) breath. No reach-specific pace or pose clock is driven in the sync.

Work still open: Time: the reach has no motion law past the shared breath and the shared hunt.

### C-057 — THE PALE (monster)

Tree demo99. On exo: yes. Shipped: no. Cells not PRESENT: 1.

- **sight: PRESENT.** builds/demo345/game3.js:8988 — a flattened spread body and dust-plane slabs. Eyes at :8305 are 0xd8d8c8, matching world.js:360.
- **sound: PRESENT.** builds/demo345/game3.js:10219 — sfx.signatureVoice(m.kind, bearingDeg); :2053 routes pale to paleGlare.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind(m.kind), "A1", swingLanded). pale is not in :296, so :303 uses M1.
- **smell: PRESENT.** builds/demo345/game3.js:10187 — emissive lerps to scentHex from scentColorFor (:10173). world.js:360 pale is 0xd8d8c8.
- **taste: PRESENT.** builds/demo345/game3.js:8996 — body.scale.set(1.35, 0.55, 1.1) and flat dust slabs. M6 key :1014 is "flat, spread, dust planes".
- **time: PARTIAL.** builds/demo345/game3.js:10234 — awake motion is the shared sin(now / 260) breath. The dust slabs are not animated.

Work still open: Time: the pale has no motion law past the shared breath.

### C-058 — THE PILLAR (monster)

Tree demo100 -> demo107. On exo: yes. Shipped: no. Cells not PRESENT: 0.

- **sight: PRESENT.** builds/demo345/game3.js:9007 — a tall narrow column, capital slab, and plinth. Eyes at :8305 are still 0xf0c860 while world.js:361 pillar scent is 0xc7b06f.
- **sound: PRESENT.** builds/demo345/game3.js:10219 — sfx.signatureVoice(m.kind, bearingDeg); :2042 routes pillar to longearsTick.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind(m.kind), "A1", swingLanded). :297 maps pillar to M3.
- **smell: PRESENT.** builds/demo345/game3.js:10187 — emissive lerps to scentHex from scentColorFor (:10173), so the halo is 0xc7b06f even though the eyes at :8305 stay 0xf0c860.
- **taste: PRESENT.** builds/demo345/game3.js:9016 — body.scale.set(0.8, 1.45, 0.8) plus a capital slab. M6 key :1015 is "tall, narrow, capital slab".
- **time: PRESENT.** builds/demo345/game3.js:10311 — syncLongEars runs for kind pillar. world.js:6484 the ears lag 0.3 s and 0.9 s, and :6534 the body is still, then one ceiling stride.

### C-059 — F-GAME-85 + F-GAME-86 (water/sand voice cues)

Tree demo104 -> demo107. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:11619 — toast(BEAT_LINES["BEAT-wash"]) on river entry, and :3745 toast(BEAT_LINES["BEAT-sandmelt"]) when sand is shaped. Both cues show a line.
- **sound: PRESENT.** builds/demo345/game3.js:11618 — playBeat("BEAT-wash") on the entry edge, and :3744 playBeat("BEAT-sandmelt") under the same cap. Both named cues speak.
- **touch: PARTIAL.** builds/demo345/game3.js:11617 — m4Touch(66) on river entry plays an impact. sandMeltCue :3741 only plays the beat and a toast; it never calls impactSound.
- **smell: ABSENT.** builds/demo345/game3.js:11616 — the water cue is a beat and a toast. The sand cue is the same. Neither sets a scent class on a halo, emissive, or accent.
- **taste: ABSENT.** builds/demo345/game3.js:3741 — sandMeltCue does not build a mesh. The river latch does not either.
- **time: PARTIAL.** builds/demo345/game3.js:11625 — washCueWade keeps pulsing while you stand in the channel. sandMeltCue fires and stops; its 4000 ms toast is not a mechanism.

Work still open: Touch: the sand cue never impacts; only the river entry does. Smell: neither cue wears a scent class. Taste: neither cue builds a shape. Time: the sand cue has no duration of its own.

### C-060 — F-GAME-83 (attack animation 0.5x)

Tree demo104 -> demo107. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:6899 — inner.scale.setScalar(0.55 * ATTACK_ANIM_SCALE), and :6563 ATTACK_ANIM_SCALE = 0.5, so the held sword draws at half the old size.
- **sound: ABSENT.** builds/demo345/game3.js:6563 — ATTACK_ANIM_SCALE only multiplies a mesh. The scale itself plays no tone.
- **touch: ABSENT.** builds/demo345/game3.js:6899 — the scale is a mesh write. It does not call impactSound.
- **smell: ABSENT.** builds/demo345/game3.js:6563 — the half-size factor sets no scent hex.
- **taste: PARTIAL.** builds/demo345/game3.js:6899 — the sword mesh is scaled to half, a size change of an existing swing, not a shapeRecipe silhouette.
- **time: ABSENT.** builds/demo345/game3.js:6563 — the constant is a size, not a duration. The swing's clock is not what this item changes.

Work still open: Sound: the half-size sword is silent. Touch: the scale is not an impact. Smell: the scale has no scent class. Taste: it only shrinks the existing swing. Time: it does not change how long the swing lasts.

### C-061 — F-GAME-87 (Joy procedural hum)

Tree demo106 -> demo111. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:3633 — playBeat("BEAT-dance") and a dance toast when the hum episode has gone on long enough to cue it.
- **sound: PRESENT.** builds/demo345/game3.js:3641 — sfx.humTone(humNoteHz(...), { decay }) and :1626 humTone is a sine plus a triangle through a lowpass.
- **touch: ABSENT.** builds/demo345/game3.js:501 — the hum row says nothing the fox touches; humTone is not impactSound.
- **smell: ABSENT.** builds/demo345/game3.js:1626 — humTone sets frequency and a lowpass. No scent class is applied.
- **taste: ABSENT.** builds/demo345/game3.js:3641 — the hum writes notes, not a mesh. No shapeRecipe is involved.
- **time: PRESENT.** builds/demo345/game3.js:3643 — humNextNoteAt = now + sched.spacingMs, and humTone's gain decays over the note. The notes are a real sequence, not a toast timer.

Work still open: Touch: the hum is not a contact. Smell: the hum has no scent class. Taste: the hum builds no shape.

### C-062 — Quest Givers S1 — system + Seren (F-GAME-84)

Tree demo112 -> demo114. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PARTIAL.** builds/demo345/game3.js:5450 — buildGiverMesh places a figure, and :15604 updateObjective writes giverObjectiveText whenever qgObjectiveChoice is "giver". questgivers.js:827 returns "giver" for any active quest and never keeps Joy's wake line. Play: First world frame objective was "Objective: listen to Joy" and Joy's card said "Wake up, Fox!". After the walk, shots/03-after-move-jump.png and #objective read "Objective: Emi — keep the crossing, meet newcomers and old friends: 0 of 5 met" while the Joy card still said "Wake up, Fox!" and the button still said "And then?". state.guideId read back null from this probe, so the id string is not claimed; the two texts on one frame are.
- **sound: PRESENT.** builds/demo345/game3.js:5666 — sfx.giverVoice(giver.id, "offer") at the approach edge, and :5627 giverVoice complete. :701 giverVoiceRecipe names the giver and the phase.
- **touch: PRESENT.** builds/demo345/game3.js:5667 — m4Touch(47) beside the offer voice, and m4Touch calls impactSound at :552.
- **smell: ABSENT.** builds/demo345/game3.js:5455 — buildGiverMesh calls buildCollectMesh, which :5337 colors the figure from palette accent, not a scent class.
- **taste: PRESENT.** builds/demo345/game3.js:5349 — shapeRecipe("collect", entry.id) sets proportions and an appendage, and :5346 says givers ride this same construction via buildGiverMesh.
- **time: ABSENT.** builds/demo345/game3.js:5655 — qgEdgeStep fires once on approach. The giver has no decay, tick, or locomotion of their own.

Work still open: Sight: updateObjective lets a giver line replace Joy while the guide is still on wake. Smell: the giver figure uses the realm palette, not a scent class. Time: the offer is an edge with no clock.

### C-063 — THE MESA (monster)

Tree demo116 -> demo124. On exo: yes. Shipped: no. Cells not PRESENT: 0.

- **sight: PRESENT.** builds/demo345/game3.js:9108 — a low wide body and a sandstone cap. Eyes at :8305 are 0xd9a441, matching world.js:361.
- **sound: PRESENT.** builds/demo345/game3.js:10219 — sfx.signatureVoice(m.kind, bearingDeg); :2043 routes mesa to princeBranchSnap.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind(m.kind), "A1", swingLanded). :297 maps mesa to M3.
- **smell: PRESENT.** builds/demo345/game3.js:10187 — emissive lerps to scentHex from scentColorFor (:10173). world.js:361 mesa is 0xd9a441.
- **taste: PRESENT.** builds/demo345/game3.js:9116 — body.scale.set(1.5, 0.6, 1.3) and a flat cap. M6 key :1016 is "low, wide, flat-topped cap".
- **time: PRESENT.** builds/demo345/game3.js:10312 — syncPrince(m, mesh, now, dt), and :9128 the head turns at 12 degrees/s. That is the mesa's own motion, not only the shared breath.

### C-064 — F-GAME-88 D1 (dopamine loop readout)

Tree demo115 -> demo124. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:15994 — coinFloater(scoreFloatD1) when the score rises, and :15834 the floater's text is the gain.
- **sound: PRESENT.** builds/demo345/game3.js:15995 — sfx.uiSound("press") only when a score floater is shown.
- **touch: PRESENT.** builds/demo345/game3.js:15996 — m4Touch(49) on the same floater, and m4Touch :552 calls impactSound.
- **smell: ABSENT.** builds/demo345/game3.js:15994 — coinFloater(scoreFloatD1) passes no scent class, so :15839 leaves the underline unset.
- **taste: ABSENT.** builds/demo345/game3.js:15834 — the floater is a text div. No shapeRecipe builds it.
- **time: ABSENT.** builds/demo345/game3.js:15842 — setTimeout removes the floater after 2100 ms. That is a toast timer, not the item's own decay.

Work still open: Smell: the score floater is called with no scent class. Taste: the floater is text, not a shape. Time: the 2100 ms removal is a toast timer.

### C-065 — F-GAME-77 XS-1 (ExoSand warm sand + melt)

Tree demo117 -> demo124. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: PARTIAL.** builds/demo345/game3.js:3909 — applyThermalTint rewrites warm chunk colors, and :3906 toasts BEAT-warmsand. world.js:2570 THERMAL_MELT_AT is 1.5 and the ambient cap is 1, so no cell melts. Play: First world frame #comms: "The sand is warming under your paws, Fox — this ground notices you." shots/02-world-after-begin.png.
- **sound: PARTIAL.** builds/demo345/game3.js:3904 — sfx.warmBreath({}) on the first warm edge, then playBeat("BEAT-warmsand"). Melt never starts, so meltVoice does not play for this slice.
- **touch: ABSENT.** builds/demo345/world.js:2562 — XS-1 says no verb exists and no geometry changes. warmBreath is not impactSound.
- **smell: ABSENT.** builds/demo345/world.js:2623 — warmth multiplies standing vertex colours of the ground. That is terrain, not a scent hex on a halo, emissive, or UI accent.
- **taste: ABSENT.** builds/demo345/world.js:2562 — "no geometry changes here". Warmth does not build a silhouette.
- **time: PARTIAL.** builds/demo345/world.js:2567 — THERMAL_WARM_PER_TICK 0.25 and THERMAL_COOL_PER_TICK 0.05. The melt half never runs, because the cap sits under THERMAL_MELT_AT.

Work still open: Sight: warmth tints the sand, but the melt state this item names is never reached. Sound: only the warm breath plays; there is no melt voice. Touch: warming is not an impact. Smell: the tint is terrain colour. Taste: the sand is not reshaped. Time: only warm and cool tick; melt has no clock here.

### C-066 — F-GAME-90 slice 1 (THE WHISTLER)

Tree demo119 -> demo126. On exo: yes. Shipped: no. Cells not PRESENT: 0.

- **sight: PRESENT.** builds/demo345/game3.js:8676 — the flicker body is the whistler: round ears, knuckled hands, a tail chain; :9652 syncWhistler blinks, grins, and lags the tail. There is no second body.
- **sound: PRESENT.** builds/demo345/game3.js:10219 — sfx.signatureVoice routes flicker to whistlerWhistle at :2055, and a glimpse at :10094 calls sfx.whistlerWhistle. world.js:1122 nightOnlyCall makes the day call silent; the whistle still plays when the call is not silent.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind(m.kind), "A1", swingLanded) on the flicker body. :303 resolves M1.
- **smell: PRESENT.** builds/demo345/game3.js:10175 — the whistler halo thickness comes from whistlerHaloAt, and :10187 still lerps emissive to scentColorFor, world.js:362 flicker 0xe8ffff.
- **taste: PRESENT.** builds/demo345/game3.js:8678 — round head, jointed hands, tail chain, the M6 flicker key at :1007. The whistler slice wears that silhouette; it is not a second mesh.
- **time: PRESENT.** builds/demo345/game3.js:9570 — whistlerKeepingTick ages him by dt, and :9660 the gesture clock advances only while he moves. world.js:4148 the burst and prowl share one tick clock.

### C-067 — XS-2 (F-GAME-78 THE MELT + F-GAME-89 THE SAND SKILL)

Tree demo118 -> demo126. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/world.js:2648 — a melt cell wears a sheen, MELT_SHEEN_FACTOR at :2666, and :16262 the skill text says the sand slumps, flows, and pools. Both the melt and the skill are that look.
- **sound: PRESENT.** builds/demo345/game3.js:607 — meltRecipe("melt") builds the sand voice, and :1616 meltVoice plays it. The sand skill is the verb that starts that stage.
- **touch: PRESENT.** builds/demo345/game3.js:617 — the melt and warm stages speak through M6 and M5 material bodies inside meltRecipe, played by meltVoice. That is the sand's impact grammar.
- **smell: ABSENT.** builds/demo345/world.js:2648 — the melt sheen multiplies terrain vertex colour by the heat tint. It is not a scent class on a halo, emissive, or UI accent.
- **taste: PARTIAL.** builds/demo345/game3.js:16262 — the sand "slumps, flows downhill and pools", a ground deformation. No shapeRecipe names a melt silhouette.
- **time: PRESENT.** builds/demo345/game3.js:3769 — stepMeltFlow calls meltFlowTick on the 120 ms thermal tick, and the comment says the flow is cancelled by death, transit, or a realm change. The skill and the melt share that clock.

Work still open: Smell: the melt sheen is terrain colour, not a scent class. Taste: the pool deforms the ground and is not a built silhouette.

### C-068 — THE MOSS (monster)

Tree demo127 -> demo131. On exo: yes. Shipped: no. Cells not PRESENT: 1.

- **sight: PRESENT.** builds/demo345/game3.js:9191 — a low mat and moss-slab cap. Eyes at :8305 are 0x7fae5a, matching world.js:361.
- **sound: PRESENT.** builds/demo345/game3.js:10219 — sfx.signatureVoice(m.kind, bearingDeg); :2046 routes moss to mossCreak (:1918).
- **touch: PRESENT.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind(m.kind), "A1", swingLanded). :298 maps moss to M6.
- **smell: PRESENT.** builds/demo345/game3.js:10187 — emissive lerps to scentHex from scentColorFor (:10173). world.js:361 moss is 0x7fae5a.
- **taste: PRESENT.** builds/demo345/game3.js:9199 — body.scale.set(1.15, 0.5, 1.15) and a broken cap of slabs. M6 key :1017 is "low mat of slabs".
- **time: PARTIAL.** builds/demo345/game3.js:10234 — awake motion is the shared sin(now / 260) breath. The moss slabs are not driven, and moss has no pace branch.

Work still open: Time: the moss has no motion law past the shared breath and the shared hunt.

### C-069 — ExoSand PRESENCE FIX (F-GAME-77/78)

Tree demo127 -> demo131. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/world.js:2634 — the warm tint now blends toward THERMAL_HEAT_TINT [1, 0.6, 0.26] so warmth differs in hue, not only brightness, and applyThermalTint paints it.
- **sound: ABSENT.** builds/demo345/world.js:2629 — the fix is a colour formula. It does not play a tone.
- **touch: ABSENT.** builds/demo345/world.js:2623 — thermalWarmMultiplier only changes vertex colour. No impactSound is added.
- **smell: ABSENT.** builds/demo345/world.js:2626 — the formula multiplies the ground's standing vertex colours. That is terrain, not a scent class on a halo or accent.
- **taste: ABSENT.** builds/demo345/world.js:2626 — the fix never remeshes. No silhouette is built.
- **time: ABSENT.** builds/demo345/world.js:2642 — THERMAL_HEAT_LEAN is a constant blend. The warm and cool ticks belong to XS-1, not to this colour correction.

Work still open: Sound: the hue fix is silent. Touch: it does not impact. Smell: the new hue is still terrain colour. Taste: it does not build a shape. Time: the formula has no clock of its own.

### C-070 — F-GAME-45 FIX (your account on the board)

Tree demo129 -> demo131. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:16360 — "the account section ALWAYS renders", and :16367 writes "Your account" with the issued number or the free-tier line.
- **sound: ABSENT.** builds/demo345/game3.js:16357 — renderIdentity writes HTML only. No tone is played.
- **touch: ABSENT.** builds/demo345/game3.js:16367 — the fix is the account text. It does not call impactSound.
- **smell: ABSENT.** builds/demo345/game3.js:16367 — the account lines are unclassed text. No scent accent is set.
- **taste: ABSENT.** builds/demo345/game3.js:16367 — the account is div text. No shape is built.
- **time: ABSENT.** builds/demo345/game3.js:16360 — the section renders the standing record. It does not decay or tick.

Work still open: Sound: the account block is silent. Touch: it has no impact. Smell: it has no scent class. Taste: it has no shape. Time: it is a static record.

### C-071 — F-GAME-92 (Joy hum bounded, named, hushable)

Tree demo128 -> demo134 -> demo135. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:3639 — the first note toasts "Joy is humming along with you, Fox" and tells the player Esc will hush her.
- **sound: PRESENT.** builds/demo345/game3.js:3630 — humBudgetAllowed stops the phrase when silenced or over budget, and :3614 humHush sets humSilenced so :3641 humTone stops.
- **touch: ABSENT.** builds/demo345/game3.js:3614 — humHush is an Esc latch. It does not call impactSound.
- **smell: ABSENT.** builds/demo345/game3.js:3639 — the name is a toast string. No scent class is applied.
- **taste: ABSENT.** builds/demo345/game3.js:3614 — hush and the budget are flags. No shape is built.
- **time: PRESENT.** builds/demo345/game3.js:3630 — humBudgetAllowed reads episodeNotes and sessionNotes, and :3643 the next note waits sched.spacingMs. The hum now ends.

Work still open: Touch: hush is a key latch, not an impact. Smell: the name toast has no scent class. Taste: the bounds build no shape.

### C-072 — F-GAME-95 (strike-applied animation)

Tree demo128 -> demo135. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:10262 — strikeFlinchPose offsets, tilts, and pulses the struck mesh, and world.js:1506 says the reaction is visual.
- **sound: ABSENT.** builds/demo345/world.js:1501 — "VISUAL ONLY". The flinch writes the mesh. The A1 beside it is the strike's impact, scored as touch, not a flinch voice.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — the same landed strike that sets the flinch calls sfx.impactSound(materialForKind(m.kind), "A1", swingLanded) and A3.
- **smell: ABSENT.** builds/demo345/world.js:1510 — strikeFlinchPose returns offset, tilt, and scale. No scent hex is set.
- **taste: PARTIAL.** builds/demo345/world.js:1508 — STRIKE_FLINCH_PULSE is 0.16 of scale. The body squashes and does not gain a shapeRecipe silhouette.
- **time: PRESENT.** builds/demo345/world.js:1505 — STRIKE_FLINCH_TICKS = 12, and :1512 frac = t / STRIKE_FLINCH_TICKS so the pose decays as the timer counts down.

Work still open: Sound: the flinch itself is silent. Smell: the pose sets no scent class. Taste: the pulse only scales the existing body.

### C-074 — F-GAME-93 (F1 aggro diagnostic)

Tree demo129 -> demo136. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:12281 — the overlay display is block while aggroDiagOn, and :12284 writes aggroDiagText of live distances.
- **sound: PARTIAL.** builds/demo345/game3.js:10052 — an aggro flip calls m5Seam(56, "ui", "press"), a tick on the latch, not on the F1 panel. The overlay itself is silent.
- **touch: ABSENT.** builds/demo345/game3.js:12287 — the toggle only flips aggroDiagOn. It does not call impactSound.
- **smell: ABSENT.** builds/demo345/game3.js:12284 — the overlay is text. No scent class is applied.
- **taste: ABSENT.** builds/demo345/game3.js:12272 — aggroDiagText is a string of distances. No shape is built.
- **time: ABSENT.** builds/demo345/game3.js:12233 — distance is a live read of where monsters already are. The panel has no decay or tick of its own.

Work still open: Sound: the F1 panel is silent; the press tick is the aggro latch, not the diagnostic. Touch: F1 does not impact. Smell: the overlay has no scent class. Taste: it builds no shape. Time: it only echoes other bodies' positions.

### C-075 — F-GAME-94 (HP bars)

Tree demo128 -> demo137. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:8227 — drawHpBarSprite fills one segment per hit point, and :10331 removes the sprite when the fight ends.
- **sound: ABSENT.** builds/demo345/game3.js:8227 — the bar is a canvas sprite. Drawing it plays no tone.
- **touch: ABSENT.** builds/demo345/game3.js:8227 — the bar reads hp. It does not call impactSound.
- **smell: ABSENT.** builds/demo345/game3.js:8216 — fill is #00d9ff and empty is #14406e, HUD colours, not a scent class.
- **taste: ABSENT.** builds/demo345/game3.js:8231 — the bar is a filled rectangle. It is a meter, not a shapeRecipe silhouette.
- **time: ABSENT.** builds/demo345/game3.js:10329 — the sprite is removed the frame the fight stops. It does not decay on its own clock.

Work still open: Sound: the bar is silent. Touch: the bar is not an impact. Smell: its colours are not a scent class. Taste: a segment meter is not a silhouette. Time: it disappears at once when the fight ends.

### C-076 — F-GAME-96 (monster recoil + per-hit aggression)

Tree demo130. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:10241 — while recoilTicks remains, the mesh is pushed away and scale.y is squashed. The body also takes the velocity kick.
- **sound: PARTIAL.** builds/demo345/game3.js:12843 — sfx.monsterHurt(m.kind) plays the shared hurt cry on the same hit. It is not a recoil voice; A3 at :12848 is the touch channel.
- **touch: PRESENT.** builds/demo345/game3.js:12848 — sfx.impactSound(materialForKind(m.kind), "A3", ...) with hits: the recoil streak. A3 is the recoil action.
- **smell: ABSENT.** builds/demo345/world.js:1081 — STRIKE_RECOIL_IMPULSE is a velocity kick. No scent hex is set by the recoil or the aggression gain.
- **taste: PARTIAL.** builds/demo345/game3.js:10253 — mesh.scale.y *= 0.9 while recoiling. That squash is not a shapeRecipe.
- **time: PRESENT.** builds/demo345/world.js:1565 — each landed hit shortens monsterActionInterval by a tick, and the recoil impulse is carried by later integrations. Both are clocks of this item.

Work still open: Sound: the landed hit only reuses the shared hurt cry. Smell: recoil and aggression set no scent class. Taste: the squash is not a built silhouette.

### C-077 — F-GAME-97 (threat presentation)

Tree demo132. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:10299 — an active stance leans, crouches, and steps the mesh, from monsterThreatStance. world.js:1317 keeps the whistler's terms at zero on purpose.
- **sound: PRESENT.** builds/demo345/game3.js:10297 — the first frame of a stance calls sfx.signatureVoice(m.kind, bearing), once per presentation.
- **touch: ABSENT.** builds/demo345/world.js:1301 — the stance is lean, crouch, and shift. It does not call impactSound.
- **smell: ABSENT.** builds/demo345/world.js:1306 — THREAT_LEAN_RAD and the crouch are pose numbers. No scent class is applied to the stance.
- **taste: PARTIAL.** builds/demo345/game3.js:10301 — mesh.scale.y is multiplied by the crouch. The pose deforms the body and does not build a new silhouette.
- **time: PRESENT.** builds/demo345/world.js:1382 — COMMIT_TICKS = 8 holds the aim cell, and STALK_PAUSE_TICKS = 3 plants a stalker. Those are the approach's own ticks.

Work still open: Touch: the stance does not impact. Smell: the pose has no scent class. Taste: the crouch only scales the existing body.

### C-078 — Portal Integration Slice 1 — Arrival tells the truth (F-GAME-52 integration)

Tree demo133. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:14709 — playBeat(arrivalBeatId) and a toast of arrivalLineFor, and :14687 yaw faces the ring home. world.js:137 arrivalBeatId is BEAT-cross- plus the destination.
- **sound: PARTIAL.** builds/demo345/game3.js:14658 — sfx.travelSound("portal") runs after state.realm changes, and endTransit :14204 plays travelSound("rift"). travelRecipe :769 is still bodyHz 82, pitchHz null; rift :776 is gain 0.15, lowBody 0.5, pitchHz null. No transitPitchFor.
- **touch: PARTIAL.** builds/demo345/game3.js:14203 — a crossed endTransit calls m4Touch(74) and m4Touch(119), which impact the landing. The arrival line itself is not a contact.
- **smell: ABSENT.** builds/demo345/game3.js:14696 — applyRealmSky paints the destination sky. That is fog and sky, not a scent class on a halo or accent.
- **taste: ABSENT.** builds/demo345/world.js:151 — arrivalLineFor only appends a sentence. No shape is built for the arrival.
- **time: PARTIAL.** builds/demo345/game3.js:14020 — the bore walk stores t0, the shared rift locomotion. The arrival toast at :14712 is 8000 ms, a toast timer, not this item's clock.

Work still open: Sound: arrival still plays the generic portal and rift recipes, pitchHz null, with no per-realm pitch. Touch: only the shared landing impact fires; the arrival sentence is not a contact. Smell: the new sky is fog, not a scent class. Taste: the arrival builds no silhouette. Time: the 8000 ms line is a toast timer, and the walk is the shared rift.

### C-079 — Modularization Step 1 — MUSIC-CORE extraction (music.js)

Tree demo138. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/music.js:3 — "This module is pure — no DOM, no Audio, no storage, no clock, no network". The split has no player pixels.
- **sound: ABSENT.** builds/demo345/music.js:8 — "The game glue (game3.js) owns the audio engine". Playing tracks are not this extraction's surface.
- **touch: ABSENT.** builds/demo345/music.js:3 — pure module, no impactSound/impactRecipe call in the extraction.
- **smell: ABSENT.** builds/demo345/music.js:3 — no scent class, halo, emissive, or UI accent in music.js.
- **taste: ABSENT.** builds/demo345/music.js:3 — no silhouette or shapeRecipe in the extracted core.
- **time: ABSENT.** builds/demo345/music.js:25 — MUSIC_XFADE_S = 2.5 is music-bed data, not a player surface of the split.

Work still open: BA-2 modules menu (game3.js:1330 row 60, "The pieces the world is made from") is a later surface, not this extraction. No player channel on the split itself.

### C-081 — F-GAME-98 (license-key dialog accepts a key)

Tree demo136 -> demo146 -> demo148. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/page3.html:1258 — overlay #authprompt "sign in to Nova Fox" with #auth-code "a login code — Gumroad key or gift key".
- **sound: PRESENT.** builds/demo345/game3.js:4732 — on a paid answer "sfx.uiSound(\"accept\")"; :4749 a no "sfx.uiSound(\"refuse\")". UI voice, not impact.
- **touch: PRESENT.** builds/demo345/game3.js:4733 — "m4Touch(61, {})" on the paid answer. Row 61 is A7 fixed M4 (game3.js:396), played via impactSound.
- **smell: ABSENT.** builds/demo345/page3.html:1258 — the card is plain HUD text. No scent-class hex on the dialog.
- **taste: ABSENT.** builds/demo345/page3.html:1263 — a text input, not a shapeRecipe silhouette.
- **time: ABSENT.** builds/demo345/game3.js:4726 — AbortSignal.timeout(6000) is a fetch abort, not a player duration of the key.

Work still open: No scent color or shape on the card. The 6s abort is not a player-facing duration.

### C-082 — F-GAME-105 (dance emote, greeter/greetee)

Tree demo144 -> demo153. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:17936 — remote fox "if (s.a === \"dance\")" hops "Math.abs(Math.sin(dph * Math.PI * 2)) * 0.35" and sways.
- **sound: PRESENT.** builds/demo345/game3.js:17814 — tryDance "playBeat(\"BEAT-dance\")". Close: :840 "m5Seam(63, \"giver\", [\"joi\", \"complete\"])" when danceUntil lapses.
- **touch: ABSENT.** builds/demo345/game3.js:424 — row 63 seam null: "no per-step event". No impactSound on the dance.
- **smell: ABSENT.** builds/demo345/game3.js:17936 — hop/sway writes position and yaw only. No scent hex.
- **taste: ABSENT.** builds/demo345/game3.js:17939 — a pose offset, not a shapeRecipe silhouette.
- **time: PRESENT.** builds/demo345/game3.js:17809 — "const DANCE_MS = 2400"; tryDance sets danceUntil = now + DANCE_MS. Walking off zeros it (:11446).

Work still open: No impact, scent, or shape. Local first person does not show the hop; other foxes do.

### C-083 — ExoSand micro-opt + procedural grains

Tree demo149 -> demo154. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:3948 — "the procedural grain mix (world.js sandGrainMix) is folded into the standing shade of every sand top face, once".
- **sound: ABSENT.** builds/demo345/game3.js:3817 — playGrainVoice only calls kit.impactSound. That is the impact grammar, not a sound channel.
- **touch: PRESENT.** builds/demo345/game3.js:3820 — grain shift plays impactSound SANDSTONE A9; a gust plays A10. stepGrains :3844 calls playGrainVoice while the fox stands on sand.
- **smell: ABSENT.** builds/demo345/game3.js:3793 — S-EARTH weights color the sand-face lift. That is terrain color, not a halo/emissive/UI accent.
- **taste: ABSENT.** builds/demo345/game3.js:3962 — grain mix changes vertex color, not a built silhouette.
- **time: PRESENT.** builds/demo345/game3.js:3829 — stepGrains returns unless "now - xsGrainAt < 120" has elapsed. Drift is that 120ms tick.

Work still open: The micro-opt (game3.js:3941, skip unchanged faces) has no player surface. Grades are the grain half. Face tint is terrain, so not smell.

### C-084 — Atmosphere stack (lighting / water / wind, F-GAME-110/111/112)

Tree demo150/151/152 -> demo154. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/game3.js:20516 — stepAtmosphere moves motePts on windFor and, if fogDrift > 0, breathes scene.fog.near/far (:20546).
- **sound: PRESENT.** builds/demo345/game3.js:20553 — "sfx.windGain.gain.setTargetAtTime(0.02 + 0.06 * w.strength". Wind loudness follows windFor, not impact.
- **touch: PRESENT.** builds/demo345/game3.js:11617 — river entry "m4Touch(66, {})" A5 fixed M9 (row 66, :386). impactSound on meeting the water.
- **smell: ABSENT.** builds/demo345/game3.js:20546 — fog near/far breathe. Fog and sky are not smell.
- **taste: ABSENT.** builds/demo345/game3.js:20525 — motes are points, not a shapeRecipe silhouette.
- **time: PRESENT.** builds/demo345/game3.js:20519 — windFor(state.realm, Math.floor(now / 50)); fog breath "Math.sin(now / 9000)" (:20547).

Work still open: No scent class on halo/UI and no silhouette. Fog color is not smell.

### C-085 — Historic variants menu (F-GAME-113)

Tree demo150 -> demo154. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/page3.html:1244 — splash #variants "Earlier Nova Foxes", #variant-pick, #variant-go "play this one". Host fills options from PINS (:80).
- **sound: PRESENT.** builds/demo345/game3.js:18291 — #variant-go click "sfx.uiSound(\"press\", {era})". Era darkens and lengthens the press (uiRecipe :752).
- **touch: PRESENT.** builds/demo345/game3.js:18292 — same click "m4bTouch(67, {})" rows 67/70/72, impact A4 ground (:491).
- **smell: ABSENT.** builds/demo345/page3.html:1244 — menu text only. No scent-class accent on the drop-down.
- **taste: ABSENT.** builds/demo345/page3.html:1246 — a select element, not a silhouette.
- **time: PRESENT.** builds/demo345/game3.js:752 — uiRecipe era "r.duration = r.duration * (1.5 - 0.5 * f)" so an earlier pin's press lasts longer.

Work still open: No scent or shape on the menu.

### C-086 — Telemetry client emitter (F-GAME-115..118)

Tree demo153 -> demo156. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/telemetry.js:11 — "It never writes game state". surfaceRecipe (game3.js:1395) has no telemetry kind.
- **sound: ABSENT.** builds/demo345/game3.js:502 — row 68 seam null: "no touch event" and no player sound. emit() only.
- **touch: ABSENT.** builds/demo345/game3.js:502 — "a contact sound per packet would be a nuisance". No impactSound.
- **smell: ABSENT.** builds/demo345/telemetry.js:22 — event schema only. No scent hex.
- **taste: ABSENT.** builds/demo345/telemetry.js:9 — pure core, no shape.
- **time: ABSENT.** builds/demo345/telemetry.js:16 — TELEMETRY_POS_MS = 5000 is an internal sample, not a player duration.

Work still open: No Q6/BA surface displays the stream. surfaceRecipe kinds are visualbar, deathrecord, report, chemtrace, hardcoreviewer, plus BA rows. This item stays internal.

### C-087 — F-GAME-119 mobile presentation slice

Tree demo155 -> demo156. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/page3.html:1081 — "@media (max-width: 680px), (pointer: coarse)" restacks #topleft/#touchbtns and parks the phone layout.
- **sound: ABSENT.** builds/demo345/page3.html:1081 — CSS only. No uiSound on the layout.
- **touch: ABSENT.** builds/demo345/game3.js:503 — row 75 seam null: "page3.html CSS layout" with no impact site.
- **smell: ABSENT.** builds/demo345/page3.html:1081 — layout rules, no scent accent.
- **taste: ABSENT.** builds/demo345/page3.html:1081 — no silhouette.
- **time: ABSENT.** builds/demo345/page3.html:1081 — a static media query, no duration.

Work still open: Layout only. No sound, impact, scent, shape, or clock.

### C-088 — Historic-variants registry regeneration (pin 1659)

Tree demo157 -> demo158. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/page3.html:20 — PINS includes {"ee":"1659","name":"Every Realm Its Sun"} and the drop-down prints "EE " + ee (:83).
- **sound: PRESENT.** builds/demo345/game3.js:18291 — the go press sounds uiSound press with era = the picked ee, including 1659.
- **touch: PRESENT.** builds/demo345/game3.js:18292 — m4bTouch(67) whose rows are [67, 70, 72] (:491), so the pin's press is an impact.
- **smell: ABSENT.** builds/demo345/page3.html:20 — the pin is a name string. No scent hex.
- **taste: ABSENT.** builds/demo345/page3.html:20 — no shape for the pin.
- **time: PRESENT.** builds/demo345/game3.js:757 — era shade multiplies the press duration; 1659 is an earlier era than today.

Work still open: The pin is visible only inside the variants menu. No scent or shape of its own.

### C-089 — The Captain (guardian redesign, F-GAME-90 slice 2)

Tree demo159 -> demo160. On exo: yes. Shipped: no. Cells not PRESENT: 0.

- **sight: PRESENT.** builds/demo345/game3.js:8319 — guardian "g.clear()" then bulk, belly, peg leg, cap. Intro card :9323 "THE CAPTAIN".
- **sound: PRESENT.** builds/demo345/game3.js:2040 — signatureVoice guardian calls captainHeldNote (:1761), a held sine. Roar is captainRoar (:1774).
- **touch: PRESENT.** builds/demo345/game3.js:13098 — landed strike "sfx.impactSound(materialForKind(best.kind), \"A1\"". guardian is not in IMPACT_KIND_MATERIAL (:296) so M1.
- **smell: PRESENT.** builds/demo345/world.js:362 — SCENT_COLORS guardian 0xd07000. Halo :10187 lerps emissive to scentColorFor. g.clear() discards the 0xff9500 eye ternary (:8304); captain eyes are white/pupil (:8431).
- **taste: PRESENT.** builds/demo345/game3.js:8334 — torso, belly sphere, peg with rings. M6 key :1003 "bulk, belly, peg leg, fills a door".
- **time: PRESENT.** builds/demo345/world.js:6343 — CAPTAIN_NOTE_HOLD_MS = 2600, the held note's decay (game3.js:1761).

Work still open: Shared eye ternary still says 0xff9500, but the captain branch clears it. Halo uses 0xd07000. Touch is M1 flesh, the fallthrough.

### C-090 — Variants trim (F-GAME-113, registry to two anchors)

Tree demo161 -> demo162. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/page3.html:20 — PINS has exactly two entries, ee 1659 and ee 1405. The select lists only those (:80).
- **sound: PRESENT.** builds/demo345/game3.js:18291 — uiSound press, era from the picked anchor.
- **touch: PRESENT.** builds/demo345/game3.js:18292 — m4bTouch(67) includes row 72 (:491 "rows: [67, 70, 72]").
- **smell: ABSENT.** builds/demo345/page3.html:20 — two names, no scent accent.
- **taste: ABSENT.** builds/demo345/page3.html:20 — no silhouette of the trim.
- **time: PRESENT.** builds/demo345/game3.js:757 — the picked anchor's era lengthens the press.

Work still open: No scent or shape. The trim is the two-pin list itself.

### C-091 — The Honeybear (glimmer redesign, F-GAME-90 slice 3)

Tree demo163 -> demo164. On exo: yes. Shipped: no. Cells not PRESENT: 0.

- **sight: PRESENT.** builds/demo345/game3.js:8497 — surface "g.clear()" then round belly, seam, and a stitch eye (:8627). Card :9322 "THE HONEYBEAR".
- **sound: PRESENT.** builds/demo345/game3.js:2041 — signatureVoice calls honeybearHum (:1799). Glimpse also calls it (:10101) on a 9000ms gate.
- **touch: PRESENT.** builds/demo345/game3.js:13098 — impactSound(materialForKind). surface is absent from :296 so M1.
- **smell: PRESENT.** builds/demo345/world.js:363 — surface 0xff5fa0, class S-SWEET (:420). Halo :10187 uses scentColorFor. Branch eyes are dark 0x120c04 (:8589), not the 0xff7a00 fallthrough (g.clear).
- **taste: PRESENT.** builds/demo345/game3.js:8544 — belly sphere and small ears. M6 key :1004 "round belly, small ears".
- **time: PRESENT.** builds/demo345/world.js:6444 — HONEYBEAR_BREATH_MS = 3600; syncHoneybear :9828 swells the belly. Hum notes are 340ms (:6455).

Work still open: Head materials are outside the halo mat list (:8587). Body halo still takes 0xff5fa0. Touch is M1.

### C-092 — F-GAME-120 (standing rift crosses from its own cell's ground)

Tree demo165 -> demo166. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:13770 — standFeetY returns "sub.groundHeightAt" so the ring's feetY is the edited cell, not generation's heightAt.
- **sound: PARTIAL.** builds/demo345/game3.js:14204 — landing "sfx.travelSound(\"rift\")". travelRecipe rift (:771) has pitchHz null. No transitPitchFor in game3.js. Shared verb.
- **touch: PRESENT.** builds/demo345/game3.js:14203 — "m4Touch(74)" A5 surface material on the far-cell landing (:381).
- **smell: ABSENT.** builds/demo345/game3.js:13770 — the fix sets feetY. It does not paint a scent class.
- **taste: ABSENT.** builds/demo345/game3.js:13770 — ground height, not a new silhouette.
- **time: ABSENT.** builds/demo345/game3.js:13770 — a placement correction. Ring pulse (:14218) is the shared shimmer, not this item.

Work still open: Own sight is the ring sitting on the edited cell. Audio is the shared rift travel recipe.

### C-093 — F-GAME-119 landscape + the grid (playable at any reasonable resolution)

Tree demo167 -> demo168. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/page3.html:1075 — the grid condition is "a narrow window OR a coarse pointer". :1178 short-height query flattens the touch grid to 5-wide.
- **sound: ABSENT.** builds/demo345/page3.html:1178 — CSS only.
- **touch: ABSENT.** builds/demo345/game3.js:503 — row 75 seam null, no impact on the grid.
- **smell: ABSENT.** builds/demo345/page3.html:1178 — no scent accent.
- **taste: ABSENT.** builds/demo345/page3.html:1178 — no silhouette.
- **time: ABSENT.** builds/demo345/page3.html:1178 — static layout.

Work still open: Sight of the grid only.

### C-094 — The Long-Ears (Pillar redesign, F-GAME-90 slice 4)

Tree demo169 -> demo170. On exo: yes. Shipped: no. Cells not PRESENT: 1.

- **sight: PRESENT.** builds/demo345/game3.js:9006 — pillar column and capital, then :9032 the face and two ear columns. Card :9334 "THE LONG-EARS".
- **sound: PRESENT.** builds/demo345/game3.js:2042 — signatureVoice calls longearsTick (:1817), two tones at LONGEARS_TICK_HZ, audible inside 6 cells (world.js:6544).
- **touch: PRESENT.** builds/demo345/game3.js:13098 — impactSound(materialForKind). pillar is M3 (:297).
- **smell: PARTIAL.** builds/demo345/world.js:361 — pillar scent 0xc7b06f, halo :10187. Shared eye ternary still 0xf0c860 (:8305) and the branch does not clear it. Face eyes are black (:9065).
- **taste: PRESENT.** builds/demo345/game3.js:9016 — tall body scale 0.8,1.45,0.8 plus ear columns. M6 key :1015 "tall, narrow, capital slab".
- **time: PRESENT.** builds/demo345/world.js:6548 — LONGEARS_TICK_CYCLE_MS = 3600, two ticks never three (:6545). syncLongEars drives the ears.

Work still open: Smell is partial: halo is 0xc7b06f but the uncleared shared eyes stay 0xf0c860.

### C-095 — F-GAME-114 (the guardian never enters the wall)

Tree demo171 -> demo172. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/world.js:4547 — a refused sweep "npy = oldPy" or holds position, so the visible guardian stays off Hall solids.
- **sound: ABSENT.** builds/demo345/game3.js:418 — row 77 seam null: "no wall-stop event". No sound on the hold.
- **touch: ABSENT.** builds/demo345/game3.js:418 — "the guardian gate has no contact handler". No impactSound.
- **smell: ABSENT.** builds/demo345/world.js:4656 — a clearance test, no scent paint.
- **taste: ABSENT.** builds/demo345/world.js:1056 — GUARDIAN_BODY_HALF_BLOCKS = 0.8 is a collision box, not a new silhouette.
- **time: PRESENT.** builds/demo345/world.js:4541 — the step is sampled every 0.2 cell along the displacement, and a blocked move zeroes velocity.

Work still open: The player sees him stop at the wall. No contact sound and no scent.

### C-096 — The Prince (Mesa redesign, F-GAME-90 slice 5)

Tree demo173 -> demo174. On exo: yes. Shipped: no. Cells not PRESENT: 0.

- **sight: PRESENT.** builds/demo345/game3.js:9107 — low wide mesa, then :9125 stag head, antlers, ears, doubled shine, off-sun shadow. Card :9335 "THE PRINCE".
- **sound: PRESENT.** builds/demo345/game3.js:2043 — signatureVoice calls princeBranchSnap (:1822), panned ~40 degrees off. syncPrince fires it once on engage (:9950).
- **touch: PRESENT.** builds/demo345/game3.js:13098 — impactSound(materialForKind). mesa is M3 (:297).
- **smell: PRESENT.** builds/demo345/world.js:361 — mesa 0xd9a441, class S-STONE (:415). Eye ternary :8305 is the same 0xd9a441. Halo :10187 uses scentColorFor.
- **taste: PRESENT.** builds/demo345/game3.js:9116 — body scale 1.5, 0.6, 1.3 and antler points. M6 key :1016 "low, wide, flat-topped cap".
- **time: PRESENT.** builds/demo345/world.js:6579 — PRINCE_HEAD_TURN_DEG_PER_S = 12. syncPrince :9928 steps the head every frame.

Work still open: Ear-flick is C-097, not this body. Eyes match the scent hex.

### C-097 — Prince ear-flick trigger wiring

Tree demo175 -> demo176. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:9937 — while flick, "u.princeEars.left.rotation.x = f" with f = 0.55. Ears are on the mesa head, not a new body.
- **sound: PRESENT.** builds/demo345/game3.js:9941 — when the flick begins, "sfx.signatureVoice(\"mesa\", bearing)" which is princeBranchSnap.
- **touch: PARTIAL.** builds/demo345/game3.js:9935 — m4Touch(79, {kind: \"prince\"}). Row 79 uses materialForKind. \"prince\" is not in IMPACT_KIND_MATERIAL (:296) so the impact is M1, not mesa M3.
- **smell: ABSENT.** builds/demo345/game3.js:9937 — rotation only. No new scent color.
- **taste: ABSENT.** builds/demo345/game3.js:9937 — the ears already belong to the prince mesh. No new silhouette.
- **time: PRESENT.** builds/demo345/world.js:6663 — PRINCE_EAR_FLICK_DELAY_MS = 500. The pose lasts "now - princeEarFlickAt < 220" (game3.js:9936).

Work still open: Touch fires, but the kind string is \"prince\" so the material falls through to M1 flesh instead of the mesa's M3 stone.

### C-098 — The Bouncer (new kind bouncer, F-GAME-90 section 4)

Tree demo177 -> demo178. On exo: yes. Shipped: no. Cells not PRESENT: 0.

- **sight: PRESENT.** builds/demo345/game3.js:9210 — long body, individual stripes, spring coils, articulated tail. Card :9337 "THE BOUNCER".
- **sound: PRESENT.** builds/demo345/game3.js:1856 — bouncerSpring "this.tone(BOUNCER_SPRING_HZ)". signatureVoice has no bouncer branch (:2040). syncBouncer :9989 fires the spring.
- **touch: PRESENT.** builds/demo345/game3.js:13098 — impactSound(materialForKind). bouncer is M4 (:297).
- **smell: PRESENT.** builds/demo345/world.js:361 — bouncer 0xffa726, class S-METAL (:414). Eye ternary :8305 is 0xffa726. Stripes use secondary 0xd9822b (:375, mesh :9223). Halo :10176 swells with the arc.
- **taste: PRESENT.** builds/demo345/game3.js:9231 — spring toruses and a five-segment tail. M6 key :1018 "long, striped, spring hindquarters".
- **time: PRESENT.** builds/demo345/world.js:6703 — BOUNCER_APEX_HANG_MS = 350, 47 frames (:6704), spring lead 180ms (:6709). syncBouncer adds the arc to mesh.position.y.

Work still open: Chirp frequency retune is C-101. This grade is the body.

### C-099 — The Small One (new kind smallone, F-GAME-90 section 4)

Tree demo179 -> demo180. On exo: yes. Shipped: no. Cells not PRESENT: 1.

- **sight: PRESENT.** builds/demo345/game3.js:9275 — g.scale SMALLONE_BODY_SCALE, large ears, no g.clear(). Card :9338 "THE SMALL ONE".
- **sound: PRESENT.** builds/demo345/game3.js:2044 — signatureVoice calls smallOneVoice (:1896). syncSmallOne :10037 plays it once per flinch.
- **touch: PRESENT.** builds/demo345/game3.js:13098 — impactSound(materialForKind). smallone is absent from :296 so M1.
- **smell: PARTIAL.** builds/demo345/world.js:363 — smallone 0xb8a0ff, class S-GLIMMER (:419), and the halo uses it (:10187). The eye ternary falls through to 0xff7a00 (:8305). The smallone branch never overrides eyeMat.
- **taste: PRESENT.** builds/demo345/game3.js:9286 — group scale 0.6 and ears at SMALLONE_EAR_SCALE. M6 key :1019 "smallest body, ×0.6".
- **time: PRESENT.** builds/demo345/world.js:6784 — SMALLONE_FLINCH_LEAD_MS = 120. syncSmallOne poses the crouch across that window (:10032).

Work still open: Smell is partial: halo is 0xb8a0ff, shared eyes stay 0xff7a00. Dodge is C-111.

### C-100 — Snapshot/persistence engine (proposals 1+3)

Tree demo181 -> demo182. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/game3.js:4242 — snapshotIndex is localStorage. surfaceRecipe (:1395) has no snapshot kind to display it.
- **sound: ABSENT.** builds/demo345/game3.js:4254 — m5Seam(82, \"ui\", \"save\") is not a Q6/BA display of the record. No snapshot surface.
- **touch: ABSENT.** builds/demo345/game3.js:4252 — m4Touch(82) fires on the write, but nothing in surfaceRecipe shows the snapshot.
- **smell: ABSENT.** builds/demo345/game3.js:4235 — index and scroll lines. No scent hex.
- **taste: ABSENT.** builds/demo345/game3.js:4235 — no silhouette.
- **time: ABSENT.** builds/demo345/game3.js:4241 — oldest-first queue to a scroll. Not a player duration.

Work still open: Internal. ui save and the glass impact at recordSnapshot are not a player surface. Q6 shows deathrecord/report/visualbar, not this engine.

### C-101 — F-GAME-121 (Bouncer chirp frequency retune 2400->560 Hz)

Tree demo183 -> demo184. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: ABSENT.** builds/demo345/world.js:6710 — the retune is BOUNCER_SPRING_HZ = 560, a tone. The coil flick is tellRecipe chirp (game3.js:1150), a later tell, not the frequency.
- **sound: PRESENT.** builds/demo345/game3.js:1856 — bouncerSpring "this.tone(BOUNCER_SPRING_HZ, {type: \"triangle\"...". world.js:6710 sets that constant to 560.
- **touch: ABSENT.** builds/demo345/game3.js:9990 — m4Touch(83) is a later impact on the same spring, not the frequency change.
- **smell: ABSENT.** builds/demo345/world.js:6710 — a hertz constant. No color.
- **taste: ABSENT.** builds/demo345/world.js:6710 — no silhouette change.
- **time: ABSENT.** builds/demo345/world.js:6709 — the 180ms lead belongs to the bouncer body, not this retune.

Work still open: Graded as the chirp frequency only. The bouncer body is C-098.

### C-102 — F-GAME-122 (Bouncer attackability, strikeTarget follows visible body)

Tree demo185 -> demo186. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:12949 — for bouncer only, the ray tests body centre "p.y + 0.82 + bouncerMeshYOffsetAt" and the head point 0.23 above it.
- **sound: ABSENT.** builds/demo345/game3.js:12939 — the change is the targeting read. It adds no voice.
- **touch: PRESENT.** builds/demo345/game3.js:13063 — tryStrike uses strikeTarget, and a landed hit calls impactSound(materialForKind) (:13098), M4 for bouncer.
- **smell: ABSENT.** builds/demo345/game3.js:12949 — positions only. No scent.
- **taste: ABSENT.** builds/demo345/game3.js:12949 — no new silhouette.
- **time: ABSENT.** builds/demo345/game3.js:12950 — it reads the arc at performance.now(). It adds no duration of its own.

Work still open: Sight is the aim sticking to the visible body. No new voice, scent, or shape.

### C-103 — F-GAME-123 (mouse auto-capture, capture moving / release stopped)

Tree demo187 -> demo189. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/game3.js:18590 — while moving and unlocked, autoCaptureStep calls lockPointer. Stopping 750ms calls exitPointerLock (:18602). The look is captured.
- **sound: PRESENT.** builds/demo345/game3.js:18616 — on the lock edge "m5Seam(85, \"ui\", \"press\")". A UI press, not impact.
- **touch: PRESENT.** builds/demo345/game3.js:18509 — cause \"auto\" calls m4Touch(85). Row 85 is A4 wood (:402).
- **smell: ABSENT.** builds/demo345/game3.js:18440 — no scent on the capture.
- **taste: ABSENT.** builds/demo345/game3.js:18440 — no silhouette.
- **time: PRESENT.** builds/demo345/game3.js:18445 — RELEASE 750, COOLDOWN 1300, RETRY 500. autoCaptureStep waits on all three (:18592).

Work still open: No scent or shape. The 1300ms cooldown and 500ms retry are this tree's numbers.

### C-104 — F-GAME-124 (Nova Heart fully heals)

Tree demo190 -> demo191. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:20314 — reaching the stone sets "state.hp = state.maxHp" then syncHud (:20325), which writes #hpnum.
- **sound: PRESENT.** builds/demo345/game3.js:20319 — the same reach plays "sfx.chime()" and "sfx.melody([1, 4, 9, 11, 9])" plus BEAT-quest.
- **touch: ABSENT.** builds/demo345/game3.js:20314 — the heal assigns hp. No impactSound on that line.
- **smell: ABSENT.** builds/demo345/game3.js:20314 — no scent hex on the heal.
- **taste: ABSENT.** builds/demo345/game3.js:981 — shapeRecipe heart-piece is "wiring deferred". The heal does not change a silhouette.
- **time: ABSENT.** builds/demo345/game3.js:20322 — toast 9000 is a toast timer. The hp write is instant.

Work still open: HP fills and the quest chime plays. No impact, scent, shape, or heal duration.

### C-105 — F-GAME-125 (portals in 168 empty, frames render destination)

Tree demo192 -> demo197. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:14528 — each workshop pane gets a WebGLRenderTarget(160, 220) mapped on a plane (:14543). renderViewportPane :14461 renders the destination scene into it.
- **sound: PARTIAL.** builds/demo345/game3.js:763 — travelRecipe(\"portal\") is one contour, pitchHz null, no transitPitchFor. A keyed cross reuses it (:14658). sfx.portal() (:2126) is the same shared chord.
- **touch: ABSENT.** builds/demo345/game3.js:447 — row 87's frame had no contact. useViewport's m4bTouch(121) is Graphics #6, a later row.
- **smell: PRESENT.** builds/demo345/game3.js:14329 — viewportFrameColor tints the frame with scentSurfaceClass(\"frame\"), S-GLIMMER (:436), at the accent cap.
- **taste: ABSENT.** builds/demo345/game3.js:14518 — frame bars are chrome. No shapeRecipe for the pane.
- **time: ABSENT.** builds/demo345/game3.js:14342 — the per-frame pane rotation is marked EE 2367, a later graphics row, not this item's own clock.

Work still open: Pixels are in the frame. Audio is the shared portal/rift recipe with no per-destination pitch.

### C-106 — Lost-features port (F-GAME-84 giver seats S2-S10 + S-Joi, F-GAME-67..72)

Tree demo195 (PR #3) -> demo197. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PARTIAL.** builds/demo345/game3.js:5459 — syncGiverMeshes builds a mesh per QUEST_GIVERS entry, but :5460 Joi "places nothing". Penny font is page3.html:114. Talk-pulse scales Joy (:11126). Sword damage 2 is world.js:1857, a number.
- **sound: PRESENT.** builds/demo345/game3.js:5666 — "sfx.giverVoice(giver.id, \"offer\")" at approach. Q3_GIVER_ORDER (:695) lists seren through joi.
- **touch: ABSENT.** builds/demo345/game3.js:395 — row 47 is Seren (an earlier slice), not this port. No impact on the ported seats.
- **smell: ABSENT.** builds/demo345/game3.js:5337 — giver color is palette accent lerped to accent2, a realm palette, not a scent-class halo.
- **taste: PARTIAL.** builds/demo345/game3.js:5349 — buildCollectMesh applies shapeRecipe(\"collect\") proportions and one appendage. Joi has no mesh, so she has no silhouette.
- **time: ABSENT.** builds/demo345/game3.js:11115 — joyTalkPulse follows the narration clock. That is Joy's voice timing, not this port's own duration.

Work still open: Batch is incomplete on screen: seated givers render and speak; Joi has no body. Realm-accent color is not smell.

### C-107 — Auto-attack preference (EE 1857 item, default ON, persisted; gates mouse-hold repeat)

Tree demo198 -> demo200. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/page3.html:1736 — #menu-autoattack "Auto-attack" and #menu-autoattack-state. game3.js:17603 writes on/off. Default true (:4451).
- **sound: PRESENT.** builds/demo345/game3.js:18354 — the click "m5Seam(92, \"ui\", \"press\")" after the setting flips.
- **touch: ABSENT.** builds/demo345/game3.js:18787 — the hold arms only if canvasClickAction() is false, but that function always returns true (:18747) and never calls tryStrike. The toggle itself does not call impactSound.
- **smell: ABSENT.** builds/demo345/page3.html:1736 — a menu row, no scent accent.
- **taste: ABSENT.** builds/demo345/page3.html:1736 — no silhouette.
- **time: PARTIAL.** builds/demo345/game3.js:18428 — MOUSE_HOLD_REPEAT_MS = 250 is written, but the interval at :18788 never starts because the arming condition is dead.

Work still open: The control and its press tick work. The hold never reaches tryStrike, so there is no impact, and the 250ms cadence does not run.

### C-108 — True proximity auto-attack (EE 1955 item, no input needed)

Tree demo201 -> demo205. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/game3.js:13043 — stepProximityAuto calls tryStrike({target}), and tryStrike calls showSwing (:13054) which sets swingT so the arc draws.
- **sound: PRESENT.** builds/demo345/game3.js:13055 — the swing "sfx.noise({peak: 0.08, decay: 0.08, freq: 2000})" before impact. A landed hit also calls monsterHurt (:13094).
- **touch: PRESENT.** builds/demo345/game3.js:13098 — on a landed hit "sfx.impactSound(materialForKind(best.kind), \"A1\"" and A3. m4StrikeContact marks row 92 when m4AutoSwing (:13100).
- **smell: ABSENT.** builds/demo345/game3.js:13006 — no scent on the tick.
- **taste: ABSENT.** builds/demo345/game3.js:13006 — no silhouette.
- **time: PRESENT.** builds/demo345/game3.js:18429 — PROX_AUTO_MS = 500. stepProximityAuto returns while "now - lastProxAt < PROX_AUTO_MS" (:13009).

Work still open: No scent or shape. Cadence in this tree is 500ms, not 1300.

### C-109 — Portal live-view (EE 1915 item, each portal frame shows its destination)

Tree demo206 -> demo208. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:13731 — renderPortalView renders the far scene into portalRT, and the rift disc maps that texture (:13834). Workshop panes re-render live critters (:14450).
- **sound: PARTIAL.** builds/demo345/game3.js:13895 — opening plays sfx.portal() and travelSound(\"rift\", {preview:true}). Both are shared. travelRecipe portal (:763) has no pitchHz. No transitPitchFor.
- **touch: ABSENT.** builds/demo345/game3.js:14568 — useViewport's m4bTouch(121) is Graphics #6, not this live-view.
- **smell: PRESENT.** builds/demo345/game3.js:14329 — the pane frame wears scentSurfaceClass(\"frame\") S-GLIMMER. The rift ring uses scentSurfaceClass(\"rift\") (:13821).
- **taste: ABSENT.** builds/demo345/game3.js:13731 — a render target, not a new silhouette.
- **time: PRESENT.** builds/demo345/game3.js:13708 — rift redraw cadence is 0 / 120 / 500 ms by distance. stepViewportPanes (:14467) re-renders one pane per frame.

Work still open: Frames show destination pixels and refresh. Audio is still the shared portal chord, with no per-destination pitch.

### C-110 — Death-band mechanism fix (F-GAME-44 sibling, rear-hemisphere gate + landing re-check)

Tree demo209 -> demo210. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PARTIAL.** builds/demo345/game3.js:12051 — a refused lunge only pops "it lunges — wide". There is no band graphic. The rear-hemisphere test is :12042.
- **sound: ABSENT.** builds/demo345/game3.js:12049 — the spit noise is inside "if (fightLands)". A refused event does not sound. Row 95 seam is null (:437).
- **touch: ABSENT.** builds/demo345/game3.js:437 — "no death-band crossing event". No impactSound on the gate.
- **smell: ABSENT.** builds/demo345/game3.js:12032 — a boolean gate. No scent.
- **taste: ABSENT.** builds/demo345/game3.js:12032 — no silhouette.
- **time: PRESENT.** builds/demo345/world.js:1494 — DEATH_BAND_TICKS = 6. :4038 counts it down with deathBandStep on the fight clock beside recoil.

Work still open: The player mostly notices a miss. The six-tick hold is real and not drawn.

### C-111 — Small One dodge mechanic, The Scatter (F-GAME-126)

Tree demo211 -> demo212. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PARTIAL.** builds/demo345/game3.js:13083 — a dodge shows SMALLONE_DODGE_POPUP "he scatters — the blow finds air" (:12787). No separate scatter mesh; the crouch is the small one's flinch.
- **sound: PRESENT.** builds/demo345/game3.js:13082 — "m5Seam(96, \"ui\", \"dodge\")". Q3_UI dodge is a 0.18s brush (:734), not impact.
- **touch: PRESENT.** builds/demo345/game3.js:13084 — "m4Touch(96, {kind: best.kind})" A5 through materialForKind. smallone falls through to M1.
- **smell: ABSENT.** builds/demo345/game3.js:12807 — the outcome is a roll. No new scent.
- **taste: ABSENT.** builds/demo345/world.js:6804 — smallOneDodgeOutcome returns dodge/extra/normal. No silhouette change.
- **time: PRESENT.** builds/demo345/game3.js:12805 — a swing inside the previous flinch window (SMALLONE_FLINCH_LEAD_MS 120) skips the roll. The window is the scatter's clock.

Work still open: The dodge is a popup, a brush sound, and an M1 impact. No new body, scent, or shape.

### C-112 — F-GAME-127 (enemy locomotion, enemies walk or run, never teleport)

Tree demo213 -> demo217. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:10228 — syncMonsterMeshes sets the mesh from interpMonsterPos instead of chasing the raw cell. A snap over 2 cells is not interpolated (world.js:1281).
- **sound: ABSENT.** builds/demo345/game3.js:441 — row 97 seam null: "no step-contact event". No footstep for the walk.
- **touch: ABSENT.** builds/demo345/game3.js:441 — no impactSound on a step.
- **smell: ABSENT.** builds/demo345/world.js:1277 — position interpolation only.
- **taste: ABSENT.** builds/demo345/world.js:1277 — no silhouette change.
- **time: PRESENT.** builds/demo345/world.js:1207 — MONSTER_TICK_MS = 650. monsterRenderAlpha (game3.js:20561) is (now - lastTickAt) / that period. The interval is the same constant (:20583).

Work still open: The walk is visible and timed at 650ms. No step sound or impact.

### C-113 — F-GAME-128 (galaxies move slowly)

Tree demo218 -> demo219. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:20360 — skyGalaxies.rotation.y = galaxyDriftAngle(now / 1000), and the glow discs follow.
- **sound: ABSENT.** builds/demo345/game3.js:442 — row 98 seam null: "no touch seam". No galaxy sound.
- **touch: ABSENT.** builds/demo345/game3.js:442 — no impact.
- **smell: ABSENT.** builds/demo345/game3.js:20360 — a sky rotation. Sky color is not smell.
- **taste: ABSENT.** builds/demo345/game3.js:20360 — no silhouette.
- **time: PRESENT.** builds/demo345/world.js:8401 — GALAXY_DRIFT_RAD_PER_SEC = Math.PI * 2 / 3600, one full turn in 3600s.

Work still open: Slow sky motion only. Not a scent.

### C-114 — F-GAME-129 (too much text)

Tree demo220 -> demo222. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:16008 — #invline "names only what is carried". :16052 the standing quest sentence no longer stands on the play surface.
- **sound: ABSENT.** builds/demo345/game3.js:426 — row 99 seam null: "no scroll/tap event on a text surface".
- **touch: ABSENT.** builds/demo345/game3.js:426 — no impact on the cut.
- **smell: ABSENT.** builds/demo345/game3.js:16008 — text removal, no scent.
- **taste: ABSENT.** builds/demo345/game3.js:16008 — no silhouette.
- **time: ABSENT.** builds/demo345/game3.js:16008 — a standing cut, not a duration.

Work still open: Less text on the play HUD. No other channel.

### C-115 — F-GAME-130 (mobile panels hide behind menu buttons)

Tree demo223 -> demo224. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/page3.html:1149 — on a phone "#topleft, #topright, #guide, #instrument { display: none }" and #bottomright keeps only #btn-menu.
- **sound: PRESENT.** builds/demo345/game3.js:18268 — the more-menu fold "sfx.uiSound(open ? \"open\" : \"close\")".
- **touch: PRESENT.** builds/demo345/game3.js:18269 — "m4Touch(100, {})" A4 wood on that fold (:398).
- **smell: ABSENT.** builds/demo345/page3.html:1149 — display rules, no scent accent.
- **taste: ABSENT.** builds/demo345/page3.html:1149 — no silhouette.
- **time: ABSENT.** builds/demo345/page3.html:1149 — panels are hidden or shown. No duration.

Work still open: The hide is visual. The fold has a UI sound and a wood impact. No scent, shape, or clock.

### C-116 — EXE+1 R2 Graphics #1 - realm palettes & colour identity (F-GAME-7/F-GAME-65)

Tree demo225 -> demo228. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:7340 — applyRealmPalette sets scene.background, fog, hemi, sun, and chunk tint from viewPalette/viewLight.
- **sound: ABSENT.** builds/demo345/game3.js:413 — row 101 seam null. The palette apply plays no sound.
- **touch: ABSENT.** builds/demo345/game3.js:413 — "no first landing after a realm-entry palette change" event.
- **smell: ABSENT.** builds/demo345/game3.js:7344 — fog, sky, and terrain tint. Those are not smell.
- **taste: ABSENT.** builds/demo345/game3.js:7340 — colors, not a silhouette.
- **time: ABSENT.** builds/demo345/game3.js:7340 — applied once per realm entry. No palette duration.

Work still open: Realm colors are sight. Fog, sky, and terrain tint are not smell.

### C-117 — EXE+1 R2 Graphics #2 - atmosphere stack (F-GAME-110/111/112)

Tree demo229 -> demo232. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/game3.js:20520 — stepAtmosphere reads weatherFor and sets mote size, opacity, fall, and kind (cinder lift, leaf flutter).
- **sound: PRESENT.** builds/demo345/game3.js:1511 — "stepAtmosphere prices this gain from windFor every frame, so a gust is audible". :20553 writes windGain.
- **touch: PRESENT.** builds/demo345/game3.js:11617 — river entry also "m4Touch(102, {})", row 102 A5 fixed M9 (:387).
- **smell: ABSENT.** builds/demo345/game3.js:20546 — fog drift changes near/far only. "Colour never moves" (:20545).
- **taste: ABSENT.** builds/demo345/game3.js:20520 — motes, not a silhouette.
- **time: PRESENT.** builds/demo345/game3.js:20519 — wind sampled every 50ms of now, fog breath period 9000ms.

Work still open: Same stack as C-084, plus realm air kinds. Still no scent and no shape.

### C-118 — EXE+1 R2 Graphics #3 - the sky & galaxies (F-GAME-70; F-GAME-128)

Tree demo233 -> demo234. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:7370 — a gradient dome, starfield, and galaxy points in skyGroup, "visible in normal play". Drift is :20360.
- **sound: ABSENT.** builds/demo345/game3.js:414 — row 103 seam null. No sky sound.
- **touch: ABSENT.** builds/demo345/game3.js:414 — "no sky-facing surface set exists at the landing seam".
- **smell: ABSENT.** builds/demo345/game3.js:7361 — "the sky's horizon is the applied fog". Sky and fog are not smell.
- **taste: ABSENT.** builds/demo345/game3.js:7370 — points and a dome, not a shapeRecipe body.
- **time: PRESENT.** builds/demo345/world.js:8401 — the dome turns at GALAXY_DRIFT_RAD_PER_SEC, a full turn in 3600s, applied at game3.js:20360.

Work still open: Sky and the slow galaxy turn. Not smell.

### C-119 — EXE+1 R2 Graphics #4 - ExoSand presence (F-GAME-77)

Tree demo235 -> demo237. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:6507 — sand tile "#e6c87c". stepThermal :3909 calls applyThermalTint, which tints warm chunks (:3912).
- **sound: PRESENT.** builds/demo345/game3.js:3906 — first warm "playBeat(\"BEAT-warmsand\")" beside the discovery note. An event sting, not the music bed.
- **touch: ABSENT.** builds/demo345/game3.js:415 — row 104 seam null: "no sand-contact edge event at the footstep seam".
- **smell: ABSENT.** builds/demo345/game3.js:3920 — warmth tints chunk geometry. That is terrain, not a halo or UI accent.
- **taste: ABSENT.** builds/demo345/game3.js:6507 — a tile color, not a silhouette.
- **time: PRESENT.** builds/demo345/game3.js:3896 — stepThermal returns until 120ms have passed, then thermalTick.

Work still open: Sand is visible and the first warm has a beat. The tint is terrain, so not smell. No impact.

### C-120 — EXE+1 R2 Graphics #5 - ExoSand grains & the melt look (F-GAME-78/F-GAME-79, XS-3)

Tree demo238 -> demo240. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:6511 — glass tile "#cfe8ef". :3966 the grain fold includes GLASS top faces. A melt dirties chunks (:12581) and pops "the sand melts — and flows" (:12607).
- **sound: ABSENT.** builds/demo345/game3.js:12604 — sfx.meltVoice is marked "Row 105 (W-2)", a later voice, not this look's own channel.
- **touch: ABSENT.** builds/demo345/game3.js:12601 — the comment says the melt press "now sounds ONLY through this voice" and the M4 touch call was removed.
- **smell: ABSENT.** builds/demo345/game3.js:6511 — glass and sand tiles are terrain colors, not a scent-class halo.
- **taste: ABSENT.** builds/demo345/game3.js:3966 — grains are vertex colors on faces, not a shapeRecipe silhouette.
- **time: PRESENT.** builds/demo345/game3.js:12576 — after the first block, the rest "flows on the 120 ms thermalTick (stepMeltFlow, in stepThermal)".

Work still open: The look is the glass face, grains on glass, and the flowing melt. The melt voice is W-2, not this item.

### C-122 — F-GAME-131 (phone screen busyness fix)

Tree demo241 -> demo243. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/index.html:1151 — "F-GAME-131: the satchel. The dock keeps jump, strike, run and the satchel stone"; :1163 hides #boss-hpnum; :1159 fades #wardline.
- **sound: ABSENT.** builds/demo345/index.html:1151 — phone rules are display/opacity only; no sfx call in the F-GAME-131 block.
- **touch: ABSENT.** builds/demo345/game3.js:494 — M4b row 106 names the dock, a later assignment (C-163), not this layout pass.
- **smell: ABSENT.** builds/demo345/index.html:1151 — no SCENT_CLASSES / SCENT_COLORS in the phone CSS.
- **taste: ABSENT.** builds/demo345/index.html:1151 — no shapeRecipe on the satchel or dock.
- **time: ABSENT.** builds/demo345/index.html:1161 — ward opacity 0.6s is a fade, not the feature's clock.

Work still open: sound: a phone-layout sound of its own. touch: an impact at the dock that is this fix, not M4b. smell: a scent-class accent on the satchel. taste: a shapeRecipe silhouette for the dock. time: a temporal law of the layout, not the ward fade.

### C-123 — F-GAME-132 (mouse drag re-capture, either button)

Tree demo245 -> demo246. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:18493 — dragCaptureBegin arms either button on the canvas; :18540 lockPointer() on dragCaptureTry.
- **sound: ABSENT.** builds/demo345/game3.js:18616 — m5Seam(107, "own") records only; m5Seam family "own" returns before any player (:810).
- **touch: ABSENT.** builds/demo345/game3.js:18511 — m4Touch(107) is M4 (C-157), not this capture's own impact.
- **smell: ABSENT.** builds/demo345/game3.js:18493 — drag capture never reads SCENT_CLASSES.
- **taste: ABSENT.** builds/demo345/game3.js:18493 — no shapeRecipe on drag capture.
- **time: ABSENT.** builds/demo345/game3.js:18535 — retry cooldowns only; no temporal law of the drag itself.

Work still open: sound: a drag-capture sound that is not an M5 "own" record. touch: impactRecipe at drag-begin/land owned by this item. smell: a scent class on the capture. taste: a shape change. time: a duration that is the drag, not a retry floor.

### C-124 — F-GAME-133 (context-sensitive mouse capture)

Tree demo247 -> demo248. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:18475 — intentCaptureTry calls lockPointer when the cursor signals intent and no UI owns the pointer.
- **sound: ABSENT.** builds/demo345/game3.js:18616 — m5Seam(110, "own") does not play; family "own" returns at :810.
- **touch: ABSENT.** builds/demo345/game3.js:18510 — m4Touch(110) is the M4 assignment, not this item's impact.
- **smell: ABSENT.** builds/demo345/game3.js:18455 — intent capture has no scent-class read.
- **taste: ABSENT.** builds/demo345/game3.js:18455 — no shapeRecipe.
- **time: ABSENT.** builds/demo345/game3.js:18466 — INTENT_HOLDOFF_MS is a re-entry holdoff, not the capture's own clock.

Work still open: sound: an intent-capture sound that actually plays. touch: impact at the intent lock owned here. smell: scent class. taste: shape. time: a temporal law of leaving the world, not a holdoff.

### C-125 — F-GAME-134 (click to place blocks)

Tree demo249 -> demo250. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:13419 — sub.setOverride writes the block; :13424 dirtyChunks; :13433 "placed ${def.name} — it stands for everyone".
- **sound: ABSENT.** builds/demo345/game3.js:13432 — the only player is impactSound A4, which is the touch channel.
- **touch: PRESENT.** builds/demo345/game3.js:13432 — sfx.impactSound(blockMaterialOf(block), "A4", 0.5); A4 is placement (:283).
- **smell: ABSENT.** builds/demo345/game3.js:13428 — scentBlockGlow is commented M3 row 111 (C-155), not this place verb's own class law.
- **taste: ABSENT.** builds/demo345/game3.js:13430 — m6VoxelBurst("place") is M6 (C-156), not shapeRecipe in this verb.
- **time: ABSENT.** builds/demo345/game3.js:13380 — tryPlace writes immediately; no duration of its own.

Work still open: sound: an as-is place sound besides the A4 thock. smell: this verb applying SCENT_BLOCK_CLASS, not M3's glow. taste: shapeRecipe on the placed cell. time: a place duration.

### C-126 — F-GAME-135 (falling damage)

Tree demo251 -> demo252. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/game3.js:11576 — hurtPlayer(dmg, null, "The landing bites…"); :11879 drops hp; :11883 flashDamage().
- **sound: PRESENT.** builds/demo345/game3.js:11563 — if (!wasGround && Math.abs(prevVy) > 9) sfx.land(); land() is lowpass noise (:1646), not impactRecipe.
- **touch: PRESENT.** builds/demo345/game3.js:11577 — zero-damage landing plays impactSound(surface, "A5", descent/12, {fallHeight}); :13328 damaging fall plays A5 with hitTaken.
- **smell: ABSENT.** builds/demo345/game3.js:11573 — fall path never reads SCENT_CLASSES.
- **taste: ABSENT.** builds/demo345/game3.js:11573 — no shapeRecipe on the landing.
- **time: PRESENT.** builds/demo345/world.js:1558 — fallDamageFor(descent) returns 0 at <=4 then floor((descent-4)/3); game3.js:11574 descent is fall height.

Work still open: smell: a scent class on the landing surface from this item. taste: a shape change of the landing.

### C-127 — F-GAME-136+137 (portals beyond home board + infinite world)

Tree demo253 -> demo254. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:12514 — toast "The hall lets go…"; :12515 doCross to realmId "willow" (sky/realm change).
- **sound: PRESENT.** builds/demo345/game3.js:778 — verb "sliders" is pull-rise / pull-land, not portal OPEN/DEPART/ARRIVE. :12504 travelSound("sliders"); :12512 travelSound("sliders", {phase:"land"}).
- **touch: ABSENT.** builds/demo345/game3.js:12513 — m4Touch(113) is M4 (C-157). The land thump is travelRecipe, the sound channel.
- **smell: ABSENT.** builds/demo345/game3.js:12502 — sliders path has no SCENT_CLASSES.
- **taste: ABSENT.** builds/demo345/game3.js:12502 — no shapeRecipe.
- **time: PRESENT.** builds/demo345/game3.js:12501 — PULL_DELAY_MS = 4000; :12518 slidersPullStep crosses when now >= at; travelRecipe :783 duration is PULL_DELAY_MS/1000.

Work still open: touch: an impactRecipe landing owned by the slide, not m4Touch(113). smell: a scent class of the pull. taste: a shape of the taking.

### C-128 — F-GAME-138 (text renders 40 percent larger)

Tree demo255 -> demo256. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/textscale.js:18 — TEXT_SCALE = 1.4; index.html:113 — :root { --nf-text: 1.4 } and calc(font * var(--nf-text)).
- **sound: ABSENT.** builds/demo345/textscale.js:1 — pure scale; no audio.
- **touch: ABSENT.** builds/demo345/game3.js:427 — M4 row 114 seam null: "no scroll/tap event on a text surface".
- **smell: ABSENT.** builds/demo345/textscale.js:18 — factor only, no scent class.
- **taste: ABSENT.** builds/demo345/textscale.js:26 — textPx scales size, not shapeRecipe.
- **time: ABSENT.** builds/demo345/textscale.js:26 — a constant factor, no clock.

Work still open: sound: a text-scale sound. touch: an impact on a text surface. smell: a scent accent on scaled text. taste: a shape change with the scale. time: a temporal law of the type.

### C-129 — F-GAME-139 (the board panel is not busy)

Tree demo257 -> demo258. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/boardfold.js:18 — BOARD_GROUPS fold five sections; index.html:674 hides #board .bsec.bfold .bsec-body; game3.js:16226 nextFold toggles .on.
- **sound: ABSENT.** builds/demo345/game3.js:16227 — sfx.uiSound("fold") is Q3 (C-147) on the header click, not this declutter's own voice.
- **touch: ABSENT.** builds/demo345/game3.js:16578 — m4Touch(115) is M4 on toggleBoard, not the fold.
- **smell: ABSENT.** builds/demo345/boardfold.js:18 — groups carry no scent class.
- **taste: ABSENT.** builds/demo345/boardfold.js:28 — nextFold flips a boolean, no shapeRecipe.
- **time: ABSENT.** builds/demo345/game3.js:16219 — "Fold state is per-session"; the toggle is immediate.

Work still open: sound: a fold sound that is this item, not Q3 uiSound. touch: impact on the section header owned here. smell: scent class on a group. taste: a shape of open vs folded. time: a fold duration.

### C-130 — F-GAME-140 (the menu row is not busy)

Tree demo259 -> demo260. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/menufold.js:17 — MENU_PRIMARY four doors, MENU_MORE seven folded verbs; index.html:407 #menu-more {display:none} until #bottomright.on; game3.js:18270 toggles .on.
- **sound: ABSENT.** builds/demo345/game3.js:18268 — uiSound open/close is Q3 (C-147), not the row's own sound.
- **touch: ABSENT.** builds/demo345/game3.js:18269 — m4Touch(100) is M4 row 100, a different item.
- **smell: ABSENT.** builds/demo345/menufold.js:17 — no scent class.
- **taste: ABSENT.** builds/demo345/menufold.js:22 — nextMenuFold is a boolean, no shapeRecipe.
- **time: ABSENT.** builds/demo345/game3.js:18265 — the expander flips immediately.

Work still open: sound: a menu-row sound owned here. touch: impact on the expander owned here. smell: scent class. taste: shape of the folded row. time: a fold duration.

### C-131 — F-GAME-141 (the EE pill is never covered)

Tree demo261 -> demo262. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/index.html:261 — "F-GAME-141: the EE pill is never covered"; #topcenter top: 30px, below the hat brim.
- **sound: ABSENT.** builds/demo345/game3.js:19803 — m5Seam(117, "ui", "preview") is M5 (C-158), display-leg only.
- **touch: ABSENT.** builds/demo345/game3.js:419 — M4 row 117 seam null: "no pill pickup/contact event".
- **smell: ABSENT.** builds/demo345/index.html:268 — position only; no scent class on #ee-line.
- **taste: ABSENT.** builds/demo345/game3.js:19801 — shapeRecipe("ee-pill") is Q4 (C-148) writing dataset.shape, not this clearance.
- **time: ABSENT.** builds/demo345/index.html:268 — a static offset, no clock.

Work still open: sound: a pill sound owned here. touch: a contact on the pill. smell: a scent accent on the pill. taste: this item's own shape, not Q4's dataset. time: an epoch pulse owned by the clearance.

### C-132 — F-GAME-142 (stored flux speeds the melt)

Tree demo263 -> demo264. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:12577 — applyMelt then dirtyChunks; :12607 damagePopup "the sand melts — and flows".
- **sound: PRESENT.** builds/demo345/game3.js:632 — melt stage recipe has hiss; :672 playMeltVoice plays r.hiss; :12604 sfx.meltVoice({cells, deltaSum, cap}).
- **touch: ABSENT.** builds/demo345/game3.js:12601 — "M4 touch call and M5 seam call … stood here until this ship"; the press no longer calls impact A6.
- **smell: ABSENT.** builds/demo345/game3.js:12547 — trySandMelt does not apply SCENT_CLASSES.
- **taste: ABSENT.** builds/demo345/game3.js:12547 — no shapeRecipe on the melt.
- **time: PRESENT.** builds/demo345/world.js:2839 — meltFlowFor rises with stored flux; game3.js:3769 stepMeltFlow applies due depth. meltRecipe :629 gLen = 1.0+0.25*(cap-2). m5MeltDuration (:823) scales seconds but has no caller.

Work still open: touch: impactRecipe A6 (or melt material) at the press. smell: a scent class on melting sand. taste: a shape of the flowing sand. The dead m5MeltDuration law (1.2+0.012s/flux) is not what plays; wire it or drop it.

### C-133 — F-GAME-143 (travel is legible)

Tree demo265 -> demo266. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PARTIAL.** builds/demo345/game3.js:14023 — flashPortal and buildTransitMeshes (far disc, motes); :14142 renderPortalView while walking the bore. Play correction: Same session. #comms showed the source text "A hop opens — a far place in ${realmName(state.realm)} · this realm. Walk through the tunnel." Travel text is not legible on that path. The bore meshes at game3.js:14023 remain in the source; this session did not frame a bore.
- **sound: PARTIAL.** builds/demo345/game3.js:765 — portal is ticks + bandpass 840 + bodyHz 82. :771 rift gain 0.15, lowBody 0.5, pitchHz null, no workshop branch. No transitPitchFor. :14024 beginTransit calls sfx.portal(). :14649 sets realm then :14658 travelSound("portal", {code}) after the change. :14204 endTransit travelSound("rift"). :13894 openRift sfx.portal().
- **touch: ABSENT.** builds/demo345/game3.js:14203 — m4Touch(119) is M4 (C-157), not this legibility item.
- **smell: ABSENT.** builds/demo345/game3.js:14048 — bore disc scentSurfaceTint is M3 (C-155), not this item.
- **taste: ABSENT.** builds/demo345/game3.js:763 — travelRecipe has no shape field.
- **time: PRESENT.** builds/demo345/game3.js:14020 — transit.t0 stamped; :14173 crossing waits until tunnel progress >= TUNNEL_LEN-3. A walked bore, not a toast.

Work still open: Sight: make the hop open sentence a real sentence. This session's #comms showed the ${realmName(state.realm)} source text from game3.js:13906. sound: EE 3010 — OPEN, DEPART, ARRIVE as three sounds; code ticks on OPEN not after the crossing; ARRIVE adds a destination root; Workshop ARRIVE dry. Add transitPitchFor. Stop beginTransit sfx.portal() and the post-realm travelSound("portal",{code}). touch: an arrival impact owned here. smell: a travel scent class owned here. taste: a travel shape.

### C-134 — F-GAME-144 (music flows with events)

Tree demo267 -> demo268. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: ABSENT.** builds/demo345/game3.js:2702 — q5ApplyMusicTint is Q5 (C-149). music.js has no visual.
- **sound: PRESENT.** builds/demo345/music.js:52 — musicResolveStateEx order BOSS>FIGHT>TRANSIT>EXPLORE>BASE. game3.js:2698 want = that; :2699 transition(want) plays the state's file (:2620-2630).
- **touch: ABSENT.** builds/demo345/game3.js:504 — M4b row 120 seam null: music never calls impactSound.
- **smell: ABSENT.** builds/demo345/music.js:52 — state names only, no scent class.
- **taste: ABSENT.** builds/demo345/music.js:52 — no shapeRecipe.
- **time: PRESENT.** builds/demo345/music.js:39 — MUSIC_EXPLORE_AFTER_S = 10; :63 musicExploreOn is walkS > 10. game3.js:2694 musicExploreStep accumulates walk time and zeros it in a fight.

Work still open: sight: a visual mark of the music state owned by this item, not Q5's frame. touch: a downbeat impact. smell: a scent of the state. taste: a shape of the state.

### C-135 — EXE+1 R2 Graphics #6 (portal frames at play frame rates)

Tree demo269 -> demo270. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:13731 — renderPortalView renders the far scene to portalRT. :14484 stepViewportPanes renders one non-held pane per frame (EE 2367 frame lock, :14342).
- **sound: ABSENT.** builds/demo345/game3.js:13704 — the frame pass renders pixels; it does not play audio.
- **touch: ABSENT.** builds/demo345/game3.js:447 — M4 row 121 seam null; M4b's useViewport impact is C-163.
- **smell: ABSENT.** builds/demo345/game3.js:14329 — frame scentSurfaceTint is M3 (C-155), not this frame-rate pass.
- **taste: ABSENT.** builds/demo345/game3.js:13704 — no shapeRecipe in the frame refresh.
- **time: PRESENT.** builds/demo345/game3.js:13708 — cadence = dist<12 ? 0 : dist<30 ? 120 : 500 ms between portal renders. That interval is the pass.

Work still open: sound: a frame-rate sound. touch: contact on a frame owned by this pass. smell: a scent class of the frame from this pass. taste: a frame shape.

### C-136 — EXE+1 R2 Graphics #7 (the visual bar itself)

Tree demo271 -> demo272. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: PARTIAL.** builds/demo345/visualbar.js:10 — "This file is the record machinery only… It renders nothing". game3.js:10499 q6VisualBarRecord returns null; :10515 menu state "not yet walked".
- **sound: ABSENT.** builds/demo345/visualbar.js:23 — "no DOM, no storage, no clock"; no player.
- **touch: ABSENT.** builds/demo345/game3.js:505 — M4b row 122 seam null.
- **smell: ABSENT.** builds/demo345/visualbar.js:30 — verdicts are current/aged/not-seen, not scent classes.
- **taste: ABSENT.** builds/demo345/visualbar.js:30 — no shapeRecipe.
- **time: ABSENT.** builds/demo345/visualbar.js:23 — no clock in the bar machinery.

Work still open: sight: a played record so the six surfaces (light, atmosphere, sky, ground, frames, surface) render current or aged, not the empty "not yet walked" lines. sound, touch, smell, taste, time: assign them on that rendered bar.

### C-137 — EXE+1 R2 Graphics #8 (video tuning surface)

Tree demo273 -> demo274. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:4463 — VIDEO_TUNING fov/fog/brightness/sky/stars/galaxies/bob. :18166 camera.fov = videoSetting; :18173 fog calls applyRealmPalette.
- **sound: ABSENT.** builds/demo345/game3.js:18163 — sfx.uiSound("preview") is commented as Q3 row 123 (C-147), not this graphics pass.
- **touch: ABSENT.** builds/demo345/game3.js:18163 — m4Touch(123) sits after // on that line, so it does not run.
- **smell: ABSENT.** builds/demo345/game3.js:4463 — tunables are renderer scalars, not scent classes.
- **taste: ABSENT.** builds/demo345/game3.js:4463 — no shapeRecipe.
- **time: ABSENT.** builds/demo345/game3.js:18162 — sliders apply on input, no duration law.

Work still open: sound: a preview tone owned by the tuning pass. touch: a live impact on the slider (the m4Touch call is commented out). smell: a scent of the tuned picture. taste: a shape of the control. time: a tuning envelope.

### C-138 — EXE+1 R2 Gameplay #1 (CX5-1 The Blow Lands)

Tree demo275 -> demo276. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/game3.js:10058 — syncHpBarSprite before the flinch; :10262 strikeFlinchPose offsets, tilts, and pulses the mesh. world.js:1505 STRIKE_FLINCH_TICKS = 12.
- **sound: PRESENT.** builds/demo345/game3.js:12843 — sfx.monsterHurt(m.kind) when hurtSeq advances; :12875 sfx.strikeHit() if the blow did not kill.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — sfx.impactSound(materialForKind, "A1", swingLanded) and :12848 A3 recoil; impactSound calls impactRecipe (:2191).
- **smell: ABSENT.** builds/demo345/game3.js:12836 — the blow block does not apply SCENT_CLASSES.
- **taste: ABSENT.** builds/demo345/game3.js:12836 — no shapeRecipe; monster meshes are not Q4 shapes.
- **time: PRESENT.** builds/demo345/world.js:1510 — strikeFlinchPose frac = ticks/12, decaying to rest; the view reads it each sync (:10262).

Work still open: smell: a scent class of the landed blow. taste: a shape change of the struck body.

### C-139 — EXE+1 R2 Gameplay #2 (CX5-2 The Threat Presents)

Tree demo277 -> demo278. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/world.js:1310 — monsterThreatStance returns lean, crouch, shift when engaged. game3.js:10299 applies lean, crouch, and a step along heading.
- **sound: ABSENT.** builds/demo345/game3.js:10294 — signatureVoice at the stance edge is commented M5b rows 59/125 (C-162), not this stance.
- **touch: ABSENT.** builds/demo345/game3.js:13315 — m4Touch(125) is M4 on the first hit, not the stance.
- **smell: ABSENT.** builds/demo345/world.js:1310 — stance fields are angles and fractions, not scent classes.
- **taste: ABSENT.** builds/demo345/world.js:1310 — no shapeRecipe.
- **time: PRESENT.** builds/demo345/world.js:6823 — smallOneStartleWindowAt is the 120ms flinch window. game3.js:12805 a swing inside it skips the dodge roll.

Work still open: sound: a present-voice owned by this stance, not M5b's signatureVoice. touch: an impact of presenting, not m4Touch(125). smell: a scent of the stance. taste: a shape of the stance.

### C-140 — EXE+1 R2 Gameplay #3 (mouse auto-capture cut leg)

Tree demo279 -> demo280. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:18596 — while moving, lockPointer (cause "auto"); :18607 exitPointerLock after the still wait. The cursor locks and releases.
- **sound: ABSENT.** builds/demo345/game3.js:18616 — m5Seam(126, "own") does not play.
- **touch: ABSENT.** builds/demo345/game3.js:18509 — m4Touch(126) is M4, not this cut.
- **smell: ABSENT.** builds/demo345/game3.js:18556 — autoCaptureStep has no scent class.
- **taste: ABSENT.** builds/demo345/game3.js:18556 — no shapeRecipe.
- **time: PRESENT.** builds/demo345/game3.js:18445 — AUTO_CAPTURE_RELEASE_MS = 750; :18602 releases the lock after that still time.

Work still open: sound: a capture/release sound owned here. touch: an impact of the auto lock owned here. smell: a scent class. taste: a shape.

### C-141 — EXE+1 R2 Gameplay #4 (CX5-3 The Hit You Take Is Readable)

Tree demo281 -> demo282. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/world.js:1328 — HIT_LIT_WINDOW_MS = 2600; hitLitForMonster. game3.js:10130 hitLit forces opacity 1; :10143 emissiveIntensity ×2.4.
- **sound: ABSENT.** builds/demo345/game3.js:11882 — sfx.hurt() is the older hurt noise in hurtPlayer, not this lit-window pass.
- **touch: ABSENT.** builds/demo345/game3.js:11878 — q2HurtSound is Q2 (C-146) on every hit, not this readability pass.
- **smell: ABSENT.** builds/demo345/world.js:1328 — the window is a time test, not a scent class.
- **taste: ABSENT.** builds/demo345/world.js:1328 — no shapeRecipe.
- **time: PRESENT.** builds/demo345/world.js:1329 — incomingHitLitAt is true only while age < 2600ms. The light ends on that clock.

Work still open: sound: a readability cue that is not the old hurt() noise. touch: an impact owned by the lit window. smell: a scent of the readable hit. taste: a shape of the author while lit.

### C-142 — EXE+1 R2 Gameplay #5 (dopamine loop, F-GAME-88 D2/D3)

Tree demo283 -> demo284. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:12534 — coinFloater(defeatFluxFloaterText) "+N flux" (economy.js:841). :5297 coinFloater(collectMeetFloaterText) "Brought home N of T" (collectibles.js:259).
- **sound: PRESENT.** builds/demo345/game3.js:12527 — sfx.coinDrop(1) when defeat flux is credited; :5294 sfx.chime() on a first meeting.
- **touch: ABSENT.** builds/demo345/game3.js:12528 — impactSound M4/A7 is Q2's coin tick, not this floater.
- **smell: ABSENT.** builds/demo345/game3.js:12534 — the floater's class underline is M3 (C-155).
- **taste: ABSENT.** builds/demo345/economy.js:839 — floater text only, no shapeRecipe.
- **time: ABSENT.** builds/demo345/game3.js:15842 — setTimeout remove at 2100ms is a toast timer, not a temporal law.

Work still open: touch: an impact of the floater owned here. smell: a scent class this item applies, not M3's underline. taste: a shape of the gain. time: a clock of the dopamine loop that is not the floater's remove timer.

### C-143 — EXE+1 R2 Gameplay #6 (CX5-3 amendment, off-screen orange flash)

Tree demo285 -> demo286. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/index.html:154 — #offhit is a full-screen #ff7a00 wash. game3.js:11883 flashOffscreenHit() when the author is off-screen or occluded; :11766 sets opacity 0.9.
- **sound: ABSENT.** builds/demo345/game3.js:11757 — m5Seam("D-2", "ui", "refuse") is M5 (C-158), not this flash.
- **touch: ABSENT.** builds/demo345/game3.js:13316 — m4Touch("D-2") is M4 beside the flash, not the wash.
- **smell: ABSENT.** builds/demo345/index.html:160 — the orange is a damage wash, not a SCENT_CLASSES hex.
- **taste: ABSENT.** builds/demo345/game3.js:11756 — opacity only, no shapeRecipe.
- **time: ABSENT.** builds/demo345/game3.js:11769 — opacity 0.7s is the wash's fade, the same class as a shimmer, not a temporal law.

Work still open: sound: a direction sound owned by the orange flash. touch: an impact of the off-screen hit owned here. smell: a scent class of that hit. taste: a shape of the flash. time: a clock that changes the hit, not the 0.7s fade.

### C-144 — Worldgen: large-scale caves and mountains

Tree demo287 -> demo288. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/world.js:3257 — heightAt adds mountainLiftAt (peaks 0..17, :2284). :7277 baseBlockAt returns caveBlockAt AIR. :7501 genChunk fills columns from heightAt and baseBlockAt.
- **sound: ABSENT.** builds/demo345/world.js:2253 — the worldgen block is height and carve only; no player.
- **touch: ABSENT.** builds/demo345/game3.js:416 — M4 row 161 seam null: "no generated-terrain identity or rockfall event".
- **smell: ABSENT.** builds/demo345/world.js:2489 — caveBlockAt returns BLOCK.AIR or null. It never reads SCENT_BLOCK_CLASS. That atlas is C-155.
- **taste: ABSENT.** builds/demo345/world.js:2291 — lift and carve, no shapeRecipe.
- **time: ABSENT.** builds/demo345/world.js:2291 — pure in (realm, x, z); no clock.

Work still open: sound: a cave or mountain sound. touch: a rockfall or cave-floor impact with a generated-terrain identity. smell: this item applying SCENT_BLOCK_CLASS while you stand in cave or mountain blocks. taste: a shape of the range or gallery. time: a temporal law of the landform.

### C-145 — Presence rectification Q1 scent-colour vocabulary + signature voices

Tree demo289 -> demo290. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: ABSENT.** builds/demo345/game3.js:10173 — the halo writes scentColorFor into emissive. That colour is the smell channel, not a separate visual.
- **sound: PRESENT.** builds/demo345/game3.js:10210 — if (!voiceRevealed.has(m.id)) sfx.signatureVoice(m.kind, bearingDeg) at the scent reveal.
- **touch: ABSENT.** builds/demo345/game3.js:10165 — the Q1 halo block does not call impactRecipe. Touch is Q2 (C-146).
- **smell: PRESENT.** builds/demo345/game3.js:10173 — scentColorFor (SCENT_COLORS) lerped onto emissive; :10183 scentHaloK (the class distance law) scales it. world.js:358 SCENT_COLORS, :399 SCENT_CLASSES.
- **taste: ABSENT.** builds/demo345/game3.js:10165 — no shapeRecipe in the scent halo. Taste is Q4 (C-148).
- **time: PRESENT.** builds/demo345/world.js:469 — scentDangerPulse is 2Hz (SCENT_DANGER_HZ). game3.js:10154 the view multiplies the heat lerp by it while heat > 0. Called, not only defined.

Work still open: sight: a non-colour visual of the scent (the halo colour is smell). touch: an impact of the reveal. taste: a shape of the scented kind.

### C-146 — Presence rectification Q2 touch to sound (impactSound vocabulary)

Tree demo291 -> demo292. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: ABSENT.** builds/demo345/game3.js:2186 — impactSound plays the recipe and draws nothing. The contact ring is tellRecipe in Q5 (:10452).
- **sound: ABSENT.** builds/demo345/game3.js:2186 — impactRecipe playback is the touch channel (material, envelope, force), not sound-as-is.
- **touch: PRESENT.** builds/demo345/game3.js:323 — impactRecipe(material, action, force). :2191 impactSound plays it. :12847 a landed strike calls impactSound A1 and A3.
- **smell: ABSENT.** builds/demo345/game3.js:267 — IMPACT_MATERIALS are timbre, not SCENT_CLASSES.
- **taste: ABSENT.** builds/demo345/game3.js:323 — the recipe has no shape field.
- **time: ABSENT.** builds/demo345/game3.js:331 — A5 decay grows with fallHeight inside the action envelope, which is the touch grammar, not a separate clock.

Work still open: sight: a visual tell of the impact in this vocabulary (the ring is Q5). sound: an as-is sound that is not the impact. smell: a scent class of the material. taste: a shape of the blow. time: a temporal law outside the envelope.

### C-147 — Presence rectification Q3 voice/UI/travel sound

Tree demo293 -> demo294. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: ABSENT.** builds/demo345/game3.js:684 — Q3 is three resolvers and sfx players; it draws nothing.
- **sound: PARTIAL.** builds/demo345/game3.js:763 — travelRecipe portal is ticks + bandpass 840 + bodyHz 82; rift gain 0.15, lowBody 0.5, pitchHz null, no workshop branch. No transitPitchFor. :14024 beginTransit sfx.portal(). :14649 realm changes, then :14658 travelSound("portal", {code}). giverVoice (:2202) and uiSound (:2217) do play.
- **touch: ABSENT.** builds/demo345/game3.js:763 — travel/UI/giver recipes are not impactRecipe.
- **smell: ABSENT.** builds/demo345/game3.js:720 — Q3_UI has no scent class.
- **taste: ABSENT.** builds/demo345/game3.js:701 — giverVoiceRecipe has no shape.
- **time: PRESENT.** builds/demo345/game3.js:783 — sliders pull-rise durationMs is PULL_DELAY_MS; :2239 q3PullStart plays that buffer. The comment at :2233 calls it the TIME channel.

Work still open: sight: a visual of voice/UI/travel. sound: EE 3010 OPEN/DEPART/ARRIVE as three sounds; ticks on OPEN not after the crossing; ARRIVE adds a destination root; Workshop ARRIVE dry. transitPitchFor is absent. Stop sfx.portal() in beginTransit and the post-crossing portal code ticks. touch: an impact of a UI act. smell: a scent of a giver or crossing. taste: a shape of the act.

### C-148 — Presence rectification Q4 shape language (taste to shape)

Tree demo295 -> demo296. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: ABSENT.** builds/demo345/game3.js:889 — "shape is NOT colour"; descriptors have no colour. The silhouette is the taste channel.
- **sound: ABSENT.** builds/demo345/game3.js:892 — "this block calls no Q2/Q3 resolver and no sfx player".
- **touch: ABSENT.** builds/demo345/game3.js:892 — shapeRecipe does not call impactRecipe.
- **smell: ABSENT.** builds/demo345/game3.js:889 — no scent field on a shape descriptor.
- **taste: PRESENT.** builds/demo345/game3.js:10958 — buildItemMesh uses shapeRecipe for ward/bright/swift geometry; :10944 muffin scale; :11243 syncItemMeshes restages the eaten dome; :5349 collect figures.
- **time: PRESENT.** builds/demo345/game3.js:915 — q4MuffinStageAt: bitten <200ms, half <400ms, then gone. :11243 syncItemMeshes calls it on a taken muffin.

Work still open: sight: a non-shape visual of the taste. sound: a shape sound. touch: an impact of a shape change. smell: a scent of a silhouette.

### C-149 — Presence rectification Q5 visual tells for audio-only features

Tree demo297 -> demo298. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: PARTIAL.** builds/demo345/game3.js:10436 — q5ApplyMusicTint sets #musictint from tellRecipe("music"). :11139 Joy sway. :9997 chirp flick. :10452 contact ring. :1162 grant and :1168 hop say "no trigger wiring" / "not in this build".
- **sound: ABSENT.** builds/demo345/game3.js:1123 — "sight is NOT sound — this block calls no sfx player".
- **touch: ABSENT.** builds/demo345/game3.js:1123 — tellRecipe does not call impactRecipe.
- **smell: ABSENT.** builds/demo345/game3.js:1119 — "sight is NOT the smell-colour register"; hues are not SCENT_CLASSES.
- **taste: ABSENT.** builds/demo345/game3.js:1135 — tell fields are treatment/weight/pulse, not shapeRecipe.
- **time: PARTIAL.** builds/demo345/game3.js:1153 — chirp decayMs 220 is stepped (:10001). Contact decayMs is stepped (:10477). grant/hop decayMs is never stepped. Music pulse is a CSS loop (:10447).

Work still open: sight: wire tellRecipe grant and hop so those tells render. sound: not this item. touch: an impact of a tell. smell: a scent class, which this pass refuses. taste: a shape of a tell. time: step grant/hop decay, and a music-tell clock that is not only the CSS loop.

### C-150 — Presence rectification Q6 internal set surfaces

Tree demo299 -> demo300. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:1395 — surfaceRecipe. :17530 Esc open calls q6RenderVisualBar and q6RenderReport. :14572 the golden look shows the death record. q6RenderLines writes the lines (:10500).
- **sound: ABSENT.** builds/demo345/game3.js:1408 — visualbar/deathrecord/report/chemtrace/hardcoreviewer return lines only. q6RenderLines sets text and plays nothing. BA players are later items.
- **touch: ABSENT.** builds/demo345/game3.js:1408 — those five Q6 cases assign no impact.
- **smell: ABSENT.** builds/demo345/game3.js:1408 — those cases assign no scent class. Accents on BA sections are BA-1/2/3.
- **taste: ABSENT.** builds/demo345/game3.js:1408 — those cases assign no shape. shapeFamily on BA sections is not Q6.
- **time: ABSENT.** builds/demo345/game3.js:1455 — the report prints durS as a number. That is not a clock of the surface.

Work still open: sound: the Q6 surface itself playing a sound. touch: the surface playing an impact. smell: the surface assigning a scent class. taste: the surface assigning a shape. time: a temporal law of the surface, not a printed duration. chemtrace and hardcoreviewer (:1459, :1466) are still data-only.

### C-151 — CAND-FH2-1 phantom-attacker dist fix

Tree demo300 -> demo301. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/game3.js:12248 — function monsterDistFor returns Math.hypot of monsterWorldPos; game3.js:21582 writes that number onto monstersNear.dist. No mesh, opacity, or fight pose write is in the block. aggroDiagRowsFor (game3.js:12262) already used the same hypot and was not switched onto this helper.
- **sound: ABSENT.** builds/demo345/game3.js:12248 — monsterDistFor is arithmetic only. The CAND-FH2-1 block (game3.js:12236-12250) and the monstersNear field (game3.js:21582) call no sfx method.
- **touch: ABSENT.** builds/demo345/game3.js:12248 — monsterDistFor does not call impactSound or m4Touch. The phantom was a mis-reported distance, not a new contact.
- **smell: ABSENT.** builds/demo345/game3.js:10183 — scentHaloK later passes monsterDistFor into the M3 distance law. That call is commented M3 (EE 2869), not CAND-FH2-1, and it does not assign a scent class.
- **taste: ABSENT.** builds/demo345/game3.js:12248 — monsterDistFor returns a number. No shapeRecipe, silhouette, or mesh scale is set by the dist fix.
- **time: ABSENT.** builds/demo345/game3.js:12248 — the helper has no clock, age, or stage. It reports the current horizontal distance in blocks.

Work still open: Sight: a player-facing fight tell of the true range (the pass only fills monstersNear.dist). Sound: a voice on the corrected range. Touch: an impact on that range. Smell: a class color of the attacker tied to the fix. Taste: a shape of the range. Time: an age or hold on the reported distance. The fight mesh was not changed.

### C-152 — M1 signatureVoice extension (immersion-gate step 1)

Tree demo301 -> demo302. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: ABSENT.** builds/demo345/game3.js:2024 — signatureVoice only dispatches kit voices (braceholdSet at 2047 through whistlerWhistle at 2055). No material, mesh, or color write.
- **sound: PRESENT.** builds/demo345/game3.js:2024 — signatureVoice(kind) calls braceholdSet (1924, two 68 Hz thunks), undercutSlice, stratumFault, thicketRustle, witheFall, bloomOpen, paleGlare, reachLevel. game3.js:10219 calls sfx.signatureVoice(m.kind) once per monster when the scent halo first shows (voiceRevealed).
- **touch: ABSENT.** builds/demo345/game3.js:1924 — braceholdSet plays noise and tone through the kit. It does not call impactSound. The M1 methods (1924-2015) are voices, not the impact grammar.
- **smell: ABSENT.** builds/demo345/game3.js:2025 — the comment says the voice fires when scent-colour first shows. The function itself assigns no class hex; the halo write above it is the earlier scent path.
- **taste: ABSENT.** builds/demo345/game3.js:2024 — signatureVoice takes a kind id and a bearing. No shapeRecipe or silhouette field is set.
- **time: ABSENT.** builds/demo345/game3.js:2037 — voiceMode night/silent is marked L6 (EE 2972), not M1. M1's own methods have no age or stage.

Work still open: Sight: a visible tell of the new calls. Touch: an impactSound at the reveal (the thunks are the voice, not the impact table). Smell: a class color assigned by M1. Taste: a silhouette for the extended kinds. Time: a clock of the voice other than L6's later night register.

### C-153 — Lighting L2 Glass Catches the Sun

Tree demo300 -> demo304. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:20473 — stepGlassGlint reads the camera and glassGlintFactor (glass.js:28, cone 35 deg, GLINT_MAX 1.6) and writes emissive on every glassMats material. game3.js:20224 calls it each frame. game3.js:3991 tints standing glass with glassLiftFromLight(viewLight).
- **sound: ABSENT.** builds/demo345/game3.js:20473 — stepGlassGlint writes emissive levels only. No sfx call in the function or at the frame-loop call (game3.js:20224).
- **touch: ABSENT.** builds/demo345/game3.js:20465 — the comment says glass casts no light and answers the sun. stepGlassGlint does not call impactSound.
- **smell: ABSENT.** builds/demo345/glass.js:27 — GLINT_CAP 0.85 is the scent halo's numeric cap. The glint target is the sun color (game3.js:20479), not a SCENT_CLASSES hex.
- **taste: ABSENT.** builds/demo345/game3.js:20473 — the glint changes emissive intensity of the existing glass material. No geometry or silhouette is rebuilt.
- **time: ABSENT.** builds/demo345/game3.js:20483 — the level is the view direction against the sun, rewritten when it moves by 0.004. There is no age, phase, or pool clock of L2's own.

Work still open: Sound: a glass voice when the glint peaks. Touch: an impact on sun-struck glass. Smell: a scent class on the glint. Taste: a shape change of the pane. Time: a clock of the glint other than the camera angle.

### C-154 — Lighting L1 Sun-True Faces

Tree demo300 -> demo305. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PRESENT.** builds/demo345/game3.js:7874 — sunTrueFaceShades dots each face normal with the sun, floor 0.35. game3.js:7908 builds l1Faces from viewLight(meshRealm).sunPosition. game3.js:7965-7972 writes fcol into the face vertex colors. FACE_SHADE is no longer read (game3.js:7864).
- **sound: ABSENT.** builds/demo345/game3.js:7874 — sunTrueFaceShades returns shade and lit arrays. The mesher write (game3.js:7972) is vertex color only. No sfx call.
- **touch: ABSENT.** builds/demo345/game3.js:7972 — bucket.col.push of the sun-true color. No impactSound at the shade.
- **smell: ABSENT.** builds/demo345/game3.js:7909 — l1Tint is the realm sunColor, not a SCENT_CLASSES entry. The bake does not call scentClassFor.
- **taste: ABSENT.** builds/demo345/game3.js:7874 — the function changes face brightness and a sun-color mix. Face geometry stays FACES.
- **time: ABSENT.** builds/demo345/game3.js:7907 — the shade is baked from the light at mesh time. L1 has no own clock; an EE remesh is L6 (game3.js:6986).

Work still open: Sound: a tone of the lit face. Touch: an impact on a sun-true face. Smell: a class color in the bake. Taste: a shape that follows the sun. Time: an L1 clock (the shade is static until something else remeshes).

### C-155 — M3 scent atlas (Total Immersion)

Tree demo309 -> demo310. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:10184 — when heat is 0 the mesh emissive lerps toward the scent hex by scentHaloK. game3.js:13360 scentBlockGlow adds a translucent box in SCENT_CLASSES[cls].hex. game3.js:20231 steps those glows each frame.
- **sound: ABSENT.** builds/demo345/world.js:490 — scentPadGate still returns a class Hz, but game3.js has no call to scentPadGate. The live pad at game3.js:10202 is scentSrEncounterForKind, marked SCENT-SPACED (EE 3044).
- **touch: ABSENT.** builds/demo345/world.js:399 — SCENT_CLASSES is hex, hue, and pad degree. The atlas block does not call impactSound.
- **smell: PRESENT.** builds/demo345/world.js:399 — SCENT_CLASSES (S-EMBER through S-SWEET plus S-DANGER). world.js:424 SCENT_BLOCK_CLASS and world.js:435 SCENT_SURFACE_CLASS. game3.js:13361 paints the block class hex; game3.js:15840 underlines a floater with scentUiAccent.
- **taste: ABSENT.** builds/demo345/world.js:399 — class records hold hex and pad, no primitive or silhouette. The view writes color, not shape.
- **time: ABSENT.** builds/demo345/world.js:470 — scentDangerPulse is a 2 Hz sine on the danger color. That is a color shimmer, not an age or stage. The 900 ms block shell (game3.js:13358) is a fade of the same tint.

Work still open: Sound: M3's own scentPadGate is not called; a class pad from this pass would have to fire at the atlas reveal. Touch: an impact for a class. Taste: a shape per class. Time: an age of the scent other than the 2 Hz danger shimmer and the 900 ms shell fade.

### C-156 — M6 shape identity (Total Immersion)

Tree demo310 -> demo311. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:11272 — a ward gem is rebuilt from m6WardBoxGeometry when the split changes. game3.js:10968 stands bright rays at m6BrightRayAngle. game3.js:11190 m6VoxelBurst adds SHRINK, FILL, and SPLIT meshes, stepped at game3.js:20238.
- **sound: PRESENT.** builds/demo345/game3.js:11268 — within 12 blocks m6RevealFamily(it.kind) runs. game3.js:11175 m6MotifGate then sfx.familyMotif. game3.js:1876 familyMotif plays m6MotifRecipe (legato, staccato, or syncopated). FIGURE and BEAST return null from the recipe (game3.js:1058).
- **touch: ABSENT.** builds/demo345/game3.js:994 — the M6 block says it calls no sound player in the pure helpers. familyMotif is a motif, not impactSound. No m4Touch in the reveal.
- **smell: ABSENT.** builds/demo345/game3.js:1025 — M6_FAMILIES name taste and articulation. No scent class is assigned in the M6 block or at m6RevealFamily.
- **taste: PARTIAL.** builds/demo345/game3.js:1002 — M6_SILHOUETTE_KEYS for 18 kinds. game3.js:937 returns silhouetteKey and says the branches are kept and no geometry changes. Grep shows silhouetteKey is written there and never read. Live shape changes are the ward, rays, swift pitch (game3.js:11277), and voxel verbs.
- **time: ABSENT.** builds/demo345/game3.js:1071 — M6_VOXEL_VERB_MS is 260 and the comment says the frame gates and persists nothing. That is a short view tween, not an age or stage.

Work still open: Taste: apply M6_SILHOUETTE_KEYS in the monster mesh builders (game3.js:937 stores the key and does not change geometry). Touch: an impact at the shape reveal. Smell: a class color of the family. Time: a lasting clock of the shape; the 260 ms verb frame does not count.

### C-157 — M4 touch to sound (Total Immersion)

Tree demo311 -> demo312. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/game3.js:548 — m4Touch resolves a row and calls sfx.impactSound. It writes no mesh or color.
- **sound: ABSENT.** builds/demo345/game3.js:552 — the only player is impactSound. That is the touch channel. M4 does not call uiSound, travelSound, or giverVoice.
- **touch: PARTIAL.** builds/demo345/game3.js:267 — IMPACT_MATERIALS includes M9 water (line 277) and A8/A9/A10. m4Touch (548) plays impactSound for rows with a seam, including river entry m4Touch(66) and m4Touch(102) at game3.js:11617. M4_ROWS with seam null (game3.js:412-448) return null at 453. game3.js:18163 puts m4Touch(123) inside a comment, so the tuning sliders never touch.
- **smell: ABSENT.** builds/demo345/game3.js:367 — M4_ROWS name material and action. No scent class is applied in m4Touch.
- **taste: ABSENT.** builds/demo345/game3.js:548 — m4Touch returns the impact recipe or null. No shape field is set.
- **time: ABSENT.** builds/demo345/game3.js:323 — impactRecipe is pure in material, action, and force. No age or duration clock is M4's own (A6 duration is an option the caller may pass).

Work still open: Touch: play the seam-null rows (world geometry, palettes, sky, sand presence, flight, forms, death band, stroke, variants, and the rest listed at game3.js:412-448) and actually call m4Touch(123) — it is commented out at game3.js:18163. Sight, sound-as-is, smell, taste, and time: this pass assigns none of them.

### C-158 — M5 sound assignments (Total Immersion)

Tree demo312 -> demo313. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/game3.js:808 — m5Seam increments M5_SEAMS and optionally plays a shipped voice. No visual write.
- **sound: PARTIAL.** builds/demo345/game3.js:808 — family own records a counter and returns null (810). Own sites include landed strike 55/57/58/84 (832), swing row 45 (12294), and rows 107/110/126 (18616). Direct plays include ui accept (4158), giver complete (840), ui door (16763), and impact on the coin spew (20702). No m5Seam travel call. m5MeltDuration (823) has no caller.
- **touch: ABSENT.** builds/demo345/game3.js:814 — family impact calls sfx.impactSound, but that call is M5's sound assignment of a shipped impact, not a new touch grammar. The impact table is M4. Own rows do not play.
- **smell: ABSENT.** builds/demo345/game3.js:808 — m5Seam's families are own, ui, travel, giver, and impact. No scent class.
- **taste: ABSENT.** builds/demo345/game3.js:808 — the seam records a row id and plays or returns null. No shape.
- **time: ABSENT.** builds/demo345/game3.js:823 — m5MeltDuration would scale the hiss by stored flux, and nothing calls it. The function is not a live clock.

Work still open: Sound: the own rows (45, 55, 57, 58, 84, 107, 110, 126, and the CAND-LEGS own calls) only increment M5_SEAMS and return null, so their sound is the pre-existing one. No travel seam is called. Wire m5MeltDuration or drop it. Sight, touch, smell, taste, and time are not assigned by this pass.

### C-159 — Whistler carrier W-1 THE KEEPING (Total Immersion)

Tree demo313 -> demo314. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:9699 — rime flecks become visible when fleck.userData.stage <= the committed stage. game3.js:10175 sets the flicker halo tier from whistlerHaloAt(stage) (world.js:6190, 0.55 then 0.60, 0.67, 0.76). Flecks are built hidden at game3.js:8865.
- **sound: PRESENT.** builds/demo345/game3.js:1746 — whistlerWhistle reads whistleStage and spaces notes by whistleNoteMsAt(stage) at whistleNoteHz(i, stage). game3.js:10093 sets sfx.whistleStage from whistlerStageCommitted before the whistle. Stage cents run to -100 (world.js:6171).
- **touch: ABSENT.** builds/demo345/world.js:6158 — the keeping comment says nothing here touches his pose, his stillness, or the fight. whistlerKeepingStep (6194) returns age and stage only. No impactSound.
- **smell: ABSENT.** builds/demo345/world.js:6204 — rime material color is 0xe8ffff, not a SCENT_CLASSES entry. The halo step changes strength of the existing scent lerp, not the class.
- **taste: ABSENT.** builds/demo345/world.js:6194 — whistlerKeepingStep returns started, ageSec, stage, wasVisible. It does not change proportions or a silhouette.
- **time: PRESENT.** builds/demo345/world.js:6194 — whistlerKeepingStep adds dt to ageSec and commits the stage only when he was hidden and is now visible. Stages at 0, 20, 50, 90 s (world.js:6169). game3.js:10051 calls whistlerKeepingTick first each flicker frame. The absolute-stillness exemption is gone (game3.js:10234); the age clock still runs.

Work still open: Touch: an impact as the rime settles or the stage commits. Smell: a scent class for the keeping (the rime hex is not one). Taste: a shape that changes with stage. L6 may silence the whistle by day; that gate is L6, not a missing stage in the tune.

### C-160 — Melt sound W-2 (Total Immersion)

Tree demo314 -> demo315. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: ABSENT.** builds/demo345/game3.js:663 — playMeltVoice plays swell, noise, tone, and glide. It does not write a mesh. The terrain change at the press is applyMelt, which predates this voice.
- **sound: PRESENT.** builds/demo345/game3.js:672 — a melt recipe plays r.hiss through kit.swell, then grains and a glide. game3.js:12604 calls sfx.meltVoice on a successful press. game3.js:3905 calls sfx.warmBreath on the first warm. Refuse uses the shorter breath (12663).
- **touch: ABSENT.** builds/demo345/game3.js:12597 — the press comment says W-2 replaces the Q2 M7/A6 hiss and the melt now sounds ONLY through this voice. M7 frequencies are read inside meltRecipe (609) but impactSound is not called at the press.
- **smell: ABSENT.** builds/demo345/game3.js:663 — playMeltVoice takes a stage and cell counts. No scent class is passed or painted.
- **taste: ABSENT.** builds/demo345/game3.js:607 — meltRecipe returns filter, grains, and glide fields. No shape primitive.
- **time: ABSENT.** builds/demo345/game3.js:629 — glide length grows with melt cap inside one voice envelope. That is the sound's decay, not a world clock. The flow-over-ticks carrier is M2 (stepMeltFlow).

Work still open: Touch: call impactSound with M7 at the melt (the press explicitly dropped that call). Sight: a visual that this voice adds. Smell: a class color on the hiss. Taste: a shape of melt versus set. Time: a clock of the voice other than its envelope; do not count M2's flow here.

### C-161 — Lighting L3 Glow That Gives Light (Total Immersion)

Tree demo315 -> demo316. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:6758 — createGlowPool adds POOL_K PointLights once. game3.js:6793 stepGlowPool places them on the nearest clusters and sets intensity from GLOW_BASE_INTENSITY. game3.js:6876 creates the pool. game3.js:20223 calls stepGlowPool every frame.
- **sound: ABSENT.** builds/demo345/game3.js:6793 — stepGlowPool writes light intensity and position. No sfx call in the function.
- **touch: ABSENT.** builds/demo345/game3.js:6793 — the pool does not call impactSound. Contact with a glowing block is not this pass.
- **smell: ABSENT.** builds/demo345/game3.js:6776 — glowColorFor returns GLOW_EMBER_COLOR, GLOW_DEEPSTONE_COLOR, or the realm accent. Those are not SCENT_CLASSES. Living lights are BIOLUM, added later in the same loop.
- **taste: ABSENT.** builds/demo345/game3.js:6760 — each slot is a PointLight. No mesh shape is built for the glow.
- **time: PRESENT.** builds/demo345/game3.js:6841 — gain eases toward 0 or 1 by dtMs/GLOW_FADE_MS (250 ms) so a slot fades instead of popping. Repool runs on GLOW_REPOOL_MS (500) when the camera has moved (game3.js:6806). The same slots are held across frames.

Work still open: Sound: a voice of the pool light. Touch: an impact when a glow is selected. Smell: a scent class on ember, crystal, or deepstone light (L3's own colors are not classes). Taste: a shape of the light.

### C-162 — M5b sound remainder

Tree demo316 -> demo317. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/game3.js:9352 — the M5b sites call sfx.uiSound or sfx.signatureVoice. They do not write a mesh.
- **sound: PARTIAL.** builds/demo345/game3.js:9352 — row 11 uiSound preview. game3.js:10297 rows 59 and 125 signatureVoice on the stance edge. game3.js:12757 row 51 uiSound fold. game3.js:15995 row 49 press, 16398 row 31 accept, 17777 row 53 preview, 18900 row 37 press, 9938 row 79 signatureVoice. game3.js:14175 row 74 names the shipped rift release and says no second sound is made.
- **touch: ABSENT.** builds/demo345/game3.js:10294 — the threat announcement is signatureVoice, not impactSound. M5b does not add an impact row.
- **smell: ABSENT.** builds/demo345/game3.js:9352 — uiSound preview takes a brightness value. No scent class is set at the M5b sites.
- **taste: ABSENT.** builds/demo345/game3.js:18900 — the stroke tick is uiSound press after classification. No shape is assigned by the sound call.
- **time: ABSENT.** builds/demo345/game3.js:10295 — threatPresented fires once per stance and rearms when the stance ends. That is an edge latch, not an age.

Work still open: Sound: row 74 (game3.js:14175) does not call a player; it records the pre-existing rift release. Sight, touch, smell, taste, and time are not assigned by these remainder calls.

### C-163 — M4b touch remainder

Tree demo317 -> demo318. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: ABSENT.** builds/demo345/game3.js:526 — m4bTouch calls sfx.impactSound and counts m4bTouches. No visual write.
- **sound: ABSENT.** builds/demo345/game3.js:530 — the player is impactSound only. No uiSound, travelSound, or giverVoice in m4bTouch.
- **touch: PARTIAL.** builds/demo345/game3.js:526 — m4bTouch plays impactSound when m4bResolve has a seam. Live calls include forms (17254), flight grant (4938), bubble admission (10055), guardian hit (12160), post-boss (12506), Hall exit (12516), variants (18292), recall (19393), touch row (20161). seam-null rows 7, 11, 13, 46, 68, 75, 120, 122 return null (game3.js:498-505, 512).
- **smell: ABSENT.** builds/demo345/game3.js:484 — M4B_ASSIGN names material and action. No scent class is applied in m4bTouch.
- **taste: ABSENT.** builds/demo345/game3.js:526 — the return is the impact recipe. No shape field.
- **time: ABSENT.** builds/demo345/game3.js:508 — m4bResolve is pure in the row and ctx. No age or tick.

Work still open: Touch: the unseamed remainder (music wiring, portraits, x-factor toast, Joy hum, telemetry, landscape grid, music-flow, visual bar) still returns null. Sight, sound-as-is, smell, taste, and time are not assigned.

### C-164 — L6 nocturnal - The Breathing Day + nocturnal enemies

Tree demo318 -> demo319. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/world.js:635 — lightPhaseFor sets c = EE mod 4 and sunFactor 0.2, 1, 0.2, 0. game3.js:6954 viewLight returns phasedAppliedLight. game3.js:7348-7352 apply hemi color, sun color, sun.intensity, and sun position from that record. game3.js:6997 stepPhase remeshes on an EE rollover.
- **sound: PRESENT.** builds/demo345/world.js:1157 — nocturnalStateFor.call is night, silent, or day. game3.js:10218 sets sfx.voiceMode from that call before signatureVoice. game3.js:2017 withNightRegister drops every tone a fourth (NOCTURNAL_NIGHT_REGISTER 0.75). The whistler is silent by day (world.js:1122 nightOnlyCall).
- **touch: ABSENT.** builds/demo345/world.js:1163 — nocturnalAccelFor and nocturnalDamageFor scale numbers. They do not call impactSound.
- **smell: ABSENT.** builds/demo345/world.js:670 — phasedLightFor darkens the realm's own light record (L6_NIGHT_DARKEN 0.3). No SCENT_CLASSES write. Eye-shine hex is the existing kind color, applied later by biolum.
- **taste: ABSENT.** builds/demo345/world.js:1139 — nocturnalStateFor returns behavior, surge, and call. No shape field.
- **time: PRESENT.** builds/demo345/world.js:613 — epochEE is floor((unix - 1795327200) / 420) + 1. world.js:635 c = EE mod 4, constant inside one EE. game3.js:6977 l6SyncPhase advances only when epochEE changes, then stepPhase (6997) reapplies the sky.

Work still open: Touch: an impact on dawn, dusk, or a nocturnal wake. Smell: a scent class of the phase (the sky grade is light, not a class). Taste: a shape of day or night.

### C-165 — BA-1 proving-report surfaces

Tree demo319 -> demo320. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/game3.js:10783 — ba1RenderProving builds a section per proving kind into #proving-lines, with a title and the recipe lines. game3.js:10840 ba1BuildDoorPlaque adds a canvas plane on the telling door and ba1DrawDoorPlaque fills it.
- **sound: PRESENT.** builds/demo345/game3.js:10817 — ba1ProvingChannels calls sfx.uiSound for ui-family sections and sfx.coinDrop for the ladder, staggered by BA1_SEAM_GAP_MS. Specs at game3.js:1211-1218 name open, coin, open, and door.
- **touch: PRESENT.** builds/demo345/game3.js:10826 — the same open path calls sfx.impactSound(ba1TouchMaterial(t.material), t.action, t.force) per section. Materials resolve at 10812 (guardian kind, door wood, or the named id).
- **smell: PRESENT.** builds/demo345/game3.js:10794 — scentUiAccent(desc.accent) is applied as a 3px left border. Accents are S-METAL or S-GLIMMER, and S-DANGER when a check failed (game3.js:1261). The door plaque strokes the same accent (10861).
- **taste: ABSENT.** builds/demo345/game3.js:10793 — sec.dataset.family = desc.shapeFamily, and the comment says no family glyph exists. The drawn content is title and lines only.
- **time: ABSENT.** builds/demo345/game3.js:10757 — ba1CheckRecord returns null. ba1CheckLines (1223) therefore always says the way has not been checked, and the ageS clause never runs.

Work still open: Taste: draw the shapeFamily (FIGURE, ANGULAR, ROUND, POINTED) as a glyph; it is only a data attribute. Time: a live check age. ba1CheckRecord is hard-coded null, so ageS is never shown.

### C-166 — Bioluminescence at night (Wave 2)

Tree demo320 -> demo321. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/game3.js:7067 — biolumApplyBody multiplies emissiveIntensity and, when the glow k exceeds the halo, lerps emissive toward the kind hex. Called at game3.js:10190. game3.js:8016 builds a living moss bucket with emissive biolumMoss.hex. Living candidates join the L3 pool (game3.js:6814).
- **sound: ABSENT.** builds/demo345/game3.js:7067 — biolumApplyBody writes materials only. No sfx call in the biolum block (7013-7087).
- **touch: ABSENT.** builds/demo345/game3.js:7013 — the block says cast light rides the L3 pool and no light is created here. No impactSound.
- **smell: PRESENT.** builds/demo345/game3.js:7028 — biolumBodyRecipe takes SCENT_COLORS[kind] and the kind's SCENT_KIND_CLASS. game3.js:7039 moss uses SCENT_BLOCK_CLASS.MOSS (S-GROWTH) and SCENT_CLASSES[cls].hex as the emissive color written at game3.js:8027.
- **taste: ABSENT.** builds/demo345/game3.js:7025 — the recipe returns hex, k, ei, and light. No silhouette or primitive.
- **time: ABSENT.** builds/demo345/game3.js:7062 — biolumPhaseC reads lightPhaseFor(phaseEE).c. Strength is a lookup of L6's phase (BIOLUM_STRENGTH at 7013). Biolum has no age of its own.

Work still open: Sound: a night voice of the glow. Touch: an impact on a bioluminescent body. Taste: a shape of the glow. Time: a clock of biolum's own; the on/off state is L6's phase.

### C-167 — BA-2 world surfaces (rows 14/60/32)

Tree demo321 -> demo322. On exo: yes. Shipped: no. Cells not PRESENT: 1.

- **sight: PRESENT.** builds/demo345/game3.js:10658 — ba2RenderWorld clears #world-lines and appends parts and modules. game3.js:10681 writes the slope record into #sloperecord-lines. Sections are titles plus one line per fact.
- **sound: PRESENT.** builds/demo345/game3.js:10679 — modules call sfx.uiSound(mods.sound.arg) (open, recipe at 1332). game3.js:10690 the slope look calls sfx.travelSound(d.sound.arg, d.sound.opts) with travel rift preview (1348).
- **touch: PRESENT.** builds/demo345/game3.js:10677 — one impactSound per parts row (capped at 8) using parts.touch. game3.js:10679 and 10690 also call impactSound for modules (M8 A8) and the slope (M8 A8).
- **smell: PRESENT.** builds/demo345/game3.js:10640 — each parts row gets borderLeft from scentUiAccent(row.scent). ba2PartClass (world ages) returns S-COLD, S-STONE, S-EARTH, or S-GROWTH (game3.js:1279). Section accents are S-GLIMMER (1315, 1331, 1347).
- **taste: PRESENT.** builds/demo345/game3.js:10634 — MARK maps FILL, SHRINK, and SPLIT to ■ ▫ ◩. game3.js:10645 draws that mark in front of the parts line. dataset.glyph holds the verb name.
- **time: PARTIAL.** builds/demo345/game3.js:1308 — a kept build's line includes its epoch age. game3.js:1322 the modules marker uses the music bar phase, and ba2PollWorld (10667) redraws it while the section is open. The slope recipe (1334) has no age. Parts age is a fixed EE difference, not a ticking clock.

Work still open: Time: give the slope record a live age, and make the parts epoch age a running clock rather than a sentence. The module bar phase is the only live timer.

### C-168 — BA-3 the sand kept quick (row 64)

Tree demo322 -> demo323. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/game3.js:10707 — ba3SandWorkHost creates #sandwork, titled The sand, kept quick. ba3RenderSandWork (10725) fills #sandwork-lines from the recipe. ba3ShowSandWork shows it on the Workshop look.
- **sound: PRESENT.** builds/demo345/game3.js:10747 — on the look opening, sfx.warmBreath({}) plays. The recipe sound is family melt, stage warm (game3.js:1369), which is the W-2 breath.
- **touch: PRESENT.** builds/demo345/game3.js:10748 — the same open calls sfx.impactSound(desc.touch.material, desc.touch.action, desc.touch.force). The spec is M6, A8, force 0.25 (game3.js:1369).
- **smell: PRESENT.** builds/demo345/game3.js:10731 — scentUiAccent(desc.accent) is a left border. Accent is S-EARTH, or S-EMBER while any held cell is at melt (game3.js:1390).
- **taste: ABSENT.** builds/demo345/game3.js:10730 — el.dataset.verb = desc.shapeVerb, and the comment says no DOM verb glyph exists. SPLIT and FILL stay on the element data.
- **time: ABSENT.** builds/demo345/game3.js:10735 — ba3SandWorkTick re-reads counts (presses, warmed, cooled, unwritten). Those are tallies, not an age. The 120 ms poll (game3.js:3910) only refreshes the panel.

Work still open: Taste: draw shapeVerb (SPLIT or FILL) as a glyph; it is only dataset.verb. Time: an age of the sand work. The panel's 120 ms refresh is not a clock of the feature.

### C-169 — B-c grains (row 65, W-6)

Tree demo323 -> demo324. On exo: yes. Shipped: no. Cells not PRESENT: 2.

- **sight: PRESENT.** builds/demo345/game3.js:3860 — stepGrains reads sandGrainGlintAt at the drifted cell and rewrites face colors through grainFaceFactor, then tintChunkGroup. game3.js:20221 calls stepGrains every frame; the body runs on a 120 ms gate (3829).
- **sound: ABSENT.** builds/demo345/game3.js:3817 — playGrainVoice's so leg is impactSound(sand, A10, 0.3), and the to leg is A9. Both are the impact grammar. There is no ui, travel, or giver voice.
- **touch: PRESENT.** builds/demo345/game3.js:3842 — a gust onset calls playGrainVoice(sfx, so) (A10). A packing-class shift under the fox calls playGrainVoice(sfx, to) (A9) via impactSound (3821). Only while standing on sand.
- **smell: PRESENT.** builds/demo345/game3.js:3799 — grainScentWeights reads scentClassForBlock(SANDSTONE), which is S-EARTH, and mixes 0.65 of that hex into the drift lift (grainFaceFactor, 3806).
- **taste: ABSENT.** builds/demo345/game3.js:3806 — grainFaceFactor returns three color weights. No silhouette or voxel verb.
- **time: PRESENT.** builds/demo345/game3.js:3828 — stepGrains advances on a 120 ms cadence, and grainDriftOffsets(realm, tick) moves the glint field downwind. Packed ground holds; a gust carries faster (comment at 3784). The field is not stored.

Work still open: Sound: a voice of the drift that is not impactSound. The gust's A10 call is touch, already counted. Taste: a shape of a grain or of the drift.

### C-170 — M2 batch 1 - time carriers (rows 118/95/43/37)

Tree demo324 -> demo325. On exo: yes. Shipped: no. Cells not PRESENT: 5.

- **sight: PARTIAL.** builds/demo345/game3.js:18846 — stepStrokeTrail draws the stroke and fades it by strokeTrailOpacity over STROKE_FADE_MS (1800). Called at 20219. Melt flow dirties chunks when due blocks land (3774). Death-band ticks (world.js:4038) and the wade pulse have no picture.
- **sound: ABSENT.** builds/demo345/game3.js:3769 — stepMeltFlow calls applyMelt only. The stroke's uiSound at 18900 is marked M5b. The wade re-fire is m4Touch (11625), an impact. No M2 voice.
- **touch: PARTIAL.** builds/demo345/game3.js:11625 — while in the river, washCueWade re-fires m4Touch(66) when the pulse index advances. Rows 118, 95, and 37 do not call impactSound from the M2 block.
- **smell: ABSENT.** builds/demo345/world.js:2839 — meltFlowFor returns blocks per tick. No scent class in the four carriers.
- **taste: ABSENT.** builds/demo345/game3.js:18827 — strokeTrailOpacity is an alpha. The carriers do not set a silhouette.
- **time: PRESENT.** builds/demo345/world.js:2853 — meltFlowTick accrues depth on the 120 ms tick; stepMeltFlow runs from stepThermal (3898) after meltFlowOpen (12557). world.js:1496 deathBandStep counts down from 6 and is called at world.js:4038. world.js:1528 wadePulseAt steps every 960 ms; washCueWade (1536) and washCueTick (1545) run. game3.js:18830 strokeDurationMs is passed into classifyStroke (18889) and the trail fades after strokeRelease.

Work still open: Sight: a visible death-band hold and a visible wade pulse (both run without a picture). Sound: a voice of any of the four clocks. Touch: impacts for melt flow, death band, and the stroke (only the wade re-fires one). Smell and taste: none of the four assign them. Row 95's countdown is not read by the fight verdict (world.js:1492). Row 37's duration is received and no verdict reads it (game3.js:18822); the fade is the visible half.

### C-171 — CAND-LEGS-1 the cheap completions (rows 12/108/111/109, 28/54)

Tree demo325 -> demo326. On exo: yes. Shipped: no. Cells not PRESENT: 6.

- **sight: PARTIAL.** builds/demo345/game3.js:19647 — #btn-recall textShadow is candLegsRecallGlow(), an S-METAL glow. The bar and touch recall slots do the same (19338, 19354). Rows 12, 108, and 111 only call candLegsSm, which returns the class and does not paint.
- **sound: PARTIAL.** builds/demo345/game3.js:12010 — row 28 is m5Seam(28, own) beside captainRoar, and the comment says it is recorded, never doubled. game3.js:12505 row 54 is m5Seam(54, own) beside the sliders rise. Own returns null (808). Row 29 has site null (866).
- **touch: ABSENT.** builds/demo345/game3.js:845 — the pass says no sound or recipe is added. candLegsSm does not call impactSound. Recall's impact is M4b (19393), not this pass.
- **smell: PARTIAL.** builds/demo345/game3.js:869 — candLegsSm records the row and returns the class unchanged. Row 109's glow uses scentUiAccent of S-METAL (878). Rows 12 (5298), 108 (20705), and 111 (13429) only record a class the M3 floater or scentBlockGlow already painted.
- **taste: ABSENT.** builds/demo345/game3.js:859 — CANDLEGS1_ROWS name Sm or So legs. No shape or glyph is set.
- **time: ABSENT.** builds/demo345/game3.js:869 — candLegsSm increments CANDLEGS1_SEAMS. No age or schedule.

Work still open: Smell: rows 12, 108, and 111 must paint the class themselves; they only count a color M3 already draws. Sound: rows 28 and 54 are M5 own (no new player), and row 29 has no site. Sight: a picture for those record-only rows. Touch, taste, and time: this pass assigns none.

### C-172 — WATER - oceanic water

Tree demo326 -> demo327. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: PRESENT.** builds/demo345/game3.js:8038 — sea-realm chunks build a water strip (isSeaRealm). Sea cells use seaC, a mix toward S-WATER. game3.js:20407 stepWater bobs every waterMeshes strip and breathes opacity. game3.js:20222 calls it each frame.
- **sound: ABSENT.** builds/demo345/game3.js:20407 — stepWater sets opacity and position. It plays no voice. The dry-to-near pad at 20440 is scentSrEncounterForClass, which is the spaced-repetition schedule, not a water voice. The footfall is impactSound.
- **touch: PRESENT.** builds/demo345/game3.js:11599 — on a stride zero-crossing while waterNow.wet, sfx.impactSound(materialForBlockName(WATER), A8, 0.22). WATER maps to M9 (game3.js:316). Landing in water uses the same material (13301).
- **smell: PRESENT.** builds/demo345/world.js:407 — S-WATER hex 0x6888e8. game3.js:8044 mixes that hex into the open-sea color. game3.js:20451 sets the strip emissive to waterLightRecipe's hex, falling back to SCENT_CLASSES S-WATER. world.js:905 waterScentAt returns cls S-WATER.
- **taste: ABSENT.** builds/demo345/game3.js:8056 — the water mesh is a flat quad strip. No shape recipe or silhouette is applied.
- **time: ABSENT.** builds/demo345/game3.js:20458 — waterShimmerWith rewrites vertex color. The bob is a sine of now (20416). Both are shimmer of the existing surface, not an age or stage of the sea.

Work still open: Sound: a water voice that is not the M9 footfall and not the S-WATER scent pad. Taste: a shape of the sea. Time: a clock of the water other than the bob and the shimmer.

### C-173 — WHISTLER-REWORK - the stop struck, the prowl built

Tree demo327 -> demo328. On exo: yes. Shipped: no. Cells not PRESENT: 4.

- **sight: PRESENT.** builds/demo345/world.js:4151 — on the non-burst half, flickerShiftAim sets the aim and steps = flickerProwlPace (0.5 of glimmer pace, world.js:6050). Within strike reach he takes flickerRingPoint (4164). game3.js:9660 advances the gesture clock only while he moves and swings the legs. He also breathes (game3.js:10234); the stillness exemption is gone.
- **sound: ABSENT.** builds/demo345/world.js:4152 — the prowl block sets aim and pace. It does not call a voice. The whistle remains the glimpse path (game3.js:10089), which is the keeping, not this rework.
- **touch: ABSENT.** builds/demo345/world.js:4155 — flickerProwlPace returns a speed. No impactSound in the prowl branch.
- **smell: ABSENT.** builds/demo345/world.js:6031 — the rework comment replaces the held stop with the prowl. No scent class is set in that block.
- **taste: ABSENT.** builds/demo345/world.js:6063 — flickerShiftAim returns a cell. The body mesh is unchanged by the rework.
- **time: PRESENT.** builds/demo345/world.js:4146 — pos = clock % flickerCycleTicks, burst for FLICKER_BURST_TICKS (3) then prowl for 6 (10 if snared). world.js:6043 the length is 3+6. The clock increments every hunt tick (4150). The second half is travel across those ticks, not a held stop.

Work still open: Sound: a voice of the prowl (the whistle is the keeping, not this beat). Touch: a footfall of the prowl pace. Smell: a class of the prowl. Taste: a shape that changes between dash and prowl. The removed stop is not work to restore.

### C-174 — SCENT-SPACED-REPETITION - pads replay on a spaced-repetition schedule

Tree demo328 -> demo329. On exo: yes. Shipped: no. Cells not PRESENT: 3.

- **sight: ABSENT.** builds/demo345/game3.js:9600 — scentSrEncounter returns a Hz or null. The callers play sfx.scentPad. They do not write a mesh. The halo color is the earlier scent path.
- **sound: PRESENT.** builds/demo345/game3.js:10202 — on the first encounter of a monster id, scentSrEncounterForKind may return Hz and sfx.scentPad(scentHex, padHz) plays. Muffin pickup does the same (11287). Water arrival does it for S-WATER (20440). scentPad (1859) plays the class Hz and its octave. Flicker returns null (9616) and is not counted.
- **touch: ABSENT.** builds/demo345/game3.js:9600 — the encounter updates e, p, since, and ls, then returns Hz. No impactSound.
- **smell: PRESENT.** builds/demo345/game3.js:9602 — the pad Hz is scentPadHz(classId), the class degree. The played call passes the class or kind hex (scentHex at 10203, S-SWEET at 11287, waterNear.hex at 20440). The color shown with the pad is that class.
- **taste: ABSENT.** builds/demo345/game3.js:9587 — the schedule state is encounters, pads heard, and session ordinal. No shape.
- **time: PRESENT.** builds/demo345/game3.js:9587 — gaps are 1, 2, 4, 8 encounters and later pads also wait on a session ordinal (SCENT_SR_SESSION_GATE). scentSrBegin increments the session at the first encounter (9629). After five pads, replays stop (9606). The ladder is stored on the identity.

Work still open: Sight: a visual that this schedule adds (the halo is M3). Touch: an impact when a pad is due. Taste: a shape of a learned class. The flicker exemption (scentPadGate and scentSrPadForKind return null) is intentional and is not missing work.

