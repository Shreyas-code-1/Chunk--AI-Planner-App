# Free typefaces for Chunk

Method. All facts marked "package inspection" come from the packages downloaded with `npm pack` on 2026-12-24, read with fontTools (metrics, character map) and measured in Chromium (digit widths). Visual judgements come from looking at Chromium renders on Linux, not at an iPhone. 44 families were unpacked and rendered. Images are in the session scratchpad and are temporary: `/tmp/claude-0/s/091288639147/scratchpad/fonts/compare.png` (8 display finalists) and `/tmp/claude-0/s/091288639147/scratchpad/fonts/pairing.png` (6 pairings in a mock screen).

## Which display and body faces make the shortlist, and what does each support?

### Takeaway
Recommended pairing: **Paytone One for display, Onest for body and UI**. If several display weights are needed, use Gabarito with Schibsted Grotesk instead.

### Cited Findings
Every family below is listed as `OFL` in the Google Fonts repository metadata, has a published `@expo-google-fonts` package, and ships static TTF files (no `fvar` table). "Width axis" describes the upstream Google Fonts family, not the package.

Display candidates, in order of preference:

| Google Fonts name | npm package, version | Weight exports | Upstream axes (width axis?) | Tabular numerals | Sources |
|---|---|---|---|---|---|
| Paytone One | `@expo-google-fonts/paytone-one` 0.4.2 | 400Regular only (drawn heavy) | static (no) | yes, with `tnum` | [metadata](https://github.com/google/fonts/blob/main/ofl/paytoneone/METADATA.pb), [npm](https://www.npmjs.com/package/@expo-google-fonts/paytone-one) |
| Gabarito | `@expo-google-fonts/gabarito` 0.4.2 | 400, 500, 600, 700, 800, 900 | wght (no) | yes, with `tnum` | [metadata](https://github.com/google/fonts/blob/main/ofl/gabarito/METADATA.pb), [npm](https://www.npmjs.com/package/@expo-google-fonts/gabarito) |
| Rowdies | `@expo-google-fonts/rowdies` 0.4.2 | 300, 400, 700 | static (no) | **no** | [metadata](https://github.com/google/fonts/blob/main/ofl/rowdies/METADATA.pb), [npm](https://www.npmjs.com/package/@expo-google-fonts/rowdies) |
| Bricolage Grotesque | `@expo-google-fonts/bricolage-grotesque` 0.4.2 | 200, 300, 400, 500, 600, 700, 800 | opsz, wdth 75-100, wght (**yes**) | yes, with `tnum` | [metadata](https://github.com/google/fonts/blob/main/ofl/bricolagegrotesque/METADATA.pb), [npm](https://www.npmjs.com/package/@expo-google-fonts/bricolage-grotesque) |
| Rubik | `@expo-google-fonts/rubik` 0.4.2 | 300 to 900, plus italics | wght (no) | yes, with `tnum` | [metadata](https://github.com/google/fonts/blob/main/ofl/rubik/METADATA.pb), [npm](https://www.npmjs.com/package/@expo-google-fonts/rubik) |
| Titan One | `@expo-google-fonts/titan-one` 0.4.1 | 400Regular only (drawn very heavy) | static (no) | **no** | [metadata](https://github.com/google/fonts/blob/main/ofl/titanone/METADATA.pb), [npm](https://www.npmjs.com/package/@expo-google-fonts/titan-one) |
| Lilita One | `@expo-google-fonts/lilita-one` 0.4.1 | 400Regular only (drawn heavy) | static (no) | **no** | [metadata](https://github.com/google/fonts/blob/main/ofl/lilitaone/METADATA.pb), [npm](https://www.npmjs.com/package/@expo-google-fonts/lilita-one) |
| Tilt Warp | `@expo-google-fonts/tilt-warp` 0.4.2 | 400Regular only (drawn bold) | XROT, YROT (no) | **no** | [metadata](https://github.com/google/fonts/blob/main/ofl/tiltwarp/METADATA.pb), [npm](https://www.npmjs.com/package/@expo-google-fonts/tilt-warp) |

Body and UI candidates, in order of preference:

| Google Fonts name | npm package, version | Weight exports | Upstream axes (width axis?) | Tabular numerals | Sources |
|---|---|---|---|---|---|
| Onest | `@expo-google-fonts/onest` 0.4.2 | 100 to 900, no italic | wght (no) | yes, with `tnum` | [metadata](https://github.com/google/fonts/blob/main/ofl/onest/METADATA.pb), [npm](https://www.npmjs.com/package/@expo-google-fonts/onest) |
| Schibsted Grotesk | `@expo-google-fonts/schibsted-grotesk` 0.4.2 | 400 to 900, plus italics | wght (no) | yes, with `tnum` | [metadata](https://github.com/google/fonts/blob/main/ofl/schibstedgrotesk/METADATA.pb), [npm](https://www.npmjs.com/package/@expo-google-fonts/schibsted-grotesk) |
| Funnel Sans | `@expo-google-fonts/funnel-sans` 0.4.2 | 300 to 800, plus italics | wght (no) | yes, **by default** | [metadata](https://github.com/google/fonts/blob/main/ofl/funnelsans/METADATA.pb), [npm](https://www.npmjs.com/package/@expo-google-fonts/funnel-sans) |
| Hanken Grotesk | `@expo-google-fonts/hanken-grotesk` 0.4.3 | 100 to 900, plus italics | wght (no) | yes, **by default** | [metadata](https://github.com/google/fonts/blob/main/ofl/hankengrotesk/METADATA.pb), [npm](https://www.npmjs.com/package/@expo-google-fonts/hanken-grotesk) |
| Figtree | `@expo-google-fonts/figtree` 0.4.1 | 300 to 900, plus italics | wght (no) | yes, with `tnum` | [metadata](https://github.com/google/fonts/blob/main/ofl/figtree/METADATA.pb), [npm](https://www.npmjs.com/package/@expo-google-fonts/figtree) |

- Export names follow `Family_weightName`, for example `PaytoneOne_400Regular`, `Onest_500Medium`, `Onest_700Bold`, `Gabarito_900Black` — package inspection, [Paytone One npm](https://www.npmjs.com/package/@expo-google-fonts/paytone-one)
- Glyph coverage, package inspection: Paytone One, Rowdies, Titan One, Lilita One, Rubik and Funnel Sans have no right-arrow character. Lilita One also lacks ő, ş and ğ, and Tilt Warp lacks ł. Draw arrows as icons — files from the [npm packages](https://www.npmjs.com/package/@expo-google-fonts/lilita-one) above
- Each weight can be imported from its own path, for example `@expo-google-fonts/paytone-one/400Regular` — [Paytone One npm README](https://www.npmjs.com/package/@expo-google-fonts/paytone-one)
- React Native exposes tabular digits as `fontVariant: ['tabular-nums']` — [React Native docs](https://reactnative.dev/docs/text-style-props)

### Inferences
- Paytone One plus Onest keeps display and body clearly different in weight and width, while both have open, slightly warm shapes. The display face carries character; Onest stays quiet at 13 px.
- Paytone One has one weight. Hierarchy must come from size and colour, and anything needing 500 to 700 should be Onest. In practice load `PaytoneOne_400Regular`, `Onest_500Medium` and `Onest_700Bold`, and possibly `Onest_400Regular`.
- Faces without tabular digits (Rowdies, Titan One, Lilita One, Tilt Warp) will make a running countdown jitter unless each digit gets a fixed-width box.

### Gaps
- `tnum` was confirmed in Chromium, not through React Native on iOS.

## Which look distinctive rather than default?

### Takeaway
Paytone One, Rowdies and Titan One come closest to "cut wood blocks". Paytone One is the only one of those three that also has tabular digits and stays clean at 22 px.

### Cited Findings
- Duolingo's headline face, Feather Bold, was a bespoke design by Krista Radoeva at Fontsmith within Johnson Banks' identity — [Monotype case study](https://www.monotype.com/resources/case-studies/duolingo) (seen as a search summary; page not opened)
- Design blogs suggest Nunito, Varela Round, Quicksand, Fredoka and Baloo 2 as free Duolingo substitutes — [Design Your Way](https://www.designyourway.net/blog/duolingo-font/), [designbeep](https://designbeep.com/2025/12/01/duolingo-font/) (weak sources, seen as search summaries; useful only as an avoid list)

### Inferences
These are the researcher's visual judgements from the renders.

- **Paytone One**: wide, solid, with angled stroke ends and tight joins that look sawn, not inflated. Strong "25:00". The best match to the brief.
- **Gabarito 900**: compact and geometric, very clear at 22 px, and it fits longer headings on a phone. Friendly but less memorable. Loose word spaces.
- **Rowdies 700**: the most literal wood-cut look, with notched stems and diamond dots. The diamonds get fussy at 22 px and in "7:40". Good for a wordmark or celebration, tiring as the main heading face.
- **Bricolage Grotesque 800**: characterful and adult, but the least chunky of the eight. It is also already a common choice among current "distinctive" fonts.
- **Rubik 800**: solid with softened corners, a full weight range and tabular digits. Safe, but widely used.
- **Titan One**: the heaviest and most block-like. Counters start to close at 22 px and it leans towards a children's game.
- **Lilita One**: warm and narrow, so it fits long titles. It has a strong mobile-game association.
- **Tilt Warp**: clean and sign-like, the closest to a geometric default.
- Rejected after viewing:
  - Too soft, bubbly or childlike: Bagel Fat One, DynaPuff, Sour Gummy, Grandstander, Winky Sans, Madimi One.
  - Too wide for phone headings: Unbounded, Climate Crisis, Chango, Dela Gothic One, Anybody.
  - Too neutral or too light: Familjen Grotesk, Rethink Sans, Sora, Funnel Display, Darker Grotesque, Red Hat Display, Wix Madefor Display, Geologica, Onest as display.
  - Other: Parkinsans (close, but wide and without tabular digits), Mitr (slashed zero, very tall line box), Concert One (loose and mechanical), Sansita (reads as food packaging).
- Body faces:
  - Onest: warm, open, a curved "y" that suits Paytone. Capital I and lowercase l look alike.
  - Schibsted Grotesk: a serifed capital I separates I, l and 1. Its tabular colon is wide, so "25:00" shows gaps.
  - Funnel Sans: compact with some quirk, and digits align without any setting.
  - Hanken Grotesk: clean and digits align without any setting, but plain.
  - Figtree: friendly and readable, but the most familiar look.
- Considered and not shortlisted for body: Atkinson Hyperlegible Next has the clearest I, l, 1 and 0, and is worth offering as an accessibility option. Its slashed zero looks technical in times.

### Gaps
- No usage statistics were gathered, so "common" and "familiar" are judgement.
- No tests with students were run or found.

## What React Native rendering issues matter?

### Takeaway
Use the static packages, name each weight as its own `fontFamily`, and set a line height of at least 1.2 times the font size. For Paytone One start at 1.25 and test accented capitals on a device.

### Cited Findings
- Expo supports variable fonts on Android and iOS only from SDK 58; earlier versions need static files — [Expo fonts guide](https://docs.expo.dev/develop/user-interface/fonts/). The project is on SDK 57, so static packages are required.
- The `expo-font` config plugin embeds fonts at build time and does not work in Expo Go — [Expo fonts guide](https://docs.expo.dev/develop/user-interface/fonts/). `useFonts` is the route while the project runs in Expo Go.
- The tops of glyphs were reported cut off when `lineHeight` is below `fontSize`, and one comment reports accented capitals cut off even when the two are equal. The issue dates from 2016 and was closed for inactivity — [React Native issue 7687](https://github.com/facebook/react-native/issues/7687)
- `includeFontPadding` is Android only, so it does not help on iPhone — [React Native docs](https://reactnative.dev/docs/text-style-props)
- Metrics from package inspection, as multiples of font size (font files from the [npm packages](https://www.npmjs.com/package/@expo-google-fonts/paytone-one) in the tables above):

| Face | Ascent | Descent | Natural line height | Highest of É, Å, Ñ |
|---|---|---|---|---|
| Paytone One | 1.11 | 0.28 | 1.40 | 1.04 |
| Gabarito | 0.94 | 0.26 | 1.20 | 0.98 |
| Rowdies | 1.00 | 0.24 | 1.24 | 0.99 |
| Bricolage Grotesque | 0.93 | 0.27 | 1.20 | 0.90 |
| Rubik | 0.94 | 0.25 | 1.19 | 0.92 |
| Titan One | 0.97 | 0.17 | 1.15 | 0.91 |
| Lilita One | 0.92 | 0.22 | 1.14 | 0.91 |
| Tilt Warp | 0.99 | 0.27 | 1.26 | 0.96 |
| Onest | 0.97 | 0.30 | 1.27 | 0.98 |
| Schibsted Grotesk | 0.98 | 0.26 | 1.23 | 0.97 |
| Funnel Sans | 1.00 | 0.25 | 1.25 | 0.95 |
| Hanken Grotesk | 1.00 | 0.30 | 1.30 | 0.90 |
| Figtree | 0.95 | 0.25 | 1.20 | 0.95 |

### Inferences
- Gabarito's accented capitals rise above its declared ascent (0.98 against 0.94), so they are the likeliest on the shortlist to clip. Onest and the others stay within or about at the limit.
- Paytone One's tall ascent means its capitals sit low in the line box. Text in buttons may look slightly low; adjust with padding after checking on a device.
- Titan One, Lilita One and Paytone One have one weight. Setting `fontWeight: '700'` on them risks synthetic bold or a fallback, so do not set it.
- Bricolage Grotesque's width and optical-size axes are not reachable through the static package.
- Rejected partly on metrics: Grandstander (ascent 0.73, accents to 0.96) and Anybody (ascent 0.80, accents to 0.86).

### Gaps
- Nothing was run on an iPhone. Clipping, vertical centring and synthetic bold behaviour are predictions from metrics.
- No current official statement was found on the state of line-height clipping in React Native 0.86.
