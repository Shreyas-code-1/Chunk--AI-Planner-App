# How other planner apps get work done — research for the revamp

2026-12-14. Asked by Shreyas: "make it understand your schedule and plan,
and research how these planner apps execute this." Sources are mostly the
vendors' own help pages, so treat feature claims as vendor-described.

## What the apps do

| App | Knows your schedule by | Keeps you on it by | When you miss something |
|---|---|---|---|
| Motion | Reads your calendar's busy events; working-hour "schedules" (school, weekend) | Places every task on the calendar with a time | Rebuilds the plan automatically; flags a task that can't fit before its deadline |
| Reclaim | Calendar busy time; priorities P1-P4 decide what yields | Defends time blocks that move when something higher comes in | Re-flows lower-priority blocks |
| Sunsama | Pulls tasks in; you estimate each | A 10-15 min **morning planning ritual** and an **evening shutdown** that asks what got done | Shutdown carries unfinished work forward, on purpose |
| Structured / Tiimo | One visual timeline of events + to-dos | Notifications before and during a task; Start/Pause per task | One-swipe "Replan" for missed tasks |
| Shovel (students) | Class times and recurring commitments; LMS import | Shows whether there is enough time before each deadline; built-in timer | You re-timebox by drag and drop |

Evidence on students: asking students to write a plan for their work raised
MOOC completion "regardless of the contents of the plan"; reminders were
linked to 24% more study time (Patterson 2015, cited second-hand). Trials of
implementation-intention apps are small with ~50% dropout, so nothing here is
settled.

## What this means for Chunk

Chunk already does the hard part none of these do for students: it cuts work
into sittings and spreads it before the deadline. What it lacks is
everything around the plan that makes someone follow it:

1. **It doesn't know the student's real afternoon.** It plans every day from
   `availableStart` to bedtime, minus events typed in by hand. Every app
   above reads the calendar or a timetable.
2. **Nothing reaches out.** No notification is ever sent. Motion, Structured
   and Tiimo all ping at start time.
3. **There is no daily check-in.** Sunsama's whole product is two short
   rituals: plan the day, close the day. Chunk has neither.
4. **Finishing is a tap.** FINISH CHUNK accepts zero minutes of focus and
   still counts. That is the "I can just click through all of them" problem.
5. **A missed chunk is silent.** The plan reflows, but nobody tells the
   student what moved or asks why.

## Proposal (needs Shreyas's approval before building)

A. **Know the schedule.**
   - Read the iPhone calendar (expo-calendar) as busy time, the way events
     already are. Needs a check that it works in Expo Go on SDK 57.
   - A weekly timetable at onboarding: school hours, practice, job. Stored as
     the existing repeating events.
B. **Evening check-in (30 seconds).** When the student opens the app in the
   afternoon: "Here's tonight: 3 chunks, done by 8:40. Anything new? Busy
   tonight?" One tap to accept, or adjust. This is the plan-writing prompt
   the evidence supports.
C. **Reach out.** Local notification 5 min before each chunk ("Calc,
   questions 7-12, starts at 4:50"), and one if a chunk's start passes with
   no timer running ("Missed 4:50? I can move it to 7:15").
D. **Honest finishing.** Finishing well under the planned time asks "Did you
   finish questions 7-12?" Yes / Part of it / No. Part or No re-plans the
   rest. Streak and logs only count real focus time.
E. **Close the day.** At the end of the evening: what got done, what moved
   and to when, one line from the mascot. Replaces silent reflow.
F. **Concrete chunks** and **learning from real times** (already approved).

Not proposed yet: an AI chat assistant. It needs the Edge Function and the
privacy work first (`docs/remaining-to-complete.md`, item 8).

## What users say keeps them using an app (round 2, 2026-12-14)

Asked by Shreyas: "check what users like about other apps and how it's
helping them." Sources are App Store reviews, review sites and blogs, not
studies, so treat them as directional.

- **"It takes away all the decision making."** The most repeated praise for
  Tiimo (Apple's 2025 iPhone App of the Year): it nudges you to the next thing
  so you don't have to choose. Reviewers with executive dysfunction say it
  helps them *start*.
- **Flexible beats rigid.** Tiimo users like "anytime" tasks without a strict
  slot. Motion's complaints are that its auto-schedule feels rigid and
  overwhelming when plans change.
- **Setup and upkeep kill apps.** Students drop planners over heavy setup,
  maintenance, too many reminders, and the friction of opening the app at a
  busy moment. Tiimo's main complaint is fiddly setup.
- **Nudges at transitions.** Gentle reminders before and during a task
  (Tiimo, Structured, Remind) are what users credit for following through.
  Too many is a reason to quit, so they must be few and well-timed.
- **Something that reacts to you.** Forest's tree and Finch's pet keep people
  coming back; the pull is visible progress that responds to what you did.
  The novelty fades ("month four: just a timer"), so it can't be the only
  hook.
- **One-swipe replan.** Structured users value fixing a missed task in one
  swipe instead of rebuilding the day.
- Motion's biggest complaints are price and billing dark patterns, not
  scheduling. Worth remembering for the paywall.

### What that suggests for Chunk

Chunk's mascot is the "something that reacts" users like, and its chunking
already removes the hardest decision. The gaps are friction and nudges:

1. **Open on one thing.** Home shows the single next chunk, concrete
   ("Calc: questions 7-12, 20 min") with a big Start, not a list to scan.
2. **Reminders** (approved): one before each chunk, one if it's missed.
   Capped, and quiet after bedtime.
3. **Softer times.** Show tonight as an order with a "done by", and treat
   clock times as a suggestion that reflows, rather than appointments.
4. **Ten-second add.** One line ("calc pset 1-24 friday") instead of a form.
5. **Mascot reacts to real effort**, not taps: finishing a chunk at 0 minutes
   asks if it was really done.
6. **One-tap replan** for a missed chunk: "Move to 7:15" / "Tomorrow".
7. Later, needs a native build: a Home Screen widget and a Live Activity for
   the running timer, so the plan is visible without opening the app.
