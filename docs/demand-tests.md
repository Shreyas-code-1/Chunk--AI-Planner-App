# Demand tests before building (2026-12-24)

Shreyas: find out whether people want Chunk before building more. The current
version isn't good enough to be worth protecting. A marketing skill is coming
from Shreyas; nothing here is published or started yet.

## Ranked by how much a yes means
| Signal | Worth |
|---|---|
| Likes, "cool idea" | Almost nothing |
| Waitlist email | Weak |
| Sends a real assignment to be cut up | Medium |
| Comes back with a second one unprompted | Strong |
| A parent or adult student pays | Strongest |

## Ideas
1. **"Send me your assignment" videos.** Film a real assignment being cut into
   chunks, then ask viewers to comment theirs. Replies become the next videos.
2. **Landing page with a working cutter.** Type one assignment, see it cut up,
   then join the waitlist. `src/planner/` is pure code, so it may run on the
   web without a server (not checked).
3. **Chunk by hand.** Do it over text for 10 students for two weeks. Counts who
   sends a second assignment.
4. **Price test on the page.** Free and $44.99 a year shown side by side; the
   choice is recorded, then the page says it isn't out yet. No money taken.
5. **Message test.** Same page, three headlines: big work feels small / stop
   starting at 11 pm / homework help for ADHD brains.
6. **Referral line.** Share a link to move up the list. Counts invites, not
   just signups.
7. **Ask one honest question** in school group chats, clubs and student
   communities that allow it: "What was your last big assignment, and how did
   you get it done?"
8. **Paid founding spots** for parents and students 18+, refundable. Later,
   only after 1 to 3 show demand, and only with a real delivery date.

## Plan: two weeks, set the bar first
Suggested bars are judgement, not industry standards.

| Test | Keep going | Change the idea |
|---|---|---|
| 10 to 15 videos | 50+ real assignments commented | under 10 |
| Landing page, 300+ visitors | 10%+ join and 100+ cut something | under 3% join |
| By hand, 10 students | 4+ send a second one unprompted | 0 or 1 |

If videos work but nobody returns, it is entertainment, not a product.
If the by-hand test works but videos do not, the problem is reach.

## Rules
- Ages 13+ only: ask age before email, and collect nothing from under-13s.
- Collect only email, grade band and age check. Privacy notice, easy delete.
- Say plainly that the app isn't out yet. No invented user counts, reviews or
  scarcity.
- Hide names, schools and teachers in any assignment shown in a video; get the
  student's OK first.
- TikTok does not offer lead-generation ads to under-18s, so start with unpaid
  videos.

## Decided 24 Dec, not to be built until Shreyas says so
- Scope when building resumes: all screens in direction A, no new features.
- Pro starts at **$44.99 a year or $9.99 a month**. Supersedes $95.88 and $10.99.
- A free student's fourth active assignment is **saved but not cut up**.
  Supersedes the earlier 24 Dec rule that limited adding.

## Video format — chosen by Shreyas, 24 Dec
Marketing videos that show Chunk breaking down an assignment and end with
"comment CHUNK for the app". Commenters get the landing page link, which says
the app is in progress and not out yet. **Supersedes** idea 1's "send me your
assignment" as the main video format; it can still be a follow-up video.

Count per video: views, CHUNK comments, page visits, waitlist joins. Joins and
assignments cut on the page are the result; comments alone are not demand.

**Style (Shreyas, 24 Dec):** fully animated, no AI-generated characters and
Shreyas not on camera yet. It should feel organic, not like an ad. Posted
organically, no paid ads.

## Work plan — approved by Shreyas, 24 Dec
Steps 1 and 2 are drafted and waiting for Shreyas's review: the brief is
`.agents/product-marketing.md`, the sample is `marketing/video/` (run
`node marketing/video/render.js essay`).

**Update, later on 24 Dec:** Shreyas parked the video style (a separate skill is
coming) and said to do everything else without asking first. Done: the landing
page (`marketing/landing/`), the waitlist database, and the scripts, replies,
posting plan and results queries (`marketing/launch-kit.md`). Not live: it needs
the migration run and a host. Shreyas chose the public contact address.

New bar for step 4, replacing "50+ real assignments commented", since videos now
ask for the word CHUNK. A judgement, not a standard: after 12 videos, 100+ CHUNK
comments and 300+ page visits means keep going; under 20 comments means change the
hook or the idea. The page bar stays: 10%+ join and 100+ cut something.
Shreyas approves each step's result before the next.

1. **Brief.** One page on who Chunk is for, the promise, and words we can and
   can't use, drawn from existing docs. Every marketing skill reads it.
   (`product-marketing` skill)
2. **One sample video.** 15 to 20 seconds, vertical, made with code from the
   existing beaver poses. Readable with the sound off.
   - 0-3 s: "your 5-page essay is due friday" and a huge log lands
   - 3-7 s: the beaver chews it
   - 7-14 s: it splits into five real tasks, each with minutes
   - 14-18 s: "i'm building this. comment CHUNK for the app"
   Shreyas approves the look before any more are made.
3. **Landing page.** Try cutting an assignment, "in progress, not out yet", age
   check, waitlist email, free or $44.99 a year choice. Built and tested here;
   it goes live only when Shreyas says so. (`copywriting`, `cro`, `signup`)
4. **Video batch.** Turn the sample into a template where only the hook,
   assignment and tasks change. Shreyas's free model writes scripts from a
   prompt we supply; this session checks and renders them.
   (`social`, `video`)
5. **Post and count.** Shreyas posts and sends links to commenters. Results are
   judged against the bars above.

The page must be live before the first video is posted.
Needed from Shreyas later: which accounts to post on, and where to host the
page. Check on the real accounts whether a bio link and automatic replies are
available.
