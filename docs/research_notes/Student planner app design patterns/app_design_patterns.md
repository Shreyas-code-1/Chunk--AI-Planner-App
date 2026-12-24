# Student planner app design patterns: visual and interaction conventions in leading apps

Evidence labels used below:
- **[screens]**: observed directly by the researcher in the app's official US App Store screenshots, retrieved 24 Dec 2026 through Apple's lookup API. These are marketing images: they show what the company chooses to present, not every live screen. Sizes and proportions are rough visual estimates. Font descriptions are by eye unless a source names the font.
- Unlabelled findings come from the linked text source.

App versions seen: Structured 5.0.3, Tiimo 3.75.1, Duolingo 7.152.1, Finch 3.73.250, Opal 4.29, Forest 5.39.0, Brilliant 10.7.1, Headspace 8.45.0, My Study Life 9.0.11.

## What are the typefaces, layout, density, colour use and signature elements of each app?

### Takeaway
Each strong app owns one signature object (Structured's connected pill spine, Tiimo's depleting ring around an emoji, Duolingo's path and chunky-edged buttons, Finch's bird scene, Opal's gem, Forest's planted island, Headspace's smile). The weakest identity, My Study Life, has many features on show and no single object. Custom or distinctive type is common in brand headlines, but most product UI stays in a plain sans.

### Cited Findings

**Structured (planner)**
- The timeline is a vertical spine of coloured pills joined by a line. Each pill holds a white icon, and pill height grows with duration. Time and duration sit in small grey text above a bold task name, with an outlined completion ring at the right in the same colour as the pill. [screens] — [Structured, App Store](https://apps.apple.com/us/app/structured-daily-planner/id1499198946)
- The accent is a single soft coral/pink used for the current date, plus button and active tab. Task colours are muted blue, navy, green, plum and coral on white. The week strip shows tiny overlapping task icons under each date, so day load is visible before opening the day. [screens] — [Structured, App Store](https://apps.apple.com/us/app/structured-daily-planner/id1499198946)
- Type looks like the iOS system sans, with a light/bold contrast in marketing headlines ("your simple **day planner**"). [screens; font by eye] — [Structured, App Store](https://apps.apple.com/us/app/structured-daily-planner/id1499198946)
- The listing describes hundreds of icons, colour coding and drag-and-drop. Newer betas suggest an icon and predict a colour from past choices, which cuts set-up work. — [Structured, App Store](https://apps.apple.com/us/app/structured-daily-planner/id1499198946)
- It holds an App Store Editors' Choice, and the note praises "a gorgeous design". — [Structured, App Store](https://apps.apple.com/us/app/structured-daily-planner/id1499198946)

**Tiimo (planner; iPhone App of the Year 2025)**
- An editorial, soft serif is used for the day name, task title and timer digits; a plain sans is used for rows and labels. The current look is white cards on white, with lavender/periwinkle surrounding colour. [screens; font by eye] — [Tiimo, App Store](https://apps.apple.com/us/app/tiimo/id1480220328)
- The day is grouped into collapsible Anytime, Morning, Day and Evening sections with a count beside each ("MORNING (2)"). Rows are rounded cards with an emoji in a pastel circle, title, time range and a round checkbox. [screens] — [Tiimo, App Store](https://apps.apple.com/us/app/tiimo/id1480220328)
- Apple describes colour-coded blocks with automatically assigned colour and emoji, a pinch to move between the grouped overview and the hour-by-hour timeline, a timer one tap from any to-do, adjustable theme colours and dyslexia-friendly fonts. — [App Store editorial story](https://apps.apple.com/bb/ipad/story/id1847760015)
- Apple's editors say it "feels less like software and more like self-care". — [App Store editorial story](https://apps.apple.com/bb/ipad/story/id1847760015)
- Tiimo won iPhone App of the Year 2025. — [Tiimo](https://www.tiimoapp.com/resource-hub/tiimo-winner-2025-app-store-awards). It was a 2024 Apple Design Awards *finalist*, not a winner; some search summaries get this wrong. — [Tiimo](https://tiimoapp.com/resource-hub/tiimo-2024-apple-design-awards)
- Mobbin records the palette as #4B4B4B, #F6F6F6 and green #59B687. — [Mobbin](https://mobbin.com/colors/brand/tiimo-as.md). This does not match the lavender in current App Store images, so treat it as outdated or partial.

**Duolingo (learning)**
- The brand typeface is Feather Bold, drawn with Fontsmith from the shapes of the owl's feathers. Its looped "g" was chosen for memorability, and the more eccentric "g" flick is to be used sparingly. — [Johnson Banks case study](https://www.johnsonbanks.co.uk/templates/work/duolingo)
- Feather Bold appears in the lowercase marketing captions; lesson UI uses a separate, plainer rounded sans in dark grey. [screens] — [Duolingo, App Store](https://apps.apple.com/us/app/duolingo/id570060128). A third-party write-up identifies the UI face as DIN Round/DIN Next Rounded. — [shadcn.io, unofficial](https://www.shadcn.io/design/duolingo)
- Lesson screens are white with one prompt, a thick progress bar at the top and large tiles with a 2-px-style grey outline and thicker bottom edge. The selected tile turns pale blue with a blue outline. Saturated colour is saved for state and illustration. [screens] — [Duolingo, App Store](https://apps.apple.com/us/app/duolingo/id570060128)
- February 2026 core-tab refresh: the team tested "Punchy" (solid vivid headers), "Soft" (gradients), "Modular" (rounded cards) and "Flat" (white space, no containers). The shipped system uses tiered headers, consistently left-aligned titles, a minimal set of type styles, whitespace rather than containers for grouping, and flatter quest cards. — [Duolingo blog, 4 Feb 2026](https://blog.duolingo.com/core-tabs-redesign)
- The same post says artwork in every header was consistent but could feel forced and take space without telling the user anything. Its principle: "Good design means knowing what to remove and what to keep." The company reports higher engagement across tabs, with core learning metrics maintained (no figures). — [Duolingo blog, 4 Feb 2026](https://blog.duolingo.com/core-tabs-redesign)

**Finch (self-care/habits)**
- The top of home is a full illustrated scene with the bird; below is a green ground area carrying white rounded goal rows. Each row has an emoji, label, energy value ("5" plus bolt) and a large square check button. [screens] — [Finch, App Store](https://apps.apple.com/us/app/finch/id1528595748)
- Type is a heavy rounded-corner sans, navy on sky blue. Flat vector art with few outlines, bright sky blue, grass green and pink; primary buttons have a solid darker bottom edge. [screens; font by eye] — [Finch, App Store](https://apps.apple.com/us/app/finch/id1528595748)
- One critique finds the home screen lacks hierarchy: the checklist competes with shops, journeys, community and upgrade prompts. It recommends raising the checklist and collapsing the rest. — [Pratt IXD critique, Sept 2025](https://ixd.prattsi.org/2025/09/design-critique-finch-ios-app-2/)
- A second teardown warns that the number of menus and currencies may overwhelm new users, and counts about 40 onboarding steps. — [ScreensDesign](https://screensdesign.com/showcase/finch-self-care-pet)

**Opal (screen-time blocking; 2025 Apple Design Award, Social Impact, per its own store image)**
- Near-black screens, cool blue-lavender light, thin luminous outlines and glassy pill buttons. The hero is a photoreal 3D glowing gem on a rock plinth, above three compact stats (Score, Screen time, Culprits). Type is a tight neutral sans. [screens; font by eye] — [Opal, App Store](https://apps.apple.com/us/app/opal-screen-time-for-focus/id1497465230)
- The name and gem reference opal's cool, mineral and organic quality as a contrast to plastic and glass phones. The stated intent is to avoid guilt and alarming statistics. — [Opal blog, Apr 2022](https://opalapp.com/blog/designing-for-wellbeing)

**Forest (focus timer)**
- Teal-green throughout. The home timer shows a plant in a soil bowl inside a large pale circle; history is an isometric block of land filled with trees; statistics are ordinary bar charts. Art style is soft and painterly. [screens] — [Forest, App Store](https://apps.apple.com/us/app/forest-focus-for-productivity/id866450515)
- A critique praises the overall simplicity but notes hidden planting settings (they appear only after tapping), tiny undo text and duplicate progress views. — [Pratt IXD critique, 2022](https://ixd.prattsi.org/2022/09/design-critique-forest-ios-app/)

**Brilliant (learning)**
- Warm off-white marketing background, slab/transitional serif headlines with italic emphasis, and a clean geometric sans in the product. The product is white and sparse, with colour reserved for the diagram being manipulated. It reads older and more academic than Duolingo. [screens; fonts by eye] — [Brilliant, App Store](https://apps.apple.com/us/app/brilliant-learn-math-coding/id913335252)
- The study plan is a text list joined by short dashes, with finished topics ticked and only the current topic expanded into a card with three numbered steps. [screens] — [Brilliant, App Store](https://apps.apple.com/us/app/brilliant-learn-math-coding/id913335252)
- ustwo's work introduced a "Level Gameboard" for progress, a companion that guides users to the next lesson, and playful success animation. — [ustwo case study](https://ustwo.com/work/brilliant)

**Headspace (wellbeing)**
- The 2024 refresh uses a custom Colophon version of Aperçu, chosen because it can move between playful and clinical tones, with curves echoing the smile. Orange remains the core; added colours represent a range of emotions and pairings were adjusted for accessible contrast. The bright palette deliberately leaves the category's blues and greys. — [PRINT Magazine](https://www.printmag.com/branding-identity-design/headspaces-refreshed-identity-offerings-signal-new-era-of-empowered-well-being/); [It's Nice That, Apr 2024](https://www.itsnicethat.com/articles/italic-studio-headspace-graphic-design-project-250424)
- Large flat colour fields with cropped, simple shapes. Sleep switches to deep purple/navy, so colour signals context. The Today tab groups by time of day ("Start your day") and joins cards with a dotted progress line. [screens; these images may predate the current UI] — [Headspace, App Store](https://apps.apple.com/us/app/headspace-sleep-meditation/id493145008)

**My Study Life (student planner)**
- Blue and cyan, stock-photo thumbnails on class cards, coloured condensed subject names, and three count pills (Classes, Exams, Tasks Due) under a greeting and date. An "Up Next" tag marks the first class card. [screens] — [My Study Life, App Store](https://apps.apple.com/us/app/my-study-life-school-planner/id910639339)
- 2024 reviewers complain that task creation takes many confusing steps and tasks look like classes on the calendar; one misses the older "nice, legible dashboard" listing upcoming tasks. Version 8.0.19 cleaned up the calendar to make tests and deadlines easier to see. — [My Study Life, App Store](https://apps.apple.com/app/id910639339)

### Inferences
- One ownable object repeated on home, timer, widget and celebration does more for recognition than an unusual palette.
- Expressive type works in one or two places (day name, timer, celebration number) with a quiet sans elsewhere. Tiimo and Duolingo both follow this split.
- Automatic icon and colour assignment is what makes colourful timelines practical: without it, richness costs the user set-up work.
- Classes, tasks and study sessions need different shapes, not just different colours. The My Study Life complaint is direct evidence.

### Gaps
- No official typeface names were found for Structured, Tiimo, Finch, Opal, Forest, Brilliant or My Study Life.
- Duolingo's official brand-guidelines site was not opened. No official hex values were verified for any app.
- Exact spacing and type sizes were not available.

## How do mascot-led apps use the character?

### Takeaway
Characters earn their place when they carry state (streak at risk, energy, stuck learner) or speak the instruction. They are largest at rewards and entry points, small or absent during actual work. Duolingo's own team has publicly questioned character art that carries no information.

### Cited Findings
- **Duolingo, in lessons:** a cast character stands at left, around a quarter to a third of the screen width, and its speech bubble *contains the exercise text*. Other lesson screens have no character at all. [screens] — [Duolingo, App Store](https://apps.apple.com/us/app/duolingo/id570060128)
- **Duolingo, at reward:** on the streak screen Duo grows to roughly half the width, with flame, a very large number and a seven-day row of checks. [screens] — [Duolingo, App Store](https://apps.apple.com/us/app/duolingo/id570060128)
- **Duolingo widget as status display:** before a lesson Duo becomes more desperate towards midnight; after it he is relaxed. The widget shows only streak length and whether it is at risk. The team planned 25 further illustrations. Half of learners with the widget have a streak of at least six months, but the company notes widget users tend to be more committed anyway. — [Duolingo blog, Aug 2023](https://blog.duolingo.com/widget-feature)
- **Duolingo milestones:** Duo becomes a phoenix because research found some new learners did not understand the streak. Earlier versions showed him holding number balloons. In the final design, the character became the metaphor. — [Duolingo blog, Jan 2022](https://blog.duolingo.com/streak-milestone-design-animation)
- **Duolingo cast:** Duo is joined by characters with fixed temperaments (unimpressed Lily, dramatic Oscar, enthusiastic Eddy). Small reactions to correct answers are described as "a reward in themselves". — [Apple, Behind the Design, Jun 2023](https://developer.apple.com/news/?id=jhkvppla)
- **Duolingo restraint:** in 2026 the team questioned a two-character header illustration for lacking purpose. — [Duolingo blog, Feb 2026](https://blog.duolingo.com/core-tabs-redesign)
- **Finch, the character as system:** the bird occupies a scene filling very roughly the top 45% of home. Goals give energy, and energy sends it on a timed adventure shown as a progress bar ("back in 7:36"). [screens] — [Finch, App Store](https://apps.apple.com/us/app/finch/id1528595748)
- **Finch elsewhere:** the bird is smaller in progress headers (watering a flower) and centred at milestones. It generally speaks in short bubbles ("Nourish what matters to you, cheep!"). Poses shown are mostly warm: hugging, cheering, holding a heart, carrying a pack. [screens] — [Finch, App Store](https://apps.apple.com/us/app/finch/id1528595748)
- **Finch feedback gaps:** completing tasks triggers joyful animation or a line such as "Your Finch feels calmer", but journalling sometimes gets no response, leaving users unsure it saved. — [Pratt IXD critique, 2025](https://ixd.prattsi.org/2025/09/design-critique-finch-ios-app-2/)
- **Finch gentleness:** Pause mode allows a break without losing the streak. — [ScreensDesign](https://screensdesign.com/showcase/finch-self-care-pet). Its month-streak image includes one day marked with a different repair-like icon, beside the headline "Celebrate your progress, not perfection". [screens] — [Finch, App Store](https://apps.apple.com/us/app/finch/id1528595748)
- **Brilliant's Koji (2026):** a green four-pointed blob with one square eye and no mouth, roughly 30% of the frame width, sitting at an edge or corner beside the problem with a speech bubble. The diagram remains the focus. [screens] — [Brilliant, App Store](https://apps.apple.com/us/app/brilliant-learn-math-coding/id913335252)
- **Koji's job:** he draws on the learner's screen, finds where they are stuck, reacts differently to easy success and struggle, and flips after a perfect lesson. Early text-heavy versions felt like customer support. Without a mouth it was unclear who was speaking until speech animation was added. — [Rive case study, 2026](https://rive.app/blog/brilliant-builds-its-math-and-coding-tutor-character-with-rive)
- **Headspace:** the main character is close to a shape with a smile, and the refresh widened its range of expressions. — [PRINT Magazine](https://www.printmag.com/branding-identity-design/headspaces-refreshed-identity-offerings-signal-new-era-of-empowered-well-being/)
- **Forest:** the plant is an object with consequences: it grows with time and withers on early exit, and dead plants stay in the forest. — [Pratt IXD critique, 2022](https://ixd.prattsi.org/2022/09/design-critique-forest-ios-app/). Current images also give it a voice ("Stay focused, or I'll wither!"). [screens] — [Forest, App Store](https://apps.apple.com/us/app/forest-focus-for-productivity/id866450515)
- **Opal:** in 2022 the team intended a mascot that changes with how the user feels. — [Opal blog](https://opalapp.com/blog/designing-for-wellbeing). The current store images lead with the abstract gem, not a character. [screens] — [Opal, App Store](https://apps.apple.com/us/app/opal-screen-time-for-focus/id1497465230)

### Inferences
Observed role and scale, usable as a starting table:

| Role | Approximate scale | Examples |
|---|---|---|
| Speaks the instruction | 25-35% of width, at the side | Duolingo cast, Koji |
| Is the home status | Scene, about 40-45% of height | Finch |
| Reports status outside the app | Fills most of the widget | Duo |
| Marks a reward | 50% of width or more, centred, with a number | Duo, Finch |
| During focused work | Absent, edge-placed or slow | Duolingo exercises, Koji |

- Useful test for each placement: if the character vanished, would the user lose information? If not, shrink or remove it.
- Two emotional models exist: escalating pressure (Duo, Forest) and unconditional warmth (Finch). For students already behind on work, warmth plus an honest status appears safer. This is a design judgement, not a tested finding.
- A minimal character with a very small set of facial parts (Koji, Headspace) can be expressive through pose and movement. It is also cheaper to extend consistently.

### Gaps
- No source gave frequency rules, exact sizes or controlled evidence that a mascot improves planning or study completion.
- Company results are self-reported, and the widget figure is affected by self-selection.

## How do home/today screens present one next action versus a whole day, and how do focus timers look?

### Takeaway
Learning apps show one obvious next step within a longer route; planners show the whole day as equally weighted rows. Focus timers mostly converge on a centred ring with large digits, while Opal and Forest stand out by turning the timer into an object.

### Cited Findings

**One next action**
- Duolingo replaced its branching tree with one path because learners were unsure how to use the app "correctly". Practice was put into the path so review feels like progress, and an arrow button returns users to their current place. — [Duolingo blog, 2022](https://blog.duolingo.com/new-duolingo-home-screen-design)
- Its design VP said that with the tree, two people could spend the same hours and "end up in different places". — [Apple, Behind the Design](https://developer.apple.com/news/?id=jhkvppla)
- Brilliant expands only the current topic, keeping finished and later topics as single text lines. [screens] — [Brilliant, App Store](https://apps.apple.com/us/app/brilliant-learn-math-coding/id913335252)

**Whole day**
- Structured shows the day as a continuous proportional spine. — [Structured, App Store](https://apps.apple.com/us/app/structured-daily-planner/id1499198946)
- Tiimo gives two densities: loose parts of day, or an hourly timeline by pinching. When the list feels overwhelming it can surface only high-priority tasks. — [App Store editorial story](https://apps.apple.com/bb/ipad/story/id1847760015)

**In between**
- Finch leads with a count ("3 goals left today!") before the list. [screens] — [Finch, App Store](https://apps.apple.com/us/app/finch/id1528595748)
- My Study Life tags the next class "Up Next" but keeps it in a list of similar cards. [screens] — [My Study Life, App Store](https://apps.apple.com/us/app/my-study-life-school-planner/id910639339)
- Structured's widget reduces the day to one item: "in 15 min / Designing", with a completion ring. [screens] — [Structured, App Store](https://apps.apple.com/us/app/structured-daily-planner/id1499198946)

**Focus timers**
- **Tiimo:** title and time range on top, then a thick lavender ring depleting around a large emoji, serif digits below the ring (04:50), and a "+5" control beside pause. A sound choice sits at the top. The lock screen carries a small version with ring, time and pause. [screens] — [Tiimo, App Store](https://apps.apple.com/us/app/tiimo/id1480220328)
- **My Study Life:** dark screen, cyan ring, bold digits and "Focus" inside, with reset, pause and headphones below. [screens] — [My Study Life, App Store](https://apps.apple.com/us/app/my-study-life-school-planner/id910639339)
- **Opal:** a physical digital clock with segmented numerals on rock, a stepper for minutes, one wide Start Timer button and an optional Block Apps control. [screens] — [Opal, App Store](https://apps.apple.com/us/app/opal-screen-time-for-focus/id1497465230)
- **Forest:** circular plant scene; growth is the progress display. [screens] — [Forest, App Store](https://apps.apple.com/us/app/forest-focus-for-productivity/id866450515). Copy above the plant changes with the time left ("You're almost there"), and undo is allowed for 10 seconds after starting. — [Pratt IXD critique, 2022](https://ixd.prattsi.org/2022/09/design-critique-forest-ios-app/)
- **Structured:** version 4.5.0 redesigned the timer to feel "calmer, clearer, and maybe even a bit more playful". Notes and subtasks remain available during a session, the timer can be collapsed, and long tasks can be split into focus and break intervals. — [Structured, App Store](https://apps.apple.com/us/app/structured-daily-planner/id1499198946)

### Inferences
- In the screens reviewed, no planner makes the current task clearly dominant *and* keeps the rest of the day visible at lower weight. Combining Duolingo's current-node emphasis with a compressed day is a credible gap.
- A strong home order would be: what to do now, one start button, how much is left, then the rest. The remaining day can collapse as Brilliant's topics do.
- A segmented timer could show the actual work steps, rather than an undifferentiated ring. None of the store images reviewed shows this; Structured's Pro intervals are the closest functional match.
- Useful timer details to keep: a task name, an easy extension control, a brief undo and a lock-screen version.

### Gaps
- Duolingo's current home screen is not among the store images reviewed; its description relies on the 2022 post and may have changed.
- Structured's live focus timer was not seen in the images reviewed.
- No comparative usability evidence was found for one-next-action versus full-day home screens among students.

## Where does the category look the same, leaving room to differ?

### Takeaway
Sameness is concentrated in pastel planners with icon-plus-checkbox rows, ring timers, seven-circle streak rows and flat vector mascots. The clearest opening for ages 14 to 22 is a planner with one dominant next action, a distinctive physical metaphor for pieces of work, and a character that reports useful state without guilt or childishness.

### Cited Findings
- **Row formula:** Structured, Tiimo and Finch all use icon or emoji at left, text in the middle and a completion control at right. [screens] — [Structured](https://apps.apple.com/us/app/structured-daily-planner/id1499198946), [Tiimo](https://apps.apple.com/us/app/tiimo/id1480220328), [Finch](https://apps.apple.com/us/app/finch/id1528595748)
- **Ring formula:** Tiimo, My Study Life and Opal's weekly summary all use a thick, round-ended arc. [screens] — [Tiimo](https://apps.apple.com/us/app/tiimo/id1480220328), [My Study Life](https://apps.apple.com/us/app/my-study-life-school-planner/id910639339), [Opal](https://apps.apple.com/us/app/opal-screen-time-for-focus/id1497465230)
- **Streak formula:** Duolingo and Finch both show mascot, huge number, "day streak" and a seven-day row of ticks. [screens] — [Duolingo](https://apps.apple.com/us/app/duolingo/id570060128), [Finch](https://apps.apple.com/us/app/finch/id1528595748)
- **Button formula:** Duolingo tiles and Finch buttons share the darker or thicker bottom edge. [screens] — [Duolingo](https://apps.apple.com/us/app/duolingo/id570060128), [Finch](https://apps.apple.com/us/app/finch/id1528595748)
- **Blue-lavender haze:** both Tiimo and Opal currently present themselves on it. [screens] — [Tiimo](https://apps.apple.com/us/app/tiimo/id1480220328), [Opal](https://apps.apple.com/us/app/opal-screen-time-for-focus/id1497465230)
- **AI chat presentation:** Tiimo and Structured both show a prompt or chat for planning, and both use sparkle shapes. [screens] — [Structured](https://apps.apple.com/us/app/structured-daily-planner/id1499198946), [Tiimo](https://apps.apple.com/us/app/tiimo/id1480220328)
- **Evidence that departing helps recognition:** Headspace's bright palette is described as standing out by leaving mental healthcare's blues and greys. — [PRINT Magazine](https://www.printmag.com/branding-identity-design/headspaces-refreshed-identity-offerings-signal-new-era-of-empowered-well-being/)

### Inferences
All of the following are design inferences from the evidence above.

| Convention | Where it is crowded | Room to differ |
|---|---|---|
| Colour | Pastel pink/lavender, Duolingo-like primaries, Forest green, student-app blue | One confident, warmer or higher-contrast field colour; subject colours kept secondary |
| Type | System sans, or rounded heavy sans in playful apps | A characterful display face with clear numerals, used sparingly. A soft serif already points to Tiimo |
| Shape | Everything a rounded card or circle | Pieces whose *size means duration* and which visibly break, stack or get used up |
| Timer | Smooth ring | A segmented object that is consumed step by step |
| Streak | Flame/number/seven ticks | Accumulated work the user can see, plus visible allowance for missed days |
| Mascot | Round, flat, always cheerful, or guilt-driven | Dry, older-feeling character with a job; small in work, large at start and finish |
| AI | Chat bubble and sparkles | Show the resulting plan and let users edit it directly |
| Density | Whole day at equal weight | Large "now", compressed "later" |

- Avoid the combinations that point straight at one competitor: chunky-edged tiles + rounded type + flat bird/animal (Duolingo/Finch); vertical icon pills joined by a line (Structured); emoji inside a lavender ring with serif digits (Tiimo); plant or land metaphor (Forest); glowing gem on black (Opal).
- For 14 to 22, Brilliant is a useful tonal reference: restrained layout, a minimal character and playful behaviour rather than playful decoration.
- Keep the familiar interaction rules even when the look changes: visible completion control, one-tap timer, left-aligned hierarchy and clear current position.

### Gaps
- This comparison covers nine apps, so "category sameness" is indicative, not a market census.
- No source directly tested these visual styles with 14 to 22 year olds.
- Accessibility was not measured (contrast, Dynamic Type, VoiceOver).
- The TechRadar Tiimo article could not be read, and no detailed official design case study was found for Structured, Finch, Forest or My Study Life.
