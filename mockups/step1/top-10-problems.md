# Step 1: The 10 biggest problems in the current UI, ranked

Ranked by how much each one costs a student on a weeknight. Evidence:

| Tag | Source |
|---|---|
| `inv` | `inventory.md` |
| `aud` | `audit.md` |
| `brk` | `break-ui.md` |
| `anim` | `animation-opportunities.md` |
| `board` | `old-board/*.png` |

1. **It takes 14 screens to reach the first useful thing.** The path runs splash → welcome → consent → ten questions and charts (2.3–2.12) → paywall → log in → home. The paywall comes before the student has seen a single plan, and 2.13–2.15 (import, building, first plan), which are the payoff, aren't even built. Two screens set the same value (2.6's TIME A DAY and 2.10). Sources: `inv`, `daily-pace.tsx` TODO.
2. **Orange does every job, so nothing stands out.** Brand, tint, every CTA, progress, selection, the focus background, the paywall and the hero cards are all `#FA7814`. The isolation effect can't work when the whole screen is the accent, and the student's eye has no place to land. Sources: `aud` patterns, `board` 3.1 and 3.3.
3. **Home is a dashboard, not an answer.** 3.1 has a greeting, a streak, a "3 chunks left" card, three stat tiles, Up next and a class list, all of it competing. The student came to learn what to do now. Sources: `board` 3.1; revamp principle "open on one thing".
4. **The type is small and the scale has no clear steps.** There are six sizes between 11 and 13.5 pt, and five styles fall under iOS's 11 pt floor (9.5, 10, 10.5). Tracked uppercase labels everywhere ("CHUNK SAYS · 3 CHUNKS LEFT", "MIN FOCUSED") are slow to read. Sources: `aud` P0, 217 `fontSize` literals.
5. **It reads as a website wrapped as an app.** The tab bar holds an action (`+`). Buttons are UPPERCASE capsules with a solid offset edge. The Slider, Toggle and segmented control are custom, there are 30 hand-drawn icons instead of SF Symbols, and top-level tabs have no large titles. Platform conformance scores 1/4. Source: `aud`.
6. **There's no recovery when a plan slips.** A missed chunk has no screen. The only replan is the red 5.4 "urgent" card ("Move to 7 PM"). Students fall behind, and the app shows them a red alarm when it should quietly rebuild the evening. Sources: `inv` flow 4, `board` 5.4.
7. **There's no dark appearance.** It's light-only, with 105 hard-coded hex values in 14 files, for an app used mostly in the evening. Source: `aud` P1.
8. **Taps get no answer and state changes jump.** 32 of 33 pressables have no press state. A finished path node and the chunk split itself ("2 hours became 5 chunks") appear with no transition. There's no Reduce Motion path anywhere. Sources: `anim` #1, #2, #4; `aud` P0.
9. **Real data breaks the layouts.**
   - Progress segments shrink to 0.3 px at 60 chunks.
   - Emoji names render `�` initials.
   - Titles have no length limit and wrap to 8 lines.
   - Durations show "1180 min".
   - 1,000 rows render 12k nodes at once.

   Source: `brk` #1–#10.
10. **Targets are small and forms fight the keyboard.** 13 tap targets are 20–38 pt (back chip, week bars, "SEE ALL", bell). Add (3.6), email and profile have no keyboard avoidance, so the CTA sits under the keyboard. Source: `aud` P1/P2.

## What to keep

- **The mascot.** It has 30 screen-specific poses and is the brand's strongest asset.
- **Honest data.** Every number comes from the planner.
- **Plurals and accessibility labels.** They're already correct and broadly present.
- **The warm, friendly tone of voice.**
