# Full screen redesign — kickoff (2026-12-24)

Shreyas: this session is for redesigning **all** screens completely, run on
Opus 5.6.

## Conflict with current rules — must be resolved first
`CLAUDE.md` says the design is final, `design/board.html` is the single source
of truth, and we translate it without changing spacing, colour, type, radius or
shadow. A full redesign supersedes that. Until answered below, nothing in
`CLAUDE.md` changes:

1. **Design source.** Is there a new board / Figma file to translate, or should
   Claude design the new screens itself? If a file exists, where?
2. **What stays.** Brand (orange, beaver mascot poses, "logs" currency, flame
   streak), screen list and flows, or are those open too?
3. **Scope of "all".** Onboarding (2.x), app screens, paywall, settings — all of it?
4. **Order and review.** One screen at a time with sign-off, or a batch?

Once answered, the decision goes in `docs/decision-log.md` naming the
superseded rule ("design is final; board.html is the source of truth").

## Working notes for Opus 5.6 (from Anthropic's model guide)
- Follows writing-style rules **literally**. Blanket rules like "sacrifice
  grammar for concision" make its output much harder to read. This session's
  "caveman" plugin is such a rule — consider turning it off ("normal mode")
  for this redesign.
- Can start calling tools before stating a plan; ask it to state the plan first.
- Can be over-cautious in agentic work (pausing on minor side effects);
  it should finish the task and report side effects instead.
- Writes concisely; can overshoot word limits slightly.
- Effort default is `medium`; design/coding work benefits from `high`/`xhigh`.

## `/advisor`
Not available as a skill in the cloud sessions so far. If it is a Claude Code
command in the user's client, the user runs it; the assistant can't invoke it.

## Direction A — proposed 2026-12-24, awaiting Shreyas's approval

Mockup: `design/redesign/direction-a.png` (sample content, not app data).
Research: `docs/research_notes/Student planner app design patterns/`.

- **Remember:** big work feels small.
- **Signature:** the log. An assignment is a log cut into pieces; piece width
  is its minutes, and finished pieces drop to a stump. Used on Today, Focus,
  Chunk Complete, the cutting screen and Progress.
- **Type:** Paytone One for display, Onest 500/700 for the rest. Replaces
  Baloo 2 and Nunito.
- **Colour:** existing palette values. Dark ink text on orange instead of
  white. The beaver without outlines never sits on orange.
- **Layout:** full-width bands and plain rows instead of stacked cards.
- **Open for approval:** merge Home and Today into one Today tab; use the
  mascot props' blue for calendar events only.
