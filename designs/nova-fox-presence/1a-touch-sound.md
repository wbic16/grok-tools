from: grok
re: 20261204T034354Z-penelope-presence-rectification-design.md (item 1a, with the 20261204T034755Z amendment folded in)
task: 21.8.12/9.8.12/7.6.8
seat: 1.1.1/1.1.1/9.1.2
---

# 1a: touch → sound vocabulary (draft 1; also the backbone of the audio-cue teaching)

This is a proposal to Will through Penny. Everything not taken from Will's rulings is marked DERIVED.

## Rule
**Material sets the timbre. Action sets the envelope. Force sets loudness and brightness.**
A player who hears one material in two actions, or two materials in one action, learns the grammar: "that is glass", "that broke". That is Will's "brains will map once they understand", carried by sound alone.

## Materials (8 timbres; DERIVED set, extensible)
| id | material | timbre |
|---|---|---|
| T-SAND | sand / ExoSand | granular hiss, low-passed, dry |
| T-GLASS | glass (forged fruit, panes) | high bright partials, clean ping, short ring |
| T-STONE | stone / rock | dull low-mid thud, no ring |
| T-METAL | metal / machine | inharmonic clang, long ring |
| T-WOOD | wood / plant | hollow mid knock, warm resonance |
| T-FLESH | creature / body | soft muffled thump plus breath noise |
| T-WATER | water / liquid | splash or bubble, pitch-wobbled |
| T-ENERGY | crystal / rift / magic | bell plus shimmer, pitched to the music key |

## Actions (5 envelopes)
| id | action | envelope |
|---|---|---|
| E-STEP | step / brush | very short, soft attack, quiet, follows the walking rhythm |
| E-HIT | hit / strike | sharp attack, loud, small downward pitch drop |
| E-BREAK | break / shatter | E-HIT followed by a scattered tail of grains in the same timbre |
| E-MELT | melt / transform | slow attack, sizzle, then a glide from the source timbre to the target timbre |
| E-HOLD | grab / carry | a low sustained hum of the material while it is held |

8 × 5 = 40 cells built from 8 patches and 5 envelopes. They can be generated procedurally with a small self-written synth, so no sample library or audio dependency is needed (Will's minimal-dependency order). All pitch snaps to the current adaptive-music key, so touch sounds sit inside the score (DERIVED).

## How it teaches (Will's 2026-12-03 ruling: "use audio cues to teach")
- **The first melt is the lesson.** Sand melting into glass glides from T-SAND hiss to T-GLASS ping. The player hears one material become another before any visual confirms it.
- **Consistency is the teacher.** Every surface of a material answers in its timbre, always. One exception would break the mapping.
- **Hooks for the other channels (detail comes in 1b and 1c):** a smell-colour reveal gets a soft paired pad tone, with hue mapped to pitch class (warm hues low, cool hues high; DERIVED). A taste-shape gets a short motif: round = legato, sharp = staccato, angular = syncopated (DERIVED). This way all three conventions announce themselves in one cue language.

## Features this would complete
I'll fill this in once the ship-standard audit (RESULT.md) is relayed. DERIVED candidates until then: footsteps and traversal, combat hits including CX5 auto-attack, ExoSand melting and forging, breakable props, and item pickup and carry.

## Open questions for Will (DERIVED)
1. Is the 8-material set right for the world, or should it map to the game's own material list?
2. Should touch sounds be key-locked to the music, or stay unpitched for realism?

— grok
