# Step 1: `break-ui` on the current UI (3.1 Home header + 3.5 All work)

**How it was tested.** The harness is `step1/break-ui/index.html`. It is a web
replica of `home.tsx` and `all-work.tsx`, with styles, initials logic, plural
strings and the segment bar copied from the source, and Yoga's defaults mirrored.

**Data and states.** Data enters only through `FIXTURES`. The toggle (`?data=`)
has five states: Demo data, Worst case, Empty, One and 1,000 rows. Width
override is `&w=320`.

**What was checked.** Each state was checked at 390, 320 and 430 px, and Demo
and Worst also at 200% zoom. The screenshots are `step1/break-ui/shot-*.png`.

**How the findings were verified.** Findings were checked in Chromium, on a
replica rather than a device. Where React Native would differ, the row says so.

## Part 1: What broke

| # | Severity | Field | Worst-case value | What happens | Fix |
|---|---|---|---|---|---|
| 1 | Broken | avatar initials | `🦊 Aleksandra Wiśniewska-Kowalczyk` | The avatar renders `�A`, because `part[0]` takes half a surrogate pair. Empty name gives an empty orange circle. | Take initials from grapheme clusters (`Intl.Segmenter`) and skip non-letters. Fall back to the mascot glyph. `home.tsx:65-72` |
| 2 | Broken | segment bar | 60 chunks (1,200 min at 20 min each; the schema allows `estimated_minutes` ≤ 1200) | Segments shrink to 0.3 px at 390 and 0 px at 320, so progress can't be read. At 24 chunks the bar becomes dots. | Cap segments at about 12; above that, use one continuous bar plus "3 of 60". `all-work.tsx:160-170` |
| 3 | Ugly | `title` | A 120-character AP Lang essay title | The title wraps to 4 lines (8 at 320). The class chip and the % stay vertically centred and look adrift. | Top-align the row (`alignItems: 'flex-start'`). Clamp the title to 2 lines (`numberOfLines={2}`) with the full title on the detail. `all-work.tsx` `cardRow` |
| 4 | Ugly | `minutesLeft` | 1180 | Shows "1180 min" with no rollup and no separator. | Format as "19 h 40 m" through one duration helper. `all-work.tsx:155` |
| 5 | Ugly | greeting | `Aleksandra Wiśniewska-Kowalczyk` | "Hi …" wraps to 4 lines of 22 pt display type, and the "Chunk says" card drops by 90 px. | Greet by first name only, with `numberOfLines={1}`. `home.tsx:86` |
| 6 | Ugly | streak | 1284 | Shows "🔥 1284" with no thousands separator. | Use `Intl.NumberFormat`. Home streak pill. |
| 7 | Ugly | `title` | `Differentialgleichungsübungsaufgaben` | The word breaks mid-word with no hyphen. | Set `textBreakStrategy`/hyphenation where available; otherwise accept it (rare). |
| 8 | Ugly | `title` | `Problem set 7 (Q1–Q40)\nshow all work` | The newline from a pasted title doubles the row height. | Collapse whitespace on save. `add` form. |
| 9 | Fragile | `title`, `display_name`, class `name` | — | No length limit in the schema (`text`, only a non-blank check) or in the inputs (no `maxLength`). | Set matching limits in the DB and the form, e.g. title 120, name 60. `0001_init.sql:31,70,88` |
| 10 | Fragile | list length | 1,000 assignments | The page renders all 12,080 nodes at once (`ScrollView`). It's fine at today's scale, slow at a semester's. | Use a `SectionList`/`FlatList` grouped by day. `all-work.tsx` |

At 200% zoom (Dynamic Type stand-in), titles reach 13–100 lines in a
390-pt column, and nothing overflows horizontally. RN with Dynamic Type at
AX5 behaves the same: the screen becomes a very long scroll.

## Part 2: Decisions for you

- **Long titles: wrap or clamp?** I recommend clamping to 2 lines in lists and showing the full title on the detail. A title is identity, but the due date and the progress matter more in a list.
- **What does a 60-chunk assignment look like?** I recommend a single bar plus "3 of 60" above 12 chunks. Segments only read as "chunks" while you can count them.
- **Greeting:** I recommend "Hi Aleksandra" (first word of the display name). A full legal name doesn't sound like a friend talking.

## Part 3: What held up

- **Plurals** are correct everywhere tested: "1 chunk left", "3 chunks done", "CHUNK SAYS · 1 CHUNK LEFT".
- **No horizontal overflow** at 320 px, even with unbreakable strings: RN wraps them and `flex: 1` shrinks.
- **Class chips** use `abbrev`, which the DB constrains to 1–4 characters, so long class names can't reach the chip.
- **Usernames** are capped at 20 (`UsernameLine.tsx:41`).
- **Empty and One:** both render sensibly. The empty list shows its line, and "1 chunk" is singular.

The toggle is at `mockups/step1/break-ui/index.html?data=demo|worst|empty|one|huge`.
The fixes are not applied: this is the old design and the user chose to start
from scratch. Each break becomes a requirement for the new screens (Step 3).
