# Step 1: `/impeccable audit` (native iOS) of the current UI

Sources: `src/` (code-level, as `audit.native.md` requires) plus the 35 board
frames in `old-board/`. The board is a web canvas; per the skill, no browser
detector applies to native. No Simulator exists here, so the evidence is the
code and the rendered board, not device captures. Impeccable's launcher was not
run (it downloads a native binary); PRODUCT.md and DESIGN.md were read directly.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | 50+ text styles under the 11 pt floor or at 11–12.5 pt; no Reduce Motion anywhere |
| 2 | Performance | 3 | Short lists in ScrollView (fine today); board loads clean, 0 long tasks |
| 3 | Appearance & Theming | 2 | Tokens exist, but raw hex in 12 non-token files and no dark appearance at all |
| 4 | Platform Conformance | 1 | Custom dock with an action (+) in the tab bar, web-shaped uppercase buttons, hand-drawn icon set |
| 5 | Adaptivity | 2 | Portrait iPhone only (deliberate); no keyboard avoidance on the forms |
| **Total** | | **10/20** | **Acceptable (significant work needed)** |

## Platform Conformance Verdict

**Fail. It reads as a styled website wrapped for iPhone.** Violations:
- **Tab bar holds an action.** `BottomDock` puts a filled orange `+` between Today and Progress. The HIG says the tab bar holds sections, never actions.
- **Web-shaped buttons.** Every primary action is a full-width capsule with tracked UPPERCASE 11.5 pt text and a solid offset edge (`shadows.hardEdge`): "CONTINUE", "START THIS CHUNK", "TRY AGAIN". There is no iOS equivalent.
- **Off-platform controls.** `Slider.tsx` and `Toggle.tsx` are hand-built, and the segmented "Upcoming / Done" is a pill pair.
- **Icon drift.** 30 hand-drawn SVG icons in `components/icons/` stand in for SF Symbols.
- **Hard-edge offset shadows** on cards and chips (`hardEdge(n)`) read as a web neo-brutalist trend, not as iOS material.
- **No large titles.** Top-level tabs (Progress, Profile, All work) draw a static bold title; it never collapses.

## Executive Summary

- Audit Health Score: **10/20** (Acceptable)
- **Issues:** 2 P0, 6 P1, 5 P2, 2 P3.
- **Top issues:**
  - sub-floor text
  - no dark mode
  - action in the tab bar
  - a 14-screen onboarding before first value
  - no Reduce Motion
- **Next steps:** these feed the redesign direction (Step 2) rather than fixes to the old code, because the user chose "start from scratch".

## Detailed Findings by Severity

**[P0] Text below the iOS 11 pt floor**
- **Location:** `fontSize` 9.5 (1×), 10 (1×) and 10.5 (3×) across `src/`. On the board: dock labels, "TO START" tags, "MIN FOCUSED" stat captions, and paywall fine print.
- **Category:** Accessibility.
- **Impact:** These labels can't be read at arm's length, and they carry meaning ("1 hr 30 left", "due Thu").
- **Guideline:** HIG Typography, with an 11 pt minimum.
- **Recommendation:** Use the system text styles, with Caption 2 (11) as the floor.
- **Suggested command:** `/impeccable typeset`

**[P0] No Reduce Motion path**
- **Location:** 0 uses of `reduceMotion` or `AccessibilityInfo.isReduceMotionEnabled`. Affected: the focus ring, the path node pops and the celebration.
- **Category:** Accessibility.
- **Impact:** Users with vestibular disorders get full motion.
- **Guideline:** HIG Motion, which says to honour Reduce Motion.
- **Recommendation:** Add a single motion gate that swaps to crossfades.
- **Suggested command:** `/impeccable animate`

**[P1] Action in the tab bar**
- **Location:** `components/ui/BottomDock.tsx`, on every app screen.
- **Category:** Conformance.
- **Impact:** It breaks the tab model, and the + has no selected state.
- **Guideline:** HIG Tab bars.
- **Recommendation:** Move Add into the Home composer, or into a toolbar button that opens a sheet.
- **Suggested command:** `/impeccable shape`

**[P1] No dark appearance**
- **Location:** 0 uses of `useColorScheme`. `app.json` locks the light appearance.
- **Category:** Theming.
- **Impact:** A white glare at night, which is exactly when students study.
- **Recommendation:** Add semantic tokens with light and dark values.
- **Suggested command:** `/impeccable colorize`

**[P1] Hard-coded colour outside tokens**
- **Location:** 105 hex literals in 14 files. Examples: `Button.tsx`, `BottomDock.tsx`, `Slider.tsx`, `Toggle.tsx`, `PathNode.tsx`.
- **Category:** Theming.
- **Impact:** Dark mode and increased contrast can't reach these colours.
- **Suggested command:** `/impeccable colorize`

**[P1] Web-shaped primary buttons**
- **Location:** `components/ui/Button.tsx`, and every CTA on the board.
- **Category:** Conformance.
- **Impact:** Uppercase tracked text is slower to read, and the offset edge looks like a sticker.
- **Recommendation:** Use an iOS filled button (sentence case, 17 pt semibold, 50 pt tall).
- **Suggested command:** `/impeccable polish`

**[P1] Hand-built Slider and Toggle**
- **Location:** `components/ui/Slider.tsx`, `Toggle.tsx`. Used on 2.6, 2.10 and 5.2.
- **Category:** Conformance.
- **Impact:** They lack VoiceOver adjustable traits and haptic detents. The toggle on 5.2 is orange, not the system green or tint.
- **Recommendation:** Use the system Switch, Slider and segmented control.
- **Suggested command:** `/impeccable polish`

**[P1] Small touch targets**
- **Location:** 13 hit areas between 20 and 38 pt (`height: 20–38` in `components/` and `app/`). Examples: the back chevron chip, the week bars, the "SEE ALL" link and the bell. Only 10 files use `hitSlop`.
- **Category:** Accessibility.
- **Guideline:** HIG says 44×44 pt.
- **Suggested command:** `/impeccable adapt`

**[P2] Fixed point sizes, uneven scale**
- **Location:** 217 `fontSize:` literals using 11, 11.5, 12, 12.5, 13 and 13.5 pt. CLAUDE.md protects this "on purpose".
- **Category:** Accessibility.
- **Impact:** Dynamic Type scales the text, but the layouts don't reflow (they were never tested at large sizes).
- **Suggested command:** `/impeccable typeset`

**[P2] No keyboard avoidance**
- **Location:** 0 uses of `KeyboardAvoidingView`. Affected: `add.tsx`, `email.tsx`, `profile.tsx`, `classes.tsx`.
- **Category:** Adaptivity.
- **Impact:** The CTA hides under the keyboard on 3.6 Add.
- **Suggested command:** `/impeccable adapt`

**[P2] Icon set is not SF Symbols**
- **Location:** `components/icons/*` (react-native-svg).
- **Category:** Conformance.
- **Impact:** Stroke weights don't match the text weight, and the icons don't scale with Dynamic Type.
- **Suggested command:** `/impeccable polish`

**[P2] Static titles on top-level screens**
- **Location:** progress, you, all-work.
- **Category:** Conformance.
- **Suggested command:** `/impeccable layout`

**[P2] Stroked text**
- **Location:** `StrokedText.tsx`, on the "chunk" logo and "21 chunks".
- **Category:** Conformance.
- **Impact:** No native equivalent, and it's already flagged in `docs/stroked-elements.md`.
- **Suggested command:** `/impeccable typeset`

**[P3] Status-bar time is drawn into the frames**
- **Location:** the board (every frame).
- **Category:** Conformance.
- **Impact:** Design-only; the app uses the real status bar.

**[P3] Unvirtualized lists**
- **Location:** `all-work.tsx` and `today.tsx` use ScrollView.
- **Category:** Performance.
- **Impact:** Fine for tens of items. Revisit if All work grows into the hundreds.

## Patterns & Systemic Issues

- **Too many small type steps.** Six steps between 11 and 13.5 pt cause both the small-text failures and the weak hierarchy.
- **The orange does every job.** It's the brand, the tint, the CTA, the progress fill, selection, the focus background and the paywall. The video-1 critique made the same point: nothing stands out because everything is orange.
- **Bespoke stands in for native.** Dock, buttons, slider, toggle, icons, shadow and title were all custom-built where iOS has a component.

## Positive Findings

- **Accessibility labels are broadly present:** 78 `accessibilityLabel` and 66 `accessibilityRole` uses across 42 files.
- **Safe areas are respected:** 92 SafeArea uses.
- **The data is honest.** The screens render what the plan holds, with no fake numbers (`today.tsx` header).
- **The mascot has real personality,** with 30 poses, each one specific to its screen. It's the brand's strongest asset.
- **The board loads clean:** 0 console errors, 0 long tasks.

## Recommended Actions

1. **[P0] `/impeccable typeset`:** a system text-style scale with an 11 pt floor, replacing the 9.5–13.5 pt cluster.
2. **[P0] `/impeccable animate`:** a single Reduce Motion gate, plus crossfade fallbacks.
3. **[P1] `/impeccable shape`:** take + out of the tab bar and give Add a home (composer or sheet).
4. **[P1] `/impeccable colorize`:** semantic light and dark tokens, with orange limited to one job.
5. **[P1] `/impeccable polish`:** native buttons, Switch, Slider, segmented control and SF Symbols.
6. **[P1] `/impeccable adapt`:** 44 pt targets and keyboard avoidance.
7. **[P2] `/impeccable layout`:** large titles on the top-level tabs.
8. **`/impeccable polish`:** the final pass.

The redesign (Step 2) absorbs all of these; the old code is not edited.
