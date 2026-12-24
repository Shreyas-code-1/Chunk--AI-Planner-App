# What's left before Chunk is complete

Snapshot 2026-12-24, from `main` at `ba4685c` (replaces the 29 Sep snapshot,
which predated the 1 Oct merges). Open questions stay numbered as in
`v2-and-remaining-screens-questions.md`. Rejection risks and the store-side
checklist are in `v1-readiness.md`; this file does not repeat their detail.

## Done since the last snapshot
- Real email sign-in (OTP), Apple/Google sign-in (browser OAuth), RevenueCat
  offerings/purchase/restore, identity sync (1 Oct merge). All billing and
  Apple/Google UI is hidden or explained in Expo Go via `isBillingAvailable()`.
- Local persistence on the phone: work, onboarding draft and progress, logs,
  username, AI consent, events (1 Oct and 7 Oct).
- EAS Update: Expo Go opens the app with no dev server (`npm run publish`).
- Events: fixed-time blocks, + screen tabs, event form, Today's Path (7 Oct).
  **Not yet published** — run `npm run publish` for the Expo Go link to show it.
- Log out on Profile. AI consent screen.

## Blockers before App Store submission
1. **Paywall copy** sells AI features that don't exist. Build them or rewrite.
2. **Account deletion** (Q2) — not built. Required by Apple 5.1.1(v).
3. **Privacy policy / terms** — `PRIVACY_POLICY_URL` is an example.com placeholder.
4. **Cloud sync** — data is phone-only; Log in copy claims "save across
   devices". Needs Supabase read/write in `src/api`. Not verified whether
   migrations `0002`/`0003` have been run on the live project.
5. **Real purchases untested** — needs an EAS dev/production build and a
   sandbox buy/restore.
6. **Unused mic permission** from the `expo-audio` plugin in `app.json`.
7. **Ownership**: bundle id `com.caidenn2.chunk` is permanent once submitted;
   decide it. EAS project is now `shreyas_chunk`.

## Features not built
- Section 4 AI tutor (4.1–4.5): no Edge Functions exist yet.
- Notifications/reminders (Q1): `expo-notifications` installed, unused.
- Preferences screen (Q1, no frame); Classroom/Canvas import (Q4).
- Focus midpoint pause (Q16); engine messages with no frame (Q9);
  bedtime question in onboarding (Q6, default 10:30 PM).
- Real streak (currently 0-or-1 placeholder).
- Adaptive learning built but off (`LEARNING_ENABLED = false`).

## Decisions still open
- Q7, Q8, Q10–Q15 (see the questions file). 51 `TODO(design)` markers in `src/`.

## Code health
- 6 lint errors (`react-hooks/*`), listed in `v1-readiness.md`.
- `npm audit`: build-tooling only; `npm audit fix` clears the high one.
- Fresh cloud containers have no `node_modules`: run `npm install` before
  `npm test` / `npm run typecheck`. Last verified green: 517 tests, 1 Oct
  (events added tests since; not re-run in this snapshot).

## Suggested order
Publish events → paywall copy, privacy policy, mic permission (quick) →
account deletion → Supabase sync → EAS production build + sandbox purchase →
notifications → section 4 → TestFlight.
