# Step 1 — Screen and flow inventory (current app, read only)

Sources: `src/app/**` (routes), the header comment of each file, the hooks each
one calls, and the board frames in `old-board/` (rendered from
`design/board.html`). Board numbers are the board's own.

## Onboarding — `src/app/(onboarding)/` (a line you walk once)

| Board | Route | Purpose | Data (reads → writes) | Goes to |
|---|---|---|---|---|
| 2.1 Splash | `index.tsx` | Logo on orange while the session restores | session | welcome / home |
| 2.2 Welcome | `welcome` | First decision: Get started or I have an account | — | ai-consent, login |
| — | `ai-consent` | AI consent (not on board; brief §12) | → `ai_consent` | goals |
| 2.3 Goals | `goals` | Multi-select "what's getting in your way" | → draft.goals | profile |
| 2.4 Name + grade | `profile` | Name, grade, birth year, school | → draft.profile | classes |
| 2.5 Classes | `classes` | Pick or add classes | → draft.classes | study-style |
| 2.6 Study style | `study-style` | Chunk length, best time, time per day | → preferences | week |
| 2.7 Your week | `week` | Tap 7 bars light/normal/busy | → preferences.week | when-you-start |
| 2.8 When you start | `when-you-start` | ASAP / few days / day before | → preferences.start_style | what-goes-wrong |
| 2.9 What goes wrong | `what-goes-wrong` | Single choice (answer has nowhere to live) | — | daily-pace |
| 2.10 Daily pace | `daily-pace` | Minutes per day slider (duplicates 2.6) | → preferences | vs-alone |
| 2.11 With Chunk vs alone | `vs-alone` | Two-bar persuasion chart | — | progress-curve |
| 2.12 Progress curve | `progress-curve` | Fixed persuasion curve | — | paywall |
| 2.13 Import work | — (not built) | Photo / speak / type | — | — |
| 2.14 Building your plan | — (not built) | Checklist loader | — | — |
| 2.15 Your first plan | — (not built) | "10 hours became 21 chunks" | — | — |
| 2.16 Paywall | `paywall` | 7-day trial, yearly/monthly | billing seam (`usePro`) | login |
| 2.17 Log in | `login` | Google / Apple / Email | session | email, home |
| (2.18) | `email` | Email entry | → OTP send | verify, offline |
| (2.19) | `verify` | OTP code | session | home |

## The app — `src/app/(app)/` (where you live; dock: Home · Today · + · Progress · You)

| Board | Route | Purpose | Data | Goes to |
|---|---|---|---|---|
| 3.1 Home | `home` | Greeting, "N chunks left", stats, up next, classes | `useDraft`, `usePlan`, `useWork`, `useLogs` | focus, all-work, today |
| 3.2 Today — path | `today` | Winding dotted path of today's chunks + events | `usePlan`, `useOpenEvent` | focus, event |
| 3.3 Focus — running | `focus` | Countdown ring, pause / finish | `usePlan`, `useWork`, `useActive` | chunk-complete |
| 3.4 Chunk complete | `chunk-complete` | Celebration + stats + next | `usePlan`, `useWork` | today, home |
| 3.5 All work | `all-work` | Assignments by day, Upcoming/Done filter | `usePlan`, `useWork` | — |
| 3.6 Add assignment | `add` | Assignment or Event form | `useEvents`, work insert | chunked, chunk-failed |
| 3.7 Chunking moment | `chunked` | "2 hours became 5 chunks" | `usePlan`, `useWork` | today, add |
| — | `event` | Edit an event (this / all in series) | `useEvents` | back |
| 4.1 Scan to chunk | — (not built) | Camera scan of a sheet | — | — |
| 4.2 Ask Chunk | — (not built) | Chat with tutor | — | — |
| 4.3 Study modes | — (not built) | Flashcards / quiz / summary / audio | — | — |
| 4.4 Quiz, 4.5 Result | — (not built) | Quiz flow | — | — |
| 5.1 Progress | `progress` | All-time stats, by class | `useProgressStats` | — |
| 5.2 Profile | `you` | Name, streak, badges, connections | `useDraft`, `useProgressStats` | settings |
| 5.2a Settings | `settings` | AI toggle, restore, sign out | `useAiConsent`, `useSession` | welcome |
| 5.3 Empty state | (inside home/all-work) | Nothing due | — | add |
| 5.4 Urgent deadline | (home variant) | Red due-soon card | plan | focus |
| 5.5 Offline | `offline` | No network, Try again | — | back |
| 5.6 Something went wrong | `chunk-failed` | AI breakdown failed | — | add |
| — | `gallery` | Dev-only component gallery | — | — |

## Core flows

1. **First run:** splash → welcome → consent → 2.3–2.12 (ten questions and charts) → paywall → log in → home. Fourteen screens before the first useful thing.
2. **Add work:** + → add (form: title, class, due, hours, difficulty, notes) → chunking moment → today.
3. **Do work:** home "Start this chunk" or today path node → focus → chunk complete → today/home.
4. **Recover:** a missed chunk has no screen of its own; 5.4 urgent card offers "Do it now / Move to 7 PM".
5. **Review:** progress tab, profile tab → settings.

## Counts

35 board frames; 31 routes (13 app, 16 onboarding, `index`, `gallery`);
8 board frames not built (2.13–2.15, 4.1–4.5).
