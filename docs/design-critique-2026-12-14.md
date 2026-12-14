# Design critique and audit: revamp canvas, 2026-12-14

Target: the Claude Design canvas "Chunk revamp — chat + timeline"
(https://claude.ai/artifact/Vsqh1Kn4x2m133kh8ZUw3v), boards Home, Add, Focus,
Reminders, as first published (version `1797212418-d8a2`).

Method: design review only (detector not applicable, native platform).
Impeccable's launcher (`scripts/impeccable`) was not run because it downloads
a native binary; context was read from `PRODUCT.md` directly. Not saved to
`.impeccable/critique/` for the same reason: this file is the record.

Shreyas asked for every Impeccable command to be used ("use all of them").
Which ones ran, which changed the canvas, and which cannot run yet is at the
end.

## Design health score (Nielsen, 0-4)

| # | Heuristic | Score | Key issue, and the findings that earn the next point |
|---|---|---|---|
| 1 | Visibility of system status | 3 | Missed chunk and reminders-off states not drawn (F4, F5 -> 4) |
| 2 | Match system / real world | 3 | "This week?" chip and "Change" are vague (F2, F11 -> 4) |
| 3 | User control and freedom | 2 | Snooze/move sit outside the chunk they act on; no one-tap replan drawn (F2, F4 -> 3) |
| 4 | Consistency and standards | 2 | Lock-screen notifications drawn as custom UI iOS can't show; two routes to Week (F1, F7 -> 3) |
| 5 | Error prevention | 3 | Add invents a due time (8 AM) (F12 -> 4) |
| 6 | Recognition rather than recall | 3 | Finish check asks about questions the checklist already knows (F9 -> 4) |
| 7 | Flexibility and efficiency | 2 | Add takes three decisions before the plan appears; approved goal is ten seconds (F10 -> 3) |
| 8 | Aesthetic and minimalist design | 2 | Weight 800 on nearly every line; nine type sizes (F13, F14 -> 3) |
| 9 | Error recovery | 2 | No missed/offline/denied states at all (F4, F5 -> 3) |
| 10 | Help and documentation | 2 | No first-run state teaching the one-line add (F6 -> 3) |
| **Total** | | **24/40** | **Acceptable** |

## Design specificity verdict

Authored for this product, not interchangeable. The tonight timeline with the
current chunk opened into "page 214, question 7" and the honest-finish sheet
exist only because of Chunk's problem ("I can just click through all of
them"). Weakest spot: the Reminders board, which reads as a Chunk-branded
card pasted on a lock screen rather than an iOS notification.

Deterministic scan: not applicable (native platform).

## What's working

- One clear next thing: the open timeline row with a concrete first step and
  a single Start button is principle 1 made visible.
- The honest-finish sheet turns "tap to finish" into a question about real
  work, which is the founder's core complaint answered.
- Ink-on-orange buttons pass contrast (5.1:1) without changing the brand
  orange.

## Priority issues

- **[F7 · P1] Reminders are drawn as UI iOS will not render.** Custom orange
  buttons inside the notification, Chunk's fonts, a coloured "Reminder 2 of
  5" line. iOS shows notifications in system type and material; actions
  appear only on long-press, as a system menu. Fix: redraw as a system
  notification plus its long-press action menu. (`adapt`, `audit`)
- **[F4 · P1] One-tap replan, an approved feature, is not drawn.** No state
  for a missed chunk. Fix: a Missed board where Chunk offers "Start now /
  Move to 6:10 / Tomorrow 4:30". (`harden`)
- **[F10 · P1] Add is three decisions, not ten seconds.** Length, then dread,
  then the plan. Fix: Chunk guesses both, shows the plan straight away, and
  the guesses sit on the plan as tappable chips. (`distill`)
- **[F2 · P1] Snooze controls float away from the chunk they act on.** "In 15
  min / Tomorrow / This week?" sit below the card and a reminder line. Fix:
  put "In 15 min" and "Tomorrow" under Start inside the current chunk; drop
  "This week?" (the Week tab does that). (`layout`, `clarify`)
- **[F13 · P2] Everything is bold.** Weight 800 on titles, rows, chips,
  buttons and metadata flattens hierarchy. Fix: 600 body, 700 labels, 800
  only for titles and the primary button. (`quieter`, `typeset`)

## Persona red flags

- **Casey (distracted, one-handed):** snooze chips are mid-screen and detached
  from the chunk; reminders that need custom buttons won't exist, so the real
  path is long-press then a system menu.
- **Jordan (first-timer):** opens to an empty app with no drawn first-run
  state; does not know the composer takes plain language.
- **Sam (VoiceOver, large text):** fixed pixel sizes everywhere; the Home
  card is built at 318 pt wide and will truncate at larger text sizes.
- **Project persona, "tired student at 9 pm" (PRODUCT.md Users):** misses the
  4:50 chunk and sees nothing about it; the plan silently goes stale, which is
  the failure that made the founder stop using the app.

## All findings

| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P2 | 4 | Home, Add header | Calendar button duplicates the Week tab | Remove it |
| F2 | P1 | 3 | Home | Snooze chips detached from the chunk; "This week?" unclear | Move inside current chunk; drop "This week?" |
| F3 | P2 | 8 | Home | Tonight card 318 pt wide in a 358 pt column; title cramped | Card full width |
| F4 | P1 | 3, 9 | missing | No missed-chunk / one-tap replan state | New Missed board |
| F5 | P1 | 1, 9 | missing | No reminders-denied state | Inline notice with "Turn on" on Missed board |
| F6 | P1 | 10 | missing | No first-run Home | New First run board with example lines |
| F7 | P1 | 4 | Reminders | Notifications drawn as custom UI | System notification plus long-press menu |
| F8 | P3 | 8 | Reminders | Explainer paragraph on the lock screen is annotation, not UI | Move to a canvas note |
| F9 | P2 | 6 | Focus | Sheet asks "Did you finish 7-12?" though 7 and 8 are ticked | Say what's ticked; offer to move the rest |
| F10 | P1 | 7 | Add | Three decisions before the plan | Guess length and dread; show them as chips on the plan |
| F11 | P2 | 2 | Add | "Change" button vague | "Change days" |
| F12 | P2 | 5 | Add | "due Friday 8 AM" invents a time | "due Friday" |
| F13 | P2 | 8 | all | Weight 800 almost everywhere | 600 body / 700 labels / 800 titles + primary |
| F14 | P2 | 8 | all | Nine sizes (13-25) not tied to iOS text styles | Map to iOS roles (below) |
| F15 | P2 | 4 | chips | Chip border `#F0E4D6` on white is 1.2:1 | Border `#D9C5B0` (1.7:1). Still under 3:1; the label text, not the edge, identifies the control. Fine for WCAG 1.4.11, but revisit if chips ever lose their text |
| F16 | P2 | 8 | missing | No end-of-night moment; cheering pose unused | New Done board (peak-end) |
| F17 | P2 | audit | all | No dark appearance | Open question; palette has none |

## Native audit (audit.native)

| # | Dimension | Score | Key finding |
|---|---|---|---|
| 1 | Accessibility | 2 | Labels and 44 pt targets present; fixed sizes, no Dynamic Type plan |
| 2 | Performance | n/a | Mockup; nothing built. Re-audit after the RN build |
| 3 | Appearance and theming | 2 | Tokens exist in `src/theme/tokens.ts`; no dark appearance |
| 4 | Platform conformance | 2 | Tab bar and sheet are right; notifications are not (F7) |
| 5 | Adaptivity | 2 | Portrait iPhone only (`app.json`); small phones and large text not drawn |
| **Total** | | **8/16 scored** | **Poor -> fix before build** |

Platform conformance verdict: mostly native in structure (tab bar for
sections, sheet for the finish check, edge-swipe untouched). Fails on
notifications. Fonts are Baloo 2 + Nunito, not SF; that is a pinned brand
decision ("Keep both") and stays, but every text style must scale with
Dynamic Type (`allowFontScaling`, sizes from the role scale below).

## Commands, and what each did

| Command | Ran? | Result |
|---|---|---|
| init | yes (earlier) | `PRODUCT.md` |
| shape | yes (earlier, as the round 1-5 interview) | `docs/revamp-plan.md` |
| new-work / craft | yes (earlier) | The four boards. `craft` is an alias of `new-work` |
| critique | yes | This file |
| audit (native) | yes | Section above |
| document | yes | `DESIGN.md` |
| clarify | yes | F2, F9, F11, F12 copy |
| typeset | yes | iOS role scale (F14) |
| quieter | yes | Weights (F13) |
| layout | yes | F2, F3 |
| colorize | yes | F15; colour roles in `DESIGN.md`; dark left open |
| distill | yes | F1, F10, F8 |
| harden | yes | Missed board, reminders-off notice (F4, F5) |
| onboard | yes | First run board (F6) |
| delight | yes | Done board (F16) |
| animate | yes, as a spec | Motion section of `DESIGN.md`; static boards can't move |
| adapt (native) | yes, as rules | Small-phone and Dynamic Type rules in `DESIGN.md`; F7 redraw |
| polish | yes | Final pass over all seven boards |
| bolder | no | Critique found nothing too timid; it would fight `quieter` |
| overdrive | no | Web toolkit (WebGL, View Transitions); wrong for an Operate-mode iOS app |
| extract | after the RN build | Pulls shared components out of code that doesn't exist yet |
| optimize | after the RN build | Performance of code that doesn't exist yet |
| live, generate | no | Need the launcher binary and a browser live session |
