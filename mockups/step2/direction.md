# Step 2: Design direction (light mode). **Waiting for your OK.**

**What this is built from:**
- **Step 1 findings:** `step1/top-10-problems.md`
- **Skills:** `apple-design`, `taste-skill` (its deal and its checks), `emil-design-eng`, `ask-emil` (read as a router; it is user-only), `animation-vocabulary`, `choreograph`
- **Component reference:** the react-native-reusables source (substitute for the shadcn MCP)

**What it is built for:** the screens and flows of the old design, not its look, per your answer 2.

**Hero prototype:** `step2/hero-tonight.html`, with screenshots `hero-tonight-390.png` and `-430.png`.
**Tokens:** `mockups/tokens.css`.

## 1. The idea in one line

**Tonight is a conversation with Chunk, and the plan sits inside it.** Each part
of the screen has one job:
- **Chunk** says the one thing to do now.
- **The dotted timeline** shows the rest of the evening.
- **The composer** at the bottom adds work in one line.
- **Orange** marks only "Chunk" and "the next action".

## 2. Palette (light)

Warm neutrals carry the screen. The orange stays the brand but keeps a single job,
which answers top-10 problem #2 and the "isolation effect" in your video 1.

| Token | Hex | Job | Contrast |
|---|---|---|---|
| `--bg` | `#F7F3EE` | Screen ground (warm, never `#FFF`) | — |
| `--surface` | `#FFFDFA` | Cards, sheets, the composer field | — |
| `--fill` | `#EFE8E0` | Chunk's bubble, secondary button, chips | — |
| `--separator` | `#E4DBD1` | Hairlines, timeline dots (decorative) | 1.5:1, decorative only |
| `--label` | `#2B211B` | Primary text | 14.2:1 on bg |
| `--label-2` | `#6E625A` | Secondary text, inactive tabs | 5.3:1 on bg, 4.9:1 on fill |
| `--label-3` | `#8F8279` | Disabled, ≥18 pt only | 3.7:1 |
| `--brand` | `#FA7814` | Primary button fill, Chunk, the "now" node | — |
| `--on-brand` | `#2B211B` | Text on orange | 5.8:1 (white fails at 2.7:1) |
| `--brand-text` | `#B4530A` | Orange as text: links, selected tab | 4.6:1 on bg |
| `--brand-tint` / `--on-brand-tint` | `#FFE9D6` / `#A34A00` | Pop-up and tinted buttons | 5.05:1 |
| `--done` / `--done-tint` | `#1F7A6C` / `#E2F0EC` | Finished chunks | 5.1:1; white on it 5.2:1 |
| `--due` / `--due-tint` | `#9A6200` / `#FFF1D6` | Due soon, gently: the urgent card is no longer red | 4.6:1 |
| `--danger` | `#B4302A` | Destructive actions only | 6.1:1 |

Every text pair passes 4.5:1. Dark mode comes after you approve the main screens.

## 3. Type

- **SF Pro carries all of the UI.** Body, labels and buttons follow the iOS Dynamic Type "Large" defaults, so text scales with the reading-size setting.
- **SF Pro Rounded is used for display only:** the large title, big numbers and Chunk's celebration moments. It's friendly like the mascot and costs nothing to load.
- **Baloo 2 and Nunito would be retired.** The mockups fall back to Inter where SF isn't installed, so screenshots taken here read close to the iPhone.

| Style | Size / leading | Weight | Used for |
|---|---|---|---|
| Large Title | 34 / 41 | Bold, Rounded, −2% tracking | Tab titles ("Tonight") |
| Title 1 | 28 / 34 | Bold, Rounded | Celebration, big numbers |
| Title 2 | 22 / 28 | Bold, Rounded | Sheet titles |
| Title 3 | 20 / 25 | Semibold | Section heads ("Tonight's plan") |
| Headline | 17 / 22 | Semibold | Buttons, the current chunk |
| Body | 17 / 22 | Regular | Rows, chat |
| Callout | 16 / 21 | Regular | Chunk's bubble |
| Subhead | 15 / 20 | Regular | The date line |
| Footnote | 13 / 18 | Regular | Meta, times (tabular figures) |
| Caption 2 | 11 / 13 | Medium | Tab labels: **the floor** |

The old app used nine sizes between 9.5 and 13.5 pt. The new one uses three small steps.
There are no uppercase tracked labels anywhere.

## 4. Space, radii, depth, materials

- **Grid:** 4 pt (4, 8, 12, 16, 20, 24, 32, 40). Screen margin 16. Every target is at least 44 pt.
- **Radii:** chip 8, control 12, card 20, sheet 28, buttons a capsule (999).
- **Depth comes from fills, not shadows.** Only floating layers (the current chunk card, sheets, the composer) carry `--elev-float`: `0 8 24 rgba(43,33,27,.10)` plus a 1 px contact shadow. The hard-edge offset shadow is gone.
- **Material:** the composer and tab bar sit on one bar material, `rgba(247,243,238,.78)` with `blur(20) saturate(180%)`, so content scrolls under it. Reduced Transparency makes it solid.

## 5. Motion language

These names come from `animation-vocabulary` (quoted terms). The values come from
`emil-design-eng` and `apple-design`, the plan from `choreograph`, and the gate from
Step 1's `find-animation-opportunities`.

| Moment | Term | Values | Reduced motion |
|---|---|---|---|
| Every tap (button, row, node) | **Press / Tap feedback** | scale 0.97, 100 ms in, 160 ms out, `--ease-out` `cubic-bezier(.23,1,.32,1)`. Haptic fires on press-in, same frame | Background tint, no scale |
| Add, Later, Reminders open | **Slide in** as a native **sheet**, with **Swipe to dismiss** | System `formSheet`, about 420 ms `--ease-drawer`. Flick velocity above 0.11 dismisses | Crossfade, 200 ms |
| "2 hours became 5 chunks" | **Stagger** of **Fade in** + 8 pt rise | Rows 0/60/110/150/180 ms (shrinking gaps), 320 ms each. The total stays under 520 ms; it's a rare moment | All at once, 200 ms fade |
| Chunk finished, back on Tonight | **Pop in** (check) then **Crossfade** (next node) | Check spring with damping 0.75, response 0.4; the next node's ring 200 ms ease-out, 120 ms later | Opacity only |
| One-tap replan | **Layout animation** | Rows move to their new times, spring damping 1.0, response 0.35, all together with no stagger. The moved chunk leads | Instant, plus an announcement |
| Focus ring | **Interpolation** (arc) + **Stepped animation** (digits, **Tabular numbers**) | Arc runs `linear` over each 1 s; digits step | The arc steps too |
| Chunk done screen | **Scale in** with **Bounce** (mascot) | 0.9 → 1, spring damping 0.7. Success haptic | Haptic only |

**Never animated:**
- Tab switches.
- Stat numbers (no **Number ticker**).
- Progress bars filling on mount.
- Anything opened from the keyboard.

**Choreography of Tonight's first paint** (built into the prototype): one entrance per container.

| Element | Role | Starts | Motion |
|---|---|---|---|
| Title block | Lead | 0 ms | fade + 8 pt rise, 320 ms |
| Chunk's message | Lead (content) | 40 ms | fade + 8 pt rise |
| Plan heading | Support | 90 ms | fade + 8 pt rise |
| Timeline rows | Support | 120 / 150 / 175 / 200 / 220 ms | fade + 6 pt rise; the current card rises 10 |
| Composer, tab bar | Static | — | — |

Feel check, for Step 4: scrub frames 0–300 ms. The rows should read as one wave
down the dotted line, not a queue. Everything stays tappable from the first frame.

## 6. Components: react-native-reusables

The shadcn MCP isn't connected. The source was pulled from
`founded-labs/react-native-reusables@7df9e76`. Its 33 components are: accordion,
alert-dialog, alert, aspect-ratio, avatar, badge, button, card, checkbox,
collapsible, context-menu, dialog, dropdown-menu, hover-card, icon, input,
label, menubar, popover, progress, radio-group, select, separator, skeleton,
switch, tabs, text, textarea, toggle-group, toggle and tooltip.

| Chunk part | RNR component | Restyle |
|---|---|---|
| Primary / secondary / plain buttons | `button` (default, secondary, ghost) | Capsule, 50 pt, Headline, sentence case; `--brand` with ink text |
| Current-chunk card, Work rows | `card` | `--surface`, r20; elevation only when floating |
| Chunk avatar | `avatar` | 36 pt circle on `--brand-tint` |
| Class dot + label, "Due Fri" | `badge` | Tinted (`--due-tint`), r8, Footnote |
| Upcoming / Done on Work | `tabs` as an iOS segmented control | 32 pt track in `--fill`, white thumb |
| Composer | `textarea` (auto-grow) | r22 field on the bar material |
| Settings toggles | `switch` | System green / tint |
| Delete assignment | `alert-dialog` | Native alert copy |
| Long-press on a chunk (move, skip, edit) | `context-menu` | Native menu |
| Loading Tonight | `skeleton` | Rows match the final layout; no shimmer |
| Assignment progress | `progress` | Single bar plus "3 of 60" above 12 chunks (break-ui #2) |

**Gaps RNR doesn't cover**, which go to `/pick-ui-library`:
- bottom sheet with detents
- swipe actions on rows
- toast / undo banner
- date & time picker
- the dotted timeline (custom)
- the tab bar (expo-router native tabs)
- SF Symbols (`expo-symbols`)
- haptics (`expo-haptics`, already installed)

`/pick-ui-library` can only be run by you (see questions).

## 7. Proposed screen list

Five changes to the information architecture:
- **Three tabs: Tonight, Work and You.** The `+` leaves the tab bar.
- **Add lives in the composer** and becomes a sheet.
- **Home and Today path merge into Tonight.**
- **Progress and Profile merge into You.**
- **The urgent card and the missed-chunk case become states of Tonight.**

**Main screens, built first (8):**

| # | Screen | Replaces | Notes |
|---|---|---|---|
| 1 | **Tonight** (hero) | 3.1 Home, 3.2 Today path, 5.4 Urgent, 5.3 Empty | Chunk's line + timeline + composer |
| 2 | **Add** (sheet) | 3.6 Add, 3.7 Chunking moment, 5.6 Error | One line → parsed preview → "2 hours became 5 chunks", inside the sheet |
| 3 | **Focus** | 3.3 Focus | Calm, warm ground, not the orange gradient |
| 4 | **Chunk done** | 3.4 Chunk complete | Sheet over Focus, then back to Tonight with the check popping |
| 5 | **Replan** | (new) | One tap: "Missed one? Here's tonight, rebuilt" with a before/after timeline |
| 6 | **Work** | 3.5 All work | Grouped by due day, segmented Upcoming / Done |
| 7 | **Reminders** | (new, approved) | Due-style repeating nudges |
| 8 | **You** | 5.1 Progress, 5.2 Profile | Metric first (video 1); Settings pushed from here |

**Later batch:**
- **Onboarding, cut from 14 screens to about 6:** welcome → consent → classes → your week → first add → your first plan.
- **The rest:** paywall (after the first plan), log in, email, verify, settings, event edit, offline, scan, ask Chunk, study modes, quiz and result.

**Proposed to remove:**
- 2.9 What goes wrong: its answer has nowhere to live.
- 2.10 Daily pace: it duplicates 2.6.
- 2.11 and 2.12 charts: the persuasion moves to the paywall.
- The `+` tab.

## 8. Not done in Step 2, and why

| Skill | Status |
|---|---|
| `/prototype` | `disable-model-invocation`: only you can run it. I built the hero screen as a single direction, not its multi-variant picker. |
| `/pick-ui-library` | User-only. The gaps above are listed for it. |
| `/ask-emil` | User-only. I read its SKILL.md as a router; it routed to exactly the skills used here. |
| `/review-animations`, `/learn-taste` | User-only. Needed in Steps 4 and 6. |
| taste-skill `gate.mjs` / `consistency.mjs` | Built for websites (1440 sections, photographs). Its palette deal (blue-black, teal, mint) doesn't fit a mascot app, so I kept Chunk's orange. Its type deal suggested "funnel" for friendly consumer apps; I chose SF Rounded instead to stay native. Its gate runs in Step 4, with waivers for the web-only checks. |
