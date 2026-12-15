# Step 1: `find-animation-opportunities` on the current app

## Recon

- **Libraries:** `react-native-reanimated` 4.5.1, `react-native-gesture-handler` and `expo-haptics` are installed.
- **Existing motion:** only three components move.
  - `Button.tsx:72-90` sinks on press, 100 ms in and 150 ms out (`tokens.press`).
  - `Toggle.tsx:37` moves its knob in 150 ms.
  - `Slider.tsx` drags.
- **Everything else is still.** Of the 33 files with a `Pressable`, only one reads `pressed`.
- **Personality:** a playful consumer app for students, with a mascot. It has room for a delight budget, but core loops repeat every evening.

**Frequency map**

| Frequency | Surfaces |
|---|---|
| Tens a day | Home, Today path, dock tabs, list rows |
| A few a day | Focus start and finish, Chunk complete, Add |
| Rare | Chunking moment (per new assignment), onboarding, empty state, streak milestones |

Values below are written for Reanimated. The web tokens they correspond to are
`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` and
`--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.

## Part 1: Opportunities table

| # | Location | Today | Purpose | Frequency | Suggested motion |
|---|---|---|---|---|---|
| 1 | Cards and rows: `all-work.tsx:134` card, Today path nodes (`PathNode.tsx`), home class rows, chips | No press state on 32 of 33 pressables; the tap gets no visual answer. | Feedback | Tens a day | On press-in: scale 1 → 0.97, `withTiming(…, { duration: 100, easing: Easing.bezier(0.23,1,0.32,1) })`. On release: 160 ms, same curve. Fire `haptics.select` on press-in. Reduced motion: opacity 1 → 0.7 instead of scale. |
| 2 | `chunked.tsx:64-67`, "2 hours became 5 chunks" | Everything appears at once. The planner's one "aha", the split, is never shown. | Explanation (and delight: rare) | Rare, once per assignment | 1) The hours number holds for 300 ms. 2) The chunk rows enter staggered: 60 ms apart, non-uniform (60/50/45…), `opacity 0 → 1` and `translateY 8 → 0`, 320 ms ease-out. 3) The CTA enters last. The CTA stays pressable throughout. Reduced motion: one 200 ms crossfade of the whole list. |
| 3 | `chunk-complete.tsx`, mascot and "Chunk 3 done!" | A static screen. | Delight (completion, a few a day) | A few a day | Mascot: `scale 0.9 → 1` with `withSpring({ duration: 500, dampingRatio: 0.7 })`, which is about 0.2 bounce. Fire `Haptics.notificationAsync(Success)` on mount. The stats fade in 80 ms later, 200 ms. No confetti: it's seen daily. Reduced motion: no scale, keep the haptic. |
| 4 | `today.tsx` and `PathNode.tsx`, node state after returning from focus | The finished node swaps from orange to green check with no bridge. You can't see which node just changed. | State indication | A few a day | On return only, for the one node that changed: the check scales 0.6 → 1, `withSpring({ duration: 400, dampingRatio: 0.75 })`. The next node's ring fades in 200 ms ease-out, 120 ms later. Reduced motion: an opacity crossfade, 200 ms. |
| 5 | `focus.tsx:146-153`, ring progress | The `ProgressRing` arc jumps once per second (`setInterval` 1000 ms). | Preventing a jarring change | A few a day (the screen stays open for 20–50 min) | Drive the arc from a shared value with `withTiming(next, { duration: 1000, easing: Easing.linear })` so it moves continuously on the UI thread. Leave the digits stepping (tabular figures). Reduced motion: keep it as is; it's already discrete. |
| 6 | Add flow (`add.tsx`) and the dock `+` | A push from the right, which reads as navigating to a place. | Spatial consistency | A few a day | Present Add as a sheet: `presentation: 'formSheet'` (native, `--ease-drawer` feel, about 400 ms) with swipe-down to dismiss. This uses the native transition, not a custom one. |

## Part 2: Rejected candidates

- **Dock tab switches.** A cross-fade or slide between tabs was rejected: tens a day, core navigation. iOS doesn't animate tab switches.
- **Home stat counters** (`home.tsx:242`, "55m focused, 148 all time") counting up on mount: rejected, because this is functional data the user reads every visit.
- **Onboarding page transitions** (2.3–2.12) with custom slides or parallax: rejected for speed. The native stack push already gives spatial direction, and a custom slide fights the edge-swipe back.
- **Focus countdown digits** rolling (odometer): rejected, because the digits change every second for 50 minutes, so the motion would be constant and distracting.
- **Progress bars** on All work cards filling on mount: rejected, because the list is seen tens of times a day and this is data, not news.

## Part 3: Verdict

This interface needs little motion, but it's missing the motion that matters.
Press feedback (#1) has the most leverage. It's the tens-a-day answer to "did
that register?", it's nearly invisible when right, and it already exists in
`Button`, just not anywhere else. #2 (the chunking moment) is the one place to
spend real choreography, because it shows the product's whole idea. For any
row, `improve-animations plan <suggestion>` turns it into an implementation
plan. In this redesign they become motion requirements for Step 2.
