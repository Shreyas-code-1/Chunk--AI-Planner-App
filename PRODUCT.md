# Product

<!-- impeccable:product-schema 1 -->

## Platform

ios

## Users

Students (high school and college) planning homework and study on an iPhone,
mostly in the afternoon and evening after school, often while tired, distracted
or dreading the work. The job: get tonight's work done before bedtime without
deciding what to do next or cramming the night before.

## Product Purpose

Chunk turns each assignment into short, concrete sittings ("Questions 7-12,
20 min") spread over the days before it's due, then walks the student through
tonight one chunk at a time and reminds them until they start. Success is the
student actually doing the chunks, not ticking them off.

The 2026-12 revamp exists because the founder stopped using the app: "it's
not like an assistant helping me get it done, it's just a chunk and I can
just click through all of them" (`docs/revamp-plan.md`).

## Positioning

A planner that does the splitting and the deciding for a student: a
deterministic engine cuts work into sittings sized by dread and kind of
thinking, plans around events and bedtime, and never schedules on the night
something is due. Calendar planners (Motion, Reclaim) place tasks; Chunk
breaks them down and talks the student into starting.

## Operating Context

- Used on an iPhone, in short sessions: open, see what's next, start a timer.
- Reminders arrive as notifications while the student is elsewhere; repeat
  until they start, move or finish the chunk (Due-style).
- Work is added by typing one line ("calc pset q1-24 friday").
- Developed in Expo Go until the paywall; native-only features (widgets,
  Live Activities, Time Sensitive alerts) wait for a native build.

## Capabilities and Constraints

- Planner is pure TypeScript in `src/planner/` (split, spread, balance,
  schedule, replan, events). No LLM in planning or parsing.
- Approved for the revamp (`docs/revamp-plan.md`): concrete chunks, learning
  from real times, Due-style repeating reminders, home opens on one thing,
  ten-second one-line add, one-tap replan, softer clock times.
- AI chat assistant: later. All AI goes through an Edge Function; no LLM from
  the client.
- Undecided: calendar import, evening check-in, day wrap, dark mode palette.
- Terminology: chunk, part, dread (fine / meh / dreading), mode (problems,
  writing, reading, memorizing), done by, streak.

## Brand Commitments

- Name: Chunk. The mascot is Chunk, an orange beaver-like character; only the
  board's own poses in `design/mascot/` are used.
- Colour palette in `src/theme/tokens.ts` is kept (orange `#FA7814`, ink
  `#3A2A20`, cream page `#FFFBF5`, teal `#1E6F63` for "done").
- Typefaces kept: Baloo 2 (display) and Nunito (text).
- Voice: Chunk speaks in first person, short and warm, never guilt-tripping.

## Evidence on Hand

- Mascot art: `design/mascot/` (30 poses).
- Research: `docs/planner-research.md` (how Motion, Reclaim, Sunsama,
  Structured, Tiimo, Shovel, Forest, Finch and Due keep users going).
- No testimonials, user counts or ratings exist; do not invent them.

## Product Principles

1. Decide for the student: always one clear next thing.
2. Concrete beats abstract: a chunk names the pages or questions.
3. Nudge until started, then get out of the way.
4. Plans bend, they don't break: a missed chunk is one tap to move.
5. Reward real effort, not taps.

## Accessibility & Inclusion

44pt touch targets, 4.5:1 text contrast, Dynamic Type where the brand faces
allow, Reduce Motion honoured. Many users are teens; reminders stop at bedtime.
