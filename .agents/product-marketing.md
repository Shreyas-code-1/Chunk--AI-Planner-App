# Product Marketing Context

**Document version:** v1 (draft, for Shreyas to correct)
**Last updated:** 2026-12-24

Sources: `docs/office-hours.md`, `docs/demand-tests.md`, `docs/decision-log.md`,
`docs/reports/Student planner app market.md`. "Guess" means nobody has been asked.

## Product overview
**One-liner:** Chunk cuts a big assignment into small pieces and tells you which
one to do tonight.
**What it does:** A student adds an assignment and its due date. Chunk splits it
into short timed pieces, fits them around their week, and moves them if a day is
missed. Chunk is also the beaver who does the cutting.
**Category:** student planner, homework planner.
**Status:** iPhone app in progress. Not out. Building is paused to test demand.
**Price planned:** free for 3 active assignments; Pro $44.99 a year or $9.99 a month.

## Audience
US high schoolers with an iPhone, 13 and up.
**The moment:** a big assignment is due this week and they haven't started.
**Hired to:** make it feel small enough to start; decide what to do tonight.
**Not for:** under-13s, anyone wanting the homework written for them, students
who already plan happily.

## Problem
- Big work feels too big to start, so it waits until the night before.
- Free planners mostly hold a list. The student still has to work out the pieces.
- Emotional tension: dread, then guilt.
- What they do now: cram, or use ChatGPT (guess).

## Alternatives
| Instead of Chunk | Where it falls short | Be honest that |
|---|---|---|
| Cramming | Late night, rushed work | it often works well enough |
| ChatGPT | Waits to be asked; doesn't hold the plan | it breaks work down for free |
| FlowSavvy | Built for everyone, not students | it already splits and schedules for free |
| Notes app, paper, school portal | Shows due dates, not a first step | it's free and already there |

**Our edge to prove:** almost no setup, one obvious thing tonight, and a quiet
replan after a missed day. Never claim to be the first or only app to split work.

## Objections
| Objection | Answer |
|---|---|
| "I'll just use ChatGPT" | It can make a list. Chunk puts it in your week and moves it when you miss a day. |
| "I never stick with planners" | You only look at one piece at a time. |
| "Is this going to do my homework?" | No. You do the work, in smaller pieces. |

## Words
**Promise:** big work feels small.
**Use:** cut up, piece, chunk, tonight, just this one, start.
**Avoid:** productivity, optimize, AI-powered, unlock, crush it, study smarter.
**Real student quotes:** none yet. Collect them from comments, exactly as written.

## Voice
| Is | Is not | Example |
|---|---|---|
| One student talking to another | a brand | "so far you have the title" |
| Funny about the situation | mean about the student | "chunk eats big assignments" |
| Plain and lowercase in videos | trying hard with slang | "tonight is just this one" |

## Never claim
- Better grades. The research we found does not support it.
- User numbers, reviews, ratings, or "students love it". There are none.
- Limited spots or countdowns.
- That it's out, or a launch date.
- That it treats ADHD or anything medical.

## Must match the product
Videos show pieces with real task names ("find your quotes"). **Today's app only
says "Part 1 of 5"** (`src/planner/split.ts`). Naming tasks has to work before the
app ships, or the videos must stop showing it. The landing page also shows step names,
from fixed lists, and says the app doesn't write them yet.

## Goal
**Now:** find out if high schoolers want this. Path: comment CHUNK, open the page,
cut an assignment, join the waitlist. Bars are in `docs/demand-tests.md`.
**Current numbers:** zero. Nothing is posted.

## Learnings
| Date | Learning | Evidence | Applies to | Status |
|---|---|---|---|---|

## Changelog
- v1 (2026-12-24): first draft from existing docs.
