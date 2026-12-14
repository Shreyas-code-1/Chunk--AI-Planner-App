---
name: Chunk
colors:
  chunk-orange: "#FA7814"
  orange-deep: "#C65E06"
  ink: "#3A2A20"
  ink-deep: "#211710"
  ink-soft: "#7A6A5E"
  cream-page: "#FFFBF5"
  card-white: "#FFFFFF"
  amber-wash: "#FBE3C4"
  done-teal: "#1E6F63"
  teal-wash: "#E0EFEC"
  hairline: "#F0E4D6"
  button-gray: "#F3ECE4"
  orange-tint: "#FFE9D6"
  tint-ink: "#A34A00"
  field-edge: "#E6D8C9"
  rail: "#EFE1D2"
  dot-empty: "#C9B6A3"
typography:
  display:
    fontFamily: Baloo 2
    fontSize: 34px
    fontWeight: 800
    lineHeight: 40px
  title1:
    fontFamily: Baloo 2
    fontSize: 28px
    fontWeight: 800
    lineHeight: 34px
  title2:
    fontFamily: Baloo 2
    fontSize: 22px
    fontWeight: 800
    lineHeight: 28px
  title3:
    fontFamily: Baloo 2
    fontSize: 20px
    fontWeight: 800
    lineHeight: 25px
  body:
    fontFamily: Nunito
    fontSize: 17px
    fontWeight: 600
    lineHeight: 22px
  subhead:
    fontFamily: Nunito
    fontSize: 15px
    fontWeight: 700
    lineHeight: 20px
  footnote:
    fontFamily: Nunito
    fontSize: 13px
    fontWeight: 700
    lineHeight: 18px
  caption2:
    fontFamily: Nunito
    fontSize: 11px
    fontWeight: 700
    lineHeight: 13px
  timer:
    fontFamily: Baloo 2
    fontSize: 64px
    fontWeight: 800
    lineHeight: 64px
    fontFeature: tnum
rounded:
  bubble: 20px
  bubble-tail: 6px
  card: 22px
  button: 16px
  control: 14px
  pill: 22px
  sheet: 28px
spacing:
  xs: 4px
  sm: 8px
  md: 10px
  lg: 12px
  xl: 16px
  screen: 16px
components:
  button-primary:
    backgroundColor: "{colors.chunk-orange}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    height: 50px
  button-secondary:
    backgroundColor: "{colors.button-gray}"
    textColor: "{colors.ink}"
    typography: "{typography.subhead}"
    rounded: "{rounded.control}"
    height: 44px
  chip:
    backgroundColor: "{colors.orange-tint}"
    textColor: "{colors.tint-ink}"
    typography: "{typography.subhead}"
    rounded: "{rounded.pill}"
    height: 44px
  bubble-chunk:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: 10px 14px
  bubble-student:
    backgroundColor: "{colors.chunk-orange}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.body}"
    padding: 10px 14px
  first-step:
    backgroundColor: "{colors.teal-wash}"
    textColor: "{colors.done-teal}"
    typography: "{typography.subhead}"
    rounded: 12px
    padding: 9px 12px
---

# Design System: Chunk (2026-12 revamp)

Source of truth for the new screens is the Claude Design canvas
https://claude.ai/artifact/Vsqh1Kn4x2m133kh8ZUw3v. For screens the revamp
has not reached yet, `design/board.html` still governs. The decision is in
`docs/decision-log.md` ("Revamp: the board is no longer final").

## Overview

**Creative North Star: "The study buddy who texts you."** Home is a chat
with Chunk. Tonight's plan sits inside the chat as one card. The student's
next move is always one orange button. Warm cream page, white cards, soft
shadows, a mascot who reacts. Calm by default; colour means "do this" (orange)
or "done" (teal).

Mode: Operate. The tool disappears into the task; delight is kept for first
run and "Done for tonight".

Anti-references: gamified dashboards with badges everywhere; calendar grids;
the old board's hard offset shadows and stroked text.

## Colors

### Primary
- **Chunk Orange** (#FA7814): the single action colour: primary buttons,
  the student's own bubbles, the current timeline dot, the composer send
  button. Never decoration.
- **Orange Deep** (#C65E06): selected tab icon (4.2:1 on white, passes for
  icons, not for small text).

### Secondary
- **Done Teal** (#1E6F63) on **Teal Wash** (#E0EFEC): finished things, and
  the "Start on page 214, question 7" first-step box (5.1:1).

### Neutral
- **Ink** (#3A2A20): all body text. **Ink Deep** (#211710): text on orange
  (5.1:1 on #FA7814).
- **Ink Soft** (#7A6A5E): secondary text, times, inactive tab labels (5.0:1
  on cream). Nothing lighter carries text.
- **Cream Page** (#FFFBF5), **Card White** (#FFFFFF), **Amber Wash**
  (#FBE3C4, mascot ground and notices).
- **Hairline** (#F0E4D6): separators only. **Button Gray** (#F3ECE4) fills
  secondary buttons; **Orange Tint** (#FFE9D6) with **Tint Ink** (#A34A00)
  marks Chunk's guesses.

### Named rules
- White text never sits on orange (2.7:1 fails).
- Colour never carries meaning alone: done rows are teal *and* say "Done";
  the current chunk is orange *and* the only open row.

### Dark appearance
Not designed. Open question in `docs/revamp-plan.md`. Until it exists, the
app pins light appearance rather than shipping a mechanical invert.

## Typography

Brand faces are pinned (Shreyas: "Keep both"): **Baloo 2** for titles,
**Nunito** for reading text. **Button labels and the composer use the system
font** (SF Pro), as iOS controls do (2026-12-15). They stand in for SF Pro, so they must follow
the iOS text-style roles and scale with Dynamic Type.

- **Display** 34/40 Baloo 800: celebration headline only ("Done for tonight").
- **Title 1** 28/34 Baloo 800: the current chunk ("Questions 7-12").
- **Title 2** 22/28 Baloo 800: screen header "Chunk", sheet titles.
- **Title 3** 20/25 Baloo 800: card titles ("Done Thursday, a day early").
- **Body** 17/22 Nunito 600: chat bubbles, composer, primary button (800).
- **Subhead** 15/20 Nunito 700: row titles, secondary buttons, meta.
- **Footnote** 13/18 Nunito 700: times, durations, helper lines.
- **Caption 2** 11/13 Nunito 700 (800 selected): tab labels. The floor.
- **Timer** 64 Baloo 800, tabular figures.

Weight rule: 600 for reading, 700 for labels, 800 only for titles and the
primary button. If everything is bold nothing is.

## Layout

- 16 pt screen margins; 10 pt between chat items; 16 pt card padding.
- Home order: header, one Chunk bubble, the Tonight card (current chunk open,
  later chunks as one-line rows on a dotted rail), one reminder line,
  composer, tab bar.
- Actions that act on a chunk live inside that chunk.
- **Small phones (375x667) and large text:** the Tonight card scrolls inside
  the chat; the current chunk is never truncated; later rows collapse to
  "+2 more tonight" before the Start button leaves the screen. At accessibility
  sizes the two secondary buttons stack. Portrait iPhone only (`app.json`).

## Elevation & depth

Soft and ambient only: bubbles `0 4 14 rgba(58,42,32,0.08)`, cards
`0 6 20 rgba(58,42,32,0.08)`. In RN that is `shadows.elevation`; the board's
`shadows.hardEdge` is not used on revamp screens.

## Shapes

Bubbles 20 with a 6 pt tail corner (top-left for Chunk, top-right for the
student). Cards 22. Primary buttons 16. Secondary buttons 14. Chips and pills
22 (full). Bottom sheets 28 top corners.

## Components

Button system (2026-12-15, replaces the outlined buttons): iOS button
styles, labels in the system font (SF Pro, semibold), no outlines.

- **Filled** (one per screen): orange capsule, 50 pt, ink-deep SF 17/600
  label, optional 14 pt play glyph. Start, Add to plan, Keep going, Turn on
  reminders.
- **Gray**: warm grey `#F3ECE4` capsule, 44 pt, ink SF 15/600. Secondary
  choices: In 15 min, Tomorrow, Move to 6:10, example lines. 50 pt / 17 when
  it sits beside a filled button (Change days).
- **Tinted pop-up**: orange tint `#FFE9D6`, text `#A34A00` (5.1:1), SF 15/600,
  up/down chevron. Only for a value Chunk guessed that the student can change
  ("About an hour", "Feels meh"); opens a menu.
- **Plain**: no fill, `#A34A00` SF 17/400. Dismissive choices ("Not now").
- **Composer**: white 44 pt capsule field, 1 pt `#E6D8C9` edge (the only
  outlined control: it is a text field), SF 17 regular placeholder. Send is a
  34 pt circle, greyed (`#EFE4D8`) while empty, orange with an ink arrow once
  there is text.

- **Timeline row:** 38 pt time column, 14 pt dot column with a 2 pt rail,
  title and duration. The current row expands: Title 1, meta, first-step box,
  Start, then "In 15 min" and "Tomorrow".
- **Notice** (reminders off): amber wash, bell-off icon, one sentence, a
  white "Turn on" button.
- **Notifications:** system appearance only. Title, body, the Chunk app
  icon. Actions (Start now, In 15 minutes, Tomorrow) come from the system
  long-press menu. Nothing custom-drawn.
- **Icons:** SF Symbols in the build (`expo-symbols`); the canvas uses stroke
  SVG stand-ins.

## Motion

- Press-in: scale 0.97 over 100 ms plus `haptic('light')` through
  `src/lib/haptics`, fired on press-in.
- Timeline: when a chunk finishes, its row collapses and the next row opens,
  220 ms ease-out, with a 120 ms teal fill of the finished dot.
- New chat messages fade and rise 8 pt, 180 ms. No typing-dots delay: never
  fake work.
- Sheets use the system presentation.
- Done for tonight: the cheering mascot does one 400 ms hop, once per night.
- Reduce Motion: every movement becomes a 150 ms crossfade; the hop is
  skipped.

## Do's and Don'ts

- Do name the pages or questions in every chunk.
- Do keep one orange button per screen.
- Do let Chunk guess and the student correct it, instead of asking first.
- Don't put white text on orange, or text lighter than Ink Soft.
- Don't use hard offset shadows, gradients or emoji icons on revamp screens.
- Don't draw custom notification UI.
- Don't guilt-trip: a missed chunk is "No problem, there's still room
  tonight", with a one-tap move.
