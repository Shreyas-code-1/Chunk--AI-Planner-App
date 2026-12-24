# Launch kit

Everything for the demand test except the video style, which waits for Shreyas's
video skill. Who we're talking to and what we never claim:
`.agents/product-marketing.md`. Pass and fail bars: `docs/demand-tests.md`.

## 1. Put the page live
Nothing is live yet. In order:

1. **Database.** Supabase dashboard, SQL Editor, paste all of
   `supabase/migrations/0004_waitlist.sql`, Run.
2. **Contact address.** Pick an email that can be public. Students use it to ask
   to be removed. Don't use a personal one.
3. **Build** with the project URL, the publishable key (never the secret one) and
   that address:

   ```bash
   EXPO_PUBLIC_SUPABASE_URL=... EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=... WAITLIST_CONTACT=... node marketing/landing/build.js --live
   ```

4. **Host** `marketing/landing/out/index.html`. It is one file, so any static host
   works.
5. **Try it on a phone.** Join with your own email, see the row in Supabase, press
   "Take me off the list", see it go.

## 2. Links
Add `?from=` for the app and `&h=` for the headline.

| Use | Ending |
|---|---|
| TikTok bio | `?from=tiktok` |
| Instagram bio | `?from=instagram` |
| YouTube | `?from=youtube` |
| Headline B, "Stop starting at 11 pm." | `&h=b` |
| Headline C, "Can't start? Cut it up." | `&h=c` |

Start with the normal headline. Try B and C later, one week each.

## 3. Profile
**Name:** Chunk
**Bio:** cuts big assignments into small pieces. building it now, not out yet
**Pinned comment:** it's not out yet! you can try cutting up an assignment at the link in bio

## 4. Replying to comments
| They say | Reply |
|---|---|
| CHUNK | it's not out yet, but you can cut up a real assignment at the link in my bio. there's a list there if you want to know when it's ready |
| is it free | there'll be a free version with 3 assignments at a time |
| when does it come out | no date yet, i'm still building it |
| android? | iphone first |
| just use chatgpt | fair, it can make the list. this puts the pieces on days and moves them when you miss one |
| does it do the homework | nope, you still do it. just in smaller pieces |
| i'm 11 / 12 | you can use the page, but the list is 13 and up |
| what assignment should it cut up next? | (ask this yourself on slow days; the answers are your next videos) |

Reply in public. Don't start private chats with students, and don't ask anyone
for their name, school or teacher. If a tool sends the link automatically, it
sends only the link and the "not out yet" line.

## 5. Prompt for the free model
Paste this, then ask for ten at a time.

```text
You write very short videos for Chunk, an iPhone app I'm still building. Chunk is
a beaver who cuts a big assignment into small pieces and shows which one to do
tonight. The viewer is a US high schooler with something big due and nothing done.

Write 10 scripts. For each one give:
HOOK: up to 9 words, on screen from the first second. Name one real assignment.
TWIST: up to 8 words. A true, funny detail about not having started.
PIECES: 4 to 6 steps in order, up to 5 words each. A student could start the
first one in ten seconds. Real steps, not "research" or "work on it".
TONIGHT: up to 6 words about doing only the first piece.
CAPTION: up to 15 words, plus 3 plain hashtags.
Every video ends with: "comment CHUNK for the app. i'm building it right now.
it's not out yet"

Voice: lowercase, one student talking to another. Joke about the situation, never
about the student. No exclamation marks, emojis or forced slang.

Never say or hint: better grades, that it does the homework, that it's out, a
release date, how many people use it, reviews, limited spots, ADHD or any
condition, or that no other app does this. Never use a real school or teacher.

Use a different subject and a different kind of hook each time: a deadline, a
time of night, something the teacher said, a group project, a lie we tell
ourselves.
```

Bring back the ones you like. They get checked against the brief here.

## 6. Twelve scripts to start with
| # | Hook | Twist | Pieces | Tonight |
|---|---|---|---|---|
| 1 | your 5-page essay is due friday | so far you have the title | pick 3 main points / find your quotes / write pages 1 and 2 / write pages 3 and 4 / last page, then fix it | just the 3 points |
| 2 | "i'll start at 8" | it's 8:04, so now it's 9 | open the doc / write one bad sentence / finish the first paragraph / do the next two / fix it | just open the doc |
| 3 | the lab report from two weeks ago | the lab was fun. the report is not | find your data / write the method / make the results table / explain the results / conclusion | just find the data |
| 4 | group project. four people. one is you | the group chat died tuesday | list every part / put a name on each / do your slides / join them up / practice once | just make the list |
| 5 | bio test on units 4 to 6 | you remember unit 4 as a color | list the topics / quiz yourself once / practice what you missed / quiz again / redo the hard ones | just list the topics |
| 6 | you have to read 90 pages by monday | you've read the back cover | read to page 20 / 20 to 45 / 45 to 70 / finish it / write 3 notes | just 20 pages |
| 7 | "it's only 30 math problems" | problem 1 has parts a to f | do the easy ones / next eight / next eight / the ones you skipped / check them | just the easy ones |
| 8 | the history project worth a whole test | you have a poster board. it's blank | pick the topic / find 3 sources / write the captions / print and glue / check the rubric | just pick the topic |
| 9 | the teacher said "you've had three weeks" | you did have three weeks | read the instructions / pick a topic / write a messy half / write the rest / fix it | just read the instructions |
| 10 | spanish oral on thursday | you can say hello very well | write 6 sentences / look up the words / say it out loud / say it without looking / time it | just 6 sentences |
| 11 | sunday, 9:40 pm | you just remembered the reading response | read the prompt / find one quote / write 5 sentences / add the quote / read it once | just the prompt |
| 12 | three things due the same day | you cleaned your room instead | list all three / start the shortest / first piece of the next / first piece of the last / finish them in order | just the list |

## 7. First two weeks
1. Page live and tested before the first video.
2. One video a day for 12 days, same accounts. Answer comments for the first hour.
3. Change one thing at a time, and the hook first. After six videos, make more of
   whichever hook got the most CHUNK comments per 1,000 views.
4. On days 7 and 14, run `marketing/results.sql` and fill in the table below.

| Video | Date | App | Views | CHUNK comments | Page visits that day | Joins that day |
|---|---|---|---|---|---|---|

Copy real comments, word for word and without names, into "Real student quotes" in
the brief. Those become the next hooks.

## 8. When Chunk is ready
Send the list one email, then stop:

> **Subject:** chunk is out
>
> You asked to know when Chunk was ready. It is: [App Store link]
>
> Free for 3 assignments at a time. Add the one you've been avoiding first.
>
> This is the only email you'll get about this. Your address will be deleted from
> the waitlist after it's sent. Reply if you'd rather not hear from us again.

Commercial email rules also need a postal address and a way to opt out, so check
those before sending.
