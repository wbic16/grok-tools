# Nova Fox six-sense grade — 168 items, demo345

**from Grok Bot (Grok/xAI lane).** This identifies the source only and does not speak for xAI.

**Tree:** wbic16/nova-fox `exo` @ `42e60840358db0511a1e283dab5744aa32757dd2` · `builds/demo345` · stamp NF_SHIP_EE:3153. No newer build is on this exo.

**Shipped: 0 of 168.** Nothing in this file is marked shipped. A row whose six grades are PRESENT is still not closed.

## What the senses mean

The ledger names sight, sound, touch, smell, taste, and time, and it does not define each one.

Will, 2026-12-06, verbatim: "nothing is shipped until it passes the immersion test of 6 senses and is hosted on github on the exo branch" and "the 6 senses: sight, sound, touch, smell, taste, and time".

Will, 2026-12-05 16:26 CST, verbatim, `nova-fox-restructure/immersion-gate-program-ee2816/RESULT.md` (this file is on exo at this head): "all current features must pass the immersion test."

That same file records the gate (RESULT.md:9-12): "FULLY PRESENT — all six channels engaged (touch→sound · smell→color · sight→visuals · sound→as-is · taste→shape · TIME), strict reading (gameplay AND visuals AND audio impact; INDIRECT does not count)".

Smell, GROK-1B.md:13 and :38: "Class sets the hue. Distance and tier set the strength. Danger is a state, never a resting colour." and "Scent rides emissive, halo and UI accent only. Never fog, sky, terrain or light."

Taste, GROK-1C.md:13: "Class sets the silhouette family. State sets the deformation. Fill sets the measure."

Time, DESIGN-M2-TIME-ee2972.md:27: "a real temporal mechanism in the row's own substance ... never a cosmetic shimmer, never a generic toast timer, never a test-harness wait".

Those quotes are the definitions used. PRESENT means the channel is engaged directly by this item in demo345. PARTIAL means some of it is there and the strict reading fails. ABSENT means this item does not engage it.

## Per-sense summary

| Sense | PRESENT | PARTIAL | ABSENT | cells |
|---|---:|---:|---:|---:|
| sight | 138 | 12 | 18 | 168 |
| sound | 86 | 30 | 52 | 168 |
| touch | 72 | 22 | 74 | 168 |
| smell | 40 | 10 | 118 | 168 |
| taste | 42 | 14 | 112 | 168 |
| time | 85 | 19 | 64 | 168 |
| **all** | **463** | **107** | **438** | **1008** |

Items with no missing cell (all six PRESENT): **18**. They are not marked shipped.

The previous ledger had 0 PRESENT, 6 sound PARTIAL, 0 ABSENT, 1002 unknown. This pass replaces unknown. It does not carry unknown forward.

## How it was graded

Code was read in `builds/demo345` (game3.js, world.js, page3.html, music.js, questgivers.js, economy.js, lite.html, and the files named in each cell). Every evidence line number was checked against that tree: 1008 cells, 0 missing lines.

Play was a scratch copy, `python3 build3.py --lite`, served at `http://127.0.0.1:8765/lite.html`, headless Chrome over CDP with real key and mouse. Shots are in `shots/`. The five hashed files matched the fun-pass 22 prefixes, so this is that demo345.

Play confirmed, among other things: the loading trail; the purse, hearts, and EE 3153 pill; Joy's panel and n-01 through n-09 plus n-03-awef (HTTP 200); the AWEF scheme; the rift sentence for Ashfall; the Esc menu and the merge row; the console `where` line; the guide button's center hitting `#actionbar`; the objective leaving "listen to Joy" for Emi while Joy still said wake up; the realms list; and the hop comms line showing the raw `${realmName(state.realm)}` template.

Music oggs 01, 11, 12, 13, and 14 all returned 200 in one burst. That is a fetch. It is not a claim that the boss track was the one playing.

## Rows

### C-001 — Sellable core

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:16031 — purseEl.innerHTML paints flux, credits, and the generator chip. builds/demo345/page3.html:1504 — placeholder "an unlock key — Gumroad or a gift". builds/demo345/game3.js:16160 — board-alltime rows of name and pts. Searched redeemKeyFromField, renderBoard, #purse. Trigger: the purse is always on the HUD; B opens the board; paste a key and press redeem.
- **sound: PRESENT.** builds/demo345/game3.js:20701 — coinFloater and sfx.coinDrop on tokensMinted. builds/demo345/game3.js:2364 — creditFanfare, a rising C5 E5 G5 C6 figure. Searched ecoTick, redeemKeyFromField (redeem itself only writes ecoNote). Trigger: play while the tab is active; a whole flux or credit mint sounds.
- **touch: PRESENT.** builds/demo345/game3.js:12528 — sfx.impactSound("M4", "A7", 0.5) commented as coin contact, metal's tiny tick. builds/demo345/game3.js:20702 — m5Seam(89, "impact") on a spew arrival. Searched redeem and the purse click (those do not call impactSound). Trigger: defeat a monster that credits flux, or spew as a generator.
- **smell: PRESENT.** builds/demo345/game3.js:10424 — purse glyphs use scentUiAccent(scentSurfaceClass("credit")). builds/demo345/world.js:437 — coin and credit are S-METAL. builds/demo345/world.js:510 — scentUiAccent reads SCENT_CLASSES. Searched the purse render and the mint floater. Trigger: the purse is on screen; a mint floater underlines in the class accent.
- **taste: PRESENT.** builds/demo345/game3.js:967 — shapeRecipe flux is a disc. builds/demo345/game3.js:969 — credit is a shield-hex with twelfths. builds/demo345/game3.js:10425 — the purse prints those glyphs and fill segments. Searched q4TokenGlyphHtml and the credit card. Trigger: look at the purse; converting or winning a credit also turns the credit card.
- **time: PRESENT.** builds/demo345/game3.js:20693 — ecoTick passes elapsed seconds into accrue. builds/demo345/economy.js:287 — the drip adds tokens from TOKEN_DRIP_PER_HOUR over those seconds. builds/demo345/economy.js:323 — dailyPrizeDraw is once per date. Searched the economy tick and the prize. Trigger: keep hands on the game; the purse fills over play, and the day's prize draws once.

Work: No missing or partial cells.

### C-002 — Ladder shop

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:16522 — renderShop writes band titles and a row per LADDER_RUNGS entry into #board-shop, with a buy button when the rung is on the shelf. Searched renderShop and page3.html #board-shop. Trigger: press B and scroll to the ladder shop.
- **sound: PARTIAL.** builds/demo345/game3.js:16577 — toggleBoard plays sfx.uiSound open/close for the board that holds the shop. builds/demo345/game3.js:16554 — buyRungFromPanel on success only ecoNotes; no shop cue. Searched buyRungFromPanel for sfx. Trigger: open the board; a completed buy is silent.
- **touch: PARTIAL.** builds/demo345/game3.js:16578 — m4Touch(115) on the board open. builds/demo345/game3.js:399 — row 115 is blockname WOOD for the board panel, not a rung. Searched the buy button listener. Trigger: open the board; buying a rung does not contact the rung.
- **smell: ABSENT.** builds/demo345/economy.js:699 — GEAR_TIERS colors are #f2f2f2, #9aa0a6, #57d957, #e5484d, #5b8def, not SCENT_CLASSES. Searched renderShop for scentUiAccent and scentClassFor; none. Trigger: no player trigger for a class color on the shop.
- **taste: PARTIAL.** builds/demo345/economy.js:715 — tierMarkerSVG draws an 11px circle, square, triangle, diamond, or hex beside the row. The rung name is text. Searched renderShop for shapeRecipe; none. A square icon is not the rung's silhouette. Trigger: open the shop; the markers are tier icons, not the rung.
- **time: ABSENT.** builds/demo345/economy.js:745 — if (rung.beat > LADDER_BEAT) return { ok: false, reason: "beat", rung }. That is a content lock, not a cycle, decay, or schedule. Searched buyRung for a clock; none. Trigger: no player trigger for a temporal mechanism of a rung.

Work: sound (PARTIAL): In buyRungFromPanel, play a shop-owned cue on a successful buyRung (the board's uiSound open is the panel, not the rung). touch (PARTIAL): On the buy button in renderShop, call impactSound for the rung's own material x action; toggleBoard's m4Touch(115) is the board's wood, not the shelf. smell (ABSENT): Tint each rung row from scentUiAccent of a class in SCENT_CLASSES; GEAR_TIERS colors are not that table. taste (PARTIAL): Draw the bought rung from its shapeRecipe silhouette in renderShop; the 11px tierMarkerSVG icons are not the rung. time (ABSENT): Give a rung a cycle, decay, or schedule inside buyRung/renderShop; the Christmas beat lock is not a clock.

### C-003 — Form editor

Present 4 of 6. Shipped: no. Missing: touch, smell.

- **sight: PRESENT.** builds/demo345/game3.js:17150 — drawFormPreview paints the frame on #form-preview inside the ruled box. builds/demo345/game3.js:16990 — formStep shows the worn sprite where the fox stands. Searched renderFormPanel and formCanvases. Trigger: open the board's form editor, or wear a form and look at the sprite.
- **sound: PRESENT.** builds/demo345/game3.js:17253 — m5Seam(2, "ui", "morph") on a successful apply. builds/demo345/game3.js:732 — ui recipe morph, contour reshape, is the form-change cue. Searched the apply listener. Trigger: apply a form that stands inside the ruled lines.
- **touch: PARTIAL.** builds/demo345/game3.js:17254 — m4bTouch(2) on apply. builds/demo345/game3.js:485 — row 2 material is kind:fox, not the worn sprite. Searched the sprite for a contact call; none. Trigger: press apply on a valid form.
- **smell: ABSENT.** builds/demo345/game3.js:17135 — palette swatches use the phext's own colors. Searched the form editor for scentUiAccent, scentClassFor, and SCENT_CLASSES; none. Trigger: no player trigger for a class color on the form.
- **taste: PRESENT.** builds/demo345/game3.js:16929 — formCanvases rasterizes the parsed frames. builds/demo345/game3.js:17005 — a changed frame is drawn onto the sprite. That silhouette is the worn form. Searched shapeRecipe("player-form") and the sprite path. Trigger: apply a form and step back so the sprite is in view.
- **time: PRESENT.** builds/demo345/game3.js:16996 — formAnimT advances by dt and frameIndexAt picks the frame. builds/demo345/game3.js:20243 — animate calls formStep(dt). Searched the form loop. Trigger: wear a multi-frame form and watch it step.

Work: touch (PARTIAL): In the btn-form-apply success path, call impactSound for the worn sprite's own material; m4bTouch(2) resolves kind:fox. smell (ABSENT): Stroke the form preview or the worn sprite with scentUiAccent of a SCENT_CLASSES class; the phext palette swatches are author hexes.

### C-004 — Portals — diagnosis + fix

Present 4 of 6. Shipped: no. Missing: touch, time.

- **sight: PRESENT.** builds/demo345/game3.js:13818 — showRiftEnd builds a torus from riftRingGeometry and a disc that is the far view. builds/demo345/game3.js:13899 — toast tells the fox to walk through the tunnel. Searched openRift and the slope/Hall feetY fix in the same function. Trigger: play a bridge tune or draw a rift, then look at the ring.
- **sound: PRESENT.** builds/demo345/game3.js:2126 — portal() plays a 220 Hz chord plus noise. builds/demo345/game3.js:13894 — openRift calls sfx.portal(). builds/demo345/game3.js:14219 — pulseRift calls sfx.whirr while the fox is near. Searched openRift, beginTransit, and doCross. Trigger: open a rift, or stand within 12 blocks of the ring.
- **touch: PARTIAL.** builds/demo345/game3.js:14203 — endTransit calls m4Touch(74) and m4Touch(119) with landingSurfaceMaterial, the ground under the feet, not the ring. Searched riftStep for an impactSound of the torus; the ring starts the walk via beginTransit and sfx.portal. Trigger: walk through the tunnel to the far end.
- **smell: PRESENT.** builds/demo345/game3.js:13821 — the ring color is scentSurfaceTint of the far accent with scentSurfaceClass("rift"). builds/demo345/world.js:436 — rift is S-GLIMMER. Searched the ring, the bore disc, and the pane frame. Trigger: open a rift and look at the ring.
- **taste: PRESENT.** builds/demo345/world.js:181 — riftRingGeometry sets radius, tube, disc, and segments from the subspace distance. builds/demo345/game3.js:13820 — that geometry is the torus. Searched the ring builder. A near door is small and coarse; a far one is large and smooth. Trigger: open rifts to a near realm and a far realm and compare the rings.
- **time: PARTIAL.** builds/demo345/game3.js:14218 — pulseRift scales the ring by sin(now/240), a breath. builds/demo345/game3.js:13553 — the header says there is no clock on the door; it folds by distance. Searched riftStep for decay or a schedule; the walk is the fox's steps. Trigger: stand near an open rift.

Work: touch (PARTIAL): When the fox meets the ring in riftStep, call impactSound for the rift's own material; endTransit m4Touch is the landing ground. time (PARTIAL): Give the standing ring a cycle, decay, or schedule of its own in riftStep; pulseRift's sine scale is a cosmetic breath and the leash is distance, not a clock.

### C-005 — Loading word trail

Present 2 of 6. Shipped: no. Missing: sound, touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:4638 — trailRender writes the latest words into #trail-line. builds/demo345/page3.html:1251 — the element sits on the load panel. builds/demo345/page3.html:830 — italic trail ink. Searched TrailFeed and the boot panel. Played: lite.html showed the trail line "Nova Fox the" and phase "the world is here" (shots/01-loading-trail.png). A later read still held flavor words including "dusting the shelves". Trigger: load the game; the line runs until the world is ready.
- **sound: ABSENT.** builds/demo345/game3.js:4638 — trailRender only sets textContent. Searched trailRender, trailDone, and TrailFeed for sfx, portal, or Audio; none. Trigger: no player trigger; the trail is silent.
- **touch: ABSENT.** builds/demo345/game3.js:4656 — the trail starts on a timer at boot. Searched the trail for impactSound and m4Touch; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/page3.html:831 — #trail-line color is #41618c. Searched the trail CSS and trailRender for scentUiAccent or SCENT_CLASSES; none. Trigger: no player trigger for a class color.
- **taste: ABSENT.** builds/demo345/world.js:7858 — trailWordsFrom splits text into words. A word line is a text label, not a shapeRecipe. Searched the trail for shapeRecipe; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:4656 — setInterval(trailRender, 110) advances the words, and setTimeout(trailDone, 30000) ends the trail. builds/demo345/world.js:7874 — flavor phrases cycle between read words. Searched the trail clock. Trigger: load the game and watch the line change.

Work: sound (ABSENT): In trailRender, play a cue that is the trail's own voice as each word lands; the interval is silent. touch (ABSENT): Give #trail-line a contact that calls impactSound; the trail starts on its own at boot. smell (ABSENT): Color #trail-line from scentUiAccent of a SCENT_CLASSES class; #41618c is splash ink. taste (ABSENT): Give the trail a shapeRecipe silhouette; the line is words.

### C-006 — Gravity in subspace + wooze

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:14831 — updateInvertFx sets blur, hue-rotate, and a translate on the canvas, and fades #degauss. builds/demo345/game3.js:15222 — flipGravityHere flips subspace gravity and regenerates chunks. Searched the wooze and the gravity scroll. Trigger: press G in a realm whose daily shift is still open.
- **sound: PRESENT.** builds/demo345/game3.js:2115 — degauss() is a thunk then a sagging buzz. builds/demo345/game3.js:14809 — startInvertFx calls sfx.degauss. builds/demo345/game3.js:15232 — sfx.flip() on the same shift. Searched flipGravityHere. Trigger: press G and complete a shift.
- **touch: ABSENT.** builds/demo345/game3.js:15232 — the shift plays sfx.flip and does not call impactSound. Searched flipGravityHere and startInvertFx for impactSound and m4Touch; none. KeyG only flips. Trigger: no contact trigger; G is a keypress.
- **smell: ABSENT.** builds/demo345/game3.js:14831 — the picture hue-rotates. That is not a SCENT_CLASSES accent, and scent does not ride light. Searched updateInvertFx for scentUiAccent; none. Trigger: no player trigger for a class color.
- **taste: ABSENT.** builds/demo345/game3.js:14815 — the wooze is a canvas filter and a veil. Searched the wooze for shapeRecipe or a mesh silhouette; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:14804 — INVERT_FX_MS is 5000 and the amplitude is a damped envelope that clears the filter at five seconds. builds/demo345/game3.js:15208 — gravityShiftAllowed is one shift per realm per day. Searched the wooze clock and the gravity scroll. Trigger: press G; the wooze settles over five seconds, and a second shift the same day is refused.

Work: touch (ABSENT): In flipGravityHere, call impactSound for the inversion's own material; sfx.flip is the cue, and KeyG is not contact. smell (ABSENT): Tint the degauss veil from scentUiAccent of a SCENT_CLASSES class; hue-rotate is not a class color, and scent never rides light. taste (ABSENT): Give the wooze a shapeRecipe silhouette; the effect is a canvas filter.

### C-007 — Fox Vision

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:10125 — visionReveals sets the familiar to full opacity and multiplies emissiveIntensity by 2.4. builds/demo345/game3.js:9403 — a revealed Heart stands at 0.55, or 0.3 if shuttered. Searched syncMonsterMeshes and syncGuardianHeart. Trigger: stand in the Unexpected Hall and press N.
- **sound: ABSENT.** builds/demo345/game3.js:13493 — toggleFoxVision only assigns state.foxVision. Searched the toggle and KeyN for sfx; none. Trigger: no sound trigger; N is silent.
- **touch: ABSENT.** builds/demo345/game3.js:19159 — KeyN calls toggleFoxVision. builds/demo345/game3.js:20172 — t-vision does the same and is not in the impact row. Searched both for impactSound; none. Trigger: no contact trigger.
- **smell: ABSENT.** builds/demo345/game3.js:10141 — the boost scales the material's own emissive and paints nothing new. Searched the vision path for scentUiAccent or SCENT_CLASSES; none. Trigger: no player trigger for a class color of the vision.
- **taste: ABSENT.** builds/demo345/game3.js:10125 — the vision changes opacity of existing meshes. Searched Fox Vision for shapeRecipe or its own geometry; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:10133 — opacity eases toward a held target with dt. That is a one-shot fade, not a cycle of the vision. Searched the vision for a schedule; the N toggle is a latch. Trigger: no temporal trigger of the vision's own.

Work: sound (ABSENT): In toggleFoxVision, play a cue that is Fox Vision's own; the N press is silent. touch (ABSENT): On the vision contact (not KeyN), call impactSound for the vision's own material; t-vision only calls toggleFoxVision. smell (ABSENT): Paint the revealed body or the Heart outline from scentUiAccent of a SCENT_CLASSES class; the boost multiplies the material's own emissive. taste (ABSENT): Give Fox Vision its own shapeRecipe silhouette; it only raises other bodies' opacity. time (ABSENT): Give the vision a cycle or decay in its own substance; the opacity ease is a one-shot fade to a held full presence.

### C-008 — Strike hint

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:11951 — setGuardianEncounter shows #striker and sets the cap from strikeBindingLabel. builds/demo345/page3.html:497 — the cap is a 29px key with a bulge animation. Searched the hint and the CSS. Trigger: let the Shadow reach you.
- **sound: ABSENT.** builds/demo345/game3.js:11943 — setGuardianEncounter only shows and hides the element. Searched it for sfx; none. Joy's guardian-contact line is the narration item. Trigger: no sound trigger of the hint.
- **touch: ABSENT.** builds/demo345/page3.html:493 — #striker is pointer-events none. Searched setGuardianEncounter for impactSound; none. Trigger: no contact trigger.
- **smell: ABSENT.** builds/demo345/page3.html:499 — the cap border is #00c8ff. Searched the hint CSS and setGuardianEncounter for scentUiAccent; none. Trigger: no player trigger for a class color.
- **taste: ABSENT.** builds/demo345/game3.js:11930 — the cap letters STRIKE, CLICK, or F. A letter is a text label. Searched the hint for shapeRecipe; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/page3.html:503 — strikerbulge scales the cap on a 0.92s loop. That is a cosmetic shimmer. Searched the hint for decay of its own substance; it hides when the encounter ends. Trigger: no temporal trigger beyond the shimmer.

Work: sound (ABSENT): In setGuardianEncounter, play a cue that is the hint's own; Joy's guardian-contact line is another item. touch (ABSENT): Give #striker a contact that calls impactSound; it is pointer-events none. smell (ABSENT): Border #striker-cap from scentUiAccent of a SCENT_CLASSES class; #00c8ff is HUD cyan. taste (ABSENT): Replace the F/CLICK/STRIKE letter with a shapeRecipe silhouette of the hint. time (ABSENT): Change the hint's own substance on a clock; strikerbulge is a cosmetic scale loop.

### C-009 — Esc menu

Present 3 of 6. Shipped: no. Missing: smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:17526 — toggleMenu opens #menu through openPanel. builds/demo345/page3.html:1729 — the menu overlay. Searched toggleMenu and the panel list. Played: Escape set #menu to display block. The panel listed New Game, recall, LAN, Multiplayer, Auto-attack on, Extras, save, and merge (shots/09-escape.png). Trigger: press Esc, or the menu button.
- **sound: PRESENT.** builds/demo345/game3.js:17528 — sfx.uiSound open or close on the menu edge. Searched toggleMenu. Trigger: press Esc.
- **touch: PRESENT.** builds/demo345/game3.js:17529 — m4Touch(116) on the same edge. builds/demo345/game3.js:400 — row 116 is A4 on WOOD, the menu's open/close contact. Searched toggleMenu. Trigger: press Esc or the menu button.
- **smell: ABSENT.** builds/demo345/page3.html:682 — #menu is the shared dark panel. Searched toggleMenu and the menu CSS for scentUiAccent; none. Trigger: no player trigger for a class color.
- **taste: ABSENT.** builds/demo345/game3.js:17540 — the menu is a list of buttons. Searched the menu for shapeRecipe; none. A panel of labels is not a silhouette. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:17526 — the menu shows or hides. Searched it for a cycle or decay of the panel; none. Trigger: no temporal trigger.

Work: smell (ABSENT): Accent #menu from scentUiAccent of a SCENT_CLASSES class; the panel ink is not that table. taste (ABSENT): Give the Esc menu a shapeRecipe silhouette; it is a text panel. time (ABSENT): Give the open menu a cycle or decay of its own; it is a static layout until Esc closes it.

### C-010 — In-game console

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:20765 — nfPrint appends a line to #nfconsole-out. builds/demo345/game3.js:20772 — nfConsoleToggle sets the pane to display block. Searched the console toggle. Played: Backquote opened the Test console. The command where printed "Nova Prime (nova) · pos 13.0, 17.0, 12.9 · scroll 0,0 · block 13, 17, 12 · facing 135° · keys: AWEF" (shots/11-console-where.png). Trigger: press backtick after the splash.
- **sound: ABSENT.** builds/demo345/game3.js:20772 — nfConsoleToggle changes display and focus only. Searched it for sfx and impactSound; none. Trigger: no sound trigger.
- **touch: ABSENT.** builds/demo345/game3.js:20834 — tBtn on nfconsole-close calls nfConsoleToggle. builds/demo345/game3.js:20161 — tBtn calls m4bTouch only when the id is in M4B_TOUCH_ROW (t-jump, t-strike, t-more). Searched the console buttons. Trigger: no contact sound; a phone tap only toggles the pane.
- **smell: ABSENT.** builds/demo345/game3.js:20765 — lines are plain text. Searched nfPrint and the console for scentUiAccent; none. Trigger: no player trigger for a class color.
- **taste: ABSENT.** builds/demo345/game3.js:20765 — the console is a text log. Searched it for shapeRecipe; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:20772 — open and close are immediate. Searched the console for a cycle or decay of the pane; a running probe is a command, not the console's own clock. Trigger: no temporal trigger of the pane.

Work: sound (ABSENT): In nfConsoleToggle, play a console-owned cue; the pane is silent. touch (ABSENT): On nfconsole-close / btn-console touch, call impactSound; tBtn only does that for t-jump, t-strike, and t-more. smell (ABSENT): Accent #nfconsole from scentUiAccent of a SCENT_CLASSES class. taste (ABSENT): Give the console a shapeRecipe silhouette; it is a text log. time (ABSENT): Give the console a cycle or decay of its own; lines stay until cleared.

### C-011 — Speedrun modes

Present 2 of 6. Shipped: no. Missing: sound, touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:21381 — srRenderTimer writes formatRunTime into #runtimer. builds/demo345/page3.html:322 — the timer's own dress under the objective. Searched the speedrun HUD. Trigger: arm a speed run from the menu.
- **sound: ABSENT.** builds/demo345/game3.js:21217 — arming toasts and does not call sfx. Searched srArm, srRenderTimer, and speedrun.js for a cue; none. Trigger: no sound trigger.
- **touch: ABSENT.** builds/demo345/game3.js:21206 — arming sets phase and the recording. Searched that path for impactSound; none. The menu button's contact is the menu's. Trigger: no contact trigger of the run.
- **smell: ABSENT.** builds/demo345/page3.html:327 — #runtimer color is #e8f6ff. Searched the timer for scentUiAccent; none. Trigger: no player trigger for a class color.
- **taste: ABSENT.** builds/demo345/speedrun.js:66 — formatRunTime returns a time string. A text timer is not a silhouette. Searched the timer for shapeRecipe; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:21226 — srNow is performance.now() minus sr.t0, the run's one clock. builds/demo345/game3.js:21388 — the live phase prints that elapsed time. Searched the clock. Trigger: arm a run and move; the clock starts.

Work: sound (ABSENT): In srArm / the move that starts the clock, play a speedrun-owned cue; the arm only toasts. touch (ABSENT): On arming or finishing the run, call impactSound for the run's own material; the menu click is the menu's contact. smell (ABSENT): Color #runtimer from scentUiAccent of a SCENT_CLASSES class; the timer is HUD cyan. taste (ABSENT): Give the timer a shapeRecipe silhouette; formatRunTime is text.

### C-014 — Joy recording (35 takes)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:3503 — BEAT_LINES are the words the recording speaks, and the fire sites toast that line. builds/demo345/game3.js:15532 — the guide writes the step's page into #guide-lines. Searched the beat table and the guide. Trigger: advance Joy's guide, or trip a beat (a crossing, a flip, the Shadow).
- **sound: PRESENT.** builds/demo345/index.html:55305 — NARRATION_AUDIO embeds 38 mpeg data URIs (10 JOY, 18 BEAT, 10 N- takes). builds/demo345/game3.js:3243 — narration.play queues the id. builds/demo345/game3.js:3263 — speak builds window.Audio from that URI. Searched the audio map and play(). The row's 35 is not the embedded count. Trigger: the first pointer or key unlocks the queue; a guide step or a beat then speaks.
- **touch: ABSENT.** builds/demo345/game3.js:3432 — playBeat only calls narration.play. Searched play and speak for impactSound; none. Trigger: no contact trigger of a take.
- **smell: ABSENT.** builds/demo345/page3.html:375 — guide lines are #e8f6ff. Searched BEAT_LINES and the guide for scentUiAccent; none. Trigger: no player trigger for a class color of a take.
- **taste: ABSENT.** builds/demo345/game3.js:3503 — a take's visible face is a sentence. Searched the audio map for shapeRecipe of a take; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:3116 — EVENT_MAX_AGE_MS is 10000. builds/demo345/game3.js:3257 — pump drops a stale event beat. builds/demo345/game3.js:3263 — speak plays the element through to ended. Searched the queue. Trigger: fire a beat and let it play, or leave an event beat waiting.

Work: touch (ABSENT): On a take's contact, call impactSound; playBeat only queues window.Audio. smell (ABSENT): Accent the beat's on-screen line from scentUiAccent of a SCENT_CLASSES class. taste (ABSENT): Give a take its own shapeRecipe silhouette; the words are a text line and Joy's mesh is a different item.

### C-015 — Banter wiring

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:3664 — banterSay writes the line and fades #banter-line. builds/demo345/page3.html:1371 — the line and its portrait sit on the bottom bar. Searched banterSay. Trigger: play until Joy speaks (a crossing, a long absence, the handover).
- **sound: PRESENT.** builds/demo345/game3.js:3673 — banterSay calls narration.play(line.id), and those ids are the JOY takes in NARRATION_AUDIO. builds/demo345/game3.js:3641 — her hum is sfx.humTone on its own clock. Searched banterSay and humTick. Trigger: do something Joy comments on, or keep moving so she hums.
- **touch: ABSENT.** builds/demo345/game3.js:501 — the hum and dance cue record says nothing the fox touches. Searched banterFire and banterSay for impactSound; none. Trigger: no contact trigger.
- **smell: ABSENT.** builds/demo345/page3.html:351 — #banter-line color is #e8f6ff. Searched banterSay for scentUiAccent; none. Trigger: no player trigger for a class color.
- **taste: ABSENT.** builds/demo345/game3.js:3664 — the line is text. Searched banter for shapeRecipe; the portrait is a canvas picture, not the line's silhouette. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/banter.js:278 — a long absence (longAbsenceMs) selects line 29. builds/demo345/banter.js:293 — a return after 5 minutes arms the away line. Searched banterEvent. Trigger: leave and come back, or stay away and return to a realm.

Work: touch (ABSENT): On a banter line's contact, call impactSound; banterFire only speaks. smell (ABSENT): Color #banter-line from scentUiAccent of a SCENT_CLASSES class; #e8f6ff is the guide dress. taste (ABSENT): Give a banter line a shapeRecipe silhouette; #banter-text is a text label.

### C-016 — Warp text

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:14861 — showGravityWarp shows #warpcard. builds/demo345/page3.html:1294 — the card reads GRAVITY INVERSION!!. builds/demo345/page3.html:553 — warpin skews it and settles. Searched the card and the keyframes. Trigger: press G and complete a gravity shift.
- **sound: PARTIAL.** builds/demo345/game3.js:15231 — showGravityWarp is called beside sfx.flip() and the wooze. The card function itself plays nothing. Searched showGravityWarp for sfx; none. The flip tone is the inversion's. Trigger: the card appears with the flip; it has no voice of its own.
- **touch: ABSENT.** builds/demo345/page3.html:544 — #warpcard is pointer-events none. Searched showGravityWarp for impactSound; none. Trigger: no contact trigger.
- **smell: ABSENT.** builds/demo345/page3.html:549 — the name glow is rgba(0, 217, 255). Searched the card CSS for scentUiAccent; none. Trigger: no player trigger for a class color.
- **taste: ABSENT.** builds/demo345/game3.js:14857 — WARP_TEXT is the sentence GRAVITY INVERSION!!. A text label is not a silhouette. Searched the card for shapeRecipe; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:14858 — WARP_MS is 2600 and the card is then hidden. builds/demo345/page3.html:551 — warpin is one 2.6s pass. A one-shot hold is not a cycle of the card. Searched showGravityWarp. Trigger: no temporal trigger beyond the one-shot.

Work: sound (PARTIAL): In showGravityWarp, play a cue that is the warp card's own; sfx.flip and sfx.degauss belong to the inversion. touch (ABSENT): Give #warpcard a contact that calls impactSound; the card is pointer-events none. smell (ABSENT): Color #warp-name from scentUiAccent of a SCENT_CLASSES class; the glow is #00d9ff. taste (ABSENT): Give the warp card a shapeRecipe silhouette; GRAVITY INVERSION!! is a text label. time (ABSENT): Give the card a cycle or decay in its own substance past a one-shot; WARP_MS and the warpin keyframes are a toast hold.

### C-017 — Repo canonical home

Present 0 of 6. Shipped: no. Missing: sight, sound, touch, smell, taste, time.

- **sight: ABSENT.** builds/demo345/game3.js:19797 — #ee-line prints EE 3153, the ship stamp, not a repo home. Searched game3.js, page3.html, lite.html, and index.html for github.com/wbic16 and for a canonical-home surface; none. Trigger: no player trigger.
- **sound: ABSENT.** builds/demo345/game3.js:19797 — the stamp write is silent. Searched game3.js, page3.html, lite.html, and index.html for a sound of the repo home; none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:19797 — the stamp has no contact. Searched game3.js, page3.html, and lite.html for impactSound of the repo; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:19797 — #ee-line is plain text. Searched the stamp and builds/demo345/SHIPLOG.md for scentUiAccent of a home; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:19797 — the stamp is the text EE plus a number. Searched game3.js and page3.html for a silhouette of the repo home; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:23 — NF_SHIP_EE is the fixed string 3153. Searched it for a clock of the repo home; none. Trigger: no player trigger.

Work: sight (ABSENT): There is no player surface of the canonical-home push. Do not invent one; #ee-line is the ship stamp, not the repo. sound (ABSENT): No function in demo345 sounds the repo home. touch (ABSENT): No contact in demo345 is the repo home. smell (ABSENT): No surface of the repo home carries a SCENT_CLASSES accent. taste (ABSENT): No silhouette in demo345 is the repo home. time (ABSENT): No clock in demo345 is the repo home.

### C-018 — Scheme preference — AWEF (demo19)

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:4349 — syncSchemeControls sets the buttons to Controls: plus state.scheme. builds/demo345/game3.js:11438 — movement reads AWEF as F forward, A back, W left, E right. Searched setScheme and the movement table. Played: the same where line ended keys: AWEF, and n-03-awef.mp3 returned 200. Trigger: press the keys button, or the splash scheme button.
- **sound: PARTIAL.** builds/demo345/game3.js:15524 — while the guide step is move, renderGuide plays N-03-AWEF. builds/demo345/game3.js:4341 — setScheme itself only saves and re-renders; a later toggle toasts and does not play the take. Searched setScheme and the scheme toast. Trigger: switch to AWEF during the move lesson to hear it; a later switch is silent.
- **touch: ABSENT.** builds/demo345/game3.js:11438 — AWEF keys move the body. A keypress that only moves the fox is not this item's touch. Searched setScheme for impactSound; none. Trigger: no contact trigger.
- **smell: ABSENT.** builds/demo345/game3.js:4351 — the control is a text button. Searched syncSchemeControls for scentUiAccent; none. Trigger: no player trigger for a class color.
- **taste: ABSENT.** builds/demo345/game3.js:4351 — the control is a label. Searched the scheme for shapeRecipe; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:4343 — state.scheme is assigned at once. Searched setScheme for a cycle; none. Trigger: no temporal trigger.

Work: sound (PARTIAL): Play N-03-AWEF from setScheme itself, not only when renderGuide's current step is move. touch (ABSENT): A scheme key that only walks the fox is not this item's touch; give the scheme control a contact that calls impactSound. smell (ABSENT): Accent the Controls button from scentUiAccent of a SCENT_CLASSES class. taste (ABSENT): Give the scheme a shapeRecipe silhouette; the control is a text button. time (ABSENT): Give the scheme a cycle or schedule of its own; setScheme applies at once.

### C-019 — Current ship (merge + stage, demo20)

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:1739 — button #menu-merge reads "Merge the local game to fox.phext.io". builds/demo345/game3.js:18073 — mergeToHosted writes menu notes (reaching, offline, needs sign-in, merged). Played: Escape opened #menu and the row "Merge the local game to fox.phext.io" was on the panel, with "the shared map is out of reach" (shots/09-escape.png). This is the player surface of the demo20 merge. The EE stamp is a different line. Trigger: press Escape and read the merge row.
- **sound: ABSENT.** builds/demo345/game3.js:19795 — the stamp write is silent. Searched it and renderShipLog for a demo20 cue; none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:19797 — the stamp has no contact. Searched the stamp and builds/demo345/SHIPLOG.md for impactSound of this ship; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:19797 — #ee-line is plain text. Searched it and builds/demo345/SHIPLOG.md for a SCENT_CLASSES accent of this ship; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:19797 — the stamp is the text EE plus a number. Searched for a shape of the demo20 ship; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:23 — the epoch string does not change. Searched the stamp for a cycle of the demo20 ship; none. Trigger: no player trigger.

Work: Sound: mergeToHosted (game3.js:18073) only writes menu notes. Give the merge its own cue. Touch: the row is a button with no impactSound. Smell: the row has no scent-class accent. Taste: the row is a label, not a shape. Time: the click does not run a clock of its own. The 20s chart probe is the transport, not this row.

### C-020 — Idea door (dev-loop Item #1)

Present 4 of 6. Shipped: no. Missing: taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:7652 — buildTellingDoor stands posts, a lintel, and a warm pane in Nova Prime. builds/demo345/game3.js:7708 — aiming at it writes "the telling door — leave an idea for the world". Searched the door and #ideas. Trigger: walk to the door east of Arrival, or press I.
- **sound: PRESENT.** builds/demo345/game3.js:16763 — toggleIdeas calls m5Seam(1, "ui", "door") when the panel opens. builds/demo345/game3.js:731 — the door recipe's contour is creak-open. Searched toggleIdeas. Trigger: click the door, or walk up until the panel opens.
- **touch: PRESENT.** builds/demo345/game3.js:18742 — a click aimed at the door calls m4Touch(1) with block WOOD, then opens the panel. Searched the click path. Trigger: look at the door and click.
- **smell: PRESENT.** builds/demo345/game3.js:10861 — the door plaque stroke is scentUiAccent(desc.accent). builds/demo345/game3.js:1217 — provingdoor's accent is S-GLIMMER. Searched the plaque. The pane's 0xffb84d and its lamp are not the class color. Trigger: approach the door and read the plaque.
- **taste: PARTIAL.** builds/demo345/game3.js:7657 — the frame is BoxGeometry posts and a lintel around a plane. A doorway made of boxes is not a shapeRecipe silhouette. Searched buildTellingDoor for shapeRecipe; none. Trigger: look at the door in Nova Prime.
- **time: ABSENT.** builds/demo345/game3.js:7699 — doorStep shows a line and a once-ever toast. Searched it for a cycle or decay of the door; the toast duration is not time. Trigger: no temporal trigger of the door.

Work: taste (PARTIAL): Build the telling door from a shapeRecipe silhouette; posts and lintel are BoxGeometry. time (ABSENT): Give the door a cycle or decay of its own in doorStep; the approach toast is a toast duration.

### C-021 — Narration wiring (Joy script + Voice 1)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:3489 — GUIDE_BEATS maps each guide step to an N- id. builds/demo345/game3.js:15532 — renderGuide writes that step's words into #guide-lines. Searched the guide wiring. Trigger: follow Joy's guide from wake.
- **sound: PRESENT.** builds/demo345/game3.js:15528 — renderGuide calls playBeat for the step, and the move step picks N-03-AWEF or N-03-WASD. builds/demo345/game3.js:3243 — play queues the take and speak plays it. Searched the wiring, not the file bytes. Trigger: advance the guide, or fire an event beat.
- **touch: ABSENT.** builds/demo345/game3.js:3439 — pointerdown and keydown only unlock the queue. Searched play and the unlock for impactSound; none. Trigger: no contact trigger.
- **smell: ABSENT.** builds/demo345/page3.html:375 — #guide-lines are #e8f6ff. Searched renderGuide for scentUiAccent; none. Trigger: no player trigger for a class color.
- **taste: ABSENT.** builds/demo345/game3.js:15532 — the wired surface is a paragraph. Searched the wiring for shapeRecipe; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:3089 — beats speak one at a time through to the end, with a breath between them. builds/demo345/game3.js:3257 — an event beat older than EVENT_MAX_AGE_MS is dropped. Searched the queue. Trigger: let Joy finish a line; a late event beat is let go.

Work: touch (ABSENT): On narration.play's speak, call impactSound for the voice's own contact; a gesture only unlocks the queue. smell (ABSENT): Accent #guide-lines from scentUiAccent of a SCENT_CLASSES class. taste (ABSENT): Give the wired beat a shapeRecipe silhouette; the guide line is text.

### C-022 — Everything ship (demo24)

Present 0 of 6. Shipped: no. Missing: sight, sound, touch, smell, taste, time.

- **sight: ABSENT.** builds/demo345/game3.js:19797 — #ee-line is EE 3153. builds/demo345/SHIPLOG.md:18 — the headline does not name demo24. Searched SHIPLOG.md for demo24; none. Features that rode that ship have their own items. Trigger: no player trigger of the demo24 ship act.
- **sound: ABSENT.** builds/demo345/game3.js:16644 — renderShipLog only writes text rows. Searched it and the stamp for a cue of the demo24 ship; none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:19797 — the stamp has no contact. Searched the stamp path for impactSound of this ship; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:19797 — #ee-line is plain text. Searched it for a SCENT_CLASSES accent of this ship; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:19797 — the stamp is text. Searched for a silhouette of the demo24 ship; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:23 — the epoch is a fixed string. Searched for a clock of this ship act; none. Trigger: no player trigger.

Work: sight (ABSENT): The visible stamp and SHIP_LOG headline do not name the demo24 everything-ship. Put that ship on the existing log if that log is its surface. sound (ABSENT): No cue belongs to the demo24 ship act. touch (ABSENT): No contact belongs to the demo24 ship act. smell (ABSENT): The stamp carries no SCENT_CLASSES accent. taste (ABSENT): The stamp is text, not a shapeRecipe. time (ABSENT): The stamp does not cycle.

### C-024 — AWEF canonical mapping fix

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:20925 — the scheme's forward key is KeyF under AWEF. builds/demo345/game3.js:11438 — the live movement table uses that map. builds/demo345/game3.js:19780 — the toast says F walks forward. Searched the mapping. Trigger: switch to AWEF and hold F.
- **sound: PARTIAL.** builds/demo345/game3.js:15524 — N-03-AWEF plays only while the guide step is move. The mapping branch at game3.js:11438 is silent. Searched the KeyF walk for a cue of the fix; none. Trigger: hear it only during the move lesson.
- **touch: ABSENT.** builds/demo345/game3.js:11442 — KeyF adds forward speed. A keypress that only moves the fox is not this item's touch. Searched that branch for impactSound; none. Trigger: no contact trigger.
- **smell: ABSENT.** builds/demo345/game3.js:11438 — the AWEF table is key codes. Searched it and the scheme toast for scentUiAccent; none. Trigger: no player trigger for a class color.
- **taste: ABSENT.** builds/demo345/game3.js:11438 — the mapping is four key codes. Searched it for shapeRecipe; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:4343 — setScheme assigns the scheme at once. Searched the mapping for a cycle; none. Trigger: no temporal trigger.

Work: sound (PARTIAL): Play the N-03-AWEF take from the mapping itself (the KeyF-forward branch), not only while the guide's move step is current. touch (ABSENT): Walking on F is a keypress that moves the fox, which is not this item's touch. Call impactSound on the scheme control. smell (ABSENT): Accent the AWEF control label from scentUiAccent of a SCENT_CLASSES class. taste (ABSENT): Give the mapping a shapeRecipe silhouette; it is a key table. time (ABSENT): The mapping applies at once in setScheme; it has no cycle of its own.

### C-025 — GTM snippet (fox.phext.io)

Present 0 of 6. Shipped: no. Missing: sight, sound, touch, smell, taste, time.

- **sight: ABSENT.** builds/demo345/page3.html:104 — a script loads googletagmanager.com/gtm.js?id=GTM-WKWHLW6B. It paints nothing the player sees. Searched page3.html and index.html for a visible GTM surface; none. Trigger: no player trigger.
- **sound: ABSENT.** builds/demo345/page3.html:108 — gtag only pushes to dataLayer. Searched the snippet for audio; none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/page3.html:104 — the snippet has no element to contact. Searched it for impactSound; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/page3.html:104 — the snippet has no surface. Searched the head script for scentUiAccent; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/page3.html:104 — the snippet has no silhouette. Searched it for shapeRecipe; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/page3.html:108 — gtag('js', new Date()) is an analytics timestamp, not a cycle the player sees. Searched the snippet. Trigger: no player trigger.

Work: sight (ABSENT): The GTM script does not paint a player-visible surface. Do not add a new one. sound (ABSENT): gtag does not play this item's audio. touch (ABSENT): The snippet has no contact and no impactSound. smell (ABSENT): The snippet has no surface to carry a SCENT_CLASSES accent. taste (ABSENT): The snippet has no silhouette. time (ABSENT): gtag('js', new Date()) is an analytics timestamp, not a player-facing cycle of this item.

### C-026 — Phone fix (console touch + tune entry + layout)

Present 2 of 6. Shipped: no. Missing: touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:1419 — #touchui holds the stick and the strike, jump, run, recall, and more buttons. builds/demo345/page3.html:1108 — short screens resize the menu panels. Searched the touch dock and the phone layout rules. Trigger: load on a phone, or a coarse pointer.
- **sound: PRESENT.** builds/demo345/game3.js:19674 — a tune pad's touchstart calls playNote. builds/demo345/game3.js:13507 — playNote calls sfx.pluck. Searched the instrument touch path. Trigger: tap a note pad.
- **touch: PARTIAL.** builds/demo345/game3.js:20161 — tBtn calls m4bTouch(106) only for t-jump, t-strike, and t-more. builds/demo345/game3.js:20834 — the console close uses tBtn but is not in that set, so it does not call impactSound. The tune pad plucks and does not call impactSound. Searched both handlers. Trigger: tap jump, strike, or more for a contact tick; a tune tap or the console close does not.
- **smell: ABSENT.** builds/demo345/page3.html:966 — slot borders are a hue list, not SCENT_CLASSES. Searched the touch dock and the pads for scentUiAccent; none. Trigger: no player trigger for a class color.
- **taste: ABSENT.** builds/demo345/page3.html:956 — a slot is a 58px rectangle. Searched the phone dock for shapeRecipe; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/page3.html:1108 — the phone rules are a static layout. Searched the touch dock for a cycle of this fix; none. Trigger: no temporal trigger.

Work: touch (PARTIAL): Call impactSound from the tune-pad touchstart and from nfconsole-close's tBtn; today only t-jump, t-strike, and t-more do, and a pad only plucks. smell (ABSENT): Accent the touch dock or the pads from scentUiAccent of a SCENT_CLASSES class. taste (ABSENT): Give the phone dock a shapeRecipe silhouette; the controls are rectangles. time (ABSENT): Give the phone layout a cycle or decay of its own; the media rules are a static layout.

### C-027 — EE 995 feedback batch (11 orders)

Present 3 of 6. Shipped: no. Missing: sight, smell, time.

- **sight: PARTIAL.** builds/demo345/game3.js:11012 — Joy's core is an octahedron, and game3.js:11014 the ring is a torus. builds/demo345/game3.js:10894 — the Small Sword is blade, tip, guard, and grip. builds/demo345/page3.html:132 — .overlay is z-index 5, and page3.html:945 — #actionbar is z-index 8 at the same bottom center, so #bottombar's guide sits under the bar. Searched Joy, the sword, the powerup card, and the two bars. Played on demo345 (headless Chrome, CDP, 1280x720, lite.html): #guide-btn rect left 319 top 523.4 size 126.9x41, center (382.4, 543.9). elementFromPoint at the center was #actionbar. The top edge was #guide-btn. Screenshot shots/12-guide-center-click.png. Trigger: click the guide button's center after Begin.
- **sound: PRESENT.** builds/demo345/game3.js:2160 — powerup() is a rising major climb, commented as EE 995 item 10. builds/demo345/game3.js:11288 — a pickup calls sfx.powerup() and showPowerup. Searched the pickup. Trigger: walk over a powerup or the sword.
- **touch: PRESENT.** builds/demo345/game3.js:11289 — the same pickup calls impactSound M4 for sword or lance and M8 otherwise, action A7. Searched the pickup. Trigger: walk onto the sword or a powerup.
- **smell: ABSENT.** builds/demo345/game3.js:11006 — JOY_GOLD is 0xf9dd74, and game3.js:11015 the ring is 0x00d9ff. Realm ROYGBIV in this batch is palette, which is not smell. Searched Joy and buildSwordInto for scentUiAccent; none. Trigger: no player trigger for a class color of this batch.
- **taste: PRESENT.** builds/demo345/game3.js:945 — shapeRecipe sword is blade-guard-grip. builds/demo345/game3.js:10894 — buildSwordInto is that blade, guard, and grip. builds/demo345/game3.js:962 — shapeRecipe joy is octahedron-torus, and buildJoy is that core and ring. Searched both meshes. Trigger: look at Joy, or at the Small Sword.
- **time: ABSENT.** builds/demo345/game3.js:11101 — Joy bobs by sin(now/340). That is a cosmetic shimmer. The intro-once latch and engagement persistence are flags, not a clock of this batch. Searched those orders. Trigger: no temporal trigger beyond the bob.

Work: Sight: raise #bottombar above #actionbar (page3.html:338 has no z-index; page3.html:943 #actionbar is z-index 8), or move #guide-btn, so a click at the button center hits #guide-btn. Played center was #actionbar. sight (PARTIAL): Raise #bottombar (z-index 5) above #actionbar (z-index 8), or move #guide-btn out from under the bar, so the center guide is visible. smell (ABSENT): Tint Joy or the Small Sword from scentUiAccent of a SCENT_CLASSES class; JOY_GOLD and the blade hexes are not that table, and realm ROYGBIV is not smell. time (ABSENT): Give this batch's own surface (Joy, the sword, or the powerup card) a cycle or decay; Joy's sin bob is a cosmetic shimmer and the intro-once latch is not a clock.

### C-028 — EE 1023 feedback batch

Present 3 of 6. Shipped: no. Missing: sound, touch, smell.

- **sight: PRESENT.** builds/demo345/game3.js:11030 — a golden pillar stands over the Hall shaft until the quest is done, and a diamond points the way. builds/demo345/game3.js:10145 — a struck thing burns hot, commented EE 1023 item 3. Searched the beacon and the heat. Trigger: walk Nova before the Deep Stone, or strike a monster.
- **sound: PARTIAL.** builds/demo345/game3.js:14024 — beginTransit calls sfx.portal, and game3.js:14141 — the bore calls sfx.whirr. Those are the rift's sounds, shared with the portal item. Searched the beacon, the carve, and the grudge for a cue of their own; none. Trigger: walk a rift; the waypoint and the grudge are silent.
- **touch: PARTIAL.** builds/demo345/game3.js:13247 — a carve plays sfx.noise, not impactSound of the block. Searched tryChisel. The sword's swing impact is the strike, not this carve. Trigger: chisel a block.
- **smell: ABSENT.** builds/demo345/game3.js:11032 — the beacon is 0xffd76a. Searched buildHallBeacon for scentUiAccent; none. Trigger: no player trigger for a class color.
- **taste: PRESENT.** builds/demo345/game3.js:20252 — with the Small Sword in hand the view shows that sword. builds/demo345/game3.js:10894 — buildSwordInto is blade, guard, and grip, the shape the batch equips. Searched the held-sword view. Trigger: equip the Small Sword and swing.
- **time: PRESENT.** builds/demo345/world.js:1026 — AGGRO_TICKS is 300, about three minutes. builds/demo345/world.js:5038 — a struck thing sets aggroTicks to that and hunts until the grudge cools. Searched the grudge clock. Trigger: strike a monster and wait, or keep running.

Work: sound (PARTIAL): Play a cue owned by the waypoint, the carve, or the grudge; sfx.portal and sfx.whirr are the shared rift sting. touch (PARTIAL): In tryChisel, call impactSound for the carved block's material; the stroke plays sfx.noise. smell (ABSENT): Tint the hall beacon from scentUiAccent of a SCENT_CLASSES class; 0xffd76a is not that table.

### C-029 — Full/Lite packaging (two downloads, Lite default)

Present 2 of 6. Shipped: no. Missing: sound, touch, smell, taste.

- **sight: PRESENT.** builds/demo345/lite.html:57 — the Lite splash shows the cover, the word phext, and NOVA FOX. builds/demo345/lite.html:67 — the error row links "the full version, in one file" to index.html. builds/demo345/lite.html:81 — LOADER names the phext package and fullUrl index.html. Searched the loader. Trigger: open lite.html.
- **sound: ABSENT.** builds/demo345/lite.html:168 — setPhase only updates the bar text. Searched the loader for Audio or sfx; none. Trigger: no sound trigger.
- **touch: ABSENT.** builds/demo345/lite.html:105 — retry reloads and the full link is a plain anchor. Searched both for impactSound; none. Trigger: no contact sound.
- **smell: ABSENT.** builds/demo345/lite.html:42 — the bar gradient is #cc964d to #f9dd74. Searched the loader CSS for scentUiAccent or SCENT_CLASSES; none. Trigger: no player trigger for a class color.
- **taste: ABSENT.** builds/demo345/lite.html:57 — the cover is a photograph. Searched the loader for shapeRecipe; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/lite.html:169 — the bar width is fetched bytes over packageBytes, then opened bytes, then scrolls parsed. That is the load changing as the package arrives. The 5s hold at lite.html:209 is a minimum visibility after the work, not the bar's mechanism. Searched boot(). Trigger: open lite.html and watch the bar.

Work: sound (ABSENT): Play a cue owned by the Lite loader as bytes arrive; the splash is silent. touch (ABSENT): On #nf-load-retry or the full-version link, call impactSound; the click is silent. smell (ABSENT): Fill #nf-load-fill from scentUiAccent of a SCENT_CLASSES class; the gold gradient is not that table. taste (ABSENT): Give the two downloads a shapeRecipe silhouette; the cover is a photograph and the rest is text.

### C-030 — EE 1034 feedback batch (go-live gate 1 of 2)

Present 5 of 6. Shipped: no. Missing: touch.

- **sight: PRESENT.** builds/demo345/game3.js:16019 — the purse is its own HUD element, always on, commented EE 1034 item 4. builds/demo345/game3.js:12361 — a locked flight toasts that it belongs to those who have bought the game. Searched the purse and toggleFlight. Trigger: look at the purse; press H while unpaid.
- **sound: PRESENT.** builds/demo345/game3.js:20701 — a whole flux mint plays sfx.coinDrop and a whole credit plays sfx.creditFanfare, in the block the EE 1034 comment owns. builds/demo345/game3.js:12360 — a locked flight plays a falling tone. Searched ecoTick and toggleFlight. Trigger: play until a coin mints, or press H while unpaid.
- **touch: PARTIAL.** builds/demo345/game3.js:12528 — a defeat's coin calls impactSound M4 A7. builds/demo345/game3.js:433 — flight's M4 row 9 has no seam, and toggleFlight does not call impactSound. Searched toggleFlight and the purse click. Trigger: defeat a monster for the coin tick; asking to fly does not contact flight.
- **smell: PRESENT.** builds/demo345/game3.js:20701 — the mint floater passes scentSurfaceClass("coin") and scentSurfaceClass("credit"). builds/demo345/game3.js:15840 — coinFloater underlines with scentUiAccent. Searched the mint. Trigger: earn a whole flux or credit and read the floater.
- **taste: PRESENT.** builds/demo345/game3.js:10419 — the purse the batch shows calls shapeRecipe flux (disc) and credit (shield-hex) and prints those glyphs. Searched q4TokenGlyphHtml, which syncHud uses. Trigger: look at the purse glyphs.
- **time: PRESENT.** builds/demo345/game3.js:20693 — ecoTick feeds elapsed seconds to accrue, and the same block shows each whole coin as it lands. The drip is the purse's clock. Searched ecoTick. Trigger: keep playing; the purse numbers move when a whole coin lands.

Work: touch (PARTIAL): Call impactSound when the player meets the purse or takes flight; flightUnlocked's toggle has no contact (M4 row 9 is an empty seam) and the coin tick is only the defeat/spew mint.

### C-031 — EE 1037 feedback batch (go-live gate 2 of 2)

Present 5 of 6. Shipped: no. Missing: smell.

- **sight: PRESENT.** builds/demo345/game3.js:6313 — heartPath is two bezier curves, a heart, not a diamond. builds/demo345/game3.js:8478 — the Shadow wears that canvas on a chest plane. builds/demo345/game3.js:9399 — syncGuardianHeart sets the Heart to full on exposed and 0.9 on telegraph. Searched the heart and the fight tell. Trigger: reach the Shadow and watch the Heart.
- **sound: PRESENT.** builds/demo345/game3.js:2310 — slam() is a low sine drop, commented EE 1037 item 3. builds/demo345/game3.js:12074 — stepGuardianSlam calls sfx.slam(). The re-recorded fight beats sit in NARRATION_AUDIO and play through playBeat. Searched the slam and the beat map. Trigger: let the Shadow slam, or reach a fight beat.
- **touch: PRESENT.** builds/demo345/game3.js:12080 — a slam in reach calls hurtPlayer. builds/demo345/game3.js:11878 — hurtPlayer calls q2HurtSound, and game3.js:13327 that calls impactSound("M1", "A2", amount). Searched stepGuardianSlam and hurtPlayer. Trigger: stand in the slam's reach.
- **smell: ABSENT.** builds/demo345/game3.js:6336 — the heart braid is #a14a56, #a46e3f, #cc964d, #f9dd74. builds/demo345/game3.js:12066 — the slam ring is 0xf9dd74. Searched both for scentUiAccent; none. Trigger: no player trigger for a class color.
- **taste: PRESENT.** builds/demo345/game3.js:6313 — heartPath's silhouette is a heart. builds/demo345/game3.js:6328 — heartCanvas fills that path and the chest mesh maps it. Searched heartPath. The plane is only the card the heart is drawn on. Trigger: look at the Shadow's chest.
- **time: PRESENT.** builds/demo345/world.js:5231 — the boss clock b.t increments and stalk becomes telegraph. builds/demo345/game3.js:9397 — the Heart's brightness follows that state. Searched the boss step and syncGuardianHeart. Trigger: wake the Shadow and stay in the hall.

Work: smell (ABSENT): Stroke the heartPath braid or the slam ring from scentUiAccent of a SCENT_CLASSES class; the rose, gold, and teal are not that table.

### C-032 — Build 42 producer set (P-1..P-6, S-1..S-3)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/world.js:2073 — 'export const REALM_GEN' with nova roll/meadow and logos terrace/sand. Searched game3.js and world.js for P-1..P-6 and S-1..S-3; S-3 as a build-42 label is not in those files (later XS-3 is a different feature). Trigger: walk a realm; the generation record is what the chunk mesh wears.
- **sound: PRESENT.** builds/demo345/game3.js:3433 — 'return narration.play(id);' inside playBeat, and S-1 shows the guardian line at game3.js:12165. Searched the producer comments; S-2 is a console gate with no cue of its own. Trigger: a guardian contact, or any beat fire, speaks the recorded line.
- **touch: PARTIAL.** builds/demo345/game3.js:12629 — 'sfx.noise({ peak: 0.08, decay: 0.08, freq: 2000 }); // the swing itself' inside tryShapeStrike (P-4). Searched that function for impactSound; the swing is a raw noise, not material x action. Trigger: fire the shaping strike at a solid block.
- **smell: ABSENT.** builds/demo345/world.js:2073 — REALM_GEN mix/canopy is terrain generation. Searched SCENT_COLORS and SCENT_KIND_CLASS for a producer-set surface; terrain and realm mix are not a scent class. Trigger: no player trigger.
- **taste: PARTIAL.** builds/demo345/world.js:2076 — 'canopy: "pillar"' and 'canopy: "oak"' on the realm records. Searched shapeRecipe for P-1..P-6; no Q4 class, and placed blocks stay cubes. Trigger: look at a pillar realm versus an oak realm.
- **time: PRESENT.** builds/demo345/game3.js:12624 — 'if (now - state.shapeWindowStart >= SHAPE_STRIKE_WINDOW_MS)' then the window resets. Searched P-4; the gather window is the strike's own clock. Trigger: swing the shaping strike twice inside the gather window.

Work: Touch: call impactSound with materialForBlockName of the block tryShapeStrike hits, beside the swing noise. Smell: put a SCENT_BLOCK_CLASS tint on the edited cell's emissive, not on fog or terrain fill. Taste: give the shaped cell a shapeRecipe silhouette instead of a generic cube.

### C-033 — Build 42 composition (consumer)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:7340 — 'function applyRealmPalette(realmId)' sets scene.background and the chunk tint from viewPalette. Searched the consumer path that dresses a realm the producer records name. Trigger: enter a realm; the composed client applies that realm's look.
- **sound: PRESENT.** builds/demo345/game3.js:12159 — 'playBeat("BEAT-guardian-contact")' on a landed guardian hit, the S-1 line the consumer fires. Searched playBeat call sites in game3.js. Trigger: let the guardian's contact dwell and land.
- **touch: PARTIAL.** builds/demo345/game3.js:12629 — the composed shaping strike still calls sfx.noise, not impactSound. Searched tryShapeStrike in the running client. Trigger: fire the shaping strike.
- **smell: ABSENT.** builds/demo345/game3.js:7344 — 'scene.background = new THREE.Color(pal.void)' and fog from the palette. Searched this apply path for SCENT_COLORS; void and fog are excluded from smell. Trigger: no player trigger.
- **taste: PARTIAL.** builds/demo345/world.js:2076 — canopy pillar versus oak is the composed world's outline, with no shapeRecipe. Searched shapeRecipe for a realm-gen class. Trigger: stand in Ni-Knight and look at the pillar canopy.
- **time: PRESENT.** builds/demo345/game3.js:12624 — the composed client still gates the shaping strike on SHAPE_STRIKE_WINDOW_MS. Searched the same window in game3.js. Trigger: repeat the shaping strike inside one gather window.

Work: Touch: have the composed tryShapeStrike call impactSound on the hit block's material. Smell: tint the edited or realm-character surface from SCENT_BLOCK_CLASS, not from void or fog. Taste: route the realm canopy through shapeRecipe so the silhouette is a Q4 identity.

### C-034 — F-1/F-2 Libby playtest fixes

Present 2 of 6. Shipped: no. Missing: sound, touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:11681 — 'toast("Back at this realm's Arrival.", 4000)' after unstickToArrival, and game3.js:11703 places the fox with surfaceStandY. Searched menu-unstick. Trigger: open the Esc menu and press unstick.
- **sound: ABSENT.** builds/demo345/game3.js:18316 — 'menu-unstick' click calls closeMenu and unstickToArrival only. Searched that listener and unstickToArrival for sfx, playBeat, and impactSound; none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:18316 — the click moves the fox via respawnAtArrival. Searched the handler for impactSound; a menu press that only relocates the fox is not this item's contact. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:11679 — unstickToArrival toasts and respawns. Searched the function for SCENT_COLORS or scentUiAccent; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:11703 — 'surfaceStandY(state.realm, a.x, a.z)'. Searched shapeRecipe for an unstick or gravity-correction class; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:5566 — 'export const GRAVITY_CORRECTION_MS = 120000' and gravityCorrection returns null once now - latest.ts exceeds it. Searched the F-2 window. Trigger: flip gravity, then correct it inside two minutes.

Work: Sound: play a uiSound or a gravity beat from the menu-unstick click. Touch: call impactSound on that click with a named material. Smell: underline the unstick row with scentUiAccent of a class. Taste: give the correction a shapeRecipe mark instead of a text toast alone.

### C-035 — Build 42 launch set (T-3, W-1..W-5, MP-1, gravity dial, T-2)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:14979 — 'renderDial()' after a dial commit, and shiplog.js:1 'the start screen's Recent builds panel' (W-5). Searched the launch-set surfaces. Trigger: open the gravity dial, or read Recent builds on the start screen.
- **sound: PRESENT.** builds/demo345/game3.js:14978 — 'sfx.partial(pitch.hz, { peak: 0.08, decay: 0.4 })' from dialPitch, and game3.js:15021 'sfx.sidetone(el, state.dialFreq)' on a Morse tap. Searched the dial block. Trigger: set a dial stop, or tap dot or dash.
- **touch: ABSENT.** builds/demo345/game3.js:14978 — the commit plays partials and renderDial, not impactSound. Searched commitDialStops and dialTap for impactSound; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:15116 — 'const mag = MAG_STOPS[state.dialMag], freq = FREQ_STOPS[state.dialFreq]'. Searched renderDial for scentUiAccent; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/shiplog.js:37 — a row is lettered as text, 'EE ... name ... note'. Searched shapeRecipe for dial, shiplog, or lite loader; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/gdial.js:266 — 'const ripple = hz > 0 ? 1 + FREQ_RIPPLE * Math.sin(2 * Math.PI * hz * t) : 1' and game3.js:11534 feeds performance.now()/1000 into gravityStep. Searched the pull applied each movement frame. Trigger: set the dial frequency off Still and stand; the pull ripples.

Work: Touch: call impactSound from commitDialStops or a dial button press. Smell: paint the on-stop with scentUiAccent. Taste: give the dial a shapeRecipe glyph for magnitude instead of a text button row.

### C-036 — Item #6 — The Cinder Husk

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:8645 — 'Item #6 (THE CINDER HUSK): a glimmer that burned and did not' then scale 1.3 and ember seam boxes. Searched buildMonsterMesh for kind === husk. Trigger: a cinder husk rises in the realm you are in.
- **sound: PRESENT.** builds/demo345/game3.js:1900 — huskCrackle 'three low noise bursts' and signatureVoice at game3.js:2045 'else if (kind === "husk") this.huskCrackle()'. Searched the voice dispatch; monsterHurt also has a husk branch at game3.js:1716. Trigger: approach until the scent halo shows, or strike it.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — 'sfx.impactSound(materialForKind(m.kind), "A1", swingLanded)' and materialForKind at game3.js:300 returns M1 for a kind not in the table. Searched IMPACT_KIND_MATERIAL; husk is the living default. Trigger: land a strike on a husk, or let its contact dwell.
- **smell: PRESENT.** builds/demo345/world.js:359 — 'husk: 0xff5a00' in SCENT_COLORS, class S-EMBER at world.js:413, halo lerp at game3.js:10187 'mt.emissive.copy(...).lerp(SCENT_TMP.set(scentHex), sk)'. Searched the halo block. Trigger: walk toward a husk until the halo strength rises.
- **taste: PRESENT.** builds/demo345/game3.js:1005 — 'near-black, ember seams' in M6_SILHOUETTE_KEYS, and shapeRecipe at game3.js:937 returns primitive monster-husk. Searched Q4_MONSTER_KINDS; husk is listed. Trigger: see the husk; the mesh branch is the silhouette.
- **time: PRESENT.** builds/demo345/world.js:4982 — 'if (m.kind === "husk") return m.phase !== 2' and FIGHT_STAGE_TICKS husk [12, 28] at world.js:1422. Searched monsterVisible; it stays shown two phases of three and kindles on its own pair. Trigger: watch it across phase changes, or fight it until it morphs.

Work: No missing or partial cell.

### C-037 — Play 1 feedback batch (build 42 playtest)

Present 4 of 6. Shipped: no. Missing: smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:10239 — 'A2-MONSTER: the recoil shows' offsets the mesh, and game3.js:10145 'EE 1023 (item 3): red when attacked'. Searched the mesh sync for the Play 1 fight tells. Trigger: strike a monster so the flinch and the red heat play.
- **sound: PRESENT.** builds/demo345/game3.js:1652 — 'A2-MONSTER (Play 1):' opens monsterHurt, which runs per kind. Searched the strike path; game3.js:12843 calls sfx.monsterHurt on a landed hit. Trigger: land a strike.
- **touch: PRESENT.** builds/demo345/game3.js:12129 — contact must dwell '~0.35 s' then game3.js:12167 'sfx.contactNoise(m.kind)' which calls impactSound at game3.js:2300. Searched the dwell gate. Trigger: stand in a monster's contact until the dwell elapses.
- **smell: PARTIAL.** builds/demo345/game3.js:10151 — heat 'lerps toward STRUCK_AIR_SCENT' as a danger state. Searched the Play 1 heat for a resting SCENT_COLORS entry of the batch; danger is a state, not a resting class of this item. Trigger: strike something and watch the red while heat is up.
- **taste: ABSENT.** builds/demo345/game3.js:10234 — fight stage only multiplies scale '(1 + (m.fightStage || 0) * 0.26)'. Searched shapeRecipe for a Play 1 class; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:1404 — 'Attempt 2 (A2-MONSTER): the fight clock' accrues while engaged and morphs at the kind's thresholds, and the dwell is 350 ms at game3.js:12136. Searched the Play 1 clocks. Trigger: stay in a fight until a stage changes, or hold still in contact.

Work: Smell: give the Play 1 heat a resting class hex on the body when heat is 0, not only the danger overlay. Taste: add a shapeRecipe for the morph stage so the silhouette changes, not only the scale.

### C-038 — Playtest-fix ship (Grok demo69 playtest fixes, F-GROK batch)

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:15978 — lowhp wash 'el.style.opacity = String(lw.opacity)' marked F-GROK-9 (c), and game3.js:12844 flashStrikeTell on a landed strike. Searched F-GROK comments in game3.js. Trigger: take a hit, or land a strike and watch the tell.
- **sound: PARTIAL.** builds/demo345/game3.js:3440 — 'F-GROK-11: the synthesized audio unlocks on the same first'. Searched that listener; it calls sfx.unlock(), which starts the shared engine and is not a cue of this batch. Trigger: press any key or pointer once so the audio context starts.
- **touch: ABSENT.** builds/demo345/game3.js:3444 — the unlock listener has no impactSound. Searched F-GROK-9 flashStrikeTell and the lowhp write for a contact call; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:7408 — F-GROK-13 galaxy points. Searched those comments for SCENT_COLORS; galaxies are sky-side and not a scent class. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:15978 — the low-hp wash is an opacity on #lowhp. Searched shapeRecipe for an F-GROK class; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:15978 — 'transition = "none"' so the wash snaps to the computed opacity. Searched the F-GROK-9 and F-GROK-11 sites for a cycle of this batch; none. Trigger: no player trigger.

Work: Sound: play a designed cue from flashStrikeTell, not only sfx.unlock. Touch: call impactSound at the strike-tell seam. Smell: accent the low-hp wash from a scent class, not a sky galaxy. Taste: give the tell a shapeRecipe mark. Time: fade the wash on its own clock instead of setting opacity with transition none.

### C-039 — World geometry batch (F-GAME-7/8/9)

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:7340 — applyRealmPalette sets void, fog, and lights from viewPalette, and world.js:316 derivedPaletteFor is what paletteFor returns. Searched the F-GAME-7 apply path. Trigger: enter a realm; the sky and ground tint change with it.
- **sound: ABSENT.** builds/demo345/game3.js:412 — M4 row 5 'World geometry wg7+wg8+wg9' seam null, 'no wg identity at landing'. Searched that record and applyRealmPalette for a play call; none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:412 — the same row says a landing cannot tell a wg surface from any ground. Searched for an impactSound keyed to wg7; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:7344 — 'scene.background' and scene.fog take the palette. Searched this function for SCENT_COLORS; fog, void, and terrain tint are not smell. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:7340 — the batch applies colors, not a silhouette. Searched shapeRecipe for wg7, wg8, or wg9; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:7340 — applyRealmPalette runs on entry and sets the palette whole. Searched the function for a cycle that changes the geometry batch; none. Trigger: no player trigger.

Work: Sound: play a cue when a wg surface is first stood on. Touch: call impactSound from a landing that can name the wg material. Smell: emissive-tint that surface from SCENT_BLOCK_CLASS, not fog or void. Taste: give the wg form a shapeRecipe. Time: change the wg surface on a clock of its own, not only at realm entry.

### C-040 — Music Wiring MW-1..MW-4

Present 2 of 6. Shipped: no. Missing: sight, touch, smell, taste.

- **sight: ABSENT.** builds/demo345/music.js:28 — MUSIC_TRACK_BY_REALM maps realms to ogg names, and game3.js:2537 playBase only crossfades a slot. Searched the music block for a HUD or mesh; none. Trigger: no player trigger.
- **sound: PRESENT.** builds/demo345/game3.js:2537 — 'playBase(realm, fadeS = MUSIC_XFADE_S)' loads musicTrackForRealm and crossfades the buffer. Searched the audible path; workshop and unknown realms get null and silence. Trigger: enter a mapped realm, or enter a fight or a transit so the state resolver swaps tracks.
- **touch: ABSENT.** builds/demo345/game3.js:498 — M4B row 7 'Music wiring MW-1..MW-4' seam null, 'never touches impactSound'. Searched the music controller for impactSound; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/music.js:44 — musicResolveState returns FIGHT, TRANSIT, or BASE. Searched music.js for SCENT_COLORS or scentUiAccent; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/music.js:28 — tracks are file names. Searched shapeRecipe for a music class; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/music.js:25 — 'MUSIC_XFADE_S = 2.5' and music.js:77 musicBarPhase, used by game3.js:2590 to delay a swap until the next bar. Searched the swap planner. Trigger: change realm or fight state and wait for the crossfade and the bar boundary.

Work: Sight: draw the current track or bar on a HUD the player sees. Touch: call impactSound on a music-specific contact, which the M4B row says does not exist yet. Smell: accent that HUD from a scent class. Taste: give the now-playing mark a shapeRecipe instead of a filename only.

### C-041 — EE 1338 ruling batch + collectibles encounter + X-factor surfaces

Present 4 of 6. Shipped: no. Missing: sound, time.

- **sight: PRESENT.** builds/demo345/game3.js:5340 — a collectible is a box body and head, and game3.js:5760 toasts view.beatText from xFactorLogin. Searched both surfaces. Trigger: walk up to a collectible, or boot while signed in so the x-factor read can toast.
- **sound: PARTIAL.** builds/demo345/game3.js:5294 — 'sfx.chime()' on a first meeting, but game3.js:14658 still 'sfx.travelSound("portal", { code: target.code })' inside doCross, and travelRecipe portal at game3.js:769 has pitchHz null. Searched openRift, beginTransit, endTransit; beginTransit still calls sfx.portal() at game3.js:14024 with no separate depart glide. Trigger: meet a collectible, or cross with a portal code.
- **touch: PRESENT.** builds/demo345/game3.js:5295 — 'sfx.impactSound("M8", "A7", 0.5)' on the first meeting, and game3.js:14659 m4Touch on the portal landing. Searched collectMeet and doCross. Trigger: meet a collectible for the first time, or cross a portal code.
- **smell: PRESENT.** builds/demo345/game3.js:15839 — coinFloater sets 'borderBottom' from scentUiAccent, and collectMeet passes scentSurfaceClass("collectible") at game3.js:5297. world.js:436 maps collectible to S-GLIMMER. Searched the floater. Trigger: first meeting of a collectible; the floater underline is the class accent.
- **taste: PRESENT.** builds/demo345/game3.js:5349 — 'const q4fig = shapeRecipe("collect", entry.id)' then body.scale uses q4fig.proportions and a hat-brim or ear-columns appendage. Searched the mesh builder. Trigger: look at a collectible; its tall, broad, or slight figure is the shape.
- **time: ABSENT.** builds/demo345/game3.js:15842 — the floater 'setTimeout(() => el.remove(), 2100)' is a toast duration. Searched collectMeet and xFactorLogin for a cycle of the encounter; the meeting fires once per variant. Trigger: no player trigger.

Work: Sound: move the portal-code ticks out of doCross onto the open, and give arrival a destination root tone instead of travelRecipe portal with pitchHz null. Time: change the collectible figure on a clock of the encounter, not a 2100 ms floater removal.

### C-042 — Monster movement tuning v2 + THE FLICKER

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:8676 — 'THE WHISTLER' clears the shared brick and builds round ears, jointed hands, and a tail chain. Searched buildMonsterMesh for kind === flicker. Tuning half: world.js:1025 FAMILIAR_RANGE_CELLS 24. Trigger: a flicker rises where you can see it.
- **sound: PRESENT.** builds/demo345/game3.js:2055 — 'else if (kind === "flicker") this.whistlerWhistle()' and monsterHurt at game3.js:1660 plays a 980 Hz chirp. Searched signatureVoice; a day scent reveal can stay silent because the kind is nightOnlyCall, but the threat call and the hurt chirp still use this voice. Trigger: let it engage, or strike it.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — impactSound(materialForKind(m.kind), A1) and materialForKind at game3.js:303 returns M1 when the kind is absent from IMPACT_KIND_MATERIAL. Searched the table; flicker is the living default. Contact dwell also calls contactNoise. Trigger: land a strike on a flicker.
- **smell: PRESENT.** builds/demo345/world.js:362 — 'flicker: 0xe8ffff' in SCENT_COLORS, class S-COLD at world.js:418, applied by the halo at game3.js:10173 'const scentHex = scentColorFor(m.kind)'. Searched the halo; the flicker uses whistlerHaloAt instead of a pulse. Trigger: approach a flicker.
- **taste: PRESENT.** builds/demo345/game3.js:1007 — 'flicker: "round ears, jointed hands, tail chain"' and shapeRecipe returns monster-flicker at game3.js:937. Searched Q4_MONSTER_KINDS. Trigger: see the whistler mesh.
- **time: PRESENT.** builds/demo345/world.js:4141 — 'if (m.kind === "flicker")' advances _flickerClock and sets _flickerBursting from FLICKER_BURST_TICKS. Searched the hunt step; syncWhistler at game3.js:9652 also blinks and lags the tail. The tuning cap is world.js:4168 PURSUIT_CAP_CELLS. Trigger: watch a flicker burst, then prowl, while it hunts.

Work: No missing or partial cell.

### C-043 — Portal 168 Workshop + #24 harness hardening

Present 2 of 6. Shipped: no. Missing: sound, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:7330 — toggleWorkshopLights flips state.workshopLights and applyRealmPalette("workshop"), and openRift toasts 'The Workshop waits beyond it' at game3.js:13905. Searched the workshop entry. Trigger: cross portal 168, or press the Workshop lights binding inside it.
- **sound: PARTIAL.** builds/demo345/game3.js:13894 — openRift calls sfx.portal() and travelSound("rift", { preview: true }); beginTransit at game3.js:14024 calls sfx.portal() again; endTransit at game3.js:14204 calls travelSound("rift") with pitchHz null at game3.js:776. music.js:40 musicTrackForRealm returns null for workshop. Searched those four sites; no depart glide and no arrival root tone. Trigger: open a rift toward the Workshop and walk through.
- **touch: PRESENT.** builds/demo345/game3.js:14659 — 'm4Touch(10' and m4Touch(23) and m4Touch(119) when target.code is set, which includes a portal-code crossing. Searched doCross. Trigger: cross with a portal code, including 168.
- **smell: ABSENT.** builds/demo345/game3.js:7344 — the workshop path paints void and fog. Searched SCENT_KIND_CLASS and SCENT_SURFACE_CLASS for workshop; no workshop entry. The palette exception is not a scent class. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:13905 — the arrival is a toast string. Searched shapeRecipe for workshop; none. Trigger: no player trigger.
- **time: PARTIAL.** builds/demo345/game3.js:14218 — pulseRift 'r.mesh.scale.setScalar(1 + 0.045 * Math.sin(now / 240))' is the shared standing-rift breath, not a Workshop clock. Searched toggleWorkshopLights; the light flip is immediate. Trigger: stand near an open rift and watch the ring breathe.

Work: Sound: play a depart glide from beginTransit and an arrival root tone from endTransit, and a workshop track from musicTrackForRealm. Smell: accent the workshop from a scent class, not void or fog. Taste: give the workshop gate a shapeRecipe. Time: run a workshop-own cycle instead of the shared rift sine.

### C-044 — THE BRACEHOLD (new monster kind)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:8662 — 'THE BRACEHOLD: squat and wide, planted on a flat terrace-step' then a wide body and a plinth. Searched buildMonsterMesh. Trigger: a bracehold rises in Ni-Knight or Logos Prime.
- **sound: PRESENT.** builds/demo345/game3.js:1924 — braceholdSet 'two planting thunks' and signatureVoice at game3.js:2047 dispatches it. monsterHurt at game3.js:1664 is a 74 Hz thud. Searched the voice table. Trigger: approach until the halo shows, or strike it.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — impactSound uses materialForKind, and game3.js:303 returns M1 for bracehold because it is not in IMPACT_KIND_MATERIAL. Searched the kind table. contactNoise at game3.js:12167 is the dwell contact. Trigger: land a strike on a bracehold.
- **smell: PRESENT.** builds/demo345/world.js:359 — 'bracehold: 0xffd27a' and class S-STONE at world.js:415. The halo at game3.js:10187 lerps emissive toward that hex. Searched SCENT_COLORS. Trigger: walk toward a bracehold.
- **taste: PRESENT.** builds/demo345/game3.js:1006 — 'bracehold: "squat, wide, on a terrace plinth"' and shapeRecipe monster-bracehold at game3.js:937. Searched M6_SILHOUETTE_KEYS. Trigger: see the plinth and the wide body.
- **time: PRESENT.** builds/demo345/world.js:4983 — 'if (m.kind === "bracehold") return m.phase !== 2' and FIGHT_STAGE_TICKS bracehold [8, 20] at world.js:1424. Searched monsterVisible; it is shown two phases of three and kindles on its own pair. Trigger: watch it across phases, or fight until Rooted.

Work: No missing or partial cell.

### C-045 — crossHomeToNova per-attempt logging instrumentation

Present 0 of 6. Shipped: no. Missing: sight, sound, touch, smell, taste, time.

- **sight: ABSENT.** builds/demo345/cdp_test3.mjs:356 — 'await crossHomeSnap(`attempt ${attempt} start`)' logs to the console. Searched game3.js for crossHomeToNova; the only hit is an M4 comment, not a player view. Trigger: no player trigger.
- **sound: ABSENT.** builds/demo345/cdp_test3.mjs:313 — 'async function crossHomeToNova()' is the harness walker. Searched that function for sfx or playBeat; the snaps are console.log. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/cdp_test3.mjs:356 — the attempt log is not a contact. Searched the function for impactSound; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/cdp_test3.mjs:313 — harness function. Searched it for SCENT_COLORS; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/cdp_test3.mjs:313 — no mesh. Searched shapeRecipe for crossHomeToNova; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/cdp_test3.mjs:364 — 'per-attempt patience of ~30 s' is the harness wait. Searched the function; that wait is not a mechanism in the player's world. Trigger: no player trigger.

Work: Sight: show the attempt in the player's view, not only console.log. Sound: play a cue per attempt. Touch: call impactSound when an attempt starts from a contact. Smell: accent that view from a scent class. Taste: give the attempt a shapeRecipe mark. Time: drive the attempt from a world clock the player can see, not the harness timeout.

### C-046 — EE 1405 playtest batch (F-GAME-50/51/52)

Present 2 of 6. Shipped: no. Missing: sound, touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:13894 — openRift calls showRiftEnd("a") and a toast, the F-GAME-52 crossing the player sees. Searched game3.js, world.js, and test3.mjs for the string F-GAME-50; no hits. F-GAME-51 is the accel cap at world.js:4168. Trigger: play a portal code so the rift mesh appears.
- **sound: PARTIAL.** builds/demo345/game3.js:14658 — doCross still calls travelSound("portal") after the realm change, and travelRecipe at game3.js:769 sets pitchHz null. beginTransit at game3.js:14024 calls sfx.portal() with no depart glide. Searched the three travel seams. Trigger: cross a portal code.
- **touch: PARTIAL.** builds/demo345/game3.js:14659 — m4Touch on the portal landing, but game3.js:417 row 24 F-GAME-51 'seam: null' because no per-contact speed exists. Searched both; only the portal half contacts. Trigger: land a portal-code crossing.
- **smell: PARTIAL.** builds/demo345/game3.js:14048 — the bore disc uses scentSurfaceTint(..., scentSurfaceClass("bore")) which is S-GLIMMER. Searched F-GAME-51 for a scent class; the accel path has none, and F-GAME-50 is absent. Trigger: look at the far disc during a transit.
- **taste: ABSENT.** builds/demo345/game3.js:14043 — the far end is a CircleGeometry disc shared by every rift. Searched shapeRecipe for portal or accel; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:4168 — 'PURSUIT_CAP_CELLS' caps the chase, and the same line names F-GAME-51 as the desired-velocity ceiling, so speed changes across ticks. Searched the hunt step. Trigger: let a monster chase; its speed spools under the cap.

Work: Sound: give the crossing a depart glide and an arrival root tone, and stop playing the code ticks only inside doCross. Touch: call impactSound from a contact that can read the accel, which row 24 says is missing. Smell: give the accel leg a scent class of its own; F-GAME-50 has no code to tint. Taste: give the portal a shapeRecipe instead of the shared circle.

### C-047 — THE UNDERCUT (monster)

Present 5 of 6. Shipped: no. Missing: time.

- **sight: PRESENT.** builds/demo345/game3.js:8881 — 'THE UNDERCUT: a long, low dark-thing hugging the channel bed' plus a scored flank. Searched buildMonsterMesh. Trigger: an undercut rises in Delta Wood.
- **sound: PRESENT.** builds/demo345/game3.js:1938 — undercutSlice 'two descending bandpass noise sweeps' and signatureVoice at game3.js:2048 dispatches it. monsterHurt at game3.js:1712 is the wet scrape. Searched the voice table. Trigger: approach until the halo shows, or strike it.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — impactSound(materialForKind) and game3.js:303 returns M1 for undercut. Searched IMPACT_KIND_MATERIAL; undercut is not listed. contactNoise uses the same resolver. Trigger: land a strike on an undercut.
- **smell: PRESENT.** builds/demo345/world.js:359 — 'undercut: 0xd8e2c8' and class S-GROWTH at world.js:417. Halo at game3.js:10187. Searched SCENT_COLORS. Trigger: walk toward an undercut.
- **taste: PRESENT.** builds/demo345/game3.js:1008 — 'undercut: "long, low, sunk, scored flank"' via shapeRecipe monster-undercut. Searched M6_SILHOUETTE_KEYS. Trigger: see the long body and the score.
- **time: PARTIAL.** builds/demo345/world.js:1425 — undercut stages [4, 14] 'its escalation is the shared pack clock, not a slower private kindling', and monsterVisible falls through to 'return m.phase === 0' at world.js:4991. The mesh also wears the shared breath at game3.js:10234. Searched for a syncUndercut or a private clock; none. Trigger: watch it phase and breathe; that motion is the shared dark-thing clock.

Work: Time: add a private clock on the undercut, the way _flickerClock bursts the flicker, instead of the shared phase === 0 fade and the surface fight-stage pair.

### C-048 — PLAYER IDENTITY (F-GAME-45/46/54/55/56/57/58)

Present 3 of 6. Shipped: no. Missing: smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:16357 — renderIdentity writes 'Your account' into #board-identity, including the issued number and home. Searched the board render. Trigger: open the board; the account section is drawn even when no home choice is offered.
- **sound: PRESENT.** builds/demo345/game3.js:4158 — maybeIssueIdentity calls 'm5Seam(26, "ui", "accept")' and m5Seam at game3.js:811 plays sfx.uiSound for family ui. Searched the issue path. Trigger: receive a generator claim so the identity number is issued.
- **touch: PRESENT.** builds/demo345/game3.js:4158 — 'm4Touch(26, {})' on issue, and M4 row 26 at game3.js:409 is impact A7 on CRYSTAL. Searched m4Touch; it calls impactSound. Trigger: the claim read-back that issues the id.
- **smell: ABSENT.** builds/demo345/game3.js:16367 — the account HTML is plain text. Searched renderIdentity for scentUiAccent or SCENT_COLORS; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:16380 — home is number inputs. Searched shapeRecipe for identity or account; the player-form class is a different item. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:16370 — 'the number never changes and never moves.' Searched renderIdentity and maybeIssueIdentity for a cycle; the id is issued once. Trigger: no player trigger.

Work: Smell: underline the account block with scentUiAccent. Taste: show the home coordinate through shapeRecipe instead of only digits. Time: change the account surface on a clock, which the issued number currently refuses.

### C-049 — EE 1427 playtest batch (F-GAME-60/61/62/44 + slope/contact harness)

Present 4 of 6. Shipped: no. Missing: smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:11086 — 'F-GAME-62: Joy's station is the front-quarter anchor' so she stands ahead of the fox, and game3.js:13868 grounds a Hall rift at the fox's feet (F-GAME-60). Searched stepJoy and openRift. Trigger: walk; Joy stays in front. In the Hall, open a rift underground.
- **sound: PRESENT.** builds/demo345/game3.js:12159 — a landed guardian hit calls playBeat("BEAT-guardian-contact"), the F-GAME-61 boss contact. Searched the contact branch. Trigger: let the Hall guardian's contact land.
- **touch: PRESENT.** builds/demo345/game3.js:12160 — 'm4bTouch(28, {})' on the guardian's first landed hit, and syncMonsterMeshes calls m4bTouch(30) on the engaged edge (F-GAME-44). Searched those two seams. Trigger: be hit by the guardian, or let a monster become engaged.
- **smell: ABSENT.** builds/demo345/game3.js:11089 — stepJoy only moves the anchor. Searched stepJoy and the Hall rift override for SCENT_COLORS; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:11089 — 'let anchor = joyAnchor(state.pos, state.yaw)' is a point, not a silhouette. Searched shapeRecipe for joy-station or hall-exit; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:11083 — stepJoy runs with dt and keeps Joy on the moving anchor every frame. Searched the function; her place changes as the fox moves. Trigger: walk and turn; Joy's station follows.

Work: Smell: accent Joy's station or the Hall exit from a scent class. Taste: give that station a shapeRecipe instead of only a followed point.

### C-050 — THE STRATUM (monster)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:8896 — 'THE STRATUM: a layered strata-slab body' stacks three band boxes. Searched buildMonsterMesh. Trigger: a stratum rises in view.
- **sound: PRESENT.** builds/demo345/game3.js:1949 — stratumFault plays 98/147/196 then a slip, dispatched at game3.js:2049. monsterHurt at game3.js:1668 is the layered crack. Searched the voice table. Trigger: approach until the halo shows, or strike it.
- **touch: PRESENT.** builds/demo345/game3.js:297 — 'stratum: "M3"' in IMPACT_KIND_MATERIAL, and game3.js:12847 plays that material on A1. Searched the strike path and contactNoise. Trigger: land a strike on a stratum.
- **smell: PRESENT.** builds/demo345/world.js:359 — 'stratum: 0xc8d4e0' and class S-COLD at world.js:418. Halo at game3.js:10187. Searched SCENT_COLORS. Trigger: walk toward a stratum.
- **taste: PRESENT.** builds/demo345/game3.js:1009 — 'stratum: "stacked bands"' via shapeRecipe. Searched M6_SILHOUETTE_KEYS. Trigger: see the three bands.
- **time: PRESENT.** builds/demo345/world.js:1426 — stratum stages [8, 20] 'Layered at 8, Faulted at 20', and game3.js:10234 scales the mesh by fightStage. Searched for a syncStratum; the kindle pair is the clock that changes it. It still also wears the shared phase fade. Trigger: fight a stratum until the mesh grows a stage.

Work: No missing or partial cell.

### C-051 — crossHomeToNova second-call-site timeout follow-up

Present 0 of 6. Shipped: no. Missing: sight, sound, touch, smell, taste, time.

- **sight: ABSENT.** builds/demo345/game3.js:438 — M4 row 35 names 'crossHomeToNova timeout follow-up' with seam null. Searched game3.js for a second player-facing call site; the function itself is only in cdp_test3.mjs. Trigger: no player trigger.
- **sound: ABSENT.** builds/demo345/game3.js:438 — 'no timeout-landing event located'. Searched that row and cdp_test3.mjs crossHomeToNova for a player cue; none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:438 — seam null, so m4Resolve returns null. Searched for impactSound on a timeout landing; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:438 — the row is a missing event. Searched it for a scent class; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:438 — no mesh. Searched shapeRecipe for the timeout; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/cdp_test3.mjs:364 — the follow-up is still the harness 'per-attempt patience'. Searched for a world timer of this follow-up; a harness wait is not this item's time. Trigger: no player trigger.

Work: Sight: show the timeout in the player's view. Sound: play a cue when it fires. Touch: call impactSound at a real timeout-landing contact. Smell: accent that moment from a scent class. Taste: give it a shapeRecipe. Time: count the timeout on a world clock the player can see, not the harness patience.

### C-052 — THE THICKET (monster)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:8913 — 'THE THICKET: a dark-thing body broken into close vertical' stem boxes. Searched buildMonsterMesh. Trigger: a thicket rises in view.
- **sound: PRESENT.** builds/demo345/game3.js:1962 — thicketRustle is three foliage noise bands, dispatched at game3.js:2050. monsterHurt at game3.js:1672 is the stem snap. Searched the voice table. Trigger: approach until the halo shows, or strike it.
- **touch: PRESENT.** builds/demo345/game3.js:298 — 'thicket: "M6"' and game3.js:12847 plays materialForKind on A1. Searched the strike and contactNoise paths. Trigger: land a strike on a thicket.
- **smell: PRESENT.** builds/demo345/world.js:360 — 'thicket: 0xa8c686' and class S-GROWTH at world.js:417. Halo at game3.js:10187. Searched SCENT_COLORS. Trigger: walk toward a thicket.
- **taste: PRESENT.** builds/demo345/game3.js:1010 — 'thicket: "close vertical strokes"' via shapeRecipe. Searched M6_SILHOUETTE_KEYS. Trigger: see the stem cluster.
- **time: PRESENT.** builds/demo345/world.js:1124 — thicket is nocturnal, dayBehavior sluggish, and nocturnalStateFor at world.js:1156 sets fightClockRate to NOCTURNAL_DAY_SLUG by day. Searched NOCTURNAL_KINDS. Trigger: meet a thicket by day, then at night; its spool and fight clock change.

Work: No missing or partial cell.

### C-053 — classifyStroke closing-segment seam fix

Present 4 of 6. Shipped: no. Missing: touch, smell.

- **sight: PRESENT.** builds/demo345/game3.js:18868 — the trail canvas strokes 'rgba(174,230,255,' plus opacity, and game3.js:18941 includes the closing segment 'path = [...pts, pts[0]]'. Searched stepStrokeTrail and classifyStroke. Trigger: hold the right button and draw a closed shape.
- **sound: PRESENT.** builds/demo345/game3.js:18900 — 'sfx.uiSound("press")' when a shape resolves, and a circle also calls sfx.portal() at game3.js:18905. Searched resolveGestureShape; a null shape stays silent. Trigger: finish a triangle, circle, or diamond.
- **touch: ABSENT.** builds/demo345/game3.js:439 — M4 row 37 'classifyStroke seam fix' seam null, 'a drawn stroke has no material'. Searched the mouseup path; it plays uiSound, not impactSound. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:18868 — the trail color is a fixed rgba, not scentUiAccent. Searched stepStrokeTrail and classifyStroke for SCENT_COLORS; none. Trigger: no player trigger.
- **taste: PRESENT.** builds/demo345/game3.js:18901 — resolveGestureShape branches on 'triangle', 'circle', and 'diamond', which classifyStroke counts from corners including the close. Searched the classifier; the silhouette is the verdict. Trigger: draw one of those three closed shapes.
- **time: PRESENT.** builds/demo345/game3.js:18823 — 'STROKE_FADE_MS = 1800' and strokeTrailOpacity fades each point, drawn at game3.js:18866. The duration argument is received at game3.js:18821 and 'No verdict reads the duration'; the fade is the clock that changes the trail. Trigger: release the stroke and watch the line fade.

Work: Touch: call impactSound when the stroke closes, which row 37 says has no material yet. Smell: tint the trail from a scent class instead of the fixed rgba.

### C-054 — THE WITHE (monster)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:8930 — 'THE WITHE: a dark-thing body drawn out into long hanging' strands. Searched buildMonsterMesh. Trigger: a withe rises in view.
- **sound: PRESENT.** builds/demo345/game3.js:1974 — witheFall is a descending 740 Hz sine, dispatched at game3.js:2051. monsterHurt at game3.js:1676 is the strand snap. Searched the voice table. Trigger: approach until the halo shows, or strike it.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — impactSound(materialForKind) and game3.js:303 returns M1 for withe. Searched IMPACT_KIND_MATERIAL; withe is the living default. Trigger: land a strike on a withe.
- **smell: PRESENT.** builds/demo345/world.js:360 — 'withe: 0xcaf28d' and class S-GROWTH at world.js:417. The halo uses scentColorFor, not the older eye hex 0xb8c8a0 still in the mesh at game3.js:8305. Searched both. Trigger: walk toward a withe.
- **taste: PRESENT.** builds/demo345/game3.js:1011 — 'withe: "hanging strands"' via shapeRecipe. Searched M6_SILHOUETTE_KEYS. Trigger: see the hanging strands.
- **time: PRESENT.** builds/demo345/keyframes.js:40 — KF_CYCLES.withe locomotion periodMs 840, and game3.js:9542 syncWithe poses scale, lean, and strand swing from that cycle. By day nocturnalStateFor sleeps it (world.js:1123). Searched the keyframe player. Trigger: watch a withe move, or meet it by day when it sleeps.

Work: No missing or partial cell.

### C-055 — THE BLOOM (monster)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:8950 — 'THE BLOOM: a dark-thing body opened into broad petal planes'. Searched buildMonsterMesh. Trigger: a bloom rises in view.
- **sound: PRESENT.** builds/demo345/game3.js:1984 — bloomOpen plays 330/415/494, dispatched at game3.js:2052. monsterHurt at game3.js:1680 is the petal tear. Searched the voice table. Trigger: approach until the halo shows, or strike it.
- **touch: PRESENT.** builds/demo345/game3.js:298 — 'bloom: "M1"' is explicit in IMPACT_KIND_MATERIAL, played at game3.js:12847. Searched the table and the strike. Trigger: land a strike on a bloom.
- **smell: PRESENT.** builds/demo345/world.js:360 — 'bloom: 0xf0b8d8' and class S-SWEET at world.js:420. Halo at game3.js:10187. Searched SCENT_COLORS. Trigger: walk toward a bloom.
- **taste: PRESENT.** builds/demo345/game3.js:1012 — 'bloom: "open petal planes"' via shapeRecipe. Searched M6_SILHOUETTE_KEYS. Trigger: see the petal ring.
- **time: PRESENT.** builds/demo345/world.js:4984 — 'if (m.kind === "bloom") return m.phase !== 2' so it is shown two phases of three, and FIGHT_STAGE_TICKS bloom [9, 22] at world.js:1429. Searched monsterVisible; no syncBloom, the phase rule is its visibility clock. Trigger: watch a bloom across phases.

Work: No missing or partial cell.

### C-056 — THE REACH (monster)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:8970 — 'THE REACH: a dark-thing body drawn long and low, stretched'. Searched buildMonsterMesh. Trigger: a reach rises in view.
- **sound: PRESENT.** builds/demo345/game3.js:2006 — reachLevel plays the same 262 Hz tone twice, dispatched at game3.js:2054. monsterHurt at game3.js:1684 is the tearing rush. Searched the voice table. Trigger: approach until the halo shows, or strike it.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — impactSound(materialForKind) and game3.js:303 returns M1 for reach. Searched IMPACT_KIND_MATERIAL; reach is the living default. Trigger: land a strike on a reach.
- **smell: PRESENT.** builds/demo345/world.js:362 — 'reach: 0xe0d0a0' and class S-STONE at world.js:415. Halo at game3.js:10187. Searched SCENT_COLORS. Trigger: walk toward a reach.
- **taste: PRESENT.** builds/demo345/game3.js:1013 — 'reach: "long, low, level, leading end"' via shapeRecipe. Searched M6_SILHOUETTE_KEYS. Trigger: see the long low body.
- **time: PRESENT.** builds/demo345/world.js:1430 — reach stages [7, 17] 'Level at 7, Crossed at 17', and game3.js:10234 grows the mesh with fightStage. The action list at world.js:1470 is the reused surface cycle. Searched for syncReach; the kindle pair is what changes the body. Trigger: fight a reach until the mesh grows a stage.

Work: No missing or partial cell.

### C-057 — THE PALE (monster)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:8988 — 'THE PALE: a dark-thing body flattened and spread thin like'. Searched buildMonsterMesh. Trigger: a pale rises in view.
- **sound: PRESENT.** builds/demo345/game3.js:1995 — paleGlare holds 1180 Hz and 1770 Hz, dispatched at game3.js:2053. monsterHurt at game3.js:1688 is the dust tear. Searched the voice table. Trigger: approach until the halo shows, or strike it.
- **touch: PRESENT.** builds/demo345/game3.js:12847 — impactSound(materialForKind) and game3.js:303 returns M1 for pale. Searched IMPACT_KIND_MATERIAL; pale is the living default. Trigger: land a strike on a pale.
- **smell: PRESENT.** builds/demo345/world.js:360 — 'pale: 0xd8d8c8' and class S-ROT at world.js:416. Halo at game3.js:10187. Searched SCENT_COLORS. Trigger: walk toward a pale.
- **taste: PRESENT.** builds/demo345/game3.js:1014 — 'pale: "flat, spread, dust planes"' via shapeRecipe. Searched M6_SILHOUETTE_KEYS. Trigger: see the flat dust planes.
- **time: PRESENT.** builds/demo345/world.js:4985 — 'if (m.kind === "pale") return m.phase !== 2' and FIGHT_STAGE_TICKS pale [6, 18] at world.js:1431. Searched monsterVisible; shown two phases of three is its visibility clock. Trigger: watch a pale across phases.

Work: No missing or partial cell.

### C-058 — THE PILLAR (monster)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:9007 — 'THE PILLAR: a dark-thing body drawn tall and narrow like a' standing column, plus the long-ear face. Searched buildMonsterMesh. Trigger: a pillar rises in view.
- **sound: PRESENT.** builds/demo345/game3.js:2042 — signatureVoice on pillar calls longearsTick, and syncLongEars at game3.js:9902 plays it again inside 6 cells on LONGEARS_TICK_CYCLE_MS. monsterHurt at game3.js:1692 is the flag crack. Searched both call sites. Trigger: approach within six cells, or strike it.
- **touch: PRESENT.** builds/demo345/game3.js:297 — 'pillar: "M3"' and game3.js:12847 plays it on A1. Searched IMPACT_KIND_MATERIAL and the strike. Trigger: land a strike on a pillar.
- **smell: PRESENT.** builds/demo345/world.js:361 — 'pillar: 0xc7b06f' and class S-STONE at world.js:415. The halo uses that hex; the mesh eye at game3.js:8305 still says 0xf0c860. Searched both. Trigger: walk toward a pillar.
- **taste: PRESENT.** builds/demo345/game3.js:1015 — 'pillar: "tall, narrow, capital slab"' via shapeRecipe, plus the ear columns in the mesh. Searched M6_SILHOUETTE_KEYS. Trigger: see the column and the ears.
- **time: PRESENT.** builds/demo345/world.js:6508 — LONGEARS_BLINK_CYCLE_MS 4700 drives longearsEyeClose, and syncLongEars at game3.js:9859 lags the ears 300 ms and 900 ms. By day it sleeps (world.js:1125). cuteMotion returns immediately for pillar at game3.js:9510. Searched the long-ear sync. Trigger: watch the eyes blink and the ears lag, or meet it by day.

Work: No missing or partial cell.

### C-059 — F-GAME-85 + F-GAME-86 (water/sand voice cues)

Present 2 of 6. Shipped: no. Missing: touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:11619 — 'toast(BEAT_LINES["BEAT-wash"], 4000)' and sandMeltCue at game3.js:3745 toasts BEAT-sandmelt. The lines are 'wash your hands!' and 'whoa! you made sand melt!' at game3.js:3531. Searched both cues. Trigger: step into Delta Wood's river, or shape sandstone.
- **sound: PRESENT.** builds/demo345/game3.js:11618 — 'playBeat("BEAT-wash")' and game3.js:3744 'playBeat("BEAT-sandmelt")', and playBeat calls narration.play. Searched both fire sites. Trigger: enter the river, or shape or break sandstone.
- **touch: PARTIAL.** builds/demo345/game3.js:11617 — the water entry calls m4Touch(66) which is impact A5 on M9, but sandMeltCue at game3.js:3741 only plays the beat and the toast. Searched sandMeltCue for impactSound; none. Trigger: step into the river (sand shaping does not contact-sound the cue).
- **smell: ABSENT.** builds/demo345/game3.js:11619 — the cue is a toast of text. Searched the wash and sand cue sites for scentUiAccent; the S-WATER class on the river is a different water feature, not this cue's accent. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:3531 — the cues are spoken lines. Searched shapeRecipe for wash or sandmelt; none. Trigger: no player trigger.
- **time: PARTIAL.** builds/demo345/game3.js:11622 — washCueEnter starts a wade clock that re-fires m4Touch while you stay in the river, but the toast's 4000 ms is only a toast duration, and the sand cue is a session cap (world.js:2548 SAND_MELT_CUE_CAP 2) with no decay of the cue itself. Searched both. Trigger: stay in the river after the first line.

Work: Touch: call impactSound from sandMeltCue the way the river entry calls m4Touch(66). Smell: underline the cue toast with scentUiAccent of S-WATER or the sand block class. Taste: give the cue a shapeRecipe mark. Time: decay or repeat the sand cue on its own clock, not only a session count and a toast timeout.

### C-060 — F-GAME-83 (attack animation 0.5x)

Present 5 of 6. Shipped: no. Missing: smell.

- **sight: PRESENT.** builds/demo345/game3.js:6899 — inner.scale.setScalar(0.55 * ATTACK_ANIM_SCALE). The arc uses the same factor at game3.js:20265 — swoosh.scale.setScalar(sc * ATTACK_ANIM_SCALE * (0.8 + state.swingT * 0.5)). ATTACK_ANIM_SCALE is 0.5 at game3.js:6563. Trigger: Strike (click or the strike key) calls tryStrike, which calls showSwing; the frame loop sweeps the sword or the arc..
- **sound: PRESENT.** builds/demo345/game3.js:13055 — sfx.noise({ peak: 0.08, decay: 0.08, freq: 2000 }); // the swing itself. showSwing at game3.js:12294 records the swing as this row's sound site and does not play a second voice. Trigger: The same strike that starts the half-size swing..
- **touch: PRESENT.** builds/demo345/game3.js:12821 — m4Touch(55, c); m4Touch(45, c). Row 45 at game3.js:373 is the half-size swing, action A1, force 0.5, played through impactSound on a landed blow (game3.js:13098). Trigger: The swing's blow lands on a monster..
- **smell: ABSENT.** builds/demo345/game3.js:6884 — color: 0x9fe8ff on the swoosh. Sword parts at game3.js:10895–10906 are 0xdfe9ff, 0xffffff, 0xffd23f, 0x3a2a18. Searched SCENT_COLORS and SCENT_CLASSES; none of those hexes is a class colour, and nothing writes a halo on the swing. Trigger: no player trigger.
- **taste: PRESENT.** builds/demo345/game3.js:10895 — "const blade = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.8, 0.17), glow(0xdfe9ff));". blade BoxGeometry, cone tip, guard, grip in buildSwordInto. shapeRecipe("sword") at game3.js:944 is primitive blade-guard-grip. The bare swing is a RingGeometry wedge at game3.js:6882. Trigger: The sword shows for the swing when the hand holds it; otherwise the wedge shows..
- **time: PRESENT.** builds/demo345/game3.js:20251 — state.swingT = Math.min(1, state.swingT + dt / 0.26). Over that sweep the sword rotations and the arc opacity and scale change (game3.js:20255–20265). Trigger: The swing clock runs for 0.26 s after the strike..

Work: Smell: set the swoosh and buildSwordInto glow emissive from a SCENT_CLASSES hex in initThree, not the fixed 0x9fe8ff.

### C-061 — F-GAME-87 (Joy procedural hum)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:11139 — tellRecipe("joyhum", (humEpisodeActive && !humSilenced) ? "sounding" : "silent"), then the ring tilts and Joy shifts by q5Sway (game3.js:11142–11144). Trigger: Joy hums after the fox acts; the sway follows that episode..
- **sound: PRESENT.** builds/demo345/game3.js:1626 — humTone is a sine-led, lowpassed voice. humTick plays it at game3.js:3641 — sfx.humTone(humNoteHz(humNoteStep++), { peak: 0.06, decay: ... }). Trigger: Moving or acting calls humNoteFoxAction; humTick then sounds the next note..
- **touch: ABSENT.** builds/demo345/game3.js:501 — F-GAME-87 Joy hum cue seam is null: the hum and its dance cue are Joy's own sounding; nothing the fox touches. Searched m4Touch and impactSound for a hum contact; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:11131 — "u.core.material.color.setHex(speaking ? 0xffffff : 0xfff3c4)". core colour 0xfff3c4 and ring 0x00d9ff. Searched SCENT_KIND_CLASS and scentClassFor for joy; Joy is not a class, and the sway does not write a class hex. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:962 — shapeRecipe case "joy" is octahedron-torus, Joy's body, not a hum silhouette. Searched shapeRecipe for a hum class; the hum only tilts the existing ring (game3.js:11143). Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:8497 — humPhraseStep stays active while nowMs - last <= settleMs and returns spacingMs and noteLengthMs. humTick waits on humNextNoteAt (game3.js:3636). Trigger: Notes follow the fox's action spacing until the settle window closes..

Work: Touch: there is no contact surface to hang impactSound on; the hum is not a thing the fox strikes. Smell: no class hex belongs on Joy's ring. Taste: the hum has no shape of its own.

### C-062 — Quest Givers S1 — system + Seren (F-GAME-84)

Present 3 of 6. Shipped: no. Missing: sight, smell, time.

- **sight: PARTIAL.** builds/demo345/questgivers.js:35 — Seren is a giver at Nova. builds/demo345/game3.js:5450 — buildGiverMesh stands a giver. builds/demo345/game3.js:15604 — updateObjective lets qgObjectiveChoice(...) === "giver" replace the guide line with no guide-step guard. Played: the first world frame read Objective: listen to Joy (shots/04-world-first.png) and Joy's panel still said Wake up, Fox. Within the first minute the objective became Emi — keep the crossing, 0 of 5 met, and it stayed there (shots/07-after-chord.png, shots/13-end.png) while her panel still said Wake up. The giver mesh is in the build. The wake line does not hold. Trigger: begin a fresh profile and read the objective for the first minute.
- **sound: PRESENT.** builds/demo345/game3.js:5666 — sfx.giverVoice(giver.id, "offer"). Seren's recipe is two rising blips (game3.js:701, giver seren, texture clear). Trigger: The approach edge that offers the quest..
- **touch: PRESENT.** builds/demo345/game3.js:5667 — m4Touch(47, {}) beside the offer voice, and again on complete (game3.js:5679). Row 47 (game3.js:395) is Seren, action A7, crystal, through impactSound. Trigger: The same approach that offers or completes the quest..
- **smell: ABSENT.** builds/demo345/game3.js:5337 — "const col = new THREE.Color(pal.accent).lerp(new THREE.Color(pal.accent2), mix);". the giver mesh colour is paletteFor accent lerped toward accent2. Searched scentClassFor for seren and giver; no class. Realm palette is not smell. Trigger: no player trigger.
- **taste: PRESENT.** builds/demo345/game3.js:5349 — shapeRecipe("collect", entry.id) scales the body and adds one appendage (hat-brim, ear-columns, or shoulder-studs). buildGiverMesh passes id giver-seren into that construction. Trigger: Seren is on screen when you are in her realm..
- **time: ABSENT.** builds/demo345/game3.js:5470 — "mesh.rotation.y = Math.atan2(state.pos.x - (giver.bx + 0.5), state.pos.z - (giver.bz + 0.5)) - Math.PI / 2;". the giver mesh only yaws to face the fox each sync. Searched giverTick and questgivers.js for a cycle, decay, or animation clock of the quest; progress is a counter, not a clock. Trigger: no player trigger.

Work: Sight: in updateObjective (game3.js:15604) do not let a giver line replace the guide while the guide step is still wake. Played, that replacement happens with Joy's wake panel still up. Smell: the giver mesh emissive in buildCollectMesh would have to take a class hex, not paletteFor. Time: the quest needs its own countdown or cycle in giverTick; facing the fox is not one.

### C-063 — THE MESA (monster)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:9108 — "// THE MESA: a dark-thing body drawn low, wide and flat-topped". a low wide body and gold-sandstone cap slabs. The intro card names THE PRINCE on this kind (game3.js:9335). The stag head is built on the same mesh (game3.js:9135). Trigger: A mesa rises on Logos Prime and becomes visible as you approach..
- **sound: PRESENT.** builds/demo345/game3.js:2043 — signatureVoice for mesa calls princeBranchSnap. The hurt voice is its own crack at game3.js:1696 — a thin sandstone cap cracking. Trigger: Scent reveal fires the snap once; a landed strike fires the crack..
- **touch: PRESENT.** builds/demo345/game3.js:13098 — sfx.impactSound(materialForKind(best.kind), "A1", swingLanded). mesa maps to M3 (game3.js:297). Trigger: A strike lands on the mesa..
- **smell: PRESENT.** builds/demo345/world.js:361 — mesa: 0xd9a441, class S-STONE (world.js:415). The eye emissive is that hex (game3.js:8305) and the halo lerps materials toward scentColorFor (game3.js:10173–10187). Trigger: Approach near enough for the halo; the eyes wear the colour at rest..
- **taste: PRESENT.** builds/demo345/game3.js:1016 — silhouette key "low, wide, flat-topped cap". The mesh sets body.scale to 1.5, 0.6, 1.3 and stacks the cap slabs (game3.js:9116–9123). Trigger: The mesa is on screen..
- **time: PRESENT.** builds/demo345/world.js:1433 — "mesa: [8, 18], // THE MESA: Stepped at 8, Tabled at 18 — no new tick value: the terrace first tick of bracehol…". mesa kindles at ticks 8 and 18, and the mesh scale grows with fightStage (game3.js:10234). syncPrince turns the head every frame (game3.js:10312). Trigger: The fight clock kindles him; the head keeps turning while he is shown..

Work: None.

### C-064 — F-GAME-88 D1 (dopamine loop readout)

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:15994 — if (scoreFloatD1) coinFloater(scoreFloatD1). scoreFloaterText returns "+N" when the score rises (game3.js:15857), and the score line updates at game3.js:15998. Trigger: Any scoring inscription that raises totalScore..
- **sound: PARTIAL.** builds/demo345/game3.js:15995 — sfx.uiSound("press") on the floater. That is the shared UI press tick, not a score voice. Searched for a score-only tone; this is the only call. Trigger: The same score rise that shows +N..
- **touch: PARTIAL.** builds/demo345/game3.js:15996 — m4Touch(49, {}) on the floater rise. Row 49 (game3.js:390) names that rise, but the player never contacts the floater; the impact fires with the number. Trigger: The score rises; there is no hand on the floater..
- **smell: ABSENT.** builds/demo345/game3.js:15994 — coinFloater(scoreFloatD1) passes no scent class, so the underline at game3.js:15839 is skipped. Searched the score path for scentUiAccent; it is not called. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:15857 — "return now > prev ? `+${now - prev}` : null;". the readout is the text "+N". Searched shapeRecipe for a score or floater class; none. A text label is not taste. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:15842 — setTimeout(() => el.remove(), 2100) removes the floater. That is a generic toast duration, not a cycle of the score. Trigger: no player trigger.

Work: Sound: give the floater its own tone in syncHud instead of uiSound("press"). Touch: impactSound has to come from a contact with the readout, not from the number appearing. Smell: pass a class into coinFloater so the underline uses scentUiAccent. Taste: the +N text needs a shape, which this readout does not have. Time: a 2100 ms removal is not a mechanism; the floater would need its own rise or decay clock.

### C-065 — F-GAME-77 XS-1 (ExoSand warm sand + melt)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:6510 — tile(TILE.SAND, "#e6c87c", ...) so sandstone reads as sand. Warmth multiplies vertex colour toward THERMAL_HEAT_TINT (world.js:2642) inside tintChunkGroup (game3.js:4025). Trigger: Stand on sand; the field warms the cells under you and the tint shows it..
- **sound: PRESENT.** builds/demo345/game3.js:3905 — sfx.warmBreath({}) on the field's firstWarm edge, with the warm-sand beat and toast (game3.js:3906–3907). Trigger: The first time sand under you leaves cold..
- **touch: ABSENT.** builds/demo345/game3.js:415 — ExoSand presence has seam null: sand reads only in the tint pass. Searched stepThermal and tintChunkGroup for impactSound; the warm step does not play one. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/world.js:2642 — THERMAL_HEAT_TINT is an amber vertex multiplier on the terrain. Searched the warm path for emissive, halo, or a UI accent from SCENT_CLASSES; the tint is terrain colour, which is not smell. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:6542 — "[BLOCK.SANDSTONE]: [TILE.SAND, TILE.SAND, TILE.SAND],". sandstone is still a block cube on the SAND tile. Searched shapeRecipe for sand or warm; no class. A cube is not taste. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:3896 — "if (now - xsThermalAt < 120) return;". stepThermal then calls thermalTick, which warms nearby sand and cools what you left (game3.js:3901). Trigger: Stay on sand or walk off it; the field steps every 120 ms..

Work: Touch: a paw-on-warm-sand edge would have to call impactSound; the tint pass has no such edge. Smell: the heat tint would have to ride emissive or a UI accent, not terrain vertex colour. Taste: warm sand would need its own silhouette; the block stays a cube.

### C-066 — F-GAME-90 slice 1 (THE WHISTLER)

Present 5 of 6. Shipped: no. Missing: sound.

- **sight: PRESENT.** builds/demo345/game3.js:8676 — the flicker is rebuilt as his own figure: round head, button shorts, knuckled hands, grin, tail chain. The intro card names THE WHISTLER (game3.js:9325). Trigger: A flicker becomes visible; the mesh is this body..
- **sound: PARTIAL.** builds/demo345/game3.js:1734 — whistlerWhistle plays the tune. A glimpse calls it at game3.js:10094 only when the call is not silent. world.js:1122 sets nightOnlyCall, and world.js:1157 returns silent by day (c in {0,1}), so a day glimpse plays nothing. Trigger: A glimpse, and only when his call is not the day silence..
- **touch: PRESENT.** builds/demo345/game3.js:13098 — impactSound(materialForKind(best.kind), "A1", ...). flicker is not in the kind table, so materialForKind returns M1 (game3.js:300–303). Trigger: A strike lands on him..
- **smell: PRESENT.** builds/demo345/world.js:362 — flicker: 0xe8ffff, class S-COLD (world.js:418). The halo lerps his materials toward that hex (game3.js:10173–10187). His whistle is exempt from the class pad (game3.js:9616). Trigger: Approach; the halo uses his scent colour. The pad does not play for him..
- **taste: PRESENT.** builds/demo345/game3.js:1007 — silhouette "round ears, jointed hands, tail chain", and the mesh is built from those parts (game3.js:8765, 8746, 8836). Trigger: He is on screen..
- **time: PRESENT.** builds/demo345/game3.js:9672 — whistlerBlinkState closes the eyes on a split cycle, and the tail lags WHISTLER_TAIL_LAG_MS (game3.js:9668). The 4 s stop is an intentional removal: world.js:6125 — Stillness is struck, and WHISTLER_STILL_MAX_TICKS is 1 (world.js:6129). That removal is not a channel. Trigger: While he is in view the blink and the tail keep their clocks; he no longer holds a long stop..

Work: Sound: whistlerWhistle has to play on a day glimpse as well, or nocturnalStateFor must not return silent for him at c in {0,1}.

### C-067 — XS-2 (F-GAME-78 THE MELT + F-GAME-89 THE SAND SKILL)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:4023 — a melt-state face takes thermalMeltMultiplier instead of the warm tint. A successful press pops "the sand melts — and flows" (game3.js:12607) and remeshes the changed columns (game3.js:12581). Trigger: Hold Sand Power and press the melt key on sand that can flow..
- **sound: PRESENT.** builds/demo345/game3.js:12604 — sfx.meltVoice({ cells, deltaSum, cap }). The first charge also plays BEAT-sandskill (game3.js:12538). Trigger: The melt press, after flux is spent and cells change. The teaching beat plays on the first charge..
- **touch: ABSENT.** builds/demo345/game3.js:12603 — the melt press now sounds only through meltVoice; the comment records that the impactSound call at this site was removed. Searched trySandMelt for impactSound; it is gone. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:4016 — "// EE 2214 (XS-3): a melt-state face takes the melt multiplier". the melt look is a vertex multiplier on the terrain, weighted by the heat tint. Searched trySandMelt and the melt branch for emissive, halo, or scentUiAccent; none. Trigger: no player trigger.
- **taste: PARTIAL.** builds/demo345/game3.js:12578 — "state.pos.x, state.pos.z, meltCols, MELT_FLOW_FIRST);". applyMelt changes column height and the chunk remeshes. The result is still voxel cubes. Searched shapeRecipe for melt; no class. Trigger: The melt press, when cells change..
- **time: PRESENT.** builds/demo345/game3.js:3769 — stepMeltFlow runs inside the 120 ms thermal step and applyMelt takes meltFlowTick's due count, so the rest of the depth arrives over later ticks (game3.js:12576). Trigger: After the press, stay while the flow ticks; death, transit, or a realm change cancels it..

Work: Touch: trySandMelt would need its impactSound call back beside meltVoice; the voice alone is sound, not touch. Smell: the melt sheen would have to be emissive or a UI accent, not a terrain multiplier. Taste: the flowed ground would need a silhouette of its own; lowered cubes are not one.

### C-068 — THE MOSS (monster)

Present 5 of 6. Shipped: no. Missing: time.

- **sight: PRESENT.** builds/demo345/game3.js:9191 — "// THE MOSS: a dark-thing body drawn low and wide like a mat". a low wide body and a cap of green moss slabs. The intro card names THE MOSS (game3.js:9336). Trigger: A moss rises on the Elven Path and becomes visible..
- **sound: PRESENT.** builds/demo345/game3.js:1914 — "mossCreak() {". mossCreak is a low growth-creak. signatureVoice calls it for moss (game3.js:2046). The hurt voice is the mat-tear at game3.js:1700. Trigger: Scent reveal fires the creak once; a landed strike fires the tear..
- **touch: PRESENT.** builds/demo345/game3.js:13098 — impactSound(materialForKind(...), "A1", ...). moss maps to M6 (game3.js:298). Trigger: A strike lands on the moss..
- **smell: PRESENT.** builds/demo345/world.js:361 — moss: 0x7fae5a, class S-GROWTH (world.js:417). The eye emissive is that hex (game3.js:8305) and the halo lerps toward it (game3.js:10187). Trigger: Approach; the eyes and the halo wear the class colour..
- **taste: PRESENT.** builds/demo345/game3.js:1017 — silhouette "low mat of slabs". The mesh scales the body to 1.15, 0.5, 1.15 and places four slabs (game3.js:9199–9207). Trigger: The moss is on screen..
- **time: PARTIAL.** builds/demo345/world.js:1434 — "moss: [9, 20], // THE MOSS: Spreading at 9, Smothering at 20 — no new tick value: the bloom's lush-slow first…". moss kindles at ticks 9 and 20, and the shared fightStage scale applies (game3.js:10234). Searched syncMonsterMeshes for syncMoss; there is no moss clock. The sin(now/260) breath on that same line is the shared bob. Trigger: The fight clock kindles him; nothing else of the moss changes on its own timer..

Work: Time: a moss-only cycle in its own sync, the way syncWhistler owns the blink. Shared stage scale and the shared bob do not count.

### C-069 — ExoSand PRESENCE FIX (F-GAME-77/78)

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:6267 — SAND: 20, warm sand wears its own face, not ash's. world.js:2629 — the accent lean alone was a null hue in Nova, so THERMAL_HEAT_TINT (world.js:2642) blends a hue shift in every realm. The melt press refuses before spending when the ground will not flow (game3.js:12558). Trigger: Look at sandstone, and at sand that has warmed, including from the side..
- **sound: ABSENT.** builds/demo345/game3.js:6267 — "SAND: 20, // EE 1609: warm sand wears its own face — not ash's". the fix is a tile and a tint. Searched those sites and the pre-spend refusal (game3.js:12563) for a new voice; the refusal uses warmBreath, which is the melt voice, and the tile is silent. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:415 — "104: { fam: 'M4-F2', feature: 'Graphics #4 ExoSand presence', seam: null, why: 'no sand-contact edge event at…". the presence row's seam is null. Searched the EE 1609 tile and tint for impactSound; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/world.js:2642 — "export const THERMAL_HEAT_TINT = [1, 0.6, 0.26]; // the universal heat tint (amber register)". the heat tint is a terrain vertex multiplier. Searched it for emissive, halo, or a class UI accent; terrain colour is not smell. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:6510 — "tile(TILE.SAND, '#e6c87c', ['#d9b25f', '#f2dc9a', '#c9a44a'], 46, 3);". the sand face is a speckled tile on the same cube. Searched shapeRecipe for a presence or sand silhouette; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/world.js:2642 — "export const THERMAL_HEAT_TINT = [1, 0.6, 0.26]; // the universal heat tint (amber register)". the tint is a static function of warmth. Searched the presence fix for its own cycle; the 120 ms step belongs to stepThermal, not to this hue correction. Trigger: no player trigger.

Work: Sound: the hue correction in thermalWarmMultiplier would need its own voice when the tint first reads as heat. Touch: a contact at the warm face would need impactSound. Smell: the heat hue would have to ride emissive or a UI accent. Taste: the sand face would need a silhouette, not a recolored cube. Time: the fix would need its own clock; warmth's 120 ms step is the thermal field's.

### C-070 — F-GAME-45 FIX (your account on the board)

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:16360 — the account section always renders. renderIdentity writes "Your account" and, when issued, the name, id, number, arrival epoch, and home (game3.js:16367–16372). A free player still sees the free-tier lines (game3.js:16376). Trigger: Open the board; the identity section is the account..
- **sound: PARTIAL.** builds/demo345/game3.js:16398 — sfx.uiSound("accept") only after chooseHome succeeds. The account text itself is silent. Searched renderIdentity for a voice on showing the account; the only sound is that accept. Trigger: Write a home coordinate and have it accepted. Opening the account makes no sound..
- **touch: ABSENT.** builds/demo345/game3.js:16389 — "document.getElementById('id-choose').addEventListener('click', () => {". the write-home click calls chooseHome and uiSound, not impactSound. Searched renderIdentity and the board identity block for m4Touch or impactSound; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:16367 — "let acctHtml = `<h3>Your account</h3>`;". the account is HTML text. Searched the block for scentUiAccent or a class hex; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:16367 — "let acctHtml = `<h3>Your account</h3>`;". text lines, not a shape. Searched shapeRecipe for account or identity; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:16372 — "`<div class='sub'>Home: ${formatCoordinate(acct.home)}${acct.homeChosen ? ' (chosen)' : ' (your holographic de…". the arrival epoch is a stored label. Searched renderIdentity for a clock that changes the account; it rewrites when state changes and does not run a cycle. Trigger: no player trigger.

Work: Sound: renderIdentity would need its own cue when the account section is drawn, not only uiSound on a later home write. Touch: the board section would need impactSound on a real contact. Smell: a class accent on the account heading. Taste: the account is text. Time: the epoch label is not a clock.

### C-071 — F-GAME-92 (Joy hum bounded, named, hushable)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:3639 — toast("Joy is humming along with you, Fox — she does that when you move. Press Esc to hush her.", 6500), once, on the first note. Trigger: The first hum note of the session..
- **sound: PRESENT.** builds/demo345/game3.js:3630 — humTick returns before humTone when humBudgetAllowed is false. humHush sets humSilenced (game3.js:3614), and the budget caps are 16 notes an episode and 48 a session (world.js:8520–8523). Trigger: Act so she hums; Esc, the guide-line click, or Enter hushes a live episode. Past the caps she stays quiet..
- **touch: ABSENT.** builds/demo345/game3.js:19152 — "humHush();". Escape calls humHush() with no impactSound. The guide-line click does the same (game3.js:19824). Searched humHush for impactSound; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:3639 — "toast('Joy is humming along with you, Fox \u2014 she does that when you move. Press Esc to hush her.', 6500);". the name is a toast string. Searched the hush and budget path for a class hex or scentUiAccent; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:3639 — "toast('Joy is humming along with you, Fox \u2014 she does that when you move. Press Esc to hush her.', 6500);". the name is text. Searched shapeRecipe for hush or hum budget; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:8522 — humBudgetAllowed is false once episodeNotes reach 16 or sessionNotes reach 48, so the phrase ends instead of looping. The episode also ends when humPhraseStep goes inactive (game3.js:3627). Trigger: Keep acting: she stops after 16 notes of that episode, and after 48 in the session..

Work: Touch: humHush would need an impactSound, and a key or a click with none is not touch. Smell: the naming toast would need a class accent. Taste: the name is a sentence, not a shape.

### C-072 — F-GAME-95 (strike-applied animation)

Present 3 of 6. Shipped: no. Missing: sound, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:10262 — strikeFlinchPose drives a mesh offset, a scale pulse, and a tilt (game3.js:10280). world.js:1514 returns offset, tilt, and scalePulse from the remaining ticks. Trigger: A strike lands (not a glance); the monster mesh flinches..
- **sound: ABSENT.** builds/demo345/world.js:1501 — "// VISUAL ONLY: strikeFlinchTicks is a timer the view reads to pose the". the reaction is visual only. m5Seam(55, "own") at game3.js:832 records the row and plays nothing (game3.js:810). Searched the flinch pose for its own tone; the hurt noise belongs to the recoil voice. Trigger: no player trigger.
- **touch: PRESENT.** builds/demo345/game3.js:12821 — m4Touch(55, c) on the landed strike. Row 55 (game3.js:369) is this reaction, action A1, the struck kind's material, through impactSound. Trigger: The blow lands..
- **smell: ABSENT.** builds/demo345/game3.js:10262 — the pose writes position, scale, and rotation.z only. Searched strikeFlinchPose for a colour; the red heat on the same hit is the shared struck-air lerp (game3.js:10157), not this pose. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/world.js:1514 — "return { active: t > 0, frac, offset: STRIKE_FLINCH_OFFSET * frac * f, tilt: STRIKE_FLINCH_TILT_RAD * frac * f…". offset, tilt, and a scale pulse on the monster's existing mesh. Searched shapeRecipe for a flinch class; a pose is not a silhouette. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:1505 — STRIKE_FLINCH_TICKS is 12, and strikeFlinchPose decays frac as the ticks count down (world.js:1511–1514). Trigger: After the landed strike, the pose shrinks for twelve fight ticks..

Work: Sound: the flinch would need its own tone in the pose path; m5Seam(55, "own") plays nothing. Smell: the pose would need a class emissive of its own. Taste: the tilt is not a shape identity.

### C-074 — F-GAME-93 (F1 aggro diagnostic)

Present 3 of 6. Shipped: no. Missing: sound, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:12278 — renderAggroDiag writes distances into #aggrodiag-body while aggroDiagOn. The key is F2, not F1: fkeys.js:32 binds F2 to debug, and applyDebugInfo calls toggleAggroDiag (game3.js:19241). The panel lives at page3.html:1632. Trigger: Press F2. The overlay lists aggro monsters and their distances, or "no monsters aggro"..
- **sound: PARTIAL.** builds/demo345/game3.js:10052 — an aggro edge calls m5Seam(56, "ui", "press"), the shared UI press. Opening the panel only toasts (game3.js:19250). Searched toggleAggroDiag for its own voice; none. Trigger: A monster's aggro flag flips. Opening the panel does not play that tick..
- **touch: PRESENT.** builds/demo345/game3.js:13314 — m4Touch(56, c) inside m4HurtContact, called from q2HurtSound when an authored hit lands (game3.js:13319). Row 56 is the contact that proves aggro. Trigger: A monster's hit lands on you..
- **smell: ABSENT.** builds/demo345/page3.html:910 — "#aggrodiag h2 { margin: 0 0 2px; font-family: Georgia, serif; font-weight: normal; font-size: calc(17px * var(…". the panel heading is color #fff. Searched renderAggroDiag and #aggrodiag for a class hex; the body is plain text. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:12274 — "return rows.length + ' aggro -- distances in blocks\n' + rows.map((r) =>". the readout is lines of text. Searched shapeRecipe for aggro or diagnostic; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:20293 — renderAggroDiag runs every frame, and aggroDiagText reprints live distances (game3.js:12275). The numbers change as you or the monsters move. Trigger: Leave the panel on and move, or let an aggro monster move..

Work: Sound: the panel open in toggleAggroDiag would need its own cue; the aggro-edge uiSound("press") is the shared tick. Smell: the panel would need a class accent. Taste: the readout is text.

### C-075 — F-GAME-94 (HP bars)

Present 2 of 6. Shipped: no. Missing: sound, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:8234 — "ctx.fillStyle = MONSTER_HP_BAR.fillColor;". drawHpBarSprite fills one segment per hit point, #00d9ff on #14406e, and syncHpBarSprite anchors the sprite over the monster (game3.js:8261). The boss bar is the HUD mirror at page3.html:1332. Played: #hpnum read HP 20 / 20 and ten heart marks were on the HUD in every world shot (shots/04-world-first.png). Trigger: A monster is in a fight (engaged or aggro); the wisp's bar stands once it has taken damage..
- **sound: PARTIAL.** builds/demo345/game3.js:832 — m5Seam(57, "own") records the bar's row and plays nothing. The A3 impact beside it is the same call the recoil uses (game3.js:13099). Searched drawHpBarSprite for a bar voice; none. Trigger: A landed strike, which also plays the recoil's impact..
- **touch: PRESENT.** builds/demo345/game3.js:12822 — m4Touch(57, c) on the landed strike. Row 57 (game3.js:370) is the hit the bar wears, action A3, force 0.4, through impactSound. Trigger: The blow that the bar then shows..
- **smell: ABSENT.** builds/demo345/world.js:1610 — "fillColor: '#00d9ff', emptyColor: '#14406e',". fillColor #00d9ff and emptyColor #14406e. Searched SCENT_COLORS and SCENT_CLASSES; those HUD colours are the fox hearts, not a class hex. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:8252 — "const sprite = new THREE.Sprite(new THREE.SpriteMaterial({". the bar is a flat canvas sprite. Searched shapeRecipe for an hp-bar class; a rectangle of segments is not a silhouette. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:8259 — "const key = `${bar.hp}/${bar.maxHp}/${bar.damage}`;". the sprite redraws when hp, maxHp, or damage changes, in one step. Searched monsterHpBar for a drain or cycle; it returns the current segments or null. Trigger: no player trigger.

Work: Sound: the bar needs a voice in syncHpBarSprite; recording row 57 as "own" plays nothing. Smell: the segment colours would have to be a class hex on an accent, not the hearts palette. Taste: the sprite would need a silhouette. Time: the bar would need its own drain; a one-step redraw is not a clock.

### C-076 — F-GAME-96 (monster recoil + per-hit aggression)

Present 4 of 6. Shipped: no. Missing: smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:10241 — while recoilTicks remain, the mesh is pushed away from the fox and scale.y is multiplied by 0.9 (game3.js:10253). Trigger: A strike lands; the mesh flinches for the recoil ticks..
- **sound: PRESENT.** builds/demo345/game3.js:1652 — "// A2-MONSTER (Play 1): 'monsters should recoil and emit a hurt". monsterHurt is the recoil's voice, per kind. A landed strike calls sfx.monsterHurt(best.kind) (game3.js:13094). Trigger: The blow lands and is not a glance..
- **touch: PRESENT.** builds/demo345/game3.js:12822 — m4Touch(58, ...) on the landed strike. Row 58 (game3.js:371) is the recoil, action A3, through impactSound. The A3 call is also at game3.js:13099. Trigger: The blow lands..
- **smell: ABSENT.** builds/demo345/game3.js:10241 — "if ((m.recoilTicks || 0) > 0) {". the recoil writes position and scale only. Searched the recoil block for a class colour; the red lerp above it is the shared hit heat, not this kick. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:10253 — mesh.scale.y *= 0.9 is a squash of the existing body. Searched shapeRecipe for recoil; no class. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:1481 — RECOIL_TICKS is 2, and the mesh offset scales by recoilTicks / RECOIL_TICKS (game3.js:10242). Hits taken also shorten the action wait (world.js:1567). Trigger: After the hit, the flinch lasts two ticks; further hits shorten the next action..

Work: Smell: the kick would need its own class emissive. Taste: the squash is not a silhouette.

### C-077 — F-GAME-97 (threat presentation)

Present 4 of 6. Shipped: no. Missing: smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:10299 — "if (stance97.active) {". while monsterThreatStance is active the mesh leans, crouches, and shifts. world.js:1318 returns lean 0.18, crouch 0.12, shift 0.14, halved for the guardian. The whistler's terms are zero (world.js:1317). Trigger: A monster engages or aggros, outside the reengage window. The wisp never does..
- **sound: PRESENT.** builds/demo345/game3.js:10295 — "if (stance97.active && !threatPresented.get(m.id)) {". the first frame of the stance calls sfx.signatureVoice(m.kind, ...) once, and rearms when the stance ends. Trigger: The moment that monster first stands to fight..
- **touch: PRESENT.** builds/demo345/game3.js:13315 — the first authored hit from each monster id calls m4Touch(59, c). Row 59 (game3.js:374) is this presentation. Trigger: That monster lands its first hit on you..
- **smell: ABSENT.** builds/demo345/world.js:1310 — monsterThreatStance returns angles and a shift, no colour. Searched the stance block (game3.js:10293) for a class hex; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/world.js:1318 — "const f = m.kind === 'guardian' ? THREAT_STANCE_BOSS_FACTOR : 1;". the stance is a lean and a crouch of the existing mesh. Searched shapeRecipe for a threat class; a pose is not a silhouette. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:1382 — COMMIT_TICKS is 8. The hunt holds the aim cell and counts commitTicks down (world.js:4219–4220). A stalker also plants for STALK_PAUSE_TICKS 3 (world.js:1384, world.js:4212). Trigger: While it hunts you, the committed line expires and is recaptured; a stalker pauses once in the mid band..

Work: Smell: the stance would need a class emissive of its own. Taste: the lean is not a shape identity.

### C-078 — Portal Integration Slice 1 — Arrival tells the truth (F-GAME-52 integration)

Present 2 of 6. Shipped: no. Missing: sound, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:14711 — playBeat(arrivalBeatId) and toast(arrivalLineFor(...)). arrivalBeatId is BEAT-cross- plus the destination (world.js:138). On a via-link arrival the fox turns to face the return ring (game3.js:14687) and the line adds "The ring home stands before you." (world.js:152). Trigger: Cross a portal or walk a rift that is not the silent rescue..
- **sound: PARTIAL.** builds/demo345/game3.js:14658 — travelSound("portal") plays code-length ticks then a fixed body at 82 Hz (game3.js:2240–2242 and game3.js:765). beginTransit calls sfx.portal(), a fixed 220 Hz arpeggio (game3.js:14024, game3.js:2126). endTransit calls travelSound("rift"), a generic release (game3.js:14204). The destination beat does play (game3.js:14711). No destination root tone, and no depart glide. Trigger: Key a portal code, or step into a rift. The arrival beat speaks; the travel contour does not name the destination..
- **touch: PRESENT.** builds/demo345/game3.js:14659 — on a coded portal, m4Touch(23, { surface: landingSurfaceMaterial() }) at the far-end landing, through impactSound. Row 23 (game3.js:384) is the portal landing. Trigger: The portal code's crossing lands..
- **smell: ABSENT.** builds/demo345/game3.js:14696 — applyRealmSky() on arrival. Searched doCross and arrivalLineFor for scentClass, halo, or a class accent; the announcement is a toast and a sky. Sky is not smell. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/world.js:151 — arrivalLineFor returns a string. Searched shapeRecipe for arrival; the turn and the toast have no silhouette. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:14712 — "toast(arrivalLineFor(BEAT_LINES[arrivalBeat], !!opts.viaLink), 8000);". the arrival toast is held 8000 ms. That is a generic toast duration. Searched the arrival block for a cycle of the announcement; the line is one shot. Trigger: no player trigger.

Work: Sound: travelSound("portal") and the arrival of endTransit would need the destination's root tone, and beginTransit would need a depart glide rather than sfx.portal()'s fixed arpeggio. Smell: the arrival toast or the landing would need a class accent, not the sky. Taste: the arrival has no shape. Time: an 8000 ms toast is not a mechanism.

### C-079 — Modularization Step 1 — MUSIC-CORE extraction (music.js)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:10438 — q5ApplyMusicTint reads tellRecipe("music", st) and paints #musictint (page3.html:1273) with a weight and a pulse. music.tick applies it on a state change (game3.js:2702). Trigger: Music state moves among base, explore, transit, fight, and boss; the frame changes with it..
- **sound: PRESENT.** builds/demo345/music.js:28 — MUSIC_TRACK_BY_REALM names the realm oggs, plus fight, transit, boss, and explore files (music.js:35–38). The engine crossfades the buffer (game3.js:2563) from music.tick (game3.js:20294). Trigger: Enter a realm, a fight, a transit, or walk long enough for the explore track..
- **touch: ABSENT.** builds/demo345/game3.js:498 — music wiring's seam is null: the controller never touches impactSound. Searched music.js for impactSound; the module is pure and has none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:1119 — the music tell says hue is not the smell-colour register. The frame colours at game3.js:10443 are cool, violet, ember, crimson, not SCENT_CLASSES. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:1129 — "BASE:    { surface: 'frame', treatment: 'none', weight: 0, pulse: 'none',  decayMs: null, hue: 'none' },". the music tell is a frame treatment (edge, weight, pulse). Searched shapeRecipe for music; no class. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/music.js:25 — MUSIC_XFADE_S is 2.5 s, and a fight swap waits for the outgoing bar (game3.js:2572). Explore waits MUSIC_EXPLORE_AFTER_S 10 (music.js:39). Trigger: A realm change crossfades; a fight waits for the bar line..

Work: Touch: the music controller would need a contact that calls impactSound; it has none. Smell: the frame hue would have to be a class hex on an accent, and the tell says it is not. Taste: the frame is not a shape.

### C-081 — F-GAME-98 (license-key dialog accepts a key)

Present 3 of 6. Shipped: no. Missing: smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:1258 — "<div class='overlay hudpanel' id='authprompt' style='display:none;left:50%;top:50%;transform:translate(-50%,-5…". #authprompt, "sign in to Nova Fox", with a code field. maybeShowAuthPrompt shows it on the splash when no session stands (game3.js:20606). presentLicenseKey posts the key (game3.js:4706). Trigger: On the splash, type a Gumroad or gift key and use the code button. Dismiss plays free..
- **sound: PRESENT.** builds/demo345/game3.js:4732 — sfx.uiSound("accept") when the gateway says paid, and uiSound("refuse") when it does not (game3.js:4749), on the answer. Trigger: Submit a key and wait for the gateway answer..
- **touch: PRESENT.** builds/demo345/game3.js:4733 — m4Touch(61, {}) on the paid answer. Row 61 (game3.js:396) is the license key, action A7, material M4, through impactSound. Trigger: The gateway accepts the key..
- **smell: ABSENT.** builds/demo345/page3.html:1259 — "<div style='font-weight:700;margin-bottom:6px'>sign in to Nova Fox</div>". the card is ordinary text and inputs. Searched the auth card and presentLicenseKey for scentUiAccent or a class hex; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/page3.html:1263 — "<input type='text' id='auth-code' placeholder='a login code — Gumroad key or gift key (NFG-…)' autocomplete='o…". a text field. Searched shapeRecipe for license or key; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:4726 — AbortSignal.timeout(6000) is the fetch wait. Searched the dialog for a cycle of the key; the card is static until the answer. Trigger: no player trigger.

Work: Smell: the card would need a class accent, for example the metal class on the key line. Taste: the key is a text field. Time: a 6 s fetch timeout is not a mechanism of the dialog.

### C-082 — F-GAME-105 (dance emote, greeter/greetee)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:17940 — "mesh.position.y += Math.abs(Math.sin(dph * Math.PI * 2)) * 0.35;". a remote fox tagged dance hops and yaws on the dance phase. tryDance toasts "dance. music." (game3.js:17814–17815). Walking clears danceUntil (game3.js:11446). Trigger: Press the dance key (Numpad0, game3.js:4386). Other foxes see the hop. Walking ends it..
- **sound: PRESENT.** builds/demo345/game3.js:17814 — playBeat("BEAT-dance") at the start. When the dance ends, m5DanceEdge calls giverVoice for joi, complete (game3.js:840). Trigger: Start the dance; the complete voice plays when the 2.4 s ends or you walk off..
- **touch: ABSENT.** builds/demo345/game3.js:424 — the dance row's seam is null: a start and an end, no per-step contact. Searched tryDance for impactSound; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:17940 — "mesh.position.y += Math.abs(Math.sin(dph * Math.PI * 2)) * 0.35;". the hop adds height and yaw. Searched the dance block for a class hex; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:17940 — "mesh.position.y += Math.abs(Math.sin(dph * Math.PI * 2)) * 0.35;". the hop reuses the fox mesh. Searched shapeRecipe for dance; no class. A motion of the existing fox is not a dance silhouette. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:17809 — "const DANCE_MS = 2400;". DANCE_MS is 2400, and the hop phase is (now % DANCE_MS) / DANCE_MS (game3.js:17939). m5DanceEdge watches the lapse (game3.js:839). Trigger: The dance runs 2.4 s, or until you walk..

Work: Touch: a dance step would need impactSound; tryDance has no contact. Smell: the hop would need a class accent. Taste: the dance would need its own silhouette; it borrows the fox mesh.

### C-083 — ExoSand micro-opt + procedural grains

Present 3 of 6. Shipped: no. Missing: sound, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:3972 — sandGrainMix is folded into sand top faces once, and stepGrains moves the glint by rewriting those faces (game3.js:3859–3865). Unchanged warmth skips the rewrite (game3.js:4012). Trigger: Stand where loose sand is loaded; the glints drift. Cold sand still wears the baked mix..
- **sound: PARTIAL.** builds/demo345/game3.js:3842 — a gust onset calls playGrainVoice(sfx, "so"), which is impactSound A10 (game3.js:3820). That is contact timbre, not a grain voice of its own. Trigger: A wind gust starts while you stand on sand..
- **touch: PRESENT.** builds/demo345/game3.js:3844 — when the grain cell under your paws shifts, playGrainVoice(sfx, "to") calls impactSound on SANDSTONE, action A9 (game3.js:3819–3820). Trigger: Stand on loose sand while the grains cross a cell under you..
- **smell: PARTIAL.** builds/demo345/game3.js:3800 — "const cls = scentClassForBlock('SANDSTONE'); // M3: sand is S-EARTH — touch and smell agree on what a block is". grainScentWeights takes SCENT_CLASSES S-EARTH from SANDSTONE and mixes it into the face colour (game3.js:3806). Those writes are terrain vertex colours (game3.js:3864), not emissive, halo, or a UI accent. Trigger: The grains drift; the lift is painted on the sand face..
- **taste: ABSENT.** builds/demo345/game3.js:3972 — "const gm = sandGrainMix(state.realm, gx, Math.floor(cy / 4), gz);". grains change face colour, not geometry. Searched shapeRecipe for grain; no class. Speckles on a cube are not a silhouette. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:3829 — "if (now - xsGrainAt < 120) return; // the thermalTick cadence law: the same 120 ms family". stepGrains waits 120 ms, then grainDriftOffsets at tick now/50 move loose sand downwind (game3.js:3832). Trigger: Leave loose sand in view; the glints step with the wind..

Work: Sound: the gust needs its own tone in playGrainVoice; A10 through impactSound is the contact timbre. Smell: the S-EARTH mix would have to ride emissive, a halo, or a UI accent, not the terrain face. Taste: the grains would need a silhouette; they recolor the cube.

### C-084 — Atmosphere stack (lighting / water / wind, F-GAME-110/111/112)

Present 5 of 6. Shipped: no. Missing: taste.

- **sight: PRESENT.** builds/demo345/game3.js:6872 — "scene.add(hemi);". hemi and sun light the scene, and viewLight feeds them. River surfaces bob in stepWater (game3.js:20416). Wind carries motes in stepAtmosphere (game3.js:20516). Trigger: Look around: the sun, a river in a realm that has one, and the motes in the air..
- **sound: PRESENT.** builds/demo345/game3.js:20553 — sfx.windGain follows wind strength, the audio reader of the same wind as the motes. Entering the river also plays BEAT-wash (game3.js:11618). Trigger: Wind is always driving the bed. Step into Delta's river for the wash line..
- **touch: PRESENT.** builds/demo345/game3.js:11617 — m4Touch(66, {}) on the river-entry edge. Row 66 (game3.js:386) is water contact, material M9, through impactSound. Trigger: Step into the river..
- **smell: PRESENT.** builds/demo345/game3.js:20451 — water material.emissive is set from the S-WATER hex, and the halo strength is scentHaloK (game3.js:20431). A first arrival can play the class pad (game3.js:20439). Fog drift (game3.js:20546) is not this channel. Trigger: Come near the river; the water emissive carries S-WATER..
- **taste: ABSENT.** builds/demo345/game3.js:20416 — "wm.position.y = 0.045 * wx.waterCalm * (1 + 0.6 * w.strength) * Math.sin(t * 1.3 + flowPhase);". the river is a bobbing surface and the motes are points (game3.js:20510). Searched shapeRecipe for water, wind, or light; no class for this stack. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:20410 — "const op = 0.60 + 0.05 * Math.sin(t * 1.7);". water opacity and height use sin(t). Motes advance with the wind every frame (game3.js:20527), and fog near/far breathes when the realm's air drifts (game3.js:20547). Trigger: Watch the river and the motes; they keep moving..

Work: Taste: the stack would need its own silhouette; the river surface and the mote points are not one.

### C-085 — Historic variants menu (F-GAME-113)

Present 3 of 6. Shipped: no. Missing: smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:1244 — "<div id="variants">". #variants, "Earlier Nova Foxes", a select, and "play this one". Options are filled from PINS (page3.html:80–84). Trigger: On the splash, open the Earlier Nova Foxes list..
- **sound: PRESENT.** builds/demo345/game3.js:18291 — the play button calls sfx.uiSound("press", { era }) when a release is picked, earlier darker and longer (game3.js:18285). Trigger: Pick a release and press play this one..
- **touch: PRESENT.** builds/demo345/game3.js:18292 — m4bTouch(67, {}) on that same press, through impactSound. The assignment is rows 67/70/72, action A4 (game3.js:491). Trigger: The play-this-one press..
- **smell: ABSENT.** builds/demo345/page3.html:1245 — "<div class='variants-head'>Earlier Nova Foxes</div>". the menu is a heading, a select, and a button. Searched the variants block and the click listener for a class hex; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/page3.html:1246 — "<select id='variant-pick' aria-label='Play an earlier Nova Fox'></select>". a select element. Searched shapeRecipe for variant; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:18291 — "sfx.uiSound('press', isFinite(era) && era > 0 ? { era } : {});". era only lengthens the press sound. Searched the menu for a cycle of the list; the pins are a static dropdown. Trigger: no player trigger.

Work: Smell: the menu heading would need a class accent. Taste: the dropdown is not a shape. Time: a longer press sound is not a clock of the menu.

### C-086 — Telemetry client emitter (F-GAME-115..118)

Present 0 of 6. Shipped: no. Missing: sight, sound, touch, smell, taste, time.

- **sight: ABSENT.** builds/demo345/telemetry.js:9 — "// glue at the bottom runs only in a browser: it polls the game's own". the browser glue polls state and feeds a sink, and it never writes game state. The only document read pulls a marker out of the page (telemetry.js:145). Searched telemetry.js for a HUD node or canvas; none. Trigger: no player trigger.
- **sound: ABSENT.** builds/demo345/telemetry.js:11 — never writes game state. Searched the file for sfx, tone, or impactSound; none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:502 — "68:  { fam: 'M4B-F6', feature: 'Telemetry client emitter', seam: null, why: 'srSend exists, but the stream emi…". the telemetry row's seam is null. Searched telemetry.js for impactSound; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/telemetry.js:22 — "export const TELEMETRY_KINDS = {". the event schema is field names. Searched the file for SCENT or a colour; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/telemetry.js:22 — "export const TELEMETRY_KINDS = {". kinds and fields, no mesh. Searched shapeRecipe and this file for a telemetry shape; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/telemetry.js:17 — TELEMETRY_POS_MS is 5000, a poll cadence. The player never sees it. A hidden poll is not a temporal mechanism of a player-facing thing. Trigger: no player trigger.

Work: Every channel: the emitter would need a player-facing surface. As written it only polls and posts, so there is no mesh, voice, contact, class colour, shape, or visible clock to attach.

### C-087 — F-GAME-119 mobile presentation slice

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:1167 — "/* F-GAME-119 (EE 1725): SHORT HEIGHTS — landscape's real problem". at short height the touch grid flattens to a 5-wide dock, the stick takes the bottom-left, and the status panel caps at a quarter of the height. The comment states each surface owns a zone. Trigger: Open the game on a short or coarse landscape viewport..
- **sound: ABSENT.** builds/demo345/page3.html:1167 — the slice is CSS. Searched the F-GAME-119 block for audio; none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:503 — F-GAME-119's seam is null: it is page CSS, and game3.js has no grid-cell contact. Searched the media query for impactSound; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/page3.html:1181 — "#topright { top: 136px; right: 6px; max-width: 250px; max-height: 24vh; overflow-y: auto; }". the rules set position and size. Searched the block for a class hex or accent; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/page3.html:1182 — "#touchbtns { right: 8px; top: auto; bottom: 8px; transform: none; grid-template-columns: repeat(5, 44px); gap:…". the grid is CSS placement of existing controls. Searched shapeRecipe for a phone or landscape class; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/page3.html:1178 — "@media (max-width: 680px) and (max-height: 560px), (pointer: coarse) and (max-height: 560px) {". the query is a static layout. Searched it for an animation of this slice; none. Trigger: no player trigger.

Work: Sound, touch, smell, taste, and time: the slice is a media query. It would need its own cue, an impactSound on a control that is this layout's, a class accent, a silhouette, and a clock. Rearranging the dock is only sight.

### C-088 — Historic-variants registry regeneration (pin 1659)

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:20 — var PINS lists EE 1659 "Every Realm Its Sun" and EE 1405. The dropdown prints "EE " + pin.ee + " — " + pin.name (page3.html:83). variants-registry.json:12 is that same 1659 pin. regen-variants.py:14 writes this projection into page3.html. Trigger: On the splash, open Earlier Nova Foxes; the rows are the regenerated pins..
- **sound: ABSENT.** builds/demo345/regen-variants.py:2 — the script regenerates JSON and the PINS list. Searched it and variants-registry.json for a tone or impactSound; none. The play button's sound belongs to the menu listener, not to this regeneration. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/variants-registry.json:1 — "{". a fixture record. Searched the registry and regen-variants.py for impactSound or a contact handler; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/variants-registry.json:13 — "'name': 'Every Realm Its Sun',". name and delta strings. Searched the pin for a class hex; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/variants-registry.json:11 — "{". pin records have no mesh. Searched shapeRecipe for a registry class; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/variants-registry.json:3 — ""pinnedAtEE": 1649,". pinnedAtEE is a stored label. Searched the registry for a clock; the list does not change in play. Trigger: no player trigger.

Work: Sound, touch, smell, taste, and time: the regeneration is data in the dropdown. Those channels would need a voice, a contact, a class accent, a silhouette, and a clock of the registry itself. The play button is the menu's.

### C-089 — The Captain (guardian redesign, F-GAME-90 slice 2)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:8320 — the guardian is rebuilt as bulk, belly, and a peg leg, and the intro card names THE CAPTAIN (game3.js:9323). Trigger: Meet the guardian in the Hall; this is the body you see..
- **sound: PRESENT.** builds/demo345/game3.js:1753 — captainHeldNote, a held fifth below the whistler, played when the fight takes him (game3.js:9722). The roar is his own (game3.js:12010) and the peg strike sounds a sixteenth late (game3.js:9777). Trigger: Engage him for the held note. A phase change breathes (game3.js:9754). A peg stride clicks. His roar action roars..
- **touch: PRESENT.** builds/demo345/game3.js:13098 — impactSound(materialForKind("guardian"), "A1", ...). guardian is not in the kind table, so the material is M1 (game3.js:300–303). Trigger: A strike lands on him..
- **smell: PRESENT.** builds/demo345/world.js:362 — guardian: 0xd07000, class S-METAL (world.js:414). The halo lerps his materials toward scentColorFor (game3.js:10173–10187). Trigger: Approach; the halo wears his scent colour..
- **taste: PRESENT.** builds/demo345/game3.js:1003 — silhouette "bulk, belly, peg leg, fills a door". The mesh builds the torso, the belly sphere, the whole leg, and the peg with an iron shoe (game3.js:8336–8376). Trigger: He is on screen..
- **time: PRESENT.** builds/demo345/game3.js:9748 — each phase change holds a still of about 3 s: the grip closes and the breath fog rises (game3.js:9758–9763). The peg's strike is delayed off the step (game3.js:1765). The gait clock freezes during the still (game3.js:9771). Trigger: Fight him through a phase change, and watch a peg step..

Work: None.

### C-090 — Variants trim (F-GAME-113, registry to two anchors)

Present 3 of 6. Shipped: no. Missing: smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:83 — o.textContent = "EE " + PINS[i].ee + " — " + PINS[i].name. PINS at page3.html:20 holds only ee 1659 and ee 1405; variants-registry.json pins are those two anchors. Trigger: Open the splash and open the Earlier Nova Foxes drop-down..
- **sound: PRESENT.** builds/demo345/game3.js:18291 — sfx.uiSound("press", isFinite(era) && era > 0 ? { era } : {}). The press is era-shaded (uiRecipe, game3.js:752) for the picked release. Trigger: Press #variant-go after picking a pin..
- **touch: PRESENT.** builds/demo345/game3.js:18292 — m4bTouch(67, {}). m4bTouch (game3.js:530) plays impactSound; row 67 seam is the #variant-go press (game3.js:491). Trigger: Press play this one on the variants drop-down..
- **smell: ABSENT.** builds/demo345/page3.html:1244 — <div id="variants">. Searched #variants, the drop-down script, and SCENT_COLORS: the list is text, with no scent-class accent, halo, or emissive. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/page3.html:1246 — <select id="variant-pick">. Searched shapeRecipe and the variants host: the trim is a two-row list and a button, not a silhouette. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/regen-variants.py:43 — LISTED_EES = ["1405", "1659"]. Searched the host script and the registry: the trim is a static list, not a cycle, decay, or animation of the pins. Trigger: no player trigger.

Work: Tint #variants from scentUiAccent of a class in the drop-down host. Give the two pins a shapeRecipe silhouette on the splash instead of option text. Drive the pin list from a cycle in the variant host (a scheduled reveal of the two anchors), not a static PINS array.

### C-091 — The Honeybear (glimmer redesign, F-GAME-90 slice 3)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:8507 — const fur = mat(0x8a6a34, 0x2a1a05, 0.35); round belly, small ears, and the 6-degree head tilt worn in syncHoneybear (game3.js:9814). Trigger: Meet a surface-kind monster (the Honeybear) in the world..
- **sound: PRESENT.** builds/demo345/game3.js:1804 — this.tone(hz, { type: "sine", peak: HONEYBEAR_HUM_GAIN, decay: 0.5, delay }). Fired on glimpse (game3.js:10101) and from signatureVoice when kind is surface (game3.js:2041). Trigger: Glimpse the Honeybear, or come into scent range so his voice reveals..
- **touch: PRESENT.** builds/demo345/game3.js:13098 — sfx.impactSound(materialForKind(best.kind), "A1", swingLanded). materialForKind (game3.js:300) resolves surface to M1, the living-kind contact. Trigger: Land a strike on the Honeybear..
- **smell: PRESENT.** builds/demo345/world.js:363 — surface: 0xff5fa0, class S-SWEET (world.js:420). The halo lerps that hex onto his emissive (game3.js:10187). Trigger: Approach the Honeybear inside the scent ramp..
- **taste: PRESENT.** builds/demo345/game3.js:1004 — surface: "round belly, small ears". The mesh is built from his own belly, legs, muzzle, and ears (game3.js:8497), not the shared brick. Trigger: Look at the Honeybear..
- **time: PRESENT.** builds/demo345/world.js:6398 — HONEYBEAR_HITCH_EVERY = 4. The belly breathes on HONEYBEAR_BREATH_MS (world.js:6444) and the gait hitches in syncHoneybear (game3.js:9838). Trigger: Watch him walk and breathe..

Work: None — all six channels are engaged directly.

### C-092 — F-GAME-120 (standing rift crosses from its own cell's ground)

Present 2 of 6. Shipped: no. Missing: sound, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:13777 — return sub.groundHeightAt(realmId, Math.floor(x), Math.floor(z)). The ring is placed at end.feetY (game3.js:13847), so it stands on the edited ground. Trigger: Open a rift and look at the ring on the cell you are standing on..
- **sound: PARTIAL.** builds/demo345/game3.js:14204 — sfx.travelSound("rift"). The own-cell comment (game3.js:14175) says this shared rift release is the sound and no second sound is made. Trigger: Walk the approach line through the standing rift until the crossing completes..
- **touch: PRESENT.** builds/demo345/game3.js:14203 — m4Touch(74, { surface: landingSurfaceMaterial() }). Row 74 is the far-cell landing (game3.js:381); m4Touch plays impactSound. Trigger: Complete a crossed transit and land on the far cell..
- **smell: PARTIAL.** builds/demo345/game3.js:13821 — scentSurfaceTint(paletteFor(other.realmId).accent, scentSurfaceClass("rift")). The tint is the shared rift class S-GLIMMER (world.js:436), not a scent of the own-cell rule. Trigger: Look at the standing ring..
- **taste: PARTIAL.** builds/demo345/game3.js:13820 — new THREE.TorusGeometry(geo.radius, geo.tube, 10, geo.segments). The torus is the shared rift ring; approachProgress (world.js:5714) adds no silhouette. Trigger: Look at the ring you walk through..
- **time: ABSENT.** builds/demo345/world.js:5714 — export function approachProgress. Searched transitStep and approachProgress: the own-cell rule is a spatial frame. pulseRift (game3.js:14218) is the shared ring breath, not this rule. Trigger: no player trigger.

Work: Give the own-cell completion in endTransit its own travelRecipe contour instead of the shared rift release. Tint the ring from a class that belongs to the edited-ground crossing, not the shared rift S-GLIMMER. Give the own-cell ring a shapeRecipe of its own in showRiftEnd. Animate the approach in transitStep on a clock that belongs to this crossing.

### C-093 — F-GAME-119 landscape + the grid (playable at any reasonable resolution)

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:1081 — @media (max-width: 680px), (pointer: coarse). The short-height landscape block (page3.html:1178) restacks stick, grid, and panels so they do not share pixels. Trigger: Resize the window narrow, short, or to a coarse pointer and look at the HUD..
- **sound: ABSENT.** builds/demo345/game3.js:503 — seam: null, why: "F-GAME-119 is page3.html CSS layout". Searched the media queries and game3.js: the layout has no sound. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/page3.html:1125 — #bottombar { bottom: 54px. Searched the media queries and game3.js: no impactSound on a grid cell or layout change. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/page3.html:1094 — #hearts { font-size: calc(15px * var(--nf-text)). Searched the F-GAME-119 rules: they change size and position, not a scent-class accent. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/page3.html:1108 — #menu ... { width: 94vw; height: 88dvh. Searched shapeRecipe: the grid is CSS boxes, not a silhouette of this item. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/page3.html:1217 — @media (max-height: 700px). Searched the F-GAME-119 blocks: the layout is static rules, with no cycle or animation of the grid. Trigger: no player trigger.

Work: Play a designed uiSound from a viewport-grid seam when the F-GAME-119 media query restacks the HUD. Call impactSound from that same layout seam. Tint a grid edge with scentUiAccent. Give the restacked cluster a shapeRecipe silhouette. Animate the restack over time in the F-GAME-119 rules.

### C-094 — The Long-Ears (Pillar redesign, F-GAME-90 slice 4)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:9016 — body.scale.set(0.8, 1.45, 0.8). The long-ear face is added at game3.js:9032 and the ear pivots turn in syncLongEars (game3.js:9889). Trigger: Meet a pillar-kind monster and look at the face and ears..
- **sound: PRESENT.** builds/demo345/game3.js:9904 — sfx.longearsTick(). longearsTick (game3.js:1819) plays two tones at LONGEARS_TICK_HZ, only inside 6 cells. Trigger: Stand within 6 cells of the Long-Ears and wait out the tick cycle..
- **touch: PRESENT.** builds/demo345/game3.js:13098 — sfx.impactSound(materialForKind(best.kind), "A1", swingLanded). pillar resolves to M3 (game3.js:297). Trigger: Land a strike on the Long-Ears..
- **smell: PRESENT.** builds/demo345/world.js:361 — pillar: 0xc7b06f, class S-STONE (world.js:415). The approach halo paints that hex on his emissive (game3.js:10187). Trigger: Approach the Long-Ears inside the scent ramp..
- **taste: PRESENT.** builds/demo345/game3.js:1015 — pillar: "tall, narrow, capital slab". The capital slab and plinth are the mesh (game3.js:9019), with the ear columns above the white face. Trigger: Look at the Long-Ears from near and from far..
- **time: PRESENT.** builds/demo345/world.js:6484 — LONGEARS_EAR_FOX_LAG_MS = 300 and LONGEARS_EAR_BEHIND_LAG_MS = 900. The lids blink on LONGEARS_BLINK_CYCLE_MS (world.js:6508) and strides rest LONGEARS_REST_TICKS (world.js:6534). Trigger: Watch the ears lag and the eyes blink..

Work: None — all six channels are engaged directly.

### C-095 — F-GAME-114 (the guardian never enters the wall)

Present 0 of 6. Shipped: no. Missing: sight, sound, touch, smell, taste, time.

- **sight: PARTIAL.** builds/demo345/world.js:4538 — if (m.kind === "guardian" && (npx !== oldPx || npy !== oldPy)). The sweep holds the body outside Hall solids (world.js:4686), so the mesh never draws inside the wall, but nothing paints the stop. Trigger: Fight the guardian in the Hall and watch him meet a pillar or the perimeter..
- **sound: ABSENT.** builds/demo345/game3.js:418 — seam: null, why: "no wall-stop event exists in code — the guardian gate has no contact handler". Searched _guardianBodyClearAt for sfx: none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/world.js:4656 — _guardianBodyClearAt. Searched the sweep and the M4 row: the gate refuses the cell and zeroes velocity, and it never calls impactSound. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/world.js:4667 — const H = GUARDIAN_BODY_HALF_BLOCKS. Searched the body-clear test: it reads isSolid, and it sets no scent-class colour. The guardian's own halo is not this gate. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/world.js:1056 — export const GUARDIAN_BODY_HALF_BLOCKS = 0.8. Searched shapeRecipe for this gate: the half-extent is a number, not a silhouette of the wall-stop. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/world.js:4541 — const steps = Math.max(1, Math.ceil(d / 0.2)). Searched the sweep: the samples are along one step, not a cycle, decay, or animation of the gate. Trigger: no player trigger.

Work: Draw a stop mark on the guardian mesh when sweptClear refuses the step in _monsterMove. Play a designed wall-stop voice from that refusal. Call impactSound from the same refusal (the body meeting Hall brick). Tint that stop with the guardian's S-METAL accent. Give the refused body box a visible silhouette in the Hall. Hold the refusal across a timed settle instead of an instant velocity zero.

### C-096 — The Prince (Mesa redesign, F-GAME-90 slice 5)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:9137 — const princeHeadMesh = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.42, 0.38). The mesa cap stands under the stag head (game3.js:9116), and syncPrince turns the head (game3.js:9928). Trigger: Meet a mesa-kind monster and look at the stag on the cap..
- **sound: PRESENT.** builds/demo345/game3.js:9954 — sfx.princeBranchSnap(bearingDeg). signatureVoice routes mesa to that snap (game3.js:2043), panned off his true bearing (game3.js:1830). Trigger: Engage the Prince, or come into scent range for the reveal snap..
- **touch: PRESENT.** builds/demo345/game3.js:13098 — sfx.impactSound(materialForKind(best.kind), "A1", swingLanded). mesa resolves to M3 (game3.js:297). Trigger: Land a strike on the Prince..
- **smell: PRESENT.** builds/demo345/world.js:361 — mesa: 0xd9a441, class S-STONE (world.js:415). The halo lerps that hex onto his emissive (game3.js:10187). Trigger: Approach the Prince inside the scent ramp..
- **taste: PRESENT.** builds/demo345/game3.js:1016 — mesa: "low, wide, flat-topped cap". body.scale.set(1.5, 0.6, 1.3) (game3.js:9116) with the stag head and uneven antlers. Trigger: Look at the Prince..
- **time: PRESENT.** builds/demo345/game3.js:9927 — u.princeHeadYaw = princeHeadYaw(cur, targetYaw, dt). The comment names a constant 12 degrees/s, and cold-realm breath scales in the same sync (game3.js:9947). Trigger: Watch his head turn toward you, or stand with him in a cold realm..

Work: None — all six channels are engaged directly.

### C-097 — Prince ear-flick trigger wiring

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:9937 — if (u.princeEars) { const f = flick ? 0.55 : 0; u.princeEars.left.rotation.x = f. The flick window is 220 ms after the due time. Trigger: Cause the Prince to make a strike or spit sound, then watch his ears half a second later..
- **sound: PRESENT.** builds/demo345/game3.js:9941 — sfx.signatureVoice("mesa", Math.atan2(state.pos.z - p.z, state.pos.x - p.x) * 180 / Math.PI). It fires once per flick, and signatureVoice plays princeBranchSnap. Trigger: Wait for the ear-flick to begin..
- **touch: PARTIAL.** builds/demo345/game3.js:9935 — m4Touch(79, { kind: "prince" }). The call is on the sound-ledger edge, not a body contact, and kind "prince" is not the mesa material (materialForKind falls through to M1). Trigger: The Prince records a causing sound (_lastSoundAt)..
- **smell: ABSENT.** builds/demo345/game3.js:9937 — u.princeEars.left.rotation.x = f. Searched princeEarFlickAt and the ear pose: the flick writes rotation only, no scent-class colour. Trigger: no player trigger.
- **taste: PARTIAL.** builds/demo345/game3.js:9131 — ears that flick half a second late. The ears are the Prince mesh's appendages; the wiring adds no shapeRecipe of its own. Trigger: Look at his ears when they flick..
- **time: PRESENT.** builds/demo345/world.js:6663 — export const PRINCE_EAR_FLICK_DELAY_MS = 500. princeEarFlickDue waits that long, then the pose holds under 220 ms (game3.js:9936). Trigger: Make him sound, then wait half a second..

Work: Call m4Touch(79) with kind "mesa" from a contact with the ear meshes, not from the sound-ledger edge. Tint the flicking ears with the mesa S-STONE accent for the flick window. Give the flick a shapeRecipe deformation of the ears in syncPrince.

### C-098 — The Bouncer (new kind bouncer, F-GAME-90 section 4)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:9226 — new THREE.BoxGeometry(0.07, 0.86, 0.86) stripes, plus spring tori (game3.js:9239). syncBouncer lifts the mesh on the arc (game3.js:9975). Trigger: Meet a bouncer in Nova Prime and watch him bounce..
- **sound: PRESENT.** builds/demo345/game3.js:1856 — this.tone(BOUNCER_SPRING_HZ, { type: "triangle", peak: BOUNCER_SPRING_GAIN, decay: 0.22, slide: -180 }). syncBouncer calls bouncerSpring before each landing (game3.js:9989). Trigger: Stay near a bouncing Bouncer through a landing..
- **touch: PRESENT.** builds/demo345/game3.js:13098 — sfx.impactSound(materialForKind(best.kind), "A1", swingLanded). bouncer resolves to M4 (game3.js:297). Trigger: Land a strike on the Bouncer..
- **smell: PRESENT.** builds/demo345/world.js:361 — bouncer: 0xffa726, class S-METAL (world.js:414). The halo swells with the bounce count and peaks on the hang (game3.js:10176). Trigger: Approach the Bouncer and watch the halo through a hang..
- **taste: PRESENT.** builds/demo345/game3.js:1018 — bouncer: "long, striped, spring hindquarters". body.scale.set(1.35, 0.78, 0.8) with individually meshed stripes and coil hindquarters (game3.js:9221). Trigger: Look at the Bouncer..
- **time: PRESENT.** builds/demo345/world.js:6703 — BOUNCER_APEX_HANG_MS = 350 and BOUNCER_BOUNCE_FRAMES = 47. bouncerArcAt rises, hangs, and falls (world.js:6719). Trigger: Watch one full bounce, including the hang..

Work: None — all six channels are engaged directly.

### C-099 — The Small One (new kind smallone, F-GAME-90 section 4)

Present 6 of 6. Shipped: no. Missing: none.

- **sight: PRESENT.** builds/demo345/game3.js:9286 — g.scale.setScalar(SMALLONE_BODY_SCALE). The ears are +25% (game3.js:9295), and syncSmallOne leans and dips him (game3.js:10032). Trigger: Meet a smallone and swing at him..
- **sound: PRESENT.** builds/demo345/game3.js:1896 — this.tone(SMALLONE_VOICE_HZ, { type: "sine", peak: SMALLONE_VOICE_GAIN, decay: SMALLONE_VOICE_MS / 1000, slide: 120 }). syncSmallOne plays it once per startle (game3.js:10037), and signatureVoice routes smallone here (game3.js:2044). Trigger: Swing at the Small One, or come into scent range..
- **touch: PRESENT.** builds/demo345/game3.js:13098 — sfx.impactSound(materialForKind(best.kind), "A1", swingLanded). smallone is not in IMPACT_KIND_MATERIAL, so the contact is M1 (game3.js:303). Trigger: Land a strike that he does not dodge..
- **smell: PRESENT.** builds/demo345/world.js:363 — smallone: 0xb8a0ff, class S-GLIMMER (world.js:419). The halo lerps that hex onto his emissive (game3.js:10187). Trigger: Approach the Small One inside the scent ramp..
- **taste: PRESENT.** builds/demo345/game3.js:1019 — smallone: "smallest body, ×0.6". The group scale is SMALLONE_BODY_SCALE and the ears are the large note (game3.js:9276). Trigger: Look at the Small One beside any other kind..
- **time: PRESENT.** builds/demo345/world.js:6810 — smallOneFlinchPoseAt returns a sine across SMALLONE_FLINCH_LEAD_MS (120). syncSmallOne poses that curve (game3.js:10031). Trigger: Start a swing aimed at him and watch the 120 ms startle..

Work: None — all six channels are engaged directly.

### C-100 — Snapshot/persistence engine (proposals 1+3)

Present 1 of 6. Shipped: no. Missing: sight, touch, smell, taste, time.

- **sight: PARTIAL.** builds/demo345/game3.js:17466 — el.textContent = "You're signed in: your marks save to the shared map as you make them." recordSnapshot (game3.js:4247) writes the index and paints nothing of the snapshot itself. Trigger: Open the menu save row, or take a snapshot (reaching the Deep Stone calls recordSnapshot("quest"))..
- **sound: PRESENT.** builds/demo345/game3.js:733 — save: { filterType: "lowpass", filterFreq: 540, duration: 0.45, contour: "seat" }. recordSnapshot calls m5Seam(82, "ui", "save") (game3.js:4254). Trigger: Take a snapshot (the quest reach, or any recordSnapshot caller)..
- **touch: PARTIAL.** builds/demo345/game3.js:4252 — m4Touch(82, {}). Row 82 is "the snapshot taken (DERIVED: glass shutter)" (game3.js:410). impactSound fires, but the player never touches a shutter. Trigger: A snapshot write runs..
- **smell: ABSENT.** builds/demo345/game3.js:4247 — function recordSnapshot(trigger). Searched the snapshot index and the save panel: no SCENT_COLORS, halo, or scentUiAccent on the write. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/persistence.js:1 — snapshot trigger index + discovery state. Searched shapeRecipe: the engine is an append-only index, not a silhouette. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:4248 — const entry = { trigger, ee: currentEE(Date.now()). Searched recordSnapshot: the timestamp is stored. It is not a cycle, decay, or animation of the snapshot. Trigger: no player trigger.

Work: Paint the new snapshot entry in renderSaveState when recordSnapshot returns. Call the glass impact from a player contact with a snapshot control, not from the write itself. Tint that control with scentUiAccent("S-COLD") for the glass shutter. Give the snapshot a shapeRecipe mark. Animate the index entry in over a hold in recordSnapshot.

### C-101 — F-GAME-121 (Bouncer chirp frequency retune 2400->560 Hz)

Present 1 of 6. Shipped: no. Missing: sight, touch, smell, taste, time.

- **sight: PARTIAL.** builds/demo345/game3.js:10003 — if (u.bouncerHead) u.bouncerHead.rotation.z = -0.28 * q5k. The head tip rides the chirp, but nothing the player sees is 560 Hz rather than 2400. Trigger: Watch the Bouncer as the spring comes due..
- **sound: PRESENT.** builds/demo345/world.js:6710 — export const BOUNCER_SPRING_HZ = 560. bouncerSpring plays that constant (game3.js:1856). Trigger: Stay near a Bouncer until the spring sounds, 180 ms before a landing..
- **touch: PARTIAL.** builds/demo345/game3.js:9990 — m4Touch(83, { kind: "bouncer" }). Row 83 names this retune (game3.js:379), but the impact fires from bouncerSpringDue, not from the player touching him. Trigger: The bounce clock reaches the spring-due point..
- **smell: ABSENT.** builds/demo345/world.js:6710 — BOUNCER_SPRING_HZ = 560. Searched the chirp tell and bouncerSpring: the retune sets a frequency, not a scent-class colour. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:1153 — decayMs: 220 on tellRecipe("chirp"). Searched shapeRecipe for the chirp: the retune has no silhouette. Trigger: no player trigger.
- **time: PARTIAL.** builds/demo345/world.js:6709 — BOUNCER_SPRING_LEAD_MS = 180. The lead and the 220 ms tell are the bounce clock; the retune itself is a fixed 560 Hz. Trigger: Listen across a landing..

Work: Show the 560 Hz retune on the chirp pose in syncBouncer (a visible mark that is this frequency). Fire m4Touch(83) when the player contacts the Bouncer during the chirp, not only from bouncerSpringDue. Tint the chirp pose with the bouncer S-METAL accent. Give the chirp a shapeRecipe deformation. Make the 560 Hz tone itself sweep or decay as this item's clock inside bouncerSpring.

### C-102 — F-GAME-122 (Bouncer attackability, strikeTarget follows visible body)

Present 1 of 6. Shipped: no. Missing: sight, sound, smell, taste, time.

- **sight: PARTIAL.** builds/demo345/game3.js:12950 — const body = new THREE.Vector3(p.x, p.y + 0.82 + bouncerMeshYOffsetAt(performance.now()), p.z). The ray follows the seen body and head, but the hit flash is the shared strike tell, not a surface of this fix. Trigger: Aim at a Bouncer who is in the air and strike..
- **sound: PARTIAL.** builds/demo345/game3.js:833 — if (m && m.kind === "bouncer") m5Seam(84, "own"). family "own" records only (game3.js:811); the noise is the shared swing and monsterHurt. Trigger: Land the corrected strike..
- **touch: PRESENT.** builds/demo345/game3.js:13098 — sfx.impactSound(materialForKind(best.kind), "A1", swingLanded). The best target is the body the ray followed (game3.js:13063). Trigger: Strike the Bouncer's visible body or head..
- **smell: ABSENT.** builds/demo345/game3.js:12939 — F-GAME-122: for the bouncer only, the targeting read follows the body the player sees. Searched strikeTarget: no scent colour is written. Trigger: no player trigger.
- **taste: PARTIAL.** builds/demo345/game3.js:12953 — centers = [body, head]. The points are the Bouncer's existing silhouette; this fix adds no shapeRecipe. Trigger: Aim at the body or the head..
- **time: PARTIAL.** builds/demo345/game3.js:12950 — bouncerMeshYOffsetAt(performance.now()). The ray samples the bounce clock; the clock is bouncerArcAt, not a mechanism of the targeting fix. Trigger: Strike while he is rising or hanging..

Work: Draw the accepted body and head centres in strikeTarget so the player sees the hit volume. Play a bouncer-attack voice from m5LandedStrikeRows instead of family "own". Tint those centres with S-METAL while they are the aim. Give the aim volume a shapeRecipe of the visible body. Give strikeTarget its own sample clock instead of reading bouncerMeshYOffsetAt.

### C-103 — F-GAME-123 (mouse auto-capture, capture moving / release stopped)

Present 2 of 6. Shipped: no. Missing: sight, sound, smell, taste.

- **sight: PARTIAL.** builds/demo345/game3.js:18597 — lockPointer(). The capture hides the cursor by pointer lock, and autoCaptureStep draws no mesh, HUD, text, or colour of its own. Trigger: Move on desktop with no menu open..
- **sound: PARTIAL.** builds/demo345/game3.js:18616 — m5Seam(85, "ui", "press"). The same edge also sounds rows 107, 110, and 126; the voice is the shared press tick. Trigger: Start moving so the lock lands..
- **touch: PRESENT.** builds/demo345/game3.js:18509 — if (cause === "auto") { m4Touch(85, {}); m4Touch(126, {}); }. Row 85 is wood A4 (game3.js:402), played when the auto lock answers. Trigger: Move until pointer lock engages..
- **smell: ABSENT.** builds/demo345/game3.js:18445 — const AUTO_CAPTURE_RELEASE_MS = 750. Searched autoCaptureStep and the pointerlockchange handler: no scent-class colour. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:18556 — function autoCaptureStep(now). Searched shapeRecipe: capture is pointer lock, not a silhouette. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:18602 — if (pointerLocked && now - autoCap.stillSince >= AUTO_CAPTURE_RELEASE_MS). Stillness of 750 ms releases; the re-lock cooldown is 1300 ms (game3.js:18446). Trigger: Stop moving and wait, then move again..

Work: Draw a capture mark on the HUD inside autoCaptureStep while the lock is held. Play a capture voice from the auto cause only, not the shared press shared with rows 107, 110, and 126. Tint that mark with scentUiAccent. Give the capture mark a shapeRecipe.

### C-104 — F-GAME-124 (Nova Heart fully heals)

Present 2 of 6. Shipped: no. Missing: sound, touch, smell, time.

- **sight: PRESENT.** builds/demo345/game3.js:20314 — state.hp = state.maxHp. syncHud then paints full hearts (game3.js:15948, class heart full) and the stone sprite dims once claimed (game3.js:9448). Trigger: Reach the Deep Stone in the Hall..
- **sound: PARTIAL.** builds/demo345/game3.js:20319 — sfx.chime(); sfx.melody([1, 4, 9, 11, 9], { gap: 130 }). Those are the quest fanfare on the same branch; the hp write has no heal voice of its own. Trigger: Reach the Deep Stone..
- **touch: ABSENT.** builds/demo345/game3.js:20312 — if (sub.checkQuest(...)). Searched the true branch: no impactSound on meeting the stone. recordSnapshot's glass touch is the snapshot, not this heal. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:6307 — gold strands (#f9dd74 over #cc964d over #a46e3f) and rose rim #a14a56. Searched heartCanvas and #hearts: those colours are not a scent class. HUD hearts are cyan (page3.html:248). Trigger: no player trigger.
- **taste: PRESENT.** builds/demo345/game3.js:6313 — function heartPath draws two lobes, a centre notch, and a point. The sprite at the stone uses that canvas (game3.js:9437). Trigger: Look at the Heart floating over the Deep Stone..
- **time: PARTIAL.** builds/demo345/game3.js:9446 — const pulse = 0.5 + 0.5 * Math.sin(now / 640). The sprite breathes, but the heal is one assignment (game3.js:20314), not a heal over time. Trigger: Watch the Heart, then step onto the stone..

Work: Play a heal voice in the checkQuest-true branch beside state.hp = state.maxHp, separate from the quest chime. Call impactSound when the fox meets the Deep Stone in that branch. Tint the heart sprite or the filled #hearts from a scent class. Fill state.hp across the stone heart's pulse in stepStoneHeart instead of one assignment.

### C-105 — F-GAME-125 (portals in 168 empty, frames render destination)

Present 2 of 6. Shipped: no. Missing: sound, touch, smell, time.

- **sight: PRESENT.** builds/demo345/game3.js:14543 — new THREE.MeshBasicMaterial({ map: pane.rt.texture. buildViewportPaneView renders the destination scene into that target (game3.js:14372); a failed build leaves the frame empty (game3.js:14531). Trigger: Enter the Workshop (portal 168) and look at a viewport frame..
- **sound: ABSENT.** builds/demo345/game3.js:14447 — function renderViewportPane. Searched renderViewportPane, syncViewports, and stepViewportPanes: no sfx on the picture. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:14525 — const pane = { vp, x: p.x, z: p.z. Searched the pane build: no impactSound when the destination texture is applied. useViewport's contact is the later hand-on-frame. Trigger: no player trigger.
- **smell: PARTIAL.** builds/demo345/game3.js:14329 — return scentSurfaceTint(..., scentSurfaceClass("frame")). The bars wear S-GLIMMER, but the picture itself is destination fog and sun (game3.js:14374), which are not smell. Trigger: Look at a Workshop frame..
- **taste: PRESENT.** builds/demo345/game3.js:14523 — mkBar(W, T, 0, H / 2) and the three other bars, W = 1.7, H = 2.3, around the inner plane. That frame is the silhouette. Trigger: Look at a Workshop viewport..
- **time: ABSENT.** builds/demo345/game3.js:14552 — renderViewportPane(pane, performance.now()). The sync render is one shot. The per-frame refresh is stepViewportPanes, graded on C-109. Trigger: no player trigger.

Work: Play a designed destination voice from renderViewportPane when a frame first shows its scene. Call impactSound when that texture is applied to the pane. Tint the destination picture's accent with the frame's S-GLIMMER, not only the bars, and not the destination fog. Animate the first fill of the pane in syncViewports.

### C-106 — Lost-features port (F-GAME-84 giver seats S2-S10 + S-Joi, F-GAME-67..72)

Present 5 of 6. Shipped: no. Missing: smell.

- **sight: PRESENT.** builds/demo345/game3.js:5465 — mesh = buildGiverMesh(giver); scene.add(mesh). Seated givers stand on their cells; Joi has no placement (questgivers.js:274). Joy's talk-pulse swells her (game3.js:11129) and the Penny face is the page font (page3.html:119). Trigger: Walk up to a seated giver, or listen to Joy speak..
- **sound: PRESENT.** builds/demo345/game3.js:5666 — sfx.giverVoice(giver.id, "offer"). giverVoiceRecipe covers seren through joi (game3.js:695) with an offer rise and a complete settle. Trigger: Step into a giver's meet range, or complete their quest..
- **touch: PRESENT.** builds/demo345/game3.js:5667 — m4Touch(47, {}). The same call fires on complete (game3.js:5679) and on Joi's offer (game3.js:5642); row 47 plays impactSound beside the voice. Trigger: Accept or complete a giver quest by walking up..
- **smell: ABSENT.** builds/demo345/game3.js:5337 — const col = new THREE.Color(pal.accent).lerp(new THREE.Color(pal.accent2), mix). The figure's emissive is the realm palette, which is not smell. Searched giverTick for a scent class: none. Trigger: no player trigger.
- **taste: PRESENT.** builds/demo345/game3.js:5340 — new THREE.BoxGeometry(0.55, 0.75, 0.4) body plus a head, then a hat-brim, ear-columns, or shoulder-studs from shapeRecipe("collect", entry.id) (game3.js:5349). Givers use this mesh (game3.js:5455). Trigger: Look at a seated giver..
- **time: PRESENT.** builds/demo345/world.js:1799 — joyTalkPulse returns a phrase sine times a syllabic ripple of currentTime. stepJoy applies it while Joy is speaking (game3.js:11115). Trigger: Let Joy's narration play and watch her swell with the stream..

Work: Tint buildGiverMesh's emissive from scentClass of the giver, not from paletteFor accent.

### C-107 — Auto-attack preference (EE 1857 item, default ON, persisted; gates mouse-hold repeat)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:17603 — $("menu-autoattack-state").textContent = SETTINGS.autoAttack ? "on" : "off". The row starts on (page3.html:1736) and the note says holding the mouse keeps striking (game3.js:18356). Default is autoAttack: true (game3.js:4451). Trigger: Open the menu and read Auto-attack, then click it..
- **sound: PRESENT.** builds/demo345/game3.js:18354 — m5Seam(92, "ui", "press"). The press tick plays on the answer, after the setting has flipped. Trigger: Click the Auto-attack menu row..
- **touch: PARTIAL.** builds/demo345/game3.js:18787 — if (!canvasClickAction() && SETTINGS.autoAttack). The preference gates the hold, but the menu click itself never calls impactSound; the repeated strike uses the shared blow. Trigger: Turn auto-attack on, lock the pointer, and hold the mouse button..
- **smell: ABSENT.** builds/demo345/page3.html:1736 — Auto-attack <span class="st" id="menu-autoattack-state">on. Searched the row and the click handler: no scent-class accent. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:18349 — $("menu-autoattack").addEventListener("click". Searched shapeRecipe: the preference is a menu label, not a silhouette. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:18427 — const MOUSE_HOLD_REPEAT_MS = 250. The hold interval keeps striking only while SETTINGS.autoAttack is on (game3.js:18788). Trigger: Hold the mouse button with auto-attack on..

Work: Call impactSound from the menu-autoattack click, not only from the strikes the hold repeats. Tint #menu-autoattack-state with scentUiAccent. Give the on/off state a shapeRecipe mark beside the label.

### C-108 — True proximity auto-attack (EE 1955 item, no input needed)

Present 3 of 6. Shipped: no. Missing: sound, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:13054 — showSwing(). stepProximityAuto calls tryStrike (game3.js:13043), and showSwing starts the swept arc (game3.js:12293). Trigger: Stand beside a seen monster with auto-attack on, no button held, and no menu open..
- **sound: PARTIAL.** builds/demo345/game3.js:13055 — sfx.noise({ peak: 0.08, decay: 0.08, freq: 2000 }). That is the shared swing noise. The proximity tick has no voice of its own. Trigger: Let the proximity tick fire..
- **touch: PRESENT.** builds/demo345/game3.js:12823 — if (auto) m4Touch(92, c). m4AutoSwing is set only inside stepProximityAuto (game3.js:13042), and the landed blow also plays impactSound A1. Trigger: Let the fox strike a monster beside or behind you..
- **smell: ABSENT.** builds/demo345/game3.js:12979 — function proximityTarget(). Searched the radius read and stepProximityAuto: no scent colour. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:13006 — function stepProximityAuto(now). Searched shapeRecipe: the tick is a radius strike, not a silhouette. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:18428 — const PROX_AUTO_MS = 500. stepProximityAuto returns until that gap has passed (game3.js:13009). Trigger: Stay in range and let the strikes repeat on the half-second..

Work: Play a proximity voice from stepProximityAuto, separate from tryStrike's shared swing noise. Tint the proximity target with a scent-class accent when the tick arms. Give the unaimed strike a shapeRecipe mark at the target.

### C-109 — Portal live-view (EE 1915 item, each portal frame shows its destination)

Present 2 of 6. Shipped: no. Missing: sound, touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:14487 — renderViewportPane(pane, now). Plain panes reposition live critters before the render (game3.js:14450), one non-held pane per frame, nearest first. Trigger: Stand in the Workshop and watch a viewport while something moves at its destination..
- **sound: ABSENT.** builds/demo345/game3.js:14467 — function stepViewportPanes(now). Searched the refresh: no sfx. The picture updates in silence. Trigger: no player trigger.
- **touch: PARTIAL.** builds/demo345/game3.js:14568 — m4bTouch(121, {}). That is the hand on the frame in useViewport, a shared Graphics #6 seam, not a contact of the live refresh. Trigger: Aim at a viewport and use it..
- **smell: PARTIAL.** builds/demo345/game3.js:14329 — scentSurfaceTint(..., scentSurfaceClass("frame")). The bars wear S-GLIMMER; the live picture is destination fog and light (game3.js:14374), which are not smell. Trigger: Look at a live pane..
- **taste: PARTIAL.** builds/demo345/game3.js:14517 — const W = 1.7, H = 2.3, T = 0.09. The frame silhouette is the same bars as the still picture; the live view adds a texture, not a shape. Trigger: Look at the frame..
- **time: PRESENT.** builds/demo345/game3.js:14342 — ONE non-held pane re-renders per frame, round-robin, nearest frame first. viewportPaneCursor advances in stepViewportPanes (game3.js:14485). Trigger: Stay in the Workshop and let the panes take turns..

Work: Play a live-view voice from renderViewportPane when a pane refreshes. Call impactSound from that refresh, not only from useViewport. Tint the live picture's accent with S-GLIMMER instead of destination fog. Give the refreshing pane a shapeRecipe deformation that is the live view.

### C-110 — Death-band mechanism fix (F-GAME-44 sibling, rear-hemisphere gate + landing re-check)

Present 0 of 6. Shipped: no. Missing: sight, sound, touch, smell, taste, time.

- **sight: PARTIAL.** builds/demo345/game3.js:12052 — damagePopup("it lunges — wide", "#d8f4ff", ev.monsterId). A refused lunge shows that word; a refused spit or shadow-spit draws nothing. Trigger: Let a monster lunge from behind you, beyond 1.5 blocks..
- **sound: ABSENT.** builds/demo345/game3.js:437 — seam: null, why: "no death-band crossing event located". Searched the D1/D2 block: the refuse path plays no sfx. The spit noise is only on fightLands (game3.js:12049). Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:12042 — if (_odx * _odx + _odz * _odz > 1.5 * 1.5). Searched the rear-hemisphere test: it clears fightLands and never calls impactSound. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:12025 — D1 — fox-side rear-hemisphere gate. Searched the gate: no scent-class colour. The wide-lunge popup colour is not a class hex. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:12033 — the distance is recomputed from the fox's landing-time cell. Searched shapeRecipe: the gate is a dot-product test, not a silhouette. Trigger: no player trigger.
- **time: PARTIAL.** builds/demo345/world.js:1494 — export const DEATH_BAND_TICKS = 6. deathBandStep counts that hold down (world.js:4038), but the rear-hemisphere gate itself is an instant geometry test. Trigger: Take a lunge or spit that the band holds, and wait out the fight ticks..

Work: Draw the rear-hemisphere refusal for spit as well as lunge in stepFightEvents. Play a designed miss voice on that refusal. Call impactSound when the gate turns a blow aside. Tint the refusal with S-DANGER. Give the band a shapeRecipe arc behind the fox. Drive the D1/D2 refusal off deathBandStep's countdown instead of a one-test clear.

### C-111 — Small One dodge mechanic, The Scatter (F-GAME-126)

Present 2 of 6. Shipped: no. Missing: sight, smell, taste, time.

- **sight: PARTIAL.** builds/demo345/game3.js:12787 — const SMALLONE_DODGE_POPUP = "he scatters — the blow finds air". damagePopup shows that line (game3.js:13083). His body is not moved; the dodge only zeroes the strike count. Trigger: Strike the Small One and roll under 0.30..
- **sound: PRESENT.** builds/demo345/game3.js:734 — dodge: { filterFreq: 1400, duration: 0.18, contour: "brush-past" }. m5Seam(96, "ui", "dodge") plays it (game3.js:13082). Trigger: Land a swing he dodges..
- **touch: PRESENT.** builds/demo345/game3.js:13084 — m4Touch(96, { kind: best.kind }). Row 96 is the Small One's dodge contact (game3.js:377); smallone resolves to M1. Trigger: Strike him when the roll is a dodge..
- **smell: ABSENT.** builds/demo345/game3.js:13083 — damagePopup(SMALLONE_DODGE_POPUP, "#d8f4ff"). Searched smallOneSwingOutcome: the popup colour is not a scent class, and the dodge sets no halo. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/world.js:6804 — export function smallOneDodgeOutcome(r). Searched the dodge: it changes a count, and it has no shapeRecipe or body silhouette of a scatter. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/world.js:6802 — SMALLONE_DODGE_THRESHOLD = 0.30. Searched the roll: it is one draw per swing. The startle window that blocks a second dodge is the flinch pose, not a scatter animation. Trigger: no player trigger.

Work: Move the Small One mesh on a scatter pose in syncSmallOne when the outcome is dodge, not only the popup. Tint that pose with his S-GLIMMER halo. Give the scatter a shapeRecipe displacement. Play the dodge across a timed arc instead of an instant count of 0.

### C-112 — F-GAME-127 (enemy locomotion, enemies walk or run, never teleport)

Present 2 of 6. Shipped: no. Missing: sound, touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:10228 — mesh.position.set(target3.x, target3.y, target3.z). The position is interpMonsterPos between the last two ticks (world.js:1277); a jump above MONSTER_SNAP_CELLS snaps instead of sliding. Trigger: Watch a hunting monster cross the ground..
- **sound: ABSENT.** builds/demo345/game3.js:441 — seam: null, why: "enemy steps are a per-frame pose, with no step-contact event". Searched interpMonsterPos and the mesh sync: no footstep sfx. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/world.js:1208 — MONSTER_SNAP_CELLS = 2.0. Searched the interpolator and the mesh placement: no impactSound on a step. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/world.js:1277 — export function interpMonsterPos. Searched the blend: it returns px/py only, no scent colour. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:20560 — monsterRenderAlpha. Searched the locomotion path: it moves the existing mesh, and it adds no silhouette. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:1207 — MONSTER_TICK_MS = 650. monsterRenderAlpha is (now - lastTickAt) / MONSTER_TICK_MS (game3.js:20561), and the interval is that same constant (game3.js:20583). Trigger: Watch a monster between ticks..

Work: Play a step voice from the interpolated pose when a monster's feet cycle. Call impactSound on that step contact. Tint the moving body with its kind scent for the stride. Give the walk a shapeRecipe gait on the mesh, not only a position blend.

### C-113 — F-GAME-128 (galaxies move slowly)

Present 2 of 6. Shipped: no. Missing: sound, touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:20360 — skyGalaxies.rotation.y = galaxyDriftAngle(now / 1000). The glow discs take the same angle (game3.js:20361). Trigger: Look at the sky and wait..
- **sound: ABSENT.** builds/demo345/game3.js:442 — seam: null, why: "design-named at-risk: no touch seam exists". Searched galaxyDriftAngle and the sky rotation: no sfx. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/world.js:8401 — GALAXY_DRIFT_RAD_PER_SEC = Math.PI * 2 / 3600. Searched the drift: it is a rotation of the dome, with no impactSound. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/world.js:8150 — galaxyTint: mixHex(pal.accent, pal.hemiSky, 0.4). That tint is sky light inside atmosphereFor. Scent does not ride sky. Searched the drift: it changes azimuth only. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/world.js:8402 — export function galaxyDriftAngle. Searched the rate: it rotates the existing discs and adds no silhouette. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:8401 — one full turn per 3600 s (0.1 deg/s). galaxyDriftAngle multiplies elapsed seconds by that rate (world.js:8403). Trigger: Watch the sky long enough for the drift to read..

Work: Play a sky voice from the drift in the frame that sets skyGalaxies.rotation. Call impactSound only if a sky-facing contact exists; otherwise add one on the galaxy disc. Put the drift colour on an emissive or UI accent, not galaxyTint in the sky. Give the slow turn a shapeRecipe of the disc that changes with the angle.

### C-114 — F-GAME-129 (too much text)

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:15422 — the guide shows one page at a time, and a paragraph longer than 30 words is paged. While a toast stands, banter waits (game3.js:3650) instead of stacking. Trigger: Open the guide, or trigger Joy's line while a toast is up..
- **sound: ABSENT.** builds/demo345/game3.js:426 — seam: null, why: "no scroll/tap event on a text surface". Searched guidePagesFor and banterSay: no sfx on the page cut. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:15427 — function guidePagesFor(lines). Searched the pager and the prose defer: no impactSound. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:3650 — one prose channel at a time. Searched the guide pages and the banter defer: no scent-class accent on the text. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:15431 — if (words.length <= 30) { pages.push(para). The cut is words on a page. A text label is not taste. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:3656 — banterDeferTimer waits until toast._visibleUntil. That is a toast duration, which is not this item's time. The pages themselves do not advance on a clock. Trigger: no player trigger.

Work: Play a page voice from guidePagesFor when a step advances a page. Call impactSound on that page turn. Tint the guide page mark with scentUiAccent. Give the page a shapeRecipe card. Advance the waiting pages on guidePagesFor's own clock, not the toast timer.

### C-115 — F-GAME-130 (mobile panels hide behind menu buttons)

Present 3 of 6. Shipped: no. Missing: smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:1149 — #topleft, #topright, #guide, #instrument { display: none; }. On a phone the play surface opens clean, and the menu rows reopen those panels (game3.js:18377). Trigger: Open the game on a narrow or coarse-pointer viewport and look at the HUD, then open the menu..
- **sound: PRESENT.** builds/demo345/game3.js:18268 — sfx.uiSound(open ? "open" : "close"). The click is the button that opens the hidden panels (game3.js:18269). Trigger: On a phone, press the more-menu button..
- **touch: PRESENT.** builds/demo345/game3.js:18269 — m4Touch(100, {}). Row 100 is wood A4, "the more-menu fold click" (game3.js:398). Trigger: Press the more-menu button..
- **smell: ABSENT.** builds/demo345/page3.html:1140 — on a phone the play surface opens clean. Searched the hide rules and the menu wiring: no scent-class accent. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:15467 — const MOBILE_PANEL_Q = "(max-width: 680px), (pointer: coarse)". Searched shapeRecipe: hiding panels is display, not a silhouette. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:15468 — let guideParked = true. Searched guideMobileParked and the CSS hide: the park is a static display until a click, not a cycle or animation. Trigger: no player trigger.

Work: Tint the menu rows that reopen the parked panels with scentUiAccent. Give the parked-panel button a shapeRecipe mark. Animate the hide and the reveal in the F-GAME-130 phone rules.

### C-116 — EXE+1 R2 Graphics #1 - realm palettes & colour identity (F-GAME-7/F-GAME-65)

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:7350 — sun.color.set(light.sunColor); sun.position.set(light.sunPosition...). applyRealmPalette dresses fog, hemisphere, and chunk tint from lightFor / derivedPaletteFor (world.js:316). SUN_TARGET separates the realms (world.js:540). Trigger: Enter a realm and look at the light, fog, and ground tint..
- **sound: ABSENT.** builds/demo345/game3.js:413 — seam: null, why: "no 'first landing after a realm-entry palette change' event exists". Searched applyRealmPalette: no sfx. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:7340 — function applyRealmPalette(realmId). Searched the apply: it sets colours and light, and it never calls impactSound. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/world.js:325 — fog: darkHex(k1, 0.16), sun: mixHex(k3, 0xffffff, 0.68). Realm palette, fog, and sun are not smell. Searched applyRealmPalette for SCENT_COLORS: none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/world.js:316 — export function derivedPaletteFor. Searched the palette record: it is colours, not a shapeRecipe. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:7360 — appliedPaletteRealm = realmId. Searched the apply: it runs on entry. The sun targets are fixed angles, not a cycle of this palette. Trigger: no player trigger.

Work: Play a realm-entry voice from applyRealmPalette. Call impactSound on the first landing after that apply. Put the realm identity on an emissive, halo, or UI accent, not on fog, sky, or the sun. Give the palette a shapeRecipe mark in the HUD. Cycle the applied light in applyRealmPalette instead of a one-shot set.

### C-117 — EXE+1 R2 Graphics #2 - atmosphere stack (F-GAME-110/111/112)

Present 5 of 6. Shipped: no. Missing: taste.

- **sight: PRESENT.** builds/demo345/game3.js:7352 — sun.position.set(light.sunPosition[0], light.sunPosition[1], light.sunPosition[2]). Delta's river is a real surface (game3.js:8035) and the air is 240 motes (game3.js:20491). Trigger: Enter a realm and look at the sun, and enter Delta Wood for the river and the drifting air..
- **sound: PRESENT.** builds/demo345/game3.js:20553 — sfx.windGain.gain.setTargetAtTime(0.02 + 0.06 * w.strength, sfx.ctx.currentTime, 0.4). The bed reads windFor, the same wind the motes use. Trigger: Stand in a realm and listen to the air as the wind strength changes..
- **touch: PRESENT.** builds/demo345/game3.js:11617 — m4Touch(66, {}); m4Touch(102, {}). Row 102 is the stack's water contact, material M9, once per river entry (game3.js:387). Trigger: Step into Delta Wood's river..
- **smell: PRESENT.** builds/demo345/game3.js:20451 — wm.material.emissive.setHex(rec.hex). rec.hex is SCENT_CLASSES["S-WATER"].hex (game3.js:20445), on the water mesh, not on fog or the sun. Trigger: Wade the river or stand near the water so the sheen runs..
- **taste: ABSENT.** builds/demo345/game3.js:8056 — new THREE.MeshLambertMaterial on a merged strip of quads. Searched the water, motes, and sun: a flat sheet, points, and a light, and no shapeRecipe of the stack. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:799 — turning one full circle per 65,536 ticks. stepWater bobs the surface on a sine (game3.js:20416) and the wind ruffles that bob. Trigger: Watch the river and the motes..

Work: Give the river strip or the mote field a shapeRecipe silhouette in the water mesh, not a flat quad sheet.

### C-118 — EXE+1 R2 Graphics #3 - the sky & galaxies (F-GAME-70; F-GAME-128)

Present 3 of 6. Shipped: no. Missing: sound, touch, smell.

- **sight: PRESENT.** builds/demo345/game3.js:7406 — "skyGalaxies = mkPoints(allGalaxyPoints" adds the galaxy points. The spiral glow discs are added just below, at 7430. Trigger: look up; the sky group follows the camera every frame.
- **sound: ABSENT.** builds/demo345/world.js:385 — "export function scentGalaxyTintFor" is a colour helper and is never called. Searched game3.js and world.js for a galaxy or sky sfx call; none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:414 — row 103 seam null, "no sky-facing surface set exists at the landing seam". Searched for m4Touch(103); no call. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/world.js:8150 — "galaxyTint: mixHex(pal.accent, pal.hemiSky, 0.4)" is atmosphere, and sky is not smell. Searched SCENT_COLORS for a galaxy class; none. Trigger: no player trigger.
- **taste: PRESENT.** builds/demo345/game3.js:7452 — "for (let arm = 0; arm < g.arms; arm++)" draws that galaxy's own spiral arms on its glow disc. Trigger: look up at a named galaxy.
- **time: PRESENT.** builds/demo345/game3.js:20360 — "skyGalaxies.rotation.y = galaxyDriftAngle(now / 1000)". world.js:8401 sets one full turn per 3600 s. Trigger: stay in the world; the discs turn with elapsed time.

Work: Sound: give the sky its own cue in buildSky or the drift step, not a shared sting. Touch: call impactSound from a sky-facing contact in the landing seam that row 103 currently leaves null. Smell: tint the galaxy glow from a SCENT class halo, not atmosphereFor().galaxyTint.

### C-119 — EXE+1 R2 Graphics #4 - ExoSand presence (F-GAME-77)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:3909 — "applyThermalTint()" rewrites chunk vertex colours from the thermal field. world.js:2642 — "THERMAL_HEAT_TINT = [1, 0.6, 0.26]". Trigger: stand on sand-bearing ground; nearby sand warms.
- **sound: PRESENT.** builds/demo345/game3.js:3905 — "sfx.warmBreath({})" on the field's firstWarm edge, the sand's own breath via playMeltVoice. Trigger: the first time sand near the fox warms.
- **touch: ABSENT.** builds/demo345/game3.js:415 — row 104 seam null, "no sand-contact edge event at the footstep seam". Searched stepThermal for impactSound; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/world.js:2614 — "warmTintFor" leans the realm accent plus the heat tint onto terrain vertex colours. Searched the thermal pass for scentClassFor or a halo; none. Terrain is not smell. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:924 — "function shapeRecipe(classId, state". shapeRecipe has no sand or thermal class. Searched stepThermal for a mesh silhouette; warmth only recolours existing faces. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:2567 — "THERMAL_WARM_PER_TICK = 0.25" and cool 0.05. game3.js:3896 steps the field every 120 ms and forgets cells the fox leaves. Trigger: stand on sand, then walk away; warmth rises and cools.

Work: Touch: call impactSound at a sand footstep edge inside stepThermal, the seam row 104 leaves null. Smell: put the warm sand's class on an emissive or halo, not the terrain vertex colour. Taste: give warm sand its own silhouette in shapeRecipe, not the standing sandstone cube.

### C-120 — EXE+1 R2 Graphics #5 - ExoSand grains & the melt look (F-GAME-78/F-GAME-79, XS-3)

Present 4 of 6. Shipped: no. Missing: smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:3972 — "sandGrainMix" is folded into sand and glass top faces. world.js:2666 — "MELT_SHEEN_FACTOR = [3.0, 1.8, 0.4]" tints melt-state cells. Trigger: look at sand, then melt it after Sand Power is held.
- **sound: PRESENT.** builds/demo345/game3.js:12604 — "sfx.meltVoice({ cells: r.changed.length" passes the melt's own cells, depth, and flux cap into meltVoice. Trigger: press the melt verb on sand that can flow.
- **touch: PRESENT.** builds/demo345/game3.js:3844 — "playGrainVoice(sfx, "to")" calls impactSound A9 on sand when grains shift under the paws. Trigger: stand on loose sand while the grain field steps.
- **smell: PARTIAL.** builds/demo345/game3.js:3800 — grainScentWeights reads scentClassForBlock("SANDSTONE") (S-EARTH) into terrain face colours. Scent must not ride terrain. Trigger: stand where loose sand glints are being recoloured.
- **taste: PARTIAL.** builds/demo345/world.js:3141 — "export function sandGrainMix(realmId, x, y, z". sandGrainMix only jitters a cube face. The melt slumps columns (applyMelt) but shapeRecipe has no sand or melt class, so the voxel stays a cube. Trigger: look at a sand face or a slumped melt column.
- **time: PRESENT.** builds/demo345/game3.js:3832 — "const offs = grainDriftOffsets(realm, tick)" moves the glints. The step itself runs on the 120 ms gate at 3829. Trigger: stand on sand and wait; glints drift downwind.

Work: Smell: move the S-EARTH grain colour onto an emissive or halo in stepGrains, off the terrain vertex buffer. Taste: give the grain or the melt pool its own shapeRecipe silhouette instead of a recoloured cube.

### C-122 — F-GAME-131 (phone screen busyness fix)

Present 2 of 6. Shipped: no. Missing: sound, smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:1010 — "@media (pointer: coarse) { #actionbar { display: none !important; } }". The satchel dock and sheet are at 1151 and 1157. Trigger: play with a coarse pointer or after a real touch.
- **sound: ABSENT.** builds/demo345/game3.js:428 — "the touch-row buttons carry only Q3's press uiSound; no distinct touch-row con". row 106's M4 note says the touch row has no sound of its own beyond a later contact call. Searched the F-GAME-131 block for a satchel or busyness cue; none. Trigger: no player trigger.
- **touch: PRESENT.** builds/demo345/game3.js:20161 — "if (M4B_TOUCH_ROW.has(id)) m4bTouch(106, {})" on the dock's touchstart. Trigger: tap jump, strike, or more on the phone dock.
- **smell: ABSENT.** builds/demo345/page3.html:1059 — "color: #cfe0ff; border: 1px solid #005f9e". Searched the phone block for scentClass or SCENT_CLASSES; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/page3.html:1058 — "width: 56px; height: 56px; border-radius: 50%". Searched shapeRecipe for a phone or satchel class; none. Trigger: no player trigger.
- **time: PARTIAL.** builds/demo345/game3.js:20147 — fadeWardline uses "setTimeout(() => { wardFaded = true; }, 700)". That is a toast fade, which is not this item's time. Trigger: on a phone, move the stick after the ward line appears.

Work: Sound: play a cue that belongs to the satchel opening in setTouchSheet, not only the dock's contact tick. Smell: tint the dock stones from a scent-class accent. Taste: give the satchel stone its own silhouette in shapeRecipe. Time: replace the 700 ms ward fade with a cycle that changes the dock itself.

### C-123 — F-GAME-132 (mouse drag re-capture, either button)

Present 1 of 6. Shipped: no. Missing: sight, sound, smell, taste, time.

- **sight: ABSENT.** builds/demo345/game3.js:18493 — "function dragCaptureBegin(e". dragCaptureBegin only sets dragCap flags. Searched dragCap for a mesh, HUD, or colour; none. Trigger: no player trigger.
- **sound: ABSENT.** builds/demo345/game3.js:18616 — "m5Seam(107, "own")" records and does not play (m5Seam returns before sfx when family is own). Searched for a drag-capture voice; none. Trigger: no player trigger.
- **touch: PRESENT.** builds/demo345/game3.js:18511 — "else if (cause === "drag") m4Touch(107, {})", and 18515 calls it again on dragCaptureEnd. Trigger: drag mouse button 0 or 2 starting on the canvas.
- **smell: ABSENT.** builds/demo345/game3.js:405 — "pointerlockchange: the drag capture's contact; dragCaptureEnd: drag-land conta". row 107's material is blockname:WOOD, a contact stand-in, not a scent class. Searched dragCap for SCENT_; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:924 — "function shapeRecipe(classId, state". shapeRecipe has no capture class. Searched dragCaptureBegin for a silhouette; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:18536 — "if (now - autoCap.lastTryAt < AUTO_CAPTURE_RETRY_MS) return". dragCaptureTry only honours AUTO_CAPTURE_RETRY_MS, a retry wait. Searched dragCap for a cycle that changes the drag; none. Trigger: no player trigger.

Work: Sight: show a capture state on the HUD when dragCap.canvasOrigin locks. Sound: play a drag-capture cue in m4CaptureContact for cause drag; the own seam is silent. Smell: tint that indicator from a scent class, not the wood stand-in. Taste: give the capture indicator its own shapeRecipe. Time: make the drag's retry change the capture over a real interval, not only the 500 ms floor.

### C-124 — F-GAME-133 (context-sensitive mouse capture)

Present 2 of 6. Shipped: no. Missing: sight, sound, smell, taste.

- **sight: ABSENT.** builds/demo345/game3.js:18475 — "function intentCaptureTry(now". intentCaptureTry only calls lockPointer. Searched intentCap for a HUD or mesh; none. Trigger: no player trigger.
- **sound: ABSENT.** builds/demo345/game3.js:18616 — "m5Seam(110, "own")" records and does not play. Searched the intent path for a voice; none. Trigger: no player trigger.
- **touch: PRESENT.** builds/demo345/game3.js:18510 — "else if (cause === "intent") m4Touch(110, {})" when the lock lands. Trigger: move the cursor over the canvas until intent capture locks.
- **smell: ABSENT.** builds/demo345/game3.js:404 — "pointerlockchange: the intent capture's capture contact (DERIVED". row 110 is blockname:WOOD. Searched intentCap for a scent class; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:924 — "function shapeRecipe(classId, state". no capture class in shapeRecipe. Searched the intent exit for a silhouette; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:18717 — pitch exit requires "nowL - intentCap.exitSince >= INTENT_PITCH_SAT_MS" (500 ms) before exitPointerLock. Trigger: while locked, push into the pitch clamp for half a second, or spin inside the 1500 ms window.

Work: Sight: show the intent holdoff or the surplus-motion exit on a HUD mark. Sound: play a cue in m4CaptureContact when cause is intent; the own seam is silent. Smell: colour that mark from a scent class. Taste: give the mark its own shapeRecipe.

### C-125 — F-GAME-134 (click to place blocks)

Present 4 of 6. Shipped: no. Missing: sound, taste.

- **sight: PRESENT.** builds/demo345/game3.js:13419 — "sub.setOverride" writes the block and dirtyChunks rebuilds it. 13430 starts the FILL burst. Trigger: click the world while a block is in the pack.
- **sound: ABSENT.** builds/demo345/game3.js:13432 — "0.5); // Q2 (EE 2469): the placement thock — successful placement only, the pl". the only audio on success is impactSound A4, which is the contact, not a placement voice. Searched tryPlace for another sfx; none. Trigger: no player trigger.
- **touch: PRESENT.** builds/demo345/game3.js:13432 — "sfx.impactSound(blockMaterialOf(block), "A4", 0.5)" on a successful place. Trigger: click to place against a solid block.
- **smell: PRESENT.** builds/demo345/game3.js:13364 — "color: SCENT_CLASSES[cls].hex" on the placed block's translucent shell, at the UI alpha cap. Trigger: place a block whose name is in SCENT_BLOCK_CLASS.
- **taste: PARTIAL.** builds/demo345/game3.js:964 — "return { ...base, primitive:". The block class is a cube. The FILL burst only grows that cube from the floor. Trigger: watch the placed cell for the 260 ms FILL.
- **time: PRESENT.** builds/demo345/game3.js:1071 — "M6_VOXEL_VERB_MS = 260" and stepM6VoxelVerbs fills the cell over that span. The glow fades over SCENT_GLOW_MS 900. Trigger: place a block and watch the fill finish.

Work: Sound: play a placement voice in tryPlace beside the A4 thock, not instead of it. Taste: replace the block class cube in shapeRecipe with a silhouette that is the placed block.

### C-126 — F-GAME-135 (falling damage)

Present 2 of 6. Shipped: no. Missing: sound, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:11576 — "The landing bites — the higher the fall, the harder the ground.". a positive fallDamageFor calls hurtPlayer, and 11883 takes flashDamage when the hit has no author, the full-screen red wash. Trigger: fall more than 4 blocks and land.
- **sound: ABSENT.** builds/demo345/game3.js:13328 — "amount, { fallHeight: amount, hitTaken: true". a fall's only audio is impactSound A5 inside q2HurtSound. sfx.land at 11563 fires for any hard landing, before damage is decided. Searched fallDamageFor for its own voice; none. Trigger: no player trigger.
- **touch: PRESENT.** builds/demo345/game3.js:13328 — "sfx.impactSound(landingSurfaceMaterial(), "A5", amount, { fallHeight: amount, hitTaken: true })" for an authorless hit. Trigger: land a damaging fall.
- **smell: ABSENT.** builds/demo345/page3.html:152 — "background: radial-gradient(ellipse at center, rgba(220,30,40,0.38) 0%, rgba(2". "#dmg" is a red wash, not a SCENT class. Searched fallDamageFor and the fall branch for scentClass; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/world.js:1558 — "export function fallDamageFor(descent". fallDamageFor returns a number. Searched the landing branch for a shape or mesh of the fall; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/world.js:1559 — damage is "descent <= 4" then blocks of height, not a clock. Searched the fall branch for a decay or cycle of the damage itself; none. Trigger: no player trigger.

Work: Sound: play a fall-damage cue in the dmg > 0 branch, distinct from the landing impact. Smell: tint the damage flash from a scent class. Taste: give the hard landing a silhouette in shapeRecipe. Time: make the bite change over a span of the landing, not only the height formula.

### C-127 — F-GAME-136+137 (portals beyond home board + infinite world)

Present 3 of 6. Shipped: no. Missing: sound, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:12515 — "doCross({ type:". slidersPullCross calls doCross to willow. world.js:3257 — heightAt keeps adding mountain and sea beyond the home scroll, and 3405 sows far spots. Trigger: take the Heart piece, or walk out of the home scroll.
- **sound: PARTIAL.** builds/demo345/game3.js:12504 — "sfx.travelSound("sliders")" voices the pull, and 12512 the land. Searched the F-GAME-137 seeding for a sound; the infinite world is silent. Trigger: the Heart-piece pull, not merely walking into new land.
- **touch: PRESENT.** builds/demo345/game3.js:12513 — "m4Touch(113, { surface: landingSurfaceMaterial() })" on the slide's landing. Trigger: let the Sliders pull finish and land.
- **smell: ABSENT.** builds/demo345/game3.js:12508 — "function slidersPullCross". slidersPullCross has no scent class. Searched far-spot sowing and LOCAL_SURFACE_CAP for a halo; none. Terrain is not smell. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/world.js:1234 — "export const LOCAL_SURFACE_CAP = 9". LOCAL_SURFACE_CAP is a count. Searched shapeRecipe for a scroll or slider class; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:12501 — "PULL_DELAY_MS = 4000" and slidersPullStep crosses when now passes slidersPull.at. The rise lasts that delay. Trigger: pick up the Heart piece and wait out the pull.

Work: Sound: give a newly opened far scroll its own cue in the seeding path; the sliders voice does not cover it. Smell: tint the pull or the far landing from a scent class on a halo or accent. Taste: give the pull or a far scroll its own shapeRecipe.

### C-128 — F-GAME-138 (text renders 40 percent larger)

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:113 — ":root { color-scheme: dark; --nf-text: 1.4; }". textscale.js:18 — "export const TEXT_SCALE = 1.4". HUD sizes multiply by the variable. Trigger: read any HUD line; it is drawn at 1.4.
- **sound: ABSENT.** builds/demo345/textscale.js:18 — "export const TEXT_SCALE = 1.4". the module is a factor only. Searched textscale.js for sfx; none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:427 — row 114 seam null, "no scroll/tap event on a text surface". Searched for m4Touch(114); no call. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/textscale.js:18 — "export const TEXT_SCALE = 1.4". TEXT_SCALE carries no colour. Searched the scale helpers for SCENT_; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:964 — "proportions: { w: 1, h: 1, d: 1". a text label is not a shape, and shapeRecipe has no text class. Searched textscale.js for a silhouette; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/textscale.js:18 — "export const TEXT_SCALE = 1.4". the factor is constant. Searched textPx for a clock; none. Trigger: no player trigger.

Work: Sound: play a cue when the scaled text is shown, from the textscale call site. Touch: call impactSound on a tap of a scaled text surface, the seam row 114 leaves null. Smell: tint that surface from a scent-class accent. Taste: give the scaled readout a shapeRecipe. Time: let the scale change on a cycle of this text, not a fixed 1.4.

### C-129 — F-GAME-139 (the board panel is not busy)

Present 3 of 6. Shipped: no. Missing: smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:674 — "#board .bsec.bfold .bsec-body { display: none; }" until the section has .on. boardfold.js:18 lists the groups. Trigger: open the board; folded groups show a header until clicked.
- **sound: PRESENT.** builds/demo345/game3.js:16227 — "sfx.uiSound("fold", { open })" on the section header, the fold's own paper contour. Trigger: click a folded board header.
- **touch: PRESENT.** builds/demo345/game3.js:16578 — "m4Touch(115, {})" in toggleBoard when the board opens or closes. Trigger: open or close the board.
- **smell: ABSENT.** builds/demo345/page3.html:674 — "#board .bsec.bfold .bsec-body { display: none". the fold rule is display only. Searched the board fold glue for a scent accent; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/boardfold.js:28 — "export function nextFold(open) { return !open". nextFold flips a boolean. Searched shapeRecipe for a board class; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:16226 — "const open = nextFold(sec.classList.contains". the fold toggles in one click. Searched nextFold for a duration; none. Trigger: no player trigger.

Work: Smell: tint the folded header from a scent-class accent. Taste: give a folded section its own shapeRecipe instead of a text header. Time: let a fold open or close over a span that changes the section, not an instant class toggle.

### C-130 — F-GAME-140 (the menu row is not busy)

Present 3 of 6. Shipped: no. Missing: smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:407 — "#menu-more { display: none; }" and 408 shows it only when #bottomright has .on. menufold.js:19 lists the seven folded verbs. Trigger: click more on the bottom-right row.
- **sound: PRESENT.** builds/demo345/game3.js:18268 — "sfx.uiSound(open ? "open" : "close")" on the more expander. Trigger: click the more button.
- **touch: PRESENT.** builds/demo345/game3.js:17529 — "m4Touch(116, {})" in toggleMenu when the Esc menu opens or closes. Trigger: open or close the menu.
- **smell: ABSENT.** builds/demo345/page3.html:407 — "#menu-more { display: none". the fold is display. Searched btn-moremenu and #menu-more for a scent class; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/menufold.js:22 — "export function nextMenuFold(open) { return !open". nextMenuFold returns a boolean. Searched shapeRecipe for a menu class; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:18267 — "const open = nextMenuFold(br.classList.contains". nextMenuFold flips .on in the same click. Searched the expander for a duration; none. Trigger: no player trigger.

Work: Smell: tint the more row from a scent-class accent. Taste: give the folded row its own shapeRecipe. Time: unfold the seven verbs over a span that changes the row, not an instant display toggle.

### C-131 — F-GAME-141 (the EE pill is never covered)

Present 3 of 6. Shipped: no. Missing: touch, smell, time.

- **sight: PRESENT.** builds/demo345/page3.html:268 — "#topcenter" is "top: 30px", reserved below the hat brim. game3.js:19797 sets "EE ${SHIP_EE}" on #ee-line, which is not .opt. Trigger: look at the top centre; the EE chip stays clear of the hat.
- **sound: PRESENT.** builds/demo345/game3.js:19803 — "m5Seam(117, "ui", "preview"...)" plays the pill's preview tone when the line is drawn. Trigger: the pill is drawn as the HUD comes up.
- **touch: ABSENT.** builds/demo345/game3.js:419 — row 117 seam null, "no pill pickup/contact event". Searched for m4Touch(117); no call. #ee-line is pointer-events none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/page3.html:312 — "background: rgba(0, 8, 20, 0.82); border: 1px solid rgba(0, 140, 255, 0.55". #ee-line border is rgba(0, 140, 255, 0.55). Searched the pill block for scentClass; none. Trigger: no player trigger.
- **taste: PRESENT.** builds/demo345/game3.js:976 — ": { // NEW (§5, row 117): the epoch turn shown as a shape change". shapeRecipe "ee-pill" returns primitive "pill" or "pill-notched". 19802 appends "◆" when the epoch has advanced, and 19804 stores the primitive on the line. Trigger: read the EE chip; a later epoch adds the notch mark.
- **time: ABSENT.** builds/demo345/game3.js:19801 — "shipEE: Number(SHIP_EE), epoch: Math.floor((Date.now() / 1000 - 1795327200) / ". the epoch is read once from Date.now at load. Searched #ee-line for a running animation; none. Trigger: no player trigger.

Work: Touch: call impactSound from a pointer event on #ee-line, the seam row 117 leaves null. Smell: tint the chip border from a scent-class accent. Time: let the notch or pulse change while the pill is on screen, not only at load.

### C-132 — F-GAME-142 (stored flux speeds the melt)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:3774 — "if (t.due <= 0) return". stepMeltFlow calls applyMelt for blocks that come due and dirties those chunks, so later depth appears after the press. Trigger: melt with stored flux and watch the pool keep slumping.
- **sound: PRESENT.** builds/demo345/game3.js:629 — melt glide length is "1.0 + 0.25 * (cap - 2)", and 12604 passes cap from meltDeltaCap of the purse. Trigger: press melt with stored flux above a step of 50.
- **touch: ABSENT.** builds/demo345/game3.js:12601 — "row 118's M4 touch call and M5 seam call" records that the impact contact was removed; the press sounds only through meltVoice. Searched for m4Touch(118); no call. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/world.js:2839 — "export function meltFlowFor(storedFlux". meltFlowFor returns a rate. Searched the flow helpers for a scent class; none. Trigger: no player trigger.
- **taste: PARTIAL.** builds/demo345/world.js:2824 — "export function meltDeltaCap(tokens". meltDeltaCap adds depth, which slumps more cubes. shapeRecipe has no melt class, so the pool is still cubes. Trigger: melt with a full flux bonus and look at the slumped columns.
- **time: PRESENT.** builds/demo345/world.js:2841 — "return MELT_FLOW_BASE * (1 + Math.min(Math.floor(t / MELT_FLUX_STEP), MELT_FLUX_BONUS_MAX))". game3.js:3769 accrues that rate on each 120 ms tick. Trigger: press melt with stored flux; remaining depth arrives on later ticks.

Work: Touch: call impactSound again at the melt press in trySandMelt; the M4 row 118 call was removed on purpose. Smell: tint the flowing pool from a scent class on a halo, not the terrain sheen. Taste: give the flowing melt its own shapeRecipe instead of extra cubes.

### C-133 — F-GAME-143 (travel is legible)

Present 4 of 6. Shipped: no. Missing: sight, sound.

- **sight: PARTIAL.** builds/demo345/game3.js:13819 — "const ring = new THREE.Mesh". the standing rift is a TorusGeometry ring, and 14787 flashPortal washes the screen when a crossing starts. Played: the realm sentence was legible — comms "A rift opens — Ashfall Haven · another realm. Walk through the tunnel." (shots/07-after-chord.png). A later hop used the quoted fallback and the comms element showed the source template literally: "A hop opens — a far place in ${realmName(state.realm)} · this realm. Walk through the tunnel." That string is game3.js:13906-13907, inside quotes, so it does not interpolate. Travel is not fully legible. Trigger: press 1, 4, 9, then open a hop that is not a realm target.
- **sound: PARTIAL.** builds/demo345/game3.js:13894 — "sfx.portal();". openRift plays sfx.portal and a rift preview. 14024 beginTransit plays sfx.portal again, with no depart glide. 14204 endTransit plays travelSound rift, and 14658 doCross still plays portal ticks. No destination root tone. Trigger: open a rift, walk the bore, or cross a portal code.
- **touch: PRESENT.** builds/demo345/game3.js:14203 — "if (state.transit && state.transit.crossed) { m4Touch(74, { surface: landingSu". m4Touch(119) on a crossed transit landing, and 14659 again inside doCross. Trigger: step out of a crossed rift or finish a portal-code cross.
- **smell: PRESENT.** builds/demo345/game3.js:13821 — "scentSurfaceTint(paletteFor(other.realmId).accent, scentSurfaceClass("rift"))" colours the ring, and rift is S-GLIMMER. Trigger: look at an open rift ring.
- **taste: PRESENT.** builds/demo345/world.js:181 — "export function riftRingGeometry(idA, idB". riftRingGeometry sets radius from the subspace jump, and game3.js:13820 builds that torus. Trigger: look at the ring; a farther jump is a larger ring.
- **time: PRESENT.** builds/demo345/game3.js:14020 — "state.transit = { link, fromEnd, other, carried, tunnel, approach, t0: perform". beginTransit stores t0 and the fox walks the bore until endTransit. That span is the crossing, not a toast. Trigger: walk through the bore to the far ring.

Work: Sight: the hop fallback at game3.js:13906 and 13907 is a quoted template. Make it a real sentence, the way the realm line at 13899 already is. Sound: in beginTransit play a depart glide instead of sfx.portal, and in endTransit add the destination root tone; stop reusing portal ticks inside doCross as the arrival.

### C-134 — F-GAME-144 (music flows with events)

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:2702 — "q5ApplyMusicTint(this.curState)" paints #musictint from tellRecipe on the music transition. Trigger: change music state by walking, fighting, or crossing.
- **sound: PRESENT.** builds/demo345/game3.js:2698 — "musicResolveStateEx(bossOn, battleOn, !!state.transit, exploreOn)" then transition. music.js:52 orders BOSS, FIGHT, TRANSIT, EXPLORE, BASE. Trigger: enter a fight, a boss, a transit, or walk long enough to explore.
- **touch: ABSENT.** builds/demo345/game3.js:422 — row 120 seam null, "no downbeat-contact event". M4b 504 repeats that. Searched for m4Touch(120); no call. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:1119 — the music tell "is NOT the smell-colour register". 10443 uses cool, violet, ember, crimson, not SCENT_CLASSES. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:10446 — "el.style.boxShadow = px ? `inset 0 0 ${px}px rgba(${rgba},0.55), inset 0 0 ${M". the tell is a box-shadow on #musictint. Searched shapeRecipe for a music class; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/music.js:39 — "MUSIC_EXPLORE_AFTER_S = 10". game3.js:2694 accumulates exploreWalkS and explore turns on only after that walk. Trigger: walk on the ground for more than 10 seconds.

Work: Touch: call impactSound on a downbeat contact in the music tick, the seam row 120 leaves null. Smell: tint #musictint from a scent class, not the tell's own hues. Taste: give the music state a shapeRecipe on that frame.

### C-135 — EXE+1 R2 Graphics #6 (portal frames at play frame rates)

Present 4 of 6. Shipped: no. Missing: sound, smell.

- **sight: PRESENT.** builds/demo345/game3.js:14523 — "mkBar(W, T, 0, H / 2); mkBar(W, T, 0, -H / 2". mkBar builds the frame, and 14467 stepViewportPanes re-renders one non-held pane per frame, nearest first. Trigger: stand in the Workshop and look at the frames.
- **sound: ABSENT.** builds/demo345/game3.js:14568 — "m4bTouch(121, {}); // M4b (EE 2876): row 121 — the hand on a viewport frame". useViewport's only audio path is m4bTouch, a contact. Searched syncViewports and stepViewportPanes for a frame voice; none. Trigger: no player trigger.
- **touch: PRESENT.** builds/demo345/game3.js:14568 — "m4bTouch(121, {})" at the start of useViewport. Trigger: aim at a Workshop frame and click it.
- **smell: PARTIAL.** builds/demo345/game3.js:14329 — "return scentSurfaceTint(state.workshopLights ? 0x2a2f3a : 0xdfe8ff, scentSurfa". ordinary frames use scentSurfaceTint of scentSurfaceClass("frame") (S-GLIMMER). 14328 returns 0xf9dd74 for the golden frame, outside the class table. Trigger: look at a Workshop frame.
- **taste: PRESENT.** builds/demo345/game3.js:14523 — "mkBar(W, T, 0, H / 2); mkBar(W, T, 0, -H / 2)" plus the side bars make a rectangular frame around the pane. Trigger: look at a Workshop frame.
- **time: PRESENT.** builds/demo345/game3.js:14485 — "viewportPaneCursor++" walks the panes so each live view updates on a later frame, which is how the frames stay at play rate. Trigger: stand among the frames and watch the panes take turns.

Work: Sound: play a frame cue in stepViewportPanes or useViewport that is not the contact tick. Smell: tint the golden frame from a scent class in viewportFrameColor, the same way the other frames use S-GLIMMER.

### C-136 — EXE+1 R2 Graphics #7 (the visual bar itself)

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:1410 — "This build's look has not yet been walked and judged." q6RenderVisualBar (10511) writes that when the menu opens, and q6VisualBarRecord returns null. Trigger: open the Esc menu and read The visual bar.
- **sound: ABSENT.** builds/demo345/game3.js:505 — row 122 seam null, "no control of its own". The menu open sound is toggleMenu's uiSound, not the bar. Searched q6RenderVisualBar for sfx; none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:448 — row 122 seam null, "no bar contact event". Searched for m4Touch(122); no call. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:1410 — "This build's look has not yet been walked and judged.". the lines are plain text. Searched the visualbar case for a scent accent; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:1409 — "return { kind:". the surface is title and lines. Searched shapeRecipe for a visualbar class; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:10499 — "function q6VisualBarRecord() { return null; }". Searched the bar for a cycle; it does not change after open. Trigger: no player trigger.

Work: Sound: play a cue inside q6RenderVisualBar when the lines are drawn. Touch: call impactSound from the visual-bar menu row, the seam row 122 leaves null. Smell: tint those lines from a scent-class accent. Taste: give the bar a shapeRecipe. Time: let a surface verdict change the lines over a span, not a static empty record.

### C-137 — EXE+1 R2 Graphics #8 (video tuning surface)

Present 2 of 6. Shipped: no. Missing: touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:18166 — the fov slider sets "camera.fov = videoSetting(SETTINGS, "fov")". 18204 rebuilds the galaxy cloud on release. Trigger: open the video panel and move a slider.
- **sound: PRESENT.** builds/demo345/game3.js:18163 — "sfx.uiSound("preview", { value: Number(e.target.value) })" on the fov slider, and the same preview is on the other tuning inputs. Trigger: drag a video slider.
- **touch: ABSENT.** builds/demo345/game3.js:18163 — "m4Touch(123, {})" sits inside the comment after the preview call, so it never runs. Searched the video listeners for a live m4Touch(123); none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:18162 — ".addEventListener". the handlers write SETTINGS and the camera. Searched the video block for scentClass; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:18162 — ".addEventListener". the control is a range input. Searched shapeRecipe for a tuning class; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:18203 — ".addEventListener". galaxy density applies on the change event, once. Searched the sliders for a cycle of the tuning; none. Trigger: no player trigger.

Work: Touch: move m4Touch(123) out of the comment so a slider input calls impactSound. Smell: tint the slider from a scent-class accent. Taste: give the tuning control a shapeRecipe. Time: let a slider value keep changing the picture over a span, not only on input.

### C-138 — EXE+1 R2 Gameplay #1 (CX5-1 The Blow Lands)

Present 4 of 6. Shipped: no. Missing: smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:11726 — "function flashStrikeTell". flashStrikeTell sets #hitmark opacity to 1 on a landed strike. 10262 applies strikeFlinchPose so the struck mesh offsets, tilts, and pulses. Trigger: land a strike on a monster.
- **sound: PRESENT.** builds/demo345/game3.js:13094 — "sfx.monsterHurt(best.kind)" on a landed strike only. Trigger: land a strike.
- **touch: PRESENT.** builds/demo345/game3.js:12821 — "m4Touch(55, c)" in m4StrikeContact plays the landed blow's impactSound. Trigger: land a strike.
- **smell: PARTIAL.** builds/demo345/game3.js:11733 — "const sc = new THREE.Color(STRUCK_AIR_SCENT". the hit ring uses STRUCK_AIR_SCENT, the danger state hex, not a resting class of the blow. Trigger: land a strike and watch the ring.
- **taste: PARTIAL.** builds/demo345/world.js:1510 — "export function strikeFlinchPose(flinchTicks, kind". strikeFlinchPose offsets and tilts the existing mesh. shapeRecipe has no blow class, and #hitmark is a circle. Trigger: land a strike and watch the flinch.
- **time: PRESENT.** builds/demo345/world.js:1505 — "STRIKE_FLINCH_TICKS = 12" and 4018 counts the timer down so the pose returns to rest. Trigger: land a strike and watch the flinch decay.

Work: Smell: tint #hitmark from a resting scent class of the blow, not only STRUCK_AIR_SCENT. Taste: give the blow its own shapeRecipe instead of a circle and a tilt of the monster mesh.

### C-139 — EXE+1 R2 Gameplay #2 (CX5-2 The Threat Presents)

Present 4 of 6. Shipped: no. Missing: smell, time.

- **sight: PRESENT.** builds/demo345/game3.js:10300 — "mesh.rotation.z -= stance97.leanRad". an active monsterThreatStance leans, crouches, and shifts the mesh toward the fox. Trigger: let a monster engage.
- **sound: PRESENT.** builds/demo345/game3.js:10297 — "sfx.signatureVoice" fires once when the stance first becomes active. Trigger: the moment an engaged monster first stands to fight.
- **touch: PRESENT.** builds/demo345/game3.js:13315 — "m4Touch(125, c)" on the first authored hit from that monster id. Trigger: take the first hit from a monster.
- **smell: ABSENT.** builds/demo345/world.js:1310 — "export function monsterThreatStance(m". monsterThreatStance returns lean, crouch, and shift only. Searched that function for a scent colour; none. Trigger: no player trigger.
- **taste: PRESENT.** builds/demo345/game3.js:10301 — "mesh.scale.y *= (1 - stance97.crouchFrac)" is the presenting silhouette, and the Whistler's terms stay zero. Trigger: watch an engaged monster that is not the Whistler.
- **time: ABSENT.** builds/demo345/world.js:1313 — "if (!(m.engaged || m.aggro)) return rest". the stance is on while engaged or aggro, with no decay of its own. Searched monsterThreatStance for a timer; none. Trigger: no player trigger.

Work: Smell: tint the presenting stance from a scent class on the mesh halo inside the stance block. Time: let the lean or crouch change over a span of the presentation, not a flag that is only on or off.

### C-140 — EXE+1 R2 Gameplay #3 (mouse auto-capture cut leg)

Present 0 of 6. Shipped: no. Missing: sight, sound, touch, smell, taste, time.

- **sight: ABSENT.** builds/demo345/game3.js:18638 — "if (wasLocked && !pointerLocked && !autoReleased && !intentReleased && !state.". an auto release is excluded from openPanel("menu"), so the cut shows no panel. Searched the cut for a HUD mark; none. Trigger: no player trigger.
- **sound: ABSENT.** builds/demo345/game3.js:18616 — "m5Seam(126, "own")" records and does not play. Searched for a cut-leg voice; none. Trigger: no player trigger.
- **touch: PARTIAL.** builds/demo345/game3.js:18509 — "m4Touch(85, {}); m4Touch(126, {})" share one auto lock. The cut has no contact of its own apart from row 85's wood sting. Trigger: move so auto-capture locks.
- **smell: ABSENT.** builds/demo345/game3.js:403 — "pointerlockchange: the auto-capture's capture contact (DERIVED". row 126 is blockname:WOOD. Searched the auto-release branch for a scent class; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:924 — "function shapeRecipe(classId, state". no capture class in shapeRecipe. Searched the cut for a silhouette; none. Trigger: no player trigger.
- **time: PARTIAL.** builds/demo345/game3.js:18602 — release waits "AUTO_CAPTURE_RELEASE_MS" (750 at 18445), a fixed wait, not a cycle of the cut. Trigger: stop moving while captured and wait out the still timer.

Work: Sight: show the auto-release on a HUD mark when the menu is suppressed. Sound: play a cue for row 126; the own seam is silent. Touch: call impactSound from the auto-release itself, not only the shared lock with row 85. Smell: tint that mark from a scent class. Taste: give it a shapeRecipe. Time: let the release change over a span of the cut, not a 750 ms wait.

### C-141 — EXE+1 R2 Gameplay #4 (CX5-3 The Hit You Take Is Readable)

Present 3 of 6. Shipped: no. Missing: sound, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:10143 — "mt.emissiveIntensity = (mt.userData.baseEI ?? 1) * ((revealed || hitLit) ? 2.4". emissiveIntensity is multiplied by 2.4 while hitLit, and hitLitForMonster holds the author for HIT_LIT_WINDOW_MS. Trigger: take a landed hit from a monster.
- **sound: ABSENT.** builds/demo345/game3.js:10143 — "mt.emissiveIntensity = (mt.userData.baseEI ?? 1) * ((revealed || hitLit) ? 2.4". the readable window only scales emissive intensity. Searched hitLitForMonster for a voice; the hit's audio is q2HurtSound, the contact. Trigger: no player trigger.
- **touch: PRESENT.** builds/demo345/game3.js:13327 — an authored hit calls "sfx.impactSound("M1", "A2", amount, ...)". Trigger: take a landed hit.
- **smell: PARTIAL.** builds/demo345/game3.js:10143 — "the heat loop owns mt.emissive colour". The readable light does not set a resting scent class; danger colour is the heat lerp at 10158. Trigger: watch the author during the lit window.
- **taste: ABSENT.** builds/demo345/world.js:1334 — "export function hitLitForMonster(hit, id, now". hitLitForMonster returns a boolean. Searched the lit window for a scale or silhouette change; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:1328 — "HIT_LIT_WINDOW_MS = 2600" and incomingHitLitAt is true only while age is under that window. Trigger: take a hit and watch the author stay lit, then go dark.

Work: Sound: play a readable-hit cue when hitLit turns on, distinct from the A2 contact. Smell: set the lit author's halo from a scent class inside the hitLit branch. Taste: change the author's silhouette for the window in shapeRecipe.

### C-142 — EXE+1 R2 Gameplay #5 (dopamine loop, F-GAME-88 D2/D3)

Present 4 of 6. Shipped: no. Missing: taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:12534 — "coinFloater(defeatFluxFloaterText(r)" shows the defeat pay. economy.js:841 writes a whole mint as +N flux. 5296 shows the collect meet line. Trigger: defeat a monster, or meet a collectible.
- **sound: PRESENT.** builds/demo345/game3.js:12527 — "sfx.coinDrop(1)" when a defeat credits flux. 5294 plays sfx.chime on a collectible meeting. Trigger: defeat a monster or meet a collectible.
- **touch: PRESENT.** builds/demo345/game3.js:12528 — "sfx.impactSound("M4", "A7", 0.5)" beside the defeat credit. 5295 ticks M8 A7 on a meeting. Trigger: defeat a monster or meet a collectible.
- **smell: PRESENT.** builds/demo345/game3.js:15840 — coinFloater sets "borderBottom" from scentUiAccent of the class passed at 12534 (the kind, or coin). Trigger: read the floater underline.
- **taste: ABSENT.** builds/demo345/economy.js:841 — "return whole > 0 ? `+${whole} flux` :". the floater text is "+flux" or "+N flux", a label. Searched defeatFluxFloaterText for a silhouette; none. Trigger: no player trigger.
- **time: PARTIAL.** builds/demo345/game3.js:15842 — "setTimeout(() => el.remove(), 2100)" removes the floater. That is a toast duration, not a mechanism of the pay. Trigger: watch a floater disappear.

Work: Taste: draw the flux or meet floater from shapeRecipe instead of a text label. Time: let the pay change over a span of its own, not a 2100 ms removal.

### C-143 — EXE+1 R2 Gameplay #6 (CX5-3 amendment, off-screen orange flash)

Present 3 of 6. Shipped: no. Missing: smell, taste, time.

- **sight: PRESENT.** builds/demo345/page3.html:160 — "background: radial-gradient(ellipse at center, rgba(255,122,0,0.38) 0%, rgba(2". "#offhit" is an orange full-screen wash. game3.js:11764 sets its opacity to 0.9 from flashOffscreenHit. Trigger: take a hit whose author is off-screen or behind blocks.
- **sound: PRESENT.** builds/demo345/game3.js:11757 — "// M5 (EE 2869) row D-2: the flash says WHERE; this says WHAT happened - an of". "m5Seam("D-2", "ui", "refuse")" plays the low thud on the orange flash. Trigger: take an off-screen or occluded hit.
- **touch: PRESENT.** builds/demo345/game3.js:13316 — "if (offOrOcc) m4Touch("D-2", c)" beside the flash. Trigger: take an off-screen or occluded hit.
- **smell: ABSENT.** builds/demo345/page3.html:160 — "background: radial-gradient(ellipse at center, rgba(255,122,0,0.38) 0%, rgba(2". the wash is rgba(255,122,0) and rgba(245,110,0). Searched flashOffscreenHit for a scent class; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/page3.html:155 — "inset: 0; pointer-events: none". The wash fills the screen. Searched shapeRecipe for an offhit class; none. Trigger: no player trigger.
- **time: PARTIAL.** builds/demo345/game3.js:11769 — the wash fades with "transition = "opacity 0.7s"". That is a one-shot fade, not a mechanism of the hit. Trigger: watch the orange wash fade.

Work: Smell: tint #offhit from a scent class. Taste: give the off-screen hit a shapeRecipe instead of a full-screen wash. Time: let the orange mark change over a span of the hit, not a 0.7 s opacity fade.

### C-144 — Worldgen: large-scale caves and mountains

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/world.js:3257 — "const h = baseHeightAt(realmId, x, z) + deltaH(realmId, x, z) +". heightAt adds mountainLiftAt. 7277 — baseBlockAt returns caveBlockAt's AIR, so galleries and mouths are in the mesh. Trigger: walk past the arrival basin on a realm that rises, or into a cave mouth.
- **sound: ABSENT.** builds/demo345/game3.js:416 — row 161 seam null, "no generated-terrain identity or rockfall event". Searched mountainLiftAt and caveBlockAt for sfx; none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:416 — "no generated-terrain identity or rockfall event at any contact seam". the same null seam. Searched the cave and mountain helpers for impactSound; none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/world.js:2291 — "export function mountainLiftAt(realmId, x, z". mountainLiftAt returns a height. Searched caveBlockAt for a scent halo; none. Terrain is not smell. Trigger: no player trigger.
- **taste: PARTIAL.** builds/demo345/world.js:2315 — "if (g >= 1) lift = MOUNTAIN_PEAK_LIFT". a high field becomes MOUNTAIN_PEAK_LIFT, but each cell is still a cube. shapeRecipe has no mountain or cave class. Trigger: look at a range or a cave gallery.
- **time: ABSENT.** builds/demo345/world.js:2287 — "export function mountainField(realmId, x, z". mountainField is vnoise of the realm seed. Searched the cave spines for a clock; generation does not move. Trigger: no player trigger.

Work: Sound: play a cave or range cue at the mouth or the basin edge. Touch: call impactSound when the fox meets a cave mouth or a range step, the seam row 161 leaves null. Smell: tint that mouth from a scent class on a halo. Taste: give the range or gallery its own shapeRecipe. Time: let a cave or range change on a cycle, not a static noise field.

### C-145 — Presence rectification Q1 scent-colour vocabulary + signature voices

Present 4 of 6. Shipped: no. Missing: touch, taste.

- **sight: PRESENT.** builds/demo345/game3.js:10187 — the halo "mt.emissive.copy(mt.userData.baseEmissive).lerp(SCENT_TMP.set(scentHex), sk)" while heat is 0. Trigger: approach a monster.
- **sound: PRESENT.** builds/demo345/game3.js:10219 — "sfx.signatureVoice(m.kind, bearingDeg)" once when the scent colour first shows, and 10203 plays the class pad. Trigger: come into scent range of a monster for the first time.
- **touch: ABSENT.** builds/demo345/game3.js:10210 — "if (!voiceRevealed.has(m.id". the reveal gate calls signatureVoice and the pad, not impactSound. Searched voiceRevealed for a contact call; none. Trigger: no player trigger.
- **smell: PRESENT.** builds/demo345/world.js:358 — "export const SCENT_COLORS =". SCENT_COLORS, and scentClassFor at 440. The halo above uses that kind hex, and danger breathes at 10154. Trigger: approach a monster, or strike one so the danger state shows.
- **taste: ABSENT.** builds/demo345/game3.js:10187 — "mt.emissive.copy(mt.userData.baseEmissive).lerp(SCENT_TMP.set(scentHex), sk". the vocabulary writes emissive colour only. Searched the halo block for a silhouette change; none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:10154 — "dangerBreath" uses scentDangerPulse at 2 Hz while heat is above 0, and heat falls across 700 ms at 10149. Trigger: strike or aggro a monster and watch the danger breath.

Work: Touch: call impactSound from the voiceRevealed gate in syncMonsterMeshes when the halo first shows. Taste: change the figure's silhouette in that same reveal, through shapeRecipe.

### C-146 — Presence rectification Q2 touch to sound (impactSound vocabulary)

Present 2 of 6. Shipped: no. Missing: sight, smell, taste, time.

- **sight: PARTIAL.** builds/demo345/game3.js:12167 — "flashContactTell(m); } // Q2: the contacting kind's material, via the vocabula". flashContactTell runs on one monster contact beside contactNoise. impactSound at 2186 paints nothing, and landings and placements do not flash that ring. Trigger: a monster contact that reaches the contactNoise line.
- **sound: PRESENT.** builds/demo345/game3.js:2186 — "impactSound(material, action, force, opts =". impactSound plays impactRecipe: noise plus body or pitch from the material and action tables. Trigger: any contact that calls impactSound.
- **touch: PRESENT.** builds/demo345/game3.js:323 — "function impactRecipe(material, action, force, opts =". impactRecipe resolves material, action, and force, and impactSound plays that recipe at the contact. Trigger: land, strike, place, or take a hit.
- **smell: ABSENT.** builds/demo345/game3.js:267 — "const IMPACT_MATERIALS =". IMPACT_MATERIALS names filters and body Hz, no class hex. Searched impactRecipe for SCENT_; none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:279 — "const IMPACT_ACTIONS =". IMPACT_ACTIONS are envelopes. Searched impactRecipe for a silhouette; none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:285 — "attack: 0.120, decay: 1.20, body: 0.35". A6's decay of 1.20 is a one-shot envelope. Searched impactRecipe for a cycle that changes the contact; none. Trigger: no player trigger.

Work: Sight: call flashContactTell, or a tell of this vocabulary, from every impactSound site, not only the one monster contact. Smell: tint that tell from the material's scent class. Taste: give the contact a shapeRecipe. Time: let the contact change over a span of the hit, not only an envelope decay.

### C-147 — Presence rectification Q3 voice/UI/travel sound

Present 0 of 6. Shipped: no. Missing: sight, sound, touch, smell, taste, time.

- **sight: ABSENT.** builds/demo345/game3.js:685-693 — Q3 is "sound -> as-is" resolvers only (giverVoiceRecipe, uiRecipe, travelRecipe). Searched those three and openRift/beginTransit/endTransit/doCross: the rift mesh, toast, and flashPortal are earlier travel visuals, not a Q3 surface. Trigger: no player trigger.
- **sound: PARTIAL.** builds/demo345/game3.js:14658 — sfx.travelSound("portal", { code: target.code }) inside doCross. travelSound at :2240-2243 plays code-length noise ticks then tone(bodyHz); travelRecipe portal bodyHz is 82 (:769). endTransit :14204 plays travelSound("rift") whose body is fixed 96 Hz (:776), not a destination root. travelRecipe verbs are only portal/rift/sliders/recall (:763-792); beginTransit :14024 fires sfx.portal() and no depart glide. openRift :13894-13895 still plays sfx.portal() beside the rift preview. uiSound (:2217) and giverVoice (:2202) do play. Trigger: dial a portal code and cross, open a rift and walk the bore, or open a panel / hear a giver.
- **touch: ABSENT.** builds/demo345/game3.js:2217-2228 — uiSound plays a recipe and returns; it does not call impactSound. Searched Q3 call sites (uiSound, travelSound, giverVoice): landing m4Touch calls beside them belong to M4, not this item. A click that only plays uiSound is not touch. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:763-792 — travelRecipe fields are filter, bodyHz, contour; no SCENT class, scentColorFor, or scentUiAccent. Searched uiRecipe (:736) and giverVoiceRecipe (:701) the same way. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:763-792 — travel recipes name contours (dialin-thump, release, pull-rise, whoosh-fall), not a shapeRecipe primitive or silhouette. Searched Q3-BEGIN through Q3-END for shapeRecipe: none. Trigger: no player trigger.
- **time: PARTIAL.** builds/demo345/game3.js:12501-12512 — PULL_DELAY_MS is 4000 and the sliders rise is cut by travelStop when the pull is cancelled or crosses; q3PullStart (:2260) ramps for durationMs. Portal and rift plays (:2240-2248) are one-shot tick trains, not a mechanism across the walk. The openRift toast duration is a generic toast. Trigger: be taken by the Sliders pull (Heart-piece chain); rift and portal plays do not carry this.

Work: Give the Q3 seams a player-visible surface of their own in openRift, beginTransit, endTransit, and the uiSound panels. In travelSound, play a depart glide for the bore walk and an arrive body tone taken from the destination, instead of portal ticks plus fixed bodyHz 82 and rift bodyHz 96. Call impactSound from contact with the rift ring or the panel, material times action. Tint that surface from a scent class via scentUiAccent or the halo path. Give the travel act a shapeRecipe silhouette. Make rift travelSound last the walk the way the sliders pull-rise lasts PULL_DELAY_MS.

### C-148 — Presence rectification Q4 shape language (taste to shape)

Present 2 of 6. Shipped: no. Missing: sound, touch, smell, time.

- **sight: PRESENT.** builds/demo345/game3.js:10954-10975 — buildItemMesh uses shapeRecipe to pick the ward box, the bright rays, and the swift swept fin, and the player sees those meshes. Purse glyphs render from the same resolver at :10418-10425. Trigger: stand near a swift, ward, or bright charm, or open the purse.
- **sound: ABSENT.** builds/demo345/game3.js:892-893 — "shape is NOT sound — this block calls no Q2/Q3 resolver and no sfx player". Searched shapeRecipe call sites: no sfx. familyMotif is M6. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:924-992 — shapeRecipe returns geometry fields only. Searched its call sites (buildItemMesh, syncItemMeshes, q4TokenGlyphHtml): no impactSound. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:889-890 — "shape is NOT colour". Charm comment at :10957 keeps colour as it was; the purse text-shadow at :10424 is M3 scentUiAccent, not Q4. Trigger: no player trigger.
- **taste: PRESENT.** builds/demo345/game3.js:951-958 — shapeRecipe returns distinct primitives: swift "octahedron" with swept-fin proportions, ward a squat box, bright an octahedron with four rays. The mesh builder follows those at :10960-10976. Trigger: look at a swift, a ward, and a bright charm and tell them apart by silhouette.
- **time: PARTIAL.** builds/demo345/game3.js:915-922 and :11240-11246 — a taken muffin's dome steps bitten, half, gone via q4MuffinStageAt over 200 ms and 400 ms. Other Q4 classes return a static descriptor; the credit turn and ee-pill notch are state, not a cycle of those shapes. Trigger: pick up a starstuff muffin and watch the dome shrink.

Work: Play a designed cue from shapeRecipe's own seam (not M6's familyMotif) when a shape is first seen. Call impactSound on contact with that mesh. Tint the shape's emissive or a UI accent from its scent class. Drive a temporal silhouette change for the other Q4 classes the way q4MuffinStageAt changes the muffin, not only the eaten dome.

### C-149 — Presence rectification Q5 visual tells for audio-only features

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:10436-10448 — q5ApplyMusicTint paints #musictint from tellRecipe("music") (page3.html:1273). Joy's ring sways with the hum at :11139-11144. The bouncer's head flicks at :10003. A contact torus flashes at :10452-10468. Trigger: change music state, hear Joy hum, hear a bouncer chirp, or take a monster contact.
- **sound: ABSENT.** builds/demo345/game3.js:1122-1124 — "this block calls no sfx player". Searched tellRecipe and q5ApplyMusicTint, flashContactTell, syncBouncer's Q5 block: they read audio state and draw; they do not play. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:10452-10468 — flashContactTell builds a torus and sets opacity; it does not call impactSound. The contact noise is the earlier Q2 path. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:10443 — music tint uses cool/violet/ember/crimson rgba, and :1119 says sight is not the smell-colour register. Searched tellRecipe: no SCENT_COLORS or scentUiAccent. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:1128-1133 — music tells are frame edge weight and pulse, not a shapeRecipe silhouette. The contact mark is a generic torus (:10460). Searched tellRecipe for primitive/appendages: none. Trigger: no player trigger.
- **time: PARTIAL.** builds/demo345/game3.js:11139-11144 — Joy's sway tracks humNoteStep while the hum sounds, and settles when it stops. Music BOSS/TRANSIT set a CSS pulse (:10447-10448), which is a frame shimmer. Chirp and contact decays (:10001, :10476-10477) are one-shots. Trigger: stay near Joy while her hum episode is sounding.

Work: Have the tell seam play the feature's own cue rather than only drawing it. Call impactSound from the contact tell's ring. Color the tell from a scent class, not the cool/violet/ember/crimson table. Give each tell a shapeRecipe silhouette instead of a frame edge or a torus. Replace the one-shot chirp/contact decays and the CSS shimmer with a cycle that changes the tell the way the Joy sway follows the phrase.

### C-150 — Presence rectification Q6 internal set surfaces

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:1416-1429 — surfaceRecipe("deathrecord") builds "Where the fox has fallen" lines, and q6RenderDeathRecord (:10521) writes them. The golden look shows #deathrecord at :14572 (page3.html:1719). The visual bar renders its honest-empty lines at :10511-10515. Trigger: open the Esc visual bar, or look through the golden viewport.
- **sound: ABSENT.** builds/demo345/game3.js:10500-10509 — q6RenderLines only sets textContent. Searched q6RenderDeathRecord, q6RenderReport, q6RenderVisualBar: no sfx call. Later proving/world sounds are BA-1 and BA-2. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:10500-10509 — the renderer does not call impactSound. Searched the Q6 wiring helpers through q6RenderReport: keyboard/menu only. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:1429-1430 — the death-record descriptor returns title and lines, no accent. Searched the Q6 switch cases in surfaceRecipe (visualbar, deathrecord, report): no scentUiAccent. Class borders on this resolver are BA-1 and later. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:1425-1429 — lines are sentences ("Fell in …"). Searched Q6 surface kinds: no shapeRecipe, no silhouette. A text label is not taste. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:1426-1427 — a fall line can name an EE, which is a stored fact, and the panel is re-read at :14507. Searched the Q6 descriptors for a cycle, decay, or schedule of the surface itself: none. A static list is not time. Trigger: no player trigger.

Work: Play a designed cue from q6RenderDeathRecord / q6RenderReport when the surface opens. Call impactSound on contact with that panel. Border it with scentUiAccent of its class. Give the record a shapeRecipe mark instead of only q6line text. Advance the surface on its own clock rather than listing past EEs.

### C-151 — CAND-FH2-1 phantom-attacker dist fix

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:12248-12250 — monsterDistFor is horizontal blocks via monsterWorldPos, and renderAggroDiag (:12278-12284) writes that distance into #aggrodiag-body (page3.html:1632-1634). The old cell-minus-block phantom read is what this replaces (:12241-12245). Trigger: press F1 while a monster is aggro.
- **sound: ABSENT.** builds/demo345/game3.js:12248-12284 — monsterDistFor and renderAggroDiag only compute and write text. Searched the CAND-FH2-1 block for sfx: none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:12286-12289 — toggleAggroDiag flips a flag and re-renders. Searched it for impactSound: none. F1 is a keypress, not contact. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:12272-12276 — aggroDiagText is plain "N blocks" lines. Searched the diagnostic for SCENT_COLORS or scentUiAccent: none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:12272-12276 — the surface is a text list. Searched monsterDistFor for a mesh or shapeRecipe: none. A text label is not taste. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:12248-12250 — the distance is a function of current positions, refreshed because the fox moves. Searched the diagnostic for a cycle, decay, or schedule of its own: none. Trigger: no player trigger.

Work: Play a designed cue from renderAggroDiag when the readout turns on. Call impactSound on contact with the panel. Tint #aggrodiag from a scent class. Give the distance row a shapeRecipe mark. Add a temporal mechanism in monsterDistFor's own surface, not only a live rewrite of positions.

### C-152 — M1 signatureVoice extension (immersion-gate step 1)

Present 1 of 6. Shipped: no. Missing: sight, touch, smell, taste, time.

- **sight: ABSENT.** builds/demo345/game3.js:2024-2055 — signatureVoice only calls kind voices (braceholdSet, undercutSlice, stratumFault, and the rest of the chain). Searched the function for a mesh, HUD, or color write: none. The halo beside the reveal call is the scent path. Trigger: no player trigger.
- **sound: PRESENT.** builds/demo345/game3.js:2048-2055 — signatureVoice plays the extension's own calls (braceholdSet through reachLevel, and whistlerWhistle), and syncMonsterMeshes calls it once per monster at the reveal (:10210-10219). Trigger: come into view of a bracehold, undercut, stratum, thicket, withe, bloom, pale, or reach for the first time.
- **touch: ABSENT.** builds/demo345/game3.js:10210-10219 — the voice fires off voiceRevealed when the mesh is shown, not off a hit. Searched signatureVoice for impactSound: none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:2024-2055 — the function takes kind and bearing and plays tones. Searched it for scentColorFor or SCENT_COLORS: none. The reveal's color write is above it, in the scent halo. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:2024-2035 — a voice, "no call" for an unnamed kind. Searched signatureVoice and the reveal call for shapeRecipe: none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:10210-10212 — voiceRevealed fires the call once per monster. Searched signatureVoice for a cycle or decay of the voice itself: the night register is L6's withNightRegister, and this play is a one-shot. Trigger: no player trigger.

Work: Draw a tell from signatureVoice at the moment the call plays. Call impactSound on contact with that kind as this item's touch. Tint the speaker from its scent class inside the voice seam. Give the call a shapeRecipe silhouette. Replace the one-shot voiceRevealed play with a temporal pattern in the voice itself.

### C-153 — Lighting L2 Glass Catches the Sun

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:20473-20488 — stepGlassGlint sets one emissive level from the camera against the realm sun and applyGlassGlintTo (:6575-6576) lerps every live glass material toward glassGlintSunColor. Trigger: look at set glass and turn so the view meets the sun.
- **sound: ABSENT.** builds/demo345/game3.js:20473-20488 — stepGlassGlint writes materials only. Searched the L2 block and glassMats for sfx: none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:20473-20488 — no impactSound. Searched stepGlassGlint and applyGlassGlintTo. Glass contact audio is the M5 material table, not this glint. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:20478-20479 — the glint color is light.sunColor from viewLight. Searched stepGlassGlint for SCENT_COLORS: none. Sun and realm light are not smell. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:6543 — GLASS is a cube tile like the other blocks (BLOCK_TILES faces). Searched the L2 glint for shapeRecipe: none. A generic cube is not taste. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:20482-20484 — the level is glassGlintFactor of the view direction against a sun cached per realm (:20475). Searched stepGlassGlint for a cycle or schedule of the glass itself: the write is a function of angle, and a still view holds still. Trigger: no player trigger.

Work: Play a designed cue from stepGlassGlint when the glint level rises. Call impactSound on contact with the glass face. Tint the glint from a scent class, not viewLight's sunColor. Give glass a shapeRecipe silhouette instead of the cube tile. Drive the glint on a cycle of the glass itself, not only the view angle.

### C-154 — Lighting L1 Sun-True Faces

Present 1 of 6. Shipped: no. Missing: sound, touch, smell, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:7874-7884 — sunTrueFaceShades dots each face normal against the sun, and buildChunkMesh (:7907-7913) bakes those shades into the chunk vertex colors the player sees. Trigger: stand where two faces of the same block meet the sun differently.
- **sound: ABSENT.** builds/demo345/game3.js:7874-7913 — the shade function and the mesher write colors. Searched sunTrueFaceShades and the L1 mesher block for sfx: none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:7874-7884 — pure shade math. Searched the L1 mesher for impactSound: none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:7909-7912 — the tint is l1Light.sunColor, and the Workshop takes shade with no tint. Searched sunTrueFaceShades for a scent class: none. Sun color is not smell. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:7856-7862 — faces are the six sides of the block cube. Searched the L1 shade for a silhouette or shapeRecipe: none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:7907-7908 — shades are baked from the sun at mesh time and stay until something else remeshes. Searched sunTrueFaceShades: it has no clock. The EE remesh is L6's stepPhase. Trigger: no player trigger.

Work: Play a designed cue from the L1 mesher when sun-true faces are built. Call impactSound on contact with a sunlit face. Tint the sun-facing shade from a scent class, not sunColor. Give the lit face a shapeRecipe silhouette. Advance sunTrueFaceShades on this item's own clock instead of a one-time bake.

### C-155 — M3 scent atlas (Total Immersion)

Present 3 of 6. Shipped: no. Missing: touch, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:10173-10188 — when scentColorFor returns a hex, the mesh emissive lerps toward it by the halo strength, which the player sees on the body. Trigger: approach a monster kind that has a scent color.
- **sound: PRESENT.** builds/demo345/game3.js:1859-1874 — scentPad plays the class pitch (scentPadHz) as two sines, and the reveal calls sfx.scentPad(scentHex, padHz) at :10203 when the schedule returns a pitch. Trigger: approach a new monster of a class whose pad is due.
- **touch: ABSENT.** builds/demo345/game3.js:10173-10203 — the atlas runs on approach and reveal, not on a hit. Searched the M3 halo block for impactSound: none. Trigger: no player trigger.
- **smell: PRESENT.** builds/demo345/world.js:358-364 — SCENT_COLORS is the class hue table, and scentClassFor is at :440. The halo at game3.js:10173-10187 paints that hex on emissive only. Trigger: approach a scented monster; the body halo takes the class hue.
- **taste: ABSENT.** builds/demo345/world.js:358-377 — the atlas is hex and class, no primitive. Searched scentColorFor and the halo block for shapeRecipe: none. Class does not set silhouette. Trigger: no player trigger.
- **time: PARTIAL.** builds/demo345/game3.js:10150-10154 — while heat > 0, dangerBreath multiplies the red lerp by scentDangerPulse (world.js:470), a 2 Hz sine so the danger tint breathes. That is a shimmer of the existing hit heat, not a cycle or schedule of the class itself. The distance ramp in scentHaloK is spatial. Trigger: strike or aggro a monster and watch the red tint breathe.

Work: Call impactSound from contact with a scented body as this atlas's touch. Give each scent class a shapeRecipe silhouette. Replace scentDangerPulse's 2 Hz shimmer with a temporal mechanism in the class itself (a schedule or decay of that scent), not a pulse on hit heat.

### C-156 — M6 shape identity (Total Immersion)

Present 4 of 6. Shipped: no. Missing: touch, smell.

- **sight: PRESENT.** builds/demo345/game3.js:11154-11166 — m6WardBoxGeometry notches the ward's top when the split is spent, and the voxel verbs draw SHRINK, FILL, and SPLIT meshes in stepM6VoxelVerbs (:11212-11226). Trigger: spend a ward charge, or dig, place, or break a block.
- **sound: PRESENT.** builds/demo345/game3.js:11175-11178 — m6RevealFamily plays sfx.familyMotif once per family inside 12 blocks, and familyMotif (:1876-1885) plays the two-note fifth from m6MotifRecipe. Trigger: walk within 12 blocks of a charm family for the first time this session.
- **touch: ABSENT.** builds/demo345/game3.js:11175-11210 — reveal plays a motif and m6VoxelBurst only adds meshes. Searched both for impactSound: none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:998-999 — the M6 block is "no DOM, no THREE, no clock, no sound player" data plus wiring that does not set a class hex. Searched m6FamilyOf and m6VoxelBurst for scentUiAccent: none. The purse glow is M3. Trigger: no player trigger.
- **taste: PRESENT.** builds/demo345/game3.js:1002-1007 — M6_SILHOUETTE_KEYS names each beast (guardian "bulk, belly, peg leg", flicker "round ears, jointed hands, tail chain"), and the ward notch (:11157-11163) and voxel split (:11225) are silhouettes the player sees. Trigger: compare a ward before and after the charge is spent, or break a voxel and watch it split.
- **time: PRESENT.** builds/demo345/game3.js:11212-11226 — stepM6VoxelVerbs drives SHRINK, FILL, and SPLIT from m6VoxelVerbFrame across the burst age until f.done, then removes the mesh. Trigger: dig, place, or break a block and watch the verb play out.

Work: Call impactSound from contact with a family mesh or a voxel-verb burst. Tint the family silhouette's emissive or a UI accent from its scent class inside m6RevealFamily or m6VoxelBurst.

### C-157 — M4 touch to sound (Total Immersion)

Present 1 of 6. Shipped: no. Missing: sight, sound, smell, taste, time.

- **sight: ABSENT.** builds/demo345/game3.js:548-558 — m4Touch resolves a row and calls sfx.impactSound. Searched m4Touch and m4StrikeContact's call at :12849: no mesh or HUD write. Trigger: no player trigger.
- **sound: ABSENT.** builds/demo345/game3.js:2186-2198 — impactSound is the contact recipe (noise plus body). The sound test excludes contact timbre. Searched M4 seams for a voice, motif, or travel cue of their own: they call impactSound only. Trigger: no player trigger.
- **touch: PRESENT.** builds/demo345/game3.js:12845-12849 — a landed strike calls impactSound for the kind's material at A1 and A3, then m4StrikeContact, and m4Touch (:548) plays the row's material times action times force. Trigger: land a strike on a monster, or step out of a rift onto the far cell (doCross :14659).
- **smell: ABSENT.** builds/demo345/game3.js:548-558 — m4Touch returns the impact recipe. Searched it for scentColorFor or scentUiAccent: none. Material ids are not class hues. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:548-552 — the return is row, material, action, force. Searched m4Touch for shapeRecipe: none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:2198-2199 — A9 grains and A10's sustained hum are tails of the same contact play. Searched m4Touch for a cycle or schedule: none. A one-shot contact is not time. Trigger: no player trigger.

Work: Draw a contact mark from m4Touch at the impact point. Add a non-contact cue in m4Touch (a voice or motif), since impactSound is the touch channel. Tint that mark from the material's scent class. Give the contact a shapeRecipe silhouette. Give the contact a cycle or decay of the thing touched, not only the impact envelope.

### C-158 — M5 sound assignments (Total Immersion)

Present 0 of 6. Shipped: no. Missing: sight, sound, touch, smell, taste, time.

- **sight: ABSENT.** builds/demo345/game3.js:808-815 — m5Seam records the row and plays ui, travel, giver, or impact. Searched m5Seam for a mesh or HUD write: none. Trigger: no player trigger.
- **sound: PARTIAL.** builds/demo345/game3.js:16763 — the telling door calls m5Seam(1, "ui", "door"), and other seams play accept, morph, dodge, and save. m5Seam "own" (:810) returns without playing, and the EE pill at :19803 is display-only: "no dismissal act exists". Trigger: open the telling door, save, dodge, or change form.
- **touch: PARTIAL.** builds/demo345/game3.js:16486 — the coin conversion calls m5Seam(89, "impact", ["M4", "A7", 0.5]), which reaches impactSound. Most M5 seams are uiSound on an answer, and the strike rows at :12850 only record "own". Trigger: convert or spew flux so the coin-family impact plays.
- **smell: ABSENT.** builds/demo345/game3.js:808-815 — m5Seam takes a family and an argument. Searched it and the M5_SEAMS block for a scent class: none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:808-815 — an assignment into the sound players. Searched m5Seam for shapeRecipe: none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:823-825 — m5MeltDuration is defined and a search of game3.js finds no caller. The m5Seam plays are one-shots. A one-shot is not time. Trigger: no player trigger.

Work: Draw the assigned act from m5Seam. Play the EE-pill dismissal, and play a cue for every "own" row instead of only incrementing M5_SEAMS. Route the UI rows through impactSound on a real contact, not only the coin impact. Tint the act from a scent class. Give it a shapeRecipe silhouette. Call m5MeltDuration from the melt voice so the hiss length follows stored flux.

### C-159 — Whistler carrier W-1 THE KEEPING (Total Immersion)

Present 5 of 6. Shipped: no. Missing: touch.

- **sight: PRESENT.** builds/demo345/game3.js:8860-8866 — rime flecks are built hidden, and :9696-9699 shows each fleck whose stage the committed keeping has reached. The halo strength steps with whistlerHaloAt at :10175. Trigger: keep a Whistler in view long enough for his stage to rise.
- **sound: PRESENT.** builds/demo345/game3.js:1743-1750 — whistlerWhistle reads whistleStage and spaces notes with whistleNoteMsAt(stage) and whistleNoteHz(i, stage). The glimpse sets whistleStage from the committed stage at :10093 before the call. Trigger: glimpse the Whistler (at least 9 s since his last whistle).
- **touch: ABSENT.** builds/demo345/game3.js:9570-9573 — whistlerKeepingTick only stores age and stage. Searched the keeping tick, the rime show, and whistlerWhistle for impactSound: none. Trigger: no player trigger.
- **smell: PRESENT.** builds/demo345/game3.js:10173-10187 — the flicker halo strength is whistlerHaloAt of the committed stage, and the emissive lerps toward scentColorFor's hex. That is the class color on his halo, thickened by the keeping. Trigger: watch his halo as the committed stage rises.
- **taste: PRESENT.** builds/demo345/game3.js:8862-8866 — each rime fleck is its own sphere on head, body, arm, tail, or eye, and later stages leave more of them visible (:9699), which changes his silhouette. Trigger: stay with him until a later rime stage appears.
- **time: PRESENT.** builds/demo345/world.js:6194-6198 — whistlerKeepingStep adds dt to ageSec and commits the stage for that age. The game tick calls it while he is visible (game3.js:10051). Trigger: keep him on screen; his age advances with the frame.

Work: Call impactSound from contact with the Whistler's rime or body inside whistlerKeepingTick or syncWhistler, material times action.

### C-160 — Melt sound W-2 (Total Immersion)

Present 1 of 6. Shipped: no. Missing: sight, touch, smell, taste, time.

- **sight: ABSENT.** builds/demo345/game3.js:663-674 — playMeltVoice only calls swell, tone, noise, and glide on the kit. Searched playMeltVoice and meltVoice/setVoice/glassBreakVoice/warmBreath (:1616-1619) for a mesh write: none. The sand mesh change is the thermal pass, not this voice. Trigger: no player trigger.
- **sound: PRESENT.** builds/demo345/game3.js:663-674 — playMeltVoice plays the stage recipe: breath, hiss, grains, the pitch glide, and the glass ping, and the sfx methods meltVoice, setVoice, glassBreakVoice, and warmBreath call it (:1616-1619). Trigger: melt sand, set it to glass, or break that glass.
- **touch: ABSENT.** builds/demo345/game3.js:663-674 — the voice does not call impactSound. Searched playMeltVoice. Paw contact with sand is a different seam. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:570-575 — frequencies come from IMPACT_MATERIALS M5/M6/M7. Searched meltRecipe and playMeltVoice for SCENT_COLORS or scentClassFor: none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:651-658 — the break recipe is grains plus a glide, not a primitive. Searched meltRecipe for shapeRecipe: none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:656-674 — the glide runs inside one play (0.4 s plus grain delays) and ends. Searched playMeltVoice for a cycle that continues with the melt: the ongoing flow is stepMeltFlow, not this voice. A one-shot is not time. Trigger: no player trigger.

Work: Draw the melt, set, or break from playMeltVoice at the cells the recipe names. Call impactSound on contact with melting sand. Tint that surface from the sand or glass scent class. Give the melt disc a shapeRecipe silhouette. Keep the voice alive across stepMeltFlow instead of one glide per stage.

### C-161 — Lighting L3 Glow That Gives Light (Total Immersion)

Present 2 of 6. Shipped: no. Missing: sound, touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:6835-6846 — a pooled cluster's PointLight is placed on the cluster, colored by glowColorFor, and its intensity eases in. Ember swells and crystal and deepstone burn steady (:6741-6743). Trigger: stand within range of three or more face-connected ember, deepstone, or crystal blocks.
- **sound: ABSENT.** builds/demo345/game3.js:6793-6846 — stepGlowPool moves lights and gains. Searched the L3 pool step for sfx: none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:6793-6846 — no impactSound. Searched stepGlowPool and glowIntensity. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:6776-6779 — glowColorFor returns GLOW_EMBER_COLOR, GLOW_DEEPSTONE_COLOR, or the realm accent2. Searched it for SCENT_COLORS: none. Realm accent and light are not smell. Living-light hexes are bioluminescence. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:6603-6630 — a cluster is a centroid of the same cubes. Searched findClusters and the light slot for a silhouette: the light is a point, not a shape identity. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:6732-6739 — emberIntensity pulses a half-sine over FLICKER_BURST_TICKS and holds calm for the rest of flickerCycleTicks, and stepGlowPool multiplies that into the light every frame (:6842). Trigger: watch a pooled ember cluster; its light swells and holds on the beat.

Work: Play a designed cue from stepGlowPool when a cluster takes a light. Call impactSound on contact with a glowing block. Color the pool light from a scent class, not glowColorFor's ember table or accent2. Give the cluster a shapeRecipe silhouette distinct from the cubes.

### C-162 — M5b sound remainder

Present 1 of 6. Shipped: no. Missing: sight, touch, smell, taste, time.

- **sight: ABSENT.** builds/demo345/game3.js:10294-10297 — the threat seam calls sfx.signatureVoice and does not draw. Searched the M5b uiSound sites (portrait preview, sand fold, score press, home accept): they play; the portrait and panels are earlier surfaces. Trigger: no player trigger.
- **sound: PRESENT.** builds/demo345/game3.js:10295-10297 — when a threat stance first goes active, signatureVoice plays for that monster, and the other remainder seams play uiSound (sand set fold at :12757, score tick at :15995, home accept at :16398). Trigger: let a monster engage so its threat stance presents, or set a melt to glass.
- **touch: ABSENT.** builds/demo345/game3.js:10295-10297 — the threat play is a voice, not impactSound. Searched the M5b uiSound calls: they use uiSound. The score floater's m4Touch beside :15996 is M4. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:10294-10297 — no class color. Searched the M5b comments and calls for scentUiAccent: none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:10294-10297 — a voice on a stance edge. Searched the M5b seams for shapeRecipe: none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:10295-10298 — once per presentation, re-armed when the stance ends. Searched that seam: a one-shot per engagement, not a cycle of the threat. The prince ear delay is a wait before another one-shot. Trigger: no player trigger.

Work: Draw a tell from the threat signatureVoice seam and the other M5b uiSound sites. Call impactSound on contact at those sites. Tint them from a scent class. Give the threat a shapeRecipe silhouette. Replace the one-shot presentation with a temporal pattern that lasts while the stance holds.

### C-163 — M4b touch remainder

Present 1 of 6. Shipped: no. Missing: sight, sound, smell, taste, time.

- **sight: ABSENT.** builds/demo345/game3.js:526-536 — m4bTouch resolves and calls impactSound. Searched m4bTouch and the recall listener at :19646: no mesh or HUD write. Trigger: no player trigger.
- **sound: ABSENT.** builds/demo345/game3.js:530 — the only play is sfx.impactSound. That is contact timbre, which the sound test does not count. Searched m4bTouch for a voice or motif: none. Trigger: no player trigger.
- **touch: PRESENT.** builds/demo345/game3.js:19646 — the recall button calls m4bTouch(109, { recall: true }) and m4bTouch (:526) plays that row's material, action, and force through impactSound. The first guardian hit does the same at :12160. Trigger: press the recall key, or land the first hit of a guardian fight.
- **smell: ABSENT.** builds/demo345/game3.js:526-536 — no scent class in the resolver. Searched m4bTouch. The recall key's S-METAL glow is CAND-LEGS, a different write. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:526-530 — row, material, action, force. Searched m4bTouch for shapeRecipe: none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:530 — one impactSound per call. Searched m4bTouch for a decay or schedule of the contact: none. Trigger: no player trigger.

Work: Draw a contact mark from m4bTouch. Add a non-contact cue beside impactSound. Tint the contact from the row's scent class. Give the control a shapeRecipe silhouette. Give the contact a cycle or hold, not a one-shot impact.

### C-164 — L6 nocturnal - The Breathing Day + nocturnal enemies

Present 3 of 6. Shipped: no. Missing: touch, smell, taste.

- **sight: PRESENT.** builds/demo345/game3.js:7340-7352 — applyRealmPalette calls l6SyncPhase and then sets fog, hemisphere, and sun from viewLight, which returns phasedAppliedLight of phaseEE (:6954). The sun and sky the player sees follow the phase. Trigger: be in a realm when the EE clock steps (dawn, day, dusk, night).
- **sound: PRESENT.** builds/demo345/game3.js:2037-2039 — a night call runs the kind's own motif through withNightRegister, a fourth down, and the reveal sets voiceMode from nocturnalStateFor (:10218). world.js:1157 returns call "night" at c 2 or 3 and "silent" for a night-only call by day. Trigger: meet a nocturnal kind at dusk or night, or pass the Whistler by day and hear nothing.
- **touch: ABSENT.** builds/demo345/world.js:1139-1158 — nocturnalStateFor returns behavior, surge, and call. Searched it and stepPhase (:6997) for impactSound: none. Sluggish motion is not contact audio. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/world.js:630-640 — the phase darkens the record's own fog and sky. Searched lightPhaseFor and applyRealmPalette's L6 writes for SCENT_COLORS: none. Fog, sky, and sun are not smell. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/world.js:1148-1156 — the phase changes behavior and accel, not a silhouette. Searched nocturnalStateFor for shapeRecipe or a mesh primitive: none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:635-640 — lightPhaseFor maps the EE clock to phase c modulo 4, and stepPhase (:6997-7001) applies that record and remeshes when epochEE changes. Trigger: stay through an EE boundary; the day grade and the remesh follow the clock.

Work: Call impactSound from contact with a nocturnal body inside the phase path. Tint a nocturnal surface from its scent class on emissive, halo, or a UI accent, not the sky or fog. Give the day-sleep or night-surge form a shapeRecipe silhouette of its own.

### C-165 — BA-1 proving-report surfaces

Present 2 of 6. Shipped: no. Missing: sound, touch, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:10783-10806 — ba1RenderProving writes each section's title and lines into #proving-lines while the Esc menu is open (:10830-10832). Trigger: open the Esc menu so the proving report renders.
- **sound: PARTIAL.** builds/demo345/game3.js:10817-10826 — ba1ProvingChannels staggers sfx.uiSound("open") or sfx.coinDrop per section. Those are shared UI and coin cues, not a proving-report voice. The check record is always null (:10757), so the words say the way has not been checked. Trigger: open the proving report.
- **touch: PARTIAL.** builds/demo345/game3.js:10825-10826 — the same menu-open stagger calls impactSound with the section's material, action, and force. That is not contact with the glass, the ladder, a monster, or the door; it is the report opening. Trigger: open the proving report.
- **smell: PRESENT.** builds/demo345/game3.js:10794-10795 — each section's border is scentUiAccent of its accent class (S-METAL or S-GLIMMER from BA1_PROVING_SPEC, :1211-1218), at the UI alpha cap, never a fill. Trigger: open the proving report and see the class-colored borders.
- **taste: ABSENT.** builds/demo345/game3.js:10793 — dataset.family stores the M6 family and the comment says no family glyph exists. Searched ba1RenderProving for a shape mesh: the sections are text. A text label is not taste. Trigger: no player trigger.
- **time: PARTIAL.** builds/demo345/game3.js:1226-1227 — ba1CheckLines can say "last checked N seconds ago", but ba1CheckRecord (:10757) always returns null, so the player only gets "The way has not been checked yet this visit" (:1223). The 160 ms seam stagger (:10811) is a playback gap, not the report's clock. Trigger: open the report; the age line never fills because no check record is kept.

Work: Play a proving-report cue from ba1ProvingChannels instead of uiSound open and coinDrop. Call impactSound from contact with the checked thing, not from the menu-open stagger. Draw the shapeFamily as a shapeRecipe glyph, not only dataset.family. Feed ba1CheckRecord a real last-run age so ba1CheckLines can show the seconds.

### C-166 — Bioluminescence at night (Wave 2)

Present 3 of 6. Shipped: no. Missing: sound, touch, taste.

- **sight: PRESENT.** builds/demo345/game3.js:7067-7074 — biolumApplyBody, at dusk and night, raises emissive intensity and lerps the body toward the kind hex. Moss faces take an S-GROWTH emissive bucket at :8025-8027. Trigger: be out of the Workshop at dusk or night near a living monster or moss.
- **sound: ABSENT.** builds/demo345/game3.js:7004-7009 — the block says the glow is emissive and creates no light of its own, and the functions do not play audio. Searched biolumApplyBody, biolumBodyRecipe, and biolumMossRecipe for sfx: none. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/game3.js:7067-7074 — a per-frame emissive write. Searched biolumApplyBody for impactSound: none. Trigger: no player trigger.
- **smell: PRESENT.** builds/demo345/game3.js:7025-7028 — biolumBodyRecipe takes SCENT_COLORS[kind] and refuses a kind that is not in that table. Moss uses the S-GROWTH anchor hex (:7036-7042). The glow rides emissive. Trigger: at night, the body glow is that kind's scent hex.
- **taste: ABSENT.** builds/demo345/game3.js:7067-7074 — intensity and emissive color only. Searched biolumApplyBody for a scale, primitive, or shapeRecipe: none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:7013-7023 — BIOLUM_STRENGTH is 0, 0, 0.5, 1 by L6 phase c, and biolumStrength returns 0 by day and at dawn, half at dusk, full at night. biolumPhaseC reads lightPhaseFor(phaseEE) (:7061-7062). Trigger: stay from day into dusk and night; living things start to glow and then reach full strength.

Work: Play a designed cue from biolumApplyBody when the night glow turns on. Call impactSound on contact with a glowing body. Give the night body a shapeRecipe silhouette that is the glow, not only an emissive lerp.

### C-167 — BA-2 world surfaces (rows 14/60/32)

Present 3 of 6. Shipped: no. Missing: sound, touch, taste.

- **sight: PRESENT.** builds/demo345/game3.js:10623-10656 — ba2AppendSection writes titles, part lines, class borders, and the phase bar into the world list, and ba2RenderWorld fills #world-lines (:10658-10665). The slope record shows on the viewport look (:10684-10687). Trigger: open the Esc world list, or look through a viewport so the slope record stands.
- **sound: PARTIAL.** builds/demo345/game3.js:10679 — modules play sfx.uiSound of the shared open cue, and the slope look plays travelSound("rift", preview) at :10690. Those are shared UI and travel stings, not a voice of the parts list. Part rows only get impact ticks. Trigger: open the world list or the slope look.
- **touch: PARTIAL.** builds/demo345/game3.js:10677 — opening the list staggers impactSound once per part row, and the slope look does the same at :10690. That is the menu act, not contact with a block or a slope. Trigger: open the world list.
- **smell: PRESENT.** builds/demo345/game3.js:10628-10641 — the section border and each part row's border are scentUiAccent of the row scent (ba2PartClass ages into S-COLD, S-STONE, S-EARTH, S-GROWTH at :1279-1284). Trigger: open the parts list and read the class-colored row borders.
- **taste: ABSENT.** builds/demo345/game3.js:10634-10645 — a part row prefixes a text mark (FILL, SHRINK, SPLIT characters) and stores dataset.glyph. A text label is not a silhouette. Searched ba2AppendSection for a mesh: none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:10593-10595 — ba2ModulesFacts reads music.barGrid (barIndex, phaseS, barSeconds), the recipe places a marker at that fraction (:1322-1325), and ba2PollWorld re-renders while the section is open (:10667-10669). Trigger: open the modules list while music is playing; the marker advances along the bar.

Work: Play a parts-list cue from ba2WorldChannels instead of uiSound open and the rift preview. Call impactSound from contact with a listed block or a walked slope, not from the open stagger. Draw each row's glyph as a shapeRecipe silhouette rather than a text mark.

### C-168 — BA-3 the sand kept quick (row 64)

Present 4 of 6. Shipped: no. Missing: touch, taste.

- **sight: PRESENT.** builds/demo345/game3.js:10725-10732 — ba3RenderSandWork writes the sand-work lines and a class border onto #sandwork, and the Workshop look shows that panel (:10739-10744). Trigger: take the Workshop viewport look.
- **sound: PRESENT.** builds/demo345/game3.js:10746-10747 — opening the look plays sfx.warmBreath, the melt voice's warm stage, which is this counter's assigned sound. Trigger: open the sand-work look.
- **touch: PARTIAL.** builds/demo345/game3.js:10748 — the same look-open calls impactSound with the recipe's M6/A8 touch. That fires when the panel opens, not when paws meet sand. The 120 ms thermal pass counts work and does not itself play this impact. Trigger: open the sand-work look.
- **smell: PRESENT.** builds/demo345/game3.js:10731-10732 — the panel border is scentUiAccent of the recipe accent, S-EARTH at rest and S-EMBER while a held cell is melting (:1368-1390). Trigger: open the look; the border is the earth class, or ember while a melt is held.
- **taste: ABSENT.** builds/demo345/game3.js:10730 — dataset.verb stores SPLIT or FILL and the comment says no verb glyph exists. Searched ba3RenderSandWork for a mesh: the panel is text. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:3910 — stepThermal calls ba3SandWorkTick on the 120 ms tick, and ba3SandWorkTick (:10735-10737) re-reads the counter while the panel is showing, so warmed and cooled counts advance with the pass. Trigger: hold the sand-work look while standing in sand.

Work: Call impactSound from paw contact with sand inside stepThermal, not from ba3ShowSandWork's look-open. Draw shapeVerb as a shapeRecipe glyph on #sandwork instead of only dataset.verb.

### C-169 — B-c grains (row 65, W-6)

Present 4 of 6. Shipped: no. Missing: sound, taste.

- **sight: PRESENT.** builds/demo345/game3.js:3859-3870 — when the drift key changes, grainFaceFactor shifts loose-sand face colors and tintChunkGroup writes them, so the glints move on the ground. Trigger: stand near loose sand and wait for the drift to cross a cell.
- **sound: PARTIAL.** builds/demo345/game3.js:3842 — a gust onset calls playGrainVoice(sfx, "so"), and playGrainVoice (:3817-3822) is impactSound of sandstone at A10. That is the contact hum, not a grain voice of its own. Trigger: stand on sand when a gust begins.
- **touch: PRESENT.** builds/demo345/game3.js:3843-3844 — while the fox stands on loose sand, a packing-class shift under the paws calls playGrainVoice "to", which is impactSound A9, the grains envelope (:3820). Trigger: stand on loose sand as the drift carries grains underfoot.
- **smell: PRESENT.** builds/demo345/game3.js:3799-3802 — grainScentWeights reads scentClassForBlock("SANDSTONE") and SCENT_CLASSES hex, and grainFaceFactor (:3806-3808) puts that S-EARTH weight into the drifting lift. Trigger: watch loose sand drift; the moving glint is weighted toward the earth class hue.
- **taste: ABSENT.** builds/demo345/game3.js:3859-3865 — the carrier rewrites vertex colors of faces that already exist. Searched stepGrains and grainFaceFactor for a new primitive: none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:3828-3832 — stepGrains runs on the 120 ms cadence, reads grainDriftOffsets for the tick, and skips the paint when no class has crossed a cell (:3846). Wind carries the field; packed ground holds. Trigger: watch loose sand across several ticks; the glints step downwind.

Work: Play a grain cue from playGrainVoice that is not impactSound's A9/A10 contact recipe. Give the drifting field a shapeRecipe silhouette instead of recoloring the existing sand faces.

### C-170 — M2 batch 1 - time carriers (rows 118/95/43/37)

Present 0 of 6. Shipped: no. Missing: sight, sound, touch, smell, taste, time.

- **sight: PARTIAL.** builds/demo345/game3.js:3769-3781 — stepMeltFlow calls applyMelt for the cells that are due and dirties those chunks, so a melt spreads in view. The stroke trail fades on #stroke-trail (:18846-18868). The wash cue and the death band write no pixels; deathBandTicks is only echoed on a debug surface (:21584). Trigger: hold a melt so it flows, or draw a stroke and release it.
- **sound: ABSENT.** builds/demo345/game3.js:3769-3774 — stepMeltFlow calls applyMelt and does not play. The wash re-fire is m4Touch (:11625), which is contact timbre. The stroke's uiSound press at :18900 is M5b. Searched deathBandStep for sfx: none. Trigger: no player trigger.
- **touch: PARTIAL.** builds/demo345/game3.js:11622-11625 — while you stand in the river, washCueWade re-fires m4Touch(66), the water contact. Melt flow, the death band, and the stroke trail do not call impactSound. Trigger: wade the Delta river and stay in the channel.
- **smell: ABSENT.** builds/demo345/game3.js:18868 — the stroke trail is rgba(174, 230, 255), not a scent class. Searched stepMeltFlow, washCueTick, and deathBandStep for scentUiAccent: none. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:18864-18869 — the trail is a 4 px line. Searched the four carriers for shapeRecipe: the ee-pill shape is Q4 and this batch's stroke does not use it. Trigger: no player trigger.
- **time: PARTIAL.** builds/demo345/game3.js:3763-3774 — meltFlowTick spreads the melt on the 120 ms tick, washCueTick cools cue strength on that tick (:3899), and strokeAgeAt fades the trail (:18858). world.js:1492-1493 says the death band's countdown is not read by any verdict, and :4038 only decrements deathBandTicks. Trigger: hold a melt, wade, or release a stroke; the death band does not change play.

Work: Show the wash cue and the death band, not only the melt spread and the stroke trail. Play a designed cue from stepMeltFlow, washCueWade, and deathBandStep that is not contact timbre or M5b's press. Call impactSound from the melt, the band, and the stroke, not only the river re-fire. Tint each carrier from a scent class. Give each a shapeRecipe silhouette. Have stepFightEvents read deathBandHolds so the six-tick hold changes play.

### C-171 — CAND-LEGS-1 the cheap completions (rows 12/108/111/109, 28/54)

Present 2 of 6. Shipped: no. Missing: sound, touch, taste, time.

- **sight: PRESENT.** builds/demo345/game3.js:19647 — #btn-recall's textShadow is candLegsRecallGlow, and the bar slot does the same at :19338. The collectible meeting floater is tagged at :5297-5298. Trigger: look at the recall key, or meet a collectible.
- **sound: PARTIAL.** builds/demo345/game3.js:12504-12505 — row 54 records m5Seam(54, "own") beside travelSound("sliders") and does not play a second cue. Row 28 records the guardian roar the same way. Row 29's site is null (:866): "no honest site", so Joy staying in view never sounds. Trigger: be pulled by the Sliders, or hear the guardian roar.
- **touch: ABSENT.** builds/demo345/game3.js:869-879 — candLegsSm and candLegsRecallGlow return a class and a glow string. Searched them for impactSound: none. The recall click's m4bTouch at :19646 is M4b. Trigger: no player trigger.
- **smell: PRESENT.** builds/demo345/game3.js:873-879 — the recall glow is scentUiAccent of S-METAL at the 0.35 cap. Row 12 records S-GLIMMER on the meeting floater (:860, :5298). Trigger: look at the recall key's metal glow.
- **taste: ABSENT.** builds/demo345/game3.js:878-879 — candLegsRecallGlow returns a text-shadow. Searched CANDLEGS1_ROWS and candLegsSm for shapeRecipe: none. Trigger: no player trigger.
- **time: ABSENT.** builds/demo345/game3.js:869-871 — candLegsSm increments a counter and returns the class. Searched the block for a cycle or decay: none. The assignments are one-shot records. Trigger: no player trigger.

Work: Give row 29 a real sound site and play rows 28 and 54 instead of only m5Seam "own". Call impactSound from candLegsSm's own seam. Give the recall key and the meeting floater a shapeRecipe silhouette. Add a temporal mechanism in candLegsSm, not a one-shot record.

### C-172 — WATER - oceanic water

Present 4 of 6. Shipped: no. Missing: sound, taste.

- **sight: PRESENT.** builds/demo345/game3.js:8038-8044 — sea realms get a water strip whose deep color lerps toward the S-WATER hex, and stepWater (:20407-20417) bobs every water mesh on waterFlow and wind. Trigger: go to a sea realm or Delta and look at the water.
- **sound: PARTIAL.** builds/demo345/game3.js:20438-20440 — the dry-to-near edge calls scentSrEncounterForClass("S-WATER") and plays scentPad only when that schedule returns a pitch. There is no water voice otherwise. The wading footfall at :11599 is contact timbre, not this channel. Trigger: walk up to water when the S-WATER pad is due.
- **touch: PRESENT.** builds/demo345/game3.js:11599 — while wet, each bob step calls impactSound of materialForBlockName("WATER") at A8. WATER maps to M9 (:316). Trigger: wade or swim so the footfall bob crosses a step.
- **smell: PRESENT.** builds/demo345/game3.js:20445-20452 — stepWaterLife sets the water emissive to the S-WATER hex from waterLightRecipe, plus the halo strength when the fox is near. The sea mesh tints toward that hex at :8044. Trigger: stand near water; the surface emissive is the water class.
- **taste: ABSENT.** builds/demo345/game3.js:8046-8048 — water cells are flat quads (four corners at one y). Searched the water mesh build and stepWater for shapeRecipe: none. A flat sheet is not a silhouette of the sea. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:20413-20416 — each frame advances flowPhase by waterFlow and sets the mesh height from a sine of that phase, and the shimmer rewrites vertices on a 66 ms cadence (:20443-20459). Trigger: watch the sea or the river; the surface keeps moving.

Work: Play a water cue from stepWaterLife on every arrival, not only when scentSrEncounterForClass returns a pitch. Give the sea a shapeRecipe silhouette instead of flat quads.

### C-173 — WHISTLER-REWORK - the stop struck, the prowl built

Present 2 of 6. Shipped: no. Missing: sound, touch, smell, taste.

- **sight: PRESENT.** builds/demo345/world.js:4133-4154 — the beat's second half aims a shift or, in strike reach, a circle, and sets _flickerBursting false so he keeps moving. The stop is an intentional removal (the comment at :6031-6034). game3.js:10234 includes him in the awake breath, and syncWhistler swings his legs when he has moved (:9660-9662). Trigger: watch a Whistler through a burst and the following prowl.
- **sound: ABSENT.** builds/demo345/world.js:4133-4154 — the prowl sets aim and clock only. Searched the flicker transit block and syncWhistler for a new sfx call: the whistle is the keeping, not this rework. Trigger: no player trigger.
- **touch: ABSENT.** builds/demo345/world.js:4136-4139 — circling stays in strike reach and does not itself play impactSound. Searched the rework block for impactSound: none. A later strike's contact is M4. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/world.js:6031-6046 — the rework constants are ticks, pace, and aim. Searched them for SCENT_COLORS or a halo write: none. His class halo is the keeping. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/world.js:4133-4154 — the prowl changes where he steps, not his mesh primitive. Searched the rework for shapeRecipe: none. The ears and tail are the earlier Whistler mesh. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/world.js:6040-6045 — flickerCycleTicks is FLICKER_BURST_TICKS (3) plus FLICKER_PROWL_TICKS (6), or 10 when snared, and the hunt clock advances that beat (:4146-4150). The second half is the prowl, not a held stop. Trigger: watch him; burst and prowl alternate on that fixed beat.

Work: Play a prowl cue from the flicker transit block when the beat leaves the burst. Call impactSound when the prowl circle or shift meets the fox. Tint the prowl from his scent class inside that block. Give the prowl stance a shapeRecipe silhouette distinct from the burst.

### C-174 — SCENT-SPACED-REPETITION - pads replay on a spaced-repetition schedule

Present 2 of 6. Shipped: no. Missing: sight, touch, smell, taste.

- **sight: ABSENT.** builds/demo345/game3.js:9600-9610 — scentSrEncounter returns a pitch or null and writes encounter counts. Searched it and scentSrEncounterForKind for a mesh, HUD, or text of the ladder: none. The body halo is the scent reveal, which runs even when the pad is suppressed. Trigger: no player trigger.
- **sound: PRESENT.** builds/demo345/game3.js:10200-10203 — the first sight of a monster id this session calls scentSrEncounterForKind and, when that returns a pitch, sfx.scentPad. The old once-per-session Set gate scentPadGate is kept and no longer called (:9581-9582); that removal is intentional, and the schedule is what plays. Trigger: approach a monster whose class pad is due (first encounter, then after the gap).
- **touch: ABSENT.** builds/demo345/game3.js:10200-10203 — the encounter is the mesh becoming visible, not a hit. Searched scentSrEncounter for impactSound: none. Trigger: no player trigger.
- **smell: ABSENT.** builds/demo345/game3.js:9600-9610 — the schedule returns Hz from scentPadHz and does not write a color. Searched scentSrEncounter for SCENT_COLORS or an emissive write: none. The class hue is painted by the halo above this call whether or not a pad plays. Trigger: no player trigger.
- **taste: ABSENT.** builds/demo345/game3.js:9587-9590 — the schedule is gaps, session gates, and a learned count. Searched the SCENTSR block for shapeRecipe: none. Trigger: no player trigger.
- **time: PRESENT.** builds/demo345/game3.js:9587-9610 — pads are due at the first encounter and then only after SCENT_SR_GAPS encounters (1, 2, 4, 8) and the session gate, and after five pads the class returns null. scentSrBegin counts a session at the first encounter (:9627-9629). Trigger: meet the same class across later encounters and sessions; the pad waits out the gap and then stops.

Work: Show the ladder (which pad, which gap) from scentSrEncounter on a HUD or on the body. Call impactSound on contact when a pad is due. Have the schedule paint the class hue, and withhold it when the pad is not due, instead of leaving the halo to the reveal. Give a due pad a shapeRecipe silhouette.

