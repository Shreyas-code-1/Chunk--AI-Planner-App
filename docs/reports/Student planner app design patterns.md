# Build Chunk around one shrinking log

Chunk should make the piece of work its signature object: one log per assignment, sawn into pieces whose length means minutes, repeated on home, the timer, celebrations and progress. Of the nine leading apps reviewed, the recognisable ones each own an object like this. None of the planners makes the current task clearly dominant while keeping the rest of the day visible but quiet, and that is the opening for "big work feels small". The evidence on student overwhelm supports the same structure: small steps, visible progress and a concrete start cue all help, though the effects are small to moderate and few studies test real homework. The practical direction is **Paytone One for display and Onest for everything else**, dark ink rather than white on the orange, a beaver who appears only when he has something to say, a home screen with one start button, and a timer that uses up a segmented log instead of draining a ring. Broken streaks and overdue counts should never be headline messages, because showing a broken streak lowers later engagement. The main uncertainty is that none of these visual choices has been tested with 14 to 22 year olds, and the app comparison rests mostly on App Store marketing images.

## Strong apps own an object, and planners leave the "now" unclaimed

Recognition in this category comes from a single repeated thing. Structured has [a vertical spine of coloured pills whose height grows with duration](https://apps.apple.com/us/app/structured-daily-planner/id1499198946). Forest has [a plant that grows during a session and withers if you leave](https://ixd.prattsi.org/2022/09/design-critique-forest-ios-app/). Tiimo has [a thick ring depleting around an emoji](https://apps.apple.com/us/app/tiimo/id1480220328), and Opal has [a glowing gem on black](https://apps.apple.com/us/app/opal-screen-time-for-focus/id1497465230). My Study Life, the closest direct competitor, shows many features and no such object, and reviewers of its redesign called it ["overloaded and overwhelming"](https://itunes.apple.com/us/rss/customerreviews/page=1/id=910639339/sortby=mostrecent/json).

The apps are most alike in their small parts. [Structured](https://apps.apple.com/us/app/structured-daily-planner/id1499198946), [Tiimo](https://apps.apple.com/us/app/tiimo/id1480220328) and [Finch](https://apps.apple.com/us/app/finch/id1528595748) all use a row with an icon on the left, text in the middle and a check control on the right. Tiimo and [My Study Life](https://apps.apple.com/us/app/my-study-life-school-planner/id910639339) both use ring timers. [Duolingo](https://apps.apple.com/us/app/duolingo/id570060128) and Finch share the thick bottom edge on buttons and the mascot, giant number and seven ticks streak screen.

That creates a specific risk for Chunk. Its fixed beaver art is flat, round and cheerful, so pairing it with soft rounded type and thick-edged buttons would read as Duolingo or Finch in orange. The mascot cannot change, so **the difference has to come from everything around him**.

| Element | Crowded convention | Direction for Chunk |
|---|---|---|
| Signature object | Spine, ring, plant, gem | A log sawn into pieces; length means minutes |
| Colour | Pastels, lavender haze, app-store blue | Orange as one confident field, with cream and dark brown |
| Type | System sans or puffy rounded sans | Sawn-looking display face, quiet sans |
| Buttons | Thick darker bottom edge everywhere | Flat solid fill; a hard edge at most on one primary action |
| Day view | Every task at equal weight | One large "now", a compressed "later" |
| Streak | Flame, giant number, seven ticks | Small flame; the growing log pile is the hero |
| AI | Chat bubble and sparkles | The resulting plan, directly editable |

The log idea has one near neighbour. Forest owns trees, land and growth, so Chunk should stay with cutting, carrying and building, which is what a beaver does. It also needs a strict vocabulary. In the current app a log is a currency unit, earned at one per minute of timer time, so a piece of work should always be called a "chunk". The two can reinforce each other: a 25-minute chunk drawn with 25 small notches shows exactly the 25 logs it can earn.

## Small steps help modestly, and visible failure hurts

The case for chunking is real but should be stated carefully. In a field experiment with 9,108 crisis-line volunteers, reframing a yearly target as weekly or two-weekly amounts [raised hours by about 8%, a tiny standardised effect](https://faculty.wharton.upenn.edu/wp-content/uploads/2018/07/2022_subgoals-granularity-and-flexibility_JAP.pdf). The flexible two-week version held steady while the weekly one appeared to fade. A randomised study of 1,035 people found that naming an easy subtask, estimating it and picking a small reward [raised the stated likelihood of starting from 4.88 to 5.38](https://pmc.ncbi.nlm.nih.gov/articles/PMC12533354), but it did not measure behaviour and only 14% were students. No trial was found that isolates chunking of real assignments, and no source supports an ideal chunk length.

Two neighbouring mechanisms have broader support. Prompting people to monitor progress improved goal attainment across 138 randomised studies, [d = 0.40, with larger effects when progress was physically recorded](https://eprints.whiterose.ac.uk/id/eprint/87431/), although mostly for health goals. If-then plans worked across 642 tests, [with effects between 0.27 and 0.66](https://doi.org/10.1080/10463283.2024.2334563). For the interface, this means asking for one cue in the student's own words ("After dinner, I'll do chunk 1") and always showing finished pieces against the whole.

Estimates need help too. Students writing honours theses predicted 33.9 days and took 55.5, and [only 29.7% finished within their own prediction](https://bear.warrington.ufl.edu/brenner/mar7588/Papers/buehler-et-al-1994.pdf). A "Done by 7:40" line should therefore include slack, and moving a chunk should look like normal use rather than failure.

Streaks are the element to restrain. Seven studies found that [showing a broken streak lowers engagement relative to an intact one, less so when it can be repaired](https://udspace.udel.edu/items/42ce576b-8e1f-429a-8541-e29e48dbcfbb). Chunk's existing rules fit this well: days without work do not count, partial days hold the streak, and one recovery a month is automatic. The redesign should make those rules visible and put the flame below the lifetime chunk count, which never falls. Finch shows that forgiveness can be a selling point, with a reviewer praising that [you are not "made to feel bad"](https://apps.apple.com/us/app/finch-self-care-pet/id1528595748?see-all=reviews) for missed goals, though others leave because "there's no challenge".

## Paytone One, dark ink and a working beaver set the look

### Typography carries the wood-block character

**Paytone One is the recommended display face.** Across renders of 44 free families, its wide shapes and angled stroke ends looked sawn rather than inflated, it stayed clean at 22 px, and it was the only one of the three most block-like faces with equal-width digits, which stop a countdown from jittering. Onest is its body partner: warm, open and readable at 13 px. Both are open licensed ([Paytone One](https://github.com/google/fonts/blob/main/ofl/paytoneone/METADATA.pb), [Onest](https://github.com/google/fonts/blob/main/ofl/onest/METADATA.pb)) and published as static Expo packages ([Paytone One](https://www.npmjs.com/package/@expo-google-fonts/paytone-one), [Onest](https://www.npmjs.com/package/@expo-google-fonts/onest)). Static files matter because [variable fonts need Expo SDK 58](https://docs.expo.dev/develop/user-interface/fonts/) and the project is on 57.

Paytone One has a single weight, so it should do few jobs, following the pattern of [Tiimo](https://apps.apple.com/us/app/tiimo/id1480220328) and [Duolingo](https://apps.apple.com/us/app/duolingo/id570060128), which reserve expressive type for a handful of moments. Anything a student types belongs in Onest. The sizes below are a proposed starting scale, not a research finding.

| Role | Font export | Size / line height |
|---|---|---|
| Timer digits | `PaytoneOne_400Regular`, `tabular-nums` | 88 / 110 |
| Screen headline, celebration number | `PaytoneOne_400Regular` | 34 / 43 |
| Section title, primary button | `PaytoneOne_400Regular` | 22 / 28 |
| Assignment and chunk titles | `Onest_700Bold` | 17 / 24 |
| Body | `Onest_500Medium` | 17 / 24 |
| Meta: times, minutes, class | `Onest_500Medium`, `tabular-nums` | 13 / 18 |

Three rendering rules follow. Do not set `fontWeight` on Paytone One, since iOS may fake a bold. Start its line height at 1.25 times the size, because [React Native has a history of clipping tight lines](https://github.com/facebook/react-native/issues/7687). Draw arrows as icons, because the font has no right-arrow character. Clipping, vertical centring and equal-width digits still need a check on a real iPhone. If the single weight proves too limiting, the fallback is Gabarito with Schibsted Grotesk.

### Orange works as a surface, not as text

Contrast calculated for this report from the values in `src/theme/tokens.ts` settles how the palette can be used. Apple asks for [4.5:1 for text up to 17 pt and 3:1 from 18 pt](https://developer.apple.com/design/human-interface-guidelines/accessibility).

| Pair | Contrast | Use |
|---|---|---|
| White on `#FA7814` | **2.71:1** | Fails at every size |
| `#3A2A20` on `#FA7814` | **5.07:1** | Default button and field text |
| `#FA7814` on `#FFFBF5` | 2.62:1 | Fails for text and essential graphics |
| `#C65E06` on `#FFFBF5` | 4.07:1 | Large text, progress fills, icons |
| `#8A7A6E` (current muted) on `#FFFBF5` | 4.00:1 | Too weak for small text |
| `#7A6A5E` (warm muted) on `#FFFBF5` | 5.03:1 | Small secondary text |

**Dark ink on orange is both the accessible choice and the more distinctive one**: it looks like a stamped crate, where white on orange looks like a generic app button. Orange can then fill whole areas at key moments, as [Headspace does with large flat colour fields](https://apps.apple.com/us/app/headspace-sleep-meditation/id493145008), whose bright palette stood out by [leaving its category's blues and greys](https://www.printmag.com/branding-identity-design/headspaces-refreshed-identity-offerings-signal-new-era-of-empowered-well-being/). There is one catch. The beaver is himself orange, so he needs cream, white or dark brown behind him and will dissolve into an orange field.

### Layout groups with space, and size means time

Duolingo's 2026 refresh moved to [left-aligned titles, few type styles and whitespace instead of containers](https://blog.duolingo.com/core-tabs-redesign), and concluded that decorative header art could take space without telling users anything. Chunk should follow: a left edge that never moves, one card per screen at most, and lists set directly on cream. Length should always mean minutes, so a 10-minute chunk is visibly shorter than a 25-minute one. Classes, chunks and events also need different shapes as well as colours, since My Study Life reviewers complained that [tasks look like classes on the calendar](https://apps.apple.com/app/id910639339).

### The beaver earns each appearance

A useful test is whether the student would lose information if he vanished. In the apps reviewed, characters are large at rewards, about a quarter to a third of the width when [speaking the instruction](https://apps.apple.com/us/app/duolingo/id570060128), and absent or at the edge during work. Brilliant found that [early text-heavy versions of its character felt like customer support](https://rive.app/blog/brilliant-builds-its-math-and-coding-tutor-character-with-rive).

| Moment | Beaver | Job |
|---|---|---|
| Home | About 25-30% of width, beside one line | States what is left tonight |
| Splitting an assignment | Large | Performs the cut; the core brand moment |
| Focus | Absent, as decided on 29 September | The log carries progress |
| Chunk or assignment finished | Half the width or more, with a number | Marks the reward |
| Missed day | Small, calm pose | Introduces the new plan; never sad |
| Settings, forms, lists, price area | Absent | Nothing to report |

Because the poses are fixed images, personality has to come from the choice of pose, simple movement and dry, capable lines. Behaviour with a job is what lets a childlike drawing work for a 20-year-old.

## Each key screen should answer one question

### Home answers "what do I do now?"

Duolingo replaced its branching tree with a single path because [learners were unsure how to use it correctly](https://blog.duolingo.com/new-duolingo-home-screen-design), while Finch's home is criticised because [the checklist competes with shops and prompts](https://ixd.prattsi.org/2025/09/design-critique-finch-ios-app-2/). Chunk's home should open with a headline about the load ("3 chunks. Done by 7:40."), then the current chunk as the one large object, sitting on its log so its share of the whole is visible, then a full-width "Start chunk 1". The rest of the day sits below as thin, length-scaled pieces that expand on tap. Brilliant uses the same technique, [expanding only the current topic](https://apps.apple.com/us/app/brilliant-learn-math-coding/id913335252).

The flame and log balance can share one small line. The current strip of four stat tiles should go, because it gives four numbers the same weight as the next action. The steelman for a full-day view is that planners exist to show the day, and no comparative test with students was found either way. Keeping Today as a full timeline, one tap away, covers that need.

### Focus answers "how much is left?"

The timer should show the current chunk as a notched log that loses a notch each minute, with large Paytone digits and the specific task named above it. This replaces the ring with something no reviewed store image shows. It should borrow the useful parts of the category: Tiimo's ["+5" control and lock-screen version](https://apps.apple.com/us/app/tiimo/id1480220328) and Forest's [short undo window](https://ixd.prattsi.org/2022/09/design-critique-forest-ios-app/). The lock-screen version requires native work beyond Expo Go, so it belongs in a later build. Nothing should interrupt the start, given a Forest review complaining of having to ["dismiss many pop ups to start focusing"](https://itunes.apple.com/us/rss/customerreviews/page=1/id=866450515/sortby=mostrecent/json).

Consumption has a side effect worth designing for: a shrinking object can feel like loss. The pieces cut away should land on a pile marked "+1 log" so that time used becomes work gained.

### Finishing and slipping answer "am I okay?"

Completion should show the piece joining the assignment, "3 of 8", and then permission to stop. Effort tends to [speed up near a goal](https://business.columbia.edu/sites/default/files-efs/pubfiles/1200/goalgradient.pdf) and [reset after the reward](https://www.chicagobooth.edu/review/going-goal), so finishing a whole assignment should lead to one small next step rather than an empty screen. A missed day should open on an already lighter plan, with no overdue count.

### Onboarding should produce a cut-up assignment, not a profile

No ideal length is proven. The best test found compared 28 with 19 screens across about 24,000 users: [the short flow raised completion from 78.1% to 86.7%, trial starts among paywall viewers fell from 3.83% to 3.13%, and initial conversion did not differ significantly](https://www.revenuecat.com/blog/growth/everlove-onboarding-experiment). So each screen should be judged by whether its answer visibly changes the plan. Questions that fail move to after the first finished chunk.

The first plan should need one assignment and one due date, with free-text subjects always allowed. My Study Life's reviews describe the alternative, including someone who gave up after ["over 2 HOURS"](https://itunes.apple.com/us/rss/customerreviews/page=1/id=910639339/sortby=mostrecent/json) entering a schedule. **The strongest onboarding moment is the student's own assignment being sawn into pieces.** The "building" and "first plan" screens were removed on 29 September, so the redesign needs either a single screen that does this job or a deliberate decision to go without it.

### The paywall should be plain and exact

Apple requires that [the billed amount be the most prominent price](https://developer.apple.com/app-store/subscriptions/), with monthly equivalents and savings smaller, the trial length and price after it stated, and restore, terms and privacy available. A strong layout shows the student's cut-up log, three concrete benefits, plan choices with the full billed price largest, one button and a visible "Not now". It needs no countdown, fake discount or pleading beaver. Prices should continue to come from RevenueCat.

A 7-day trial fits the category, where [half of Education trials last 5 to 9 days and 78.5% of trials start on day 0](https://www.revenuecat.com/state-of-subscription-apps-2026-education). For 3-day trials, [55.4% of cancellations also happen on day 0](https://www.revenuecat.com/blog/growth/subscription-app-trends-benchmarks-2026), which makes finishing a chunk in the first session matter more than any paywall detail.

Commercial evidence pulls the other way on access. The same benchmarks show hard paywalls converting at [10.7% against 2.1% for freemium](https://www.revenuecat.com/blog/growth/subscription-app-trends-benchmarks-2026). That is a correlation across different apps, and the harshest student reviews target exactly this practice, such as ["it starts telling me 5 free tasks remaining"](https://itunes.apple.com/us/rss/customerreviews/page=1/id=910639339/sortby=mostrecent/json). A skippable paywall with adding, chunking and starting work left free is the better trust choice, with the acknowledged cost that it may earn less per install.

## Capable copy and early accessibility keep it from feeling childish

Tone will decide whether a beaver suits a university student. Nielsen Norman Group's research with 100 teenagers found that ["the word 'kid' is a teen repellent"](https://www.nngroup.com/articles/usability-of-websites-for-teenagers) and that clutter and pointless animation put them off. Its study of 18 to 25 year olds found they resent being talked down to and notice when something is ["trying too hard to appear cool"](https://www.nngroup.com/articles/young-adults-ux/). This research is mostly about websites and is dated, but nothing newer was found. The voice should be a calm, slightly dry friend: one idea per line, sentence case, a verb on every button, no slang, no guilt and no claims about grades. The sample lines are proposals and untested.

| Moment | Write | Avoid |
|---|---|---|
| Home | "3 chunks. Done by 7:40." | "Let's crush today!" |
| Start | "Start chunk 1" | "LET'S GO" |
| Finish | "3 of 8 done. Good place to stop." | "You're a superstar!" |
| Missed day | "Yesterday didn't happen. Here's a lighter plan." | "Overdue (7)" |
| Streak held | "Not everything, but you showed up. Streak's safe." | "Your streak is about to die" |
| Plan draft | "Here's my first cut. Change anything." | "AI magic complete" |
| Paywall | "7 days free, then [billed price] a year." | "Only pennies a day" |

Accessibility affects the layout, so it has to be settled before screens are drawn. Apple's guidance is [44 by 44 pt touch targets by default, text that can grow by at least 200%, and less automatic motion when Reduce Motion is on](https://developer.apple.com/design/human-interface-guidelines/accessibility). For Chunk, this means headlines that wrap, rows that stack at large sizes, and timer digits that shrink to the available width. WCAG adds that [colour must not be the only signal](https://www.w3.org/TR/WCAG22/), so subjects need a name and pieces need a cut line or tick as well as a fill. The log also needs one spoken summary, such as "Biology lab report, 3 of 8 chunks done, 25 minutes next", and the cutting animation needs a fade version. Two current subject tints fall just short for small text by calculation: English at 4.10:1 and History at 4.45:1.

## Conclusion

The fixed assets already form an idea that the category has not used: a beaver, logs, and work that gets cut down. The redesign's real task is to make them one system in which length, notches and piles all mean something true about the student's work. That also provides a way to say no. An element that neither shows the next piece, records finished work nor changes the plan can be left out.

One contradiction deserves a decision before drawing starts. The points spec says never to reward minutes spent, yet logs are now earned per minute. If logs become as visually central as proposed here, the lifetime count of chunks finished should stay the bigger number, so the app celebrates completed work over time on the clock. The cheapest way to reduce the remaining uncertainty is to put home, the cutting moment and the timer in front of five to eight students on a real phone. Ask what they would do next, how much is left and how old they think the app's audience is.
