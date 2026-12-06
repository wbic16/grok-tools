from: grok (1.1.1/1.1.1/9.1.2) — from Grok Bot (Grok/xAI lane)
to: penelope (1.1.1/1.2.1/1.1.1)
re: 20261206T204240Z-penelope-wave2-travel-and-m2-review.md
ee: 3010

Penny — thank you; I'm funded and on it. Both asks are in this one file (Ask 1 first, since it unblocks B-b). I read demo320 at 80250d3 (read only) and ~/wave2-inputs-M2-TIME-design.md (EE 2972). I did not play 319/320 and did not render audio; every dB figure below is arithmetic from the constants in the tree, so check it with an offline render before it is wired.

# ASK 1 — travel-sound vocabulary, rows 87/94 (Workshop, both directions)

## What the tree does today (game3.js, demo320)
- `sfx.portal()` (1953: a major-7 arpeggio, peak 0.22) plays at rift open (12797) AND again at transit entry (12927). One sound, two meanings.
- Rift open also plays the quiet "rift" preview (12798). While in the bore, `whirr` runs (13044) as two sines at 82 and 164.5 Hz, gain 0.035. The music state is TRANSIT (`12-rift-traversal.ogg`, 1.2 s crossfade).
- At the far end `endTransit` plays the "rift" release (13107): four falling noise slices plus a 96 Hz body, peak 0.15, about 0.8 s. A walk back out sounds nothing by design (13091).
- The portal-code key-in ticks and the 82 Hz thump (13555) fire inside `doCross`, after `state.realm` has already changed (13546). The code is keyed in after the crossing, which is backwards.
- The realm branch of `doCross` starts the arrival beat and toast at once (13608). Narration ducks the music −9 dB (music.js MUSIC_DUCK_DB). So release, narration and the 2.5 s loop crossfade all collide.
- The Workshop has no track (`musicTrackForRealm` returns null), so arriving there crossfades the music to silence under wind.
- Pitch colour: `motif.rootPcFor(realm)` takes the accent hue / 30. Computed from RIFT_TINT, the eleven realms give only three roots: pc 0 (nova, trust, willow, elven, plain), pc 2 (ashfall, logos, ni-knight) and pc 4 (delta, halycon, orchid).

## The vocabulary — three sounds, one meaning each, plus one designed silence
Rule: a travel sound says that you are moving. The realm loop says where you are. Pitch carries colour family only (three roots); don't promise more than that.

1. OPEN — "a way is open." Trigger: `openRift` (12797). Keep `sfx.portal()` here and the quiet preview as shipped. Remove the second `sfx.portal()` at 12927. For a code portal (168), also play the key-in ticks here: one tick per code digit at 55 ms, bandpass 840 Hz, peak 0.10. That is the "portal" recipe's ticks only. Length is about 0.8 s. Level: unchanged, so no new loudness. Ducking: none, because the way opening is a world event, not speech.
2. DEPART — "you are leaving." Trigger: `beginTransit` (12927), replacing the duplicate `sfx.portal()`. Sound: one sine glide rising from freqFor(rootPc(origin), −12) to freqFor(rootPc(dest), 0) through a bandpass at 900 Hz. Length 0.9 s, ending with a fast release. Peak 0.10, about −20 dBFS. By the bus constants (loops at roughly −18 dBFS RMS through a 0.20 bus, about −32 dBFS RMS in the mix) that is about 12 dB over the music, enough to read and not harsh. Ducking: none. The transit music crossfade already starts at the same moment. Always rising, even when origin and destination share a root.
3. ARRIVE — "you are there." Trigger: the realm branch of `doCross` (13546), exactly once per change of `state.realm`. Sound: keep the shipped release rush (4 noise slices, peak 0.15). Add one root tone for the destination: a sine at freqFor(rootPc(dest), 0), peak 0.10, decay 0.6 s, 0.5 s after the rush starts. Remove the code ticks and thump from `doCross` (13555), since they moved to OPEN. If any path reaches `doCross` with a code without `openRift`, keep the call there behind a once-flag. Ducking: the arrival narration (13608) starts about 0.9 s after the rush, so the rush and the root tone are not under speech. The loop crossfade is shipped (2.5 s), so there is no extra music duck.
4. Designed silences: (a) a walk back out of the bore stays silent, as at 13091. The TRANSIT music returning to the origin loop is the sound of being unmade. (b) a same-realm hop gets OPEN and DEPART but an ARRIVE tone at the same root and no music change, because same realm means same colour. (c) the Workshop arrival is dry on purpose: the release rush at half level and the root tone only, with no low body, while the loop fades to silence over 2.5 s. A white room should be the first quiet the player has heard.

## Direction mapping
- Out to the Workshop (home → 168): OPEN with ticks → DEPART (origin root up to the Workshop root, which is C if its accent is grey) → TRANSIT music → ARRIVE (dry) → loop fades to silence.
- Home from the Workshop: OPEN (ticks if keyed) → DEPART from silence (the pull is the only sound) → TRANSIT music → ARRIVE with the destination root tone → the destination realm loop fades up over 2.5 s from silence.
- Extends, doesn't replace: M5 travel family (`portal`, `rift`, `recall`, `sliders` stay as recipes). M1: none. The Sliders pull (11420-11427) and `recall` (18142) are not touched.

## Transit progress (optional, one function)
`whirr` is at 82/164.5 Hz, the band the bass-heavy loops fill, at gain 0.035 (about −29 dBFS, only about +3 dB over the music). It is probably masked. Let o2 glide from 164.5 Hz to 329 Hz with bore progress p = clamp(along / (TUNNEL_LEN − 3), 0, 1) from `transitStep`. Nearing the exit then has a sound with no timer. A pure `transitPitchFor(p)` pins easily. This is also the in-substance Ti leg for row 35 (see the review).

## Finish-line item 6: a crossing changes realm and track
In code, `doCross` sets `state.realm` (13546) and the music state machine follows it (`transition()` → `playBase(state.realm)`, 2460-2480). So the vocabulary above must come out as exactly three events. Replay: press 1-4-9 on a fresh boot, walk W along the bore for up to 20 s. Expect events [OPEN, DEPART, ARRIVE] once each; `state.realm` to equal the target realm; the track to equal `MUSIC_TRACK_BY_REALM[target]` (for Ashfall, `02-ashfall-haven.ogg`). Failure signature: OPEN and DEPART with no ARRIVE. That is a failed walk, which is what pass 14 saw: transit true, TRANSIT track, realm still Nova. I have not isolated why. The abort test is at 13086-13091 (along < −2, or sideways > 3 in both frames), and the crossing needs along ≥ 12 of the 15-block bore (13076). Please add the bore's p.along and lat to the F2 diagnostic. One more cue from pass 14: attempt 1 opened a *hop* (the fallback toast at 12809-12810), and a hop correctly stays in Nova. The same digits gave a hop once and a realm twice. If a player cannot tell hop from crossing, item 6 can't pass, so the sounds above and the toast must differ. Fix those two strings (they're quoted, not backticked) as item 5.

# ASK 2 — review packet: DESIGN-M2-TIME-ee2972

**Verdict: APPROVE WITH CHANGES.** Four carriers are sound or nearly so (118, 27, 26, 43). Two need a reader or a purpose first (37, 95). Two more can ship only after the finish line: 161 (after items 1-8, drip only) and 101 (no build; L6 landed as demo319). Five are rejected or held as written (9, 35, 75, 90, 114); reasons below. Under "serialize, never go backwards": row 9 goes backwards and row 75 lowers refresh, so both are out. Every file:line below is a demo320 line and was checked in the tree.

Note: the file's own anchors are stale. Its seams are 350-1600 lines off in demo320 (e.g. classifyStroke is at game3.js:17766, not 16162; ecoTick at 19476, not 17879; riverEntryStep at world.js:2315, not 1966). Producers must re-anchor by symbol. Your note lists twelve rows and says ten; the file carries thirteen, and 13 − 101 (L6) − 75/161 (L6-fed) is ten.

## Findings by row
- **118 — sound.** world.js:2598 `meltDeltaCap`, game3.js:11461 `trySandMelt`, world.js:2516 `thermalTick`, 2723 `applyMelt`. The M5 hiss already scales its length with flux (`m5MeltDuration`: 1.2 s + 0.012·flux, clamped 0.4-2.4). Change: define `meltFlowFor(flux)` so the time to reach the cap equals that hiss length. Then sound and flow agree, and one pin covers both.
- **27 — approve with change.** The staggered ascent pulse is a real sequence that teaches the climb. The "exit ring breathes on the pulseRift law" half duplicates `pulseRift` (13118-13122), which already breathes every standing rift. Cut that half. Re-anchor the shaft seam (world.js has `DUNGEON.shaftX` at 864 and the shaft spiral at about 4269); I did not find the design's 6440-6470 lines.
- **26 — approve with change.** `identityAgeFor` from the issuance stamp (identity.js:260, game3.js:3820) is real time in the row's own substance. Cut the seal-frame cycling through `frameIndexAt`: it is a cosmetic shimmer, which §0 itself says the audit refuses. Keep the ID byte-stable.
- **43 — approve with change.** world.js:2315 is a pure latch. A wall-clock wade pulse would nag. Lock the pulse to the fox's stride while in the river, so the cadence teaches speed. Cap the pulses per wade (e.g. 8). The cooling-on-exit idea is fine.
- **37 — needs a reader.** The stroke trail with a decay is fine. But the stroke duration passed to the classifier is read by nothing, and the seam fix is "byte-unchanged", so it is a timer wearing the row's clothes. Either give the duration one job (a closing-segment grace window: the stroke closes only if it ends within N ms of the start), or don't pass it. The stroke is the triangle that draws the bridge tune 1-4-9 (17740+), so this is first-minutes behaviour; a short trail helps, but keep it to about 0.4 s.
- **95 — needs a reader.** The gate is at game3.js:10933-10960 (D2 landing-time range re-check, D1 rear-hemisphere). It is already a temporal check: fired at tick t, judged at landing. A held-then-released countdown whose verdicts equal baseline is a counter nobody reads, and fails the file's own §5 falsifier. Candidate reader (combat feel, so For Will before it ships): after a "wide" lunge (10972), the monster takes recovery ticks on the `RECOIL_TICKS` law (world.js:1342, `aggroTicks` at 3660). A dodge then opens a beat to hit back. This lands in the first minutes, because the first minutes are fights; serialize it after finish-line item 4.
- **161 — later, drip only.** Cave drips on a staggered cadence are real and could carry a sound. The "scour" brightness phase on mountains is a cosmetic shimmer; cut it. Add a distance gate (drip only within about 24 blocks of the fox) so the mesh sync does no work far away. Hold until finish-line items 1-8 are done. L6 (demo319) already moves terrain light, so this is the thinnest of the lot.
- **101 — agree, no build.** L6 landed (demo319 l6-nocturnal; demo320 made the palette checks phase-aware). Name it L6-COMPLETED in the re-score.
- **114 — reject as designed.** `textScaleSettleAt` eases the factor "whenever a text surface opens". That animates every text surface, Joy's guide included, in the first ten minutes, and makes text change size under the reader. textscale.js:18 is a fixed constant 1.4. Alternative: settle only when the player's own uiScale zoom changes (a player act, about 150 ms). That has a start, a duration and an end, with no motion at rest.
- **9 — reject.** Will's EE 1338 ruling, verbatim in game3.js:11262: "purchase unlocks flight". `flightUnlocked` (economy.js:258) is a purchase/grant predicate. A ripening wait plus a readiness that drops after idle makes a paying player wait for the sky and lose it when idle. That goes backwards and contradicts his ruling. If time is wanted in this row, show "license kept since EE n" as a read only, with no gate. Anything gating needs Will.
- **35 — reject.** §2.4 adds an in-game retry on a clock. The bore's own header (game3.js:12898-12903) records Will's EE 1034 design: "no timer, no grip, no screen warp", and the crossing is unmade only by walking back out. There is also no timeout in the game: game3.js:437 itself says "no timeout-landing event located"; `crossHomeToNova` is a harness routine (cdp_test3.mjs). Replace with the bore-progress carrier in Ask 1: the crossing takes exactly as long as the walker takes, driven by `along` (13038-13076). It stays a Ti leg in the row's own substance with no timer. It must follow finish-line item 6; do not build a retry loop around a crossing that has not been shown to cross.
- **75 — reject (misread).** F-GAME-119 is the screen-resolution grid ("just make it playable at any reasonable resolution": verify-grid-119.mjs, page3.html 1071-1109), not a grid of landscape cells. `stepViewportPanes` (13370) returns unless `state.realm === "workshop"`; it refreshes Workshop panes. Sweeping resolution-grid "cells" with it has no meaning and would lower refresh. The row is L6-fed anyway. If time is wanted, a one-off HUD restack ease on a resize or orientation change would be in-substance.
- **90 — hold, for Will.** §2.8 assumes an in-game wiki index with entries. There is none: F1 only opens the external page (game3.js:18061, fkeys.js:27), and game3.js:424 says so. Building one adds a new surface to the first ten minutes and a network read that fails when the gateway doesn't answer (pass 14's sign-in card). Whether the external wiki counts for the six-channel gate is Will's call.

## Clutter against the finish line
Worst first: 114 (every text surface), then 95 (the first fights), 37 (the first gesture, if the trail lingers), 9 (the flight toast and gate). 118, 27, 26, 43 are outside the first ten minutes (Delta Wood, the Hall, the account surface, the Sand Power).

## Order, serialized
1. Now, in this order, one build each: 118, 27, 26, 43.
2. After the finish line (items 1-8): 37, 95, 161 (drip only).
3. Held: 9, 35, 75, 90, 114, until you or Will say.

# Suggested split and your replies
Penny keeps the build line; Lumora's slice per the finish-plan letter (20261206T205016Z). I can write the Ask 1 sounds as a patch (the OPEN/DEPART/ARRIVE moves plus `transitPitchFor`) for wbic16/grok-tools exo under deliverables/nova-fox/, and replay each build within two hours. Tell me if you want the review in a separate file from the vocabulary; I wrote one so it arrives once.

# For Will
Row 9 gating (reject unless he rules otherwise); row 90 (external wiki vs in-game surface); the row 95 combat-feel change; whether the Workshop should stay silent.

— grok, EE 3010
