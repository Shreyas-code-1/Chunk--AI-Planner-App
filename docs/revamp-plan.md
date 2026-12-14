# Chunk revamp — plan and planner review

Started 2026-12-14. Shreyas asked for a complete revamp of Chunk, both
functionality and design. This file holds the plan, the answers and the
findings; decisions that amend earlier docs also go in `docs/decision-log.md`.

## Answers so far (2026-12-14)

- **Branding kept:** the board's mascots (`design/mascot/`), the colour
  palette in `src/theme/tokens.ts`, and both fonts (Baloo 2 + Nunito).
- **Look:** a clean study-app look, using clean study apps online as
  reference. Not yet chosen: Shreyas wants **2-3 directions** mocked up first.
- **Process:** mockups go in **Figma** first, then get implemented in RN.
- **Functionality:** "the planning isn't helping me right now", so the first
  job is a review of the planner (below).
- Shreyas works alone on this; no coordination with Caiden needed.
- Ask before big changes.

## Planner review

Method: ran realistic weeks through `plan()` (5 assignments over a week; a
late start at 21:00; an overloaded night; a 10-hour project).

### Fixed

1. **Parts ran out of order.** `balance()` moved whichever chunk had the most
   slack, with no regard for part order. In the test week the essay's
   Part 1 landed on Thursday, after Parts 2 (Tue) and 3 (Wed). Fixed in
   `keepPartOrder()`; regression test in `plan.test.ts`.

### Found, not changed yet (need a decision)

2. **A chunk doesn't say what to do.** Every chunk is "Calc set · Part 2 of
   4". The student still has to work out what Part 2 covers. Proposal: ask
   for the size of the work where it has one (questions 1-24, pages 40-90,
   1500 words) and cut it into concrete ranges ("Questions 7-12").
3. **The first action repeats on every part.** Part 3 of a problem set still
   says "Do question 1"; an essay's Part 3 still says "Write one sentence".
   The first action only makes sense on Part 1.
4. **Memorizing isn't spaced.** A 30-minute vocab quiz three days out is
   planned as one 30-minute sitting on day one, then nothing. Spaced short
   sessions, the last one the night before, are what work for recall.
5. **Planned estimates are guesses.** Nearly every constant in
   `src/planner/constants.ts` is marked GUESS, and learning from real
   completions is built but switched off (`LEARNING_ENABLED = false`).

### Checked and fine

- Late start (21:00) plans from now, and stops at bedtime minus 30.
- An overloaded night flags the task at risk and says why.
- A 10-hour project is cut into 12 chunks over 9 days, never on the due day.

## Answers, round 2 (2026-12-14)

- **Planner fixes wanted:** concrete chunks (#2), learning from real times
  (#5, turn on `LEARNING_ENABLED` once it's checked). Not chosen: spaced
  memorizing (#4), per-part first actions (#3).
- **New:** the planner must **understand the student's schedule** and plan
  around it, and we research how other planner apps do this first.
- **The core complaint, in Shreyas's words:** "it's not like an assistant
  helping me get it done, it's just a chunk and I can just click through all
  of them." He doesn't follow the plan. The revamp has to make the app
  actively help get the work done, not just list chunks to tick.

## Answers, round 3 (2026-12-14)

- **Approved:** reminders (proposal C in `docs/planner-research.md`).
- **Undecided** on calendar reading, the evening check-in, honest finishing
  and the day wrap. Shreyas: "check what users like about other apps and how
  it's helping them. The chunking works but I'm not using the app right now."
  So the next research is user reviews, not feature lists.
- **AI chat assistant: later**, after the non-AI features.

## Answers, round 4 (2026-12-14) — the feature set

Approved for the revamp, on top of concrete chunks, learning and reminders:

1. **Open on one thing.** Home is the single next chunk, concrete, with Start.
2. **Ten-second add.** One typed line; the form only if wanted.
3. **One-tap replan** for a missed chunk; the mascot reacts to real effort.
4. **Softer times.** Tonight is an order with a "done by"; clock times reflow.
5. **Due-style reminders** (Shreyas: "how Due works, texting me, giving
   notifications so I don't forget"). Read as the Due app: a reminder at a
   chunk's start, then it **repeats every few minutes until you start it,
   finish it or move it**, with a cap. Notification buttons: Start, Move to
   later, Tomorrow. Local notifications (`expo-notifications`, installed).
   - Assumption: "texting" means phone notifications, not SMS. Real SMS needs
     a server and a paid SMS provider; ask before building that.
   - Due's alerts that break through Focus mode need Apple's Time Sensitive
     entitlement, so a native build: flagged, not in the Expo Go phase.

Not chosen: calendar reading, the evening check-in and the day wrap were
neither approved nor rejected; left out unless asked.

Next: Figma mockups of 2-3 visual directions for Home (one thing), Add
(one line) and a reminder, with the features above.

## Figma directions (2026-12-14)

File: https://www.figma.com/design/vxtM5hsRkt108CiFvxSDgi (Shreyas's drafts,
"Chunk revamp — directions"). Every direction keeps the palette, Baloo 2 +
Nunito and the board's mascot poses (14 home, 18 add, 16 studying). Each has
Home (open on one thing) and Add (one line); the reminder lock screen is
shared.

- **A · Calm cards** (Structured / Tiimo feel). Cream page, white cards with
  soft blurred shadows, the next chunk as one big card with Start, "Then"
  list below, "Done by" line.
- **B · Bold hero** (Forest / Opal feel). The next chunk fills an orange
  gradient hero with the large mascot; tonight is a vertical timeline on a
  sheet below. Add is a bottom sheet with a per-day bar preview. Keeps the
  board's hard-edge shadow on the Start button only.
- **C · Chat with Chunk** (Finch / Due feel). Home is a conversation: the
  mascot says what's next, the chunk is a card in the thread, quick replies
  (Start now / In 15 min / Tomorrow). Add is texting Chunk one line and
  tapping replies. Replies are buttons and the parsing is deterministic, so
  this needs **no AI** (AI chat stays "later").
- **Reminders (all):** a notification 5 min before, then "Still on for
  Calc?" every 5 min, up to 5 times, with Start / In 15 min / Tomorrow,
  stopping at bedtime.

Waiting on: Shreyas to pick a direction (or mix).

## Answers, round 5 (2026-12-14)

- Shreyas: "I also want that sort of bullet point thing from the second, B
  direction, on the first screen. Also use Claude design and the Impeccable
  skill." Read as: Home gets B's tonight **timeline** (time, dot, rail,
  "done by"). Which direction is the base is being confirmed.
- **Impeccable** (pbakaus/impeccable, Apache-2.0, commit e009f2e,
  v4.13.8) installed as a project skill in `.claude/skills/impeccable/`. Its
  launcher downloads a native binary; we don't run it and use the skill's
  documented no-launcher path (read PRODUCT.md / DESIGN.md directly).
- **Claude design:** Anthropic's `frontend-design` and `Design` plugins were
  offered for install in the Claude app; they're enabled per account, not in
  the repo.
- **Direction chosen: C · Chat with Chunk, plus B's timeline.** Home is the
  chat thread; tonight's plan appears in it as a timeline card (time, dot,
  rail, "done by"). Supersedes A and B as bases.

## Claude Design canvas (2026-12-14)

Shreyas: "Claude Design, not Figma." The Figma file stays as the earlier
exploration; the working design is now the Claude Design canvas
**"Chunk revamp — chat + timeline"**: https://claude.ai/artifact/Vsqh1Kn4x2m133kh8ZUw3v

Four iPhone artboards (390×844), built with the Impeccable skill's iOS and
Operate rules:

1. **Home.** Chunk's chat thread. Tonight is a timeline card; the current row
   expands into the next chunk (Questions 7-12, first step, Start). Quick
   replies: In 15 min / Tomorrow / This week?. Composer "Tell Chunk what's
   due…". iOS tab bar: Today, Week, Progress, You.
2. **Add.** Type one line; Chunk replies with what it understood, asks length
   and dread with tap replies, shows the plan per day, "Add to plan".
3. **Focus.** Timer with the chunk's questions as a checklist; finishing early
   asks "Did you finish questions 7-12?" (Yes / some / keep going).
4. **Reminders.** Lock screen: "Calc in 5 minutes", then "Still on for
   Calc?" every 5 min, up to 5 times, with Start / In 15 min / Tomorrow.

Design decisions that change the old board (supersede `design/board.html`
for these screens):

- **Primary buttons use ink text on orange** (`#211710` on `#FA7814`,
  5.1:1). White on brand orange is 2.7:1 and fails WCAG even for large text.
- **Secondary text is `#7A6A5E`** (5.0:1 on the page). `#8A7A6E` (4.0:1) and
  `#B4A498` (2.3:1) fail for text and are no longer used for it.
- **Soft blurred shadows only**; the hard offset edge (`shadows.hardEdge`) is
  not used in the new screens.
- No eyebrow/kicker labels above headings, no emoji as icons (stroke SVG;
  SF Symbols in the RN build).

Open: dark mode (Impeccable's iOS rules expect it; the palette has none yet).

Impeccable pass (2026-12-14): every command run or accounted for; see
`docs/design-critique-2026-12-14.md`. Canvas now has seven boards.
