# Pricing, distribution and rules for a US student planner subscription app

Research date: 24 December 2026. US only. Orientation, not legal advice. "Cited Findings" are what sources say; "Inferences" are the researcher's opinion or arithmetic. "(search summary)" means the claim was seen in a search result summary and the page itself was not opened, so treat it as weaker.

## 1. Free-tier design: limits, caps, gates, hard paywalls

### Takeaway
Hard paywalls earn far more per install than freemium and retain about the same after a year, but active-item limits are an established planner pattern. The clearest student-app evidence shows that taking away or blocking something students already rely on produces revenue and one-star reviews together. No source found measures conversion for a "3 active items" cap.

### Cited Findings
Conversion and revenue (RevenueCat, 2025 data, 115,000+ apps, all categories unless stated)
- Median install-to-paid by day 35 is 10.7% for hard paywalls and 2.1% for freemium. One-year retention of yearly subscribers is 27% and 28%. — [RevenueCat 2026 report, education view](https://www.revenuecat.com/state-of-subscription-apps-2026-education). Note: RevenueCat's own blog calls the same figures "trial-to-paid"; the report body calls them download-to-paid, which is the correct reading.
- Median revenue per install at day 60 is $3.09 for hard paywalls and $0.38 for freemium. — [RevenueCat benchmarks post](https://www.revenuecat.com/blog/growth/subscription-app-trends-benchmarks-2026.md)
- Hard-paywall conversion fell from 12.1% to about 10.7% in a year; freemium held at 2.1%. — [RevenueCat benchmarks post](https://www.revenuecat.com/blog/growth/subscription-app-trends-benchmarks-2026.md)
- Trial-to-paid median rises with trial length: 25.5% for trials of 4 days or less, 37.4% for 5-9 days, 42.5% for 17-32 days. Half of education trials (50.3%) are 5-9 days. — [RevenueCat report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- 55.4% of 3-day-trial cancellations happen on day 0. — [RevenueCat benchmarks post](https://www.revenuecat.com/blog/growth/subscription-app-trends-benchmarks-2026.md)

Active-item limits
- Todoist cut its free plan from 80 active projects to 5 on 16 April 2021. It raised active tasks per project from 150 to 300 and added filters, uploads and history at the same time. Users already above 5 kept their projects. — [Zapier](https://zapier.com/blog/free-todoist-account-five-project-limit/)
- The five-project cap was still in place in 2026, and archived projects do not count (search summary). — [Is Todoist Free? 2026](https://www.lilachbullock.com/is-todoist-free/); [Todoist free plan limits 2026](https://www.usecarly.com/blog/todoist-free-plan-limits/)
- One 2026 guide says evaluators often reach the cap within days and must archive or upgrade. This is opinion, not measured data (search summary). — [Costbench](https://costbench.com/software/project-management/todoist/free-plan/)
- The Zapier author argued five is enough for broad categories, and that users can work around it by renaming finished projects or using sections. He also named rivals with no cap: TickTick (no list limit at that time) and Microsoft To Do. — [Zapier](https://zapier.com/blog/free-todoist-account-five-project-limit/)

What students resent
- Knowt (flashcards and practice tests) moved previously free practice features behind a paywall two days after 2026 AP exams began on 4 May. MWM, an app tracker, estimated daily revenue roughly doubled within a week. By 9 May the app had dropped from 5th to 61st in its App Store ranking and drew one-star reviews. One student wrote: "I don't know what's the point of advertising yourself as a free study tool." — [Trends.vc transcript](https://podcast.trends.vc/episodes/the-20-year-olds-who-built-a-10m-business-empire/transcript). Secondhand; the ranking fall may also reflect exam season ending for some students.
- MyStudyLife, the best-known student planner, has 4.5 stars from 6.2K ratings on the US listing. Reviews split: one complains that an update "added a paywall for personalization"; another says "The amount of free features and subscription features are fair" and praises having no pop-up ads. — [App Store](https://apps.apple.com/app/id910639339)
- A review found MyStudyLife's widgets shown as free but only prompting an upgrade, with subtasks and non-class recurring tasks paid (search summary; page blocked). — [Lifehacker via Yahoo](https://tech.yahoo.com/apps/articles/study-life-review-better-calendar-123020503.html)
- A user reported "only allotted 6 free tasks" in MyStudyLife (search summary, one anecdote, exact source page not confirmed). A competitor's roundup also lists paywalled features and more restrictive class and assignment entry as the main complaints; that publisher sells a rival app. — [CourseSync](https://www.coursesync.biz/post/mystudylife-reviews-is-it-good-free-and-worth-using-in-2026)
- MyStudyLife says it introduced ads to keep a "generous free version" (search summary). — [MyStudyLife help](https://care.mystudylife.com/en/articles/9502668-why-we-re-introducing-ads-on-mystudylife)
- Shovel, a college study planner, is listed as having a 7-day trial and no free plan (search summary). — [Shovel blog](https://shovelapp.io/the-25-best-study-apps-for-college-students/)
- Productivity apps on Google Play have the highest "cost related" cancellation share of any category, 44%. — [RevenueCat report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)

### Inferences
- A three-active-assignment cap is defensible if it counts active items only, finished work frees a slot, and the limit is stated before the student sets up a semester. It is harsher than Todoist's cap: students with 4-6 classes will routinely have more than three open assignments. That makes it a strong upgrade trigger but also a likely early exit.
- The dangerous moment is blocking an assignment due soon. Better: let the student record it, and gate only the generated plan or breakdown for the fourth. This is design opinion, not tested evidence.
- A visible "2 of 3 used" counter is better supported by the complaints (surprise and removal) than a silent gate. Never reduce the free allowance later without keeping existing users' items, as Todoist did.
- The strict cap may convert like freemium (about 2%), not like a hard paywall (about 10%). A trial of the unlimited tier plus the capped free tier is worth testing. Seven days may not cover a full assignment cycle.
- A cap invites a workaround: delete and re-add, or merge assignments.

### Gaps
- No public A/B test of active-item cap versus feature gate versus hard paywall for planners. RevenueCat comparisons are observational: apps choosing hard paywalls may simply have stronger intent or paid traffic.
- No Nielsen Norman Group or other controlled UX source was reviewed on this point. No verified Evernote conversion or backlash data was found.

## 2. Pricing: category benchmarks and $96 a year versus $11 a month

### Takeaway
$96 a year is roughly double the education median ($44.99) and two to three times most student and planner rivals ($30-$60). $11 a month is close to normal ($9.99). With only "unlimited assignments" as the paid difference, the annual price is hard to support.

### Cited Findings
Medians
- Education has the highest median yearly price of any category, $44.99, and a $9.99 monthly median. Across all categories the medians are $34.80 yearly and $10 monthly. — [RevenueCat report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- Median yearly-plan retention after one year is 36% for low-priced, 26% for mid-priced and 23% for high-priced apps. — [RevenueCat report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- Counter-evidence in favour of high prices: median install-to-paid is 1.4% low, 2.0% mid, 2.8% high, and first-year realised revenue per payer is $10.69, $28.75 and $62.19. — [RevenueCat report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- First-year realised value per payer is a median $22.82 in education and $24.95 in productivity. — [RevenueCat report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- Productivity has the lowest one-year yearly-plan retention of the categories, 23%. — [RevenueCat report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)

Comparable apps (late 2026 unless stated)

| App | Monthly | Yearly | Lifetime or other | Student discount | Source |
|---|---|---|---|---|---|
| MyStudyLife+ | $6.99 | $39.99 | weekly $2.99; family, 1 student $9.99/mo or $59.99/yr | not seen | [App Store](https://apps.apple.com/app/id910639339) |
| Structured Pro | ~$6.99 | ~$29.99 (search summary) | $99.99 lifetime | none found | [Routinery, 18 Dec 2026](https://www.routinery.app/blog/free-discounted-routine-apps-students-budget-what-student-pricing-really-covers); [comparison](https://www.aicentralresources.com/compare/structured-vs-todoist) |
| Todoist Pro | $7 | $60 | - | none, per its help center | [Routinery](https://www.routinery.app/blog/free-discounted-routine-apps-students-budget-what-student-pricing-really-covers) |
| TickTick Premium | - | $49.99 | - | 25% off one year ($37.99) with documents | [Routinery](https://www.routinery.app/blog/free-discounted-routine-apps-students-budget-what-student-pricing-really-covers) |
| Habitica | $4.99 | $47.99 | $14.99 / 3 months | none found | [Routinery](https://www.routinery.app/blog/free-discounted-routine-apps-students-budget-what-student-pricing-really-covers) |
| Notion Plus | $11.99 | $119.99 | free for college students; K-12 not eligible | free (college) | [Routinery](https://www.routinery.app/blog/free-discounted-routine-apps-students-budget-what-student-pricing-really-covers) |
| Quizlet Plus | $9.99 listed | $44.99 listed (periods not labelled) | - | none dedicated (search summary) | [App Store](https://apps.apple.com/us/app/quizlet-more-than-flashcards/id546473125) |
| Shovel | - | "from $3 a month, paid yearly" (search summary) | semester, annual, 4-year and lifetime plans exist | none found | [Shovel blog](https://shovelapp.io/the-25-best-study-apps-for-college-students/); [Shovel pricing](https://shovelapp.io/pricing/) |
| Power Planner | - | - | $1.99 one-time (search summary; source page not isolated) | - | [student planner roundup](https://macaron.im/es/blog/best-planner-app-for-students-2026) |
| Turbo AI (AI study notes) | ~$20 | - | - | - | [Trends.vc](https://podcast.trends.vc/episodes/the-20-year-olds-who-built-a-10m-business-empire/transcript) |

Older third-party pages give Quizlet Plus as $35.99/yr and $7.99/mo ([example](https://brighterly.com/blog/quizlet-cost/), search summary); this conflicts with the $44.99 and $9.99 on the App Store page. Prefer the App Store page.

Store fee
- Apple takes 15% rather than the standard rate for developers with up to $1 million in yearly proceeds who enrol in the Small Business Program. — [Apple](https://developer.apple.com/app-store/small-business-program/)

### Inferences
- $96 versus 12 months at $11 ($132) is a 27% saving. But students buy school months: nine months at $11 is $99 and eight months is $88. For a student who cancels over summer, annual saves almost nothing, so few should rationally pick it.
- Net to the developer at 15%: $81.60 on $96, $38.24 on $44.99, $9.35 on $11.
- $96 invites comparison with Notion (free for college students) and general AI assistants, not only planners. One gate ("more than three assignments") does not add new value for a light user.
- Options to test, in order: (a) $39.99-$49.99 yearly with $7.99-$9.99 monthly; (b) a semester pass around $20-$25, since it matches how students think and avoids summer churn; (c) keep $96 only if the paid tier includes more than the cap (for example parent view, calendar sync, deeper AI help). Opinion.
- Lifetime plans bring cash early but are risky if each plan costs AI money for years.
- The counter-case is real: high-priced apps do earn more per payer. A price test, not the benchmark, should settle it.

### Gaps
- No verified data on semester-plan conversion or on how much students will pay for a planner specifically.
- Whether RevenueCat's realised value figures are before or after store fees was not checked.

## 3. Growth channels with little money

### Takeaway
Short video plus many small creators is the proven student-app channel, but the public wins are AI study tools, not planners, and most spent real money soon after the first organic success. Published numbers are mostly self-reported.

### Cited Findings
Cases
- Jungle (AI study app): the first 100 users came from a viral tweet (200+ downloads) and direct messages to everyone who engaged, which got the founder's account banned. One influencer video took monthly revenue from about $2K to nearly $15K within two weeks. — [Superwall](https://superwall.com/blog/this-ai-study-app-makes-usd100k-mo-heres-how-no-code)
- The same team could not repeat that video and lost money on further influencer deals, which lacked minimum-view clauses. It then used about 30 creators making close to 400 videos a week at about $2 per 1,000 views, reaching about $100K a month. 30-40% of new users came by word of mouth. The founder says the creator tactic is saturating. The company had pivoted four or five times and had about three months of runway left. — [Superwall](https://superwall.com/blog/this-ai-study-app-makes-usd100k-mo-heres-how-no-code)
- TurboLearn / Turbo AI: launched early 2024, about 500,000 users by October 2024, later 5 million by founder count, over $10 million a year, a team of 15 and $750,000 raised. Early growth came from the founders' own viral TikToks, whose sign-ups funded influencer posts. — [Trends.vc](https://podcast.trends.vc/episodes/the-20-year-olds-who-built-a-10m-business-empire/transcript)
- An agency claims Turbolearn went from $40K to $170K monthly recurring revenue in five months using 10,800 posts, then putting paid ads behind winners (vendor claim, search summary). — [Plutus](https://results.byplutus.com/case-studies/turbolearn)
- Knowt: organic TikTok took it "from 13,000 users to millions"; it later spent "six figures a month" on TikTok ads. Brand-reported and published by TikTok. — [TikTok Academy](https://omg.tiktokacademy.com/student/page/3649444-how-knowt-used-tiktok-to-grow-519-in-a-single-year)
- A smaller outcome from the same field: NerdSip, a micro-learning app, made about $17,000 in twelve months. The same report counted 36 apps turning notes into lessons and quizzes. — [Trends.vc](https://podcast.trends.vc/episodes/the-20-year-olds-who-built-a-10m-business-empire/transcript)

Costs (self-reported or listing data, not audited)
- Creators who post for an app: $15-$20 base per video, plus about $1-$1.45 per 1,000 views, often capped near $150-$175 a video. Creators who only supply a file: about $150-$300 a video. — [Viewthrough](https://viewthrough.app/guides/how-much-to-pay-ugc-creators)
- Worked example (illustrative): 100 posts, 4.2 million views, $5,100 total. — [Viewthrough](https://viewthrough.app/guides/how-much-to-pay-ugc-creators)

Revenue reality
- Median education iOS app: 3.1% of installs pay by day 35; revenue per install at day 14 is $0.30. The top apps reach 12-14% conversion. — [RevenueCat report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- Among newly launched apps, 17.3% reach $1K a month within two years and 4.6% reach $10K. The top 10% of apps grew 306% in the year; the median grew 5.3%. This sample already excludes apps too small to qualify. — [RevenueCat report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)

### Inferences
- Break-even arithmetic with medians (2.1% freemium conversion, $22.82 first-year value per payer): 1,000 installs yield about 21 payers and $480. An income of $60,000 a year needs about 125,000 installs a year, before creator spend, AI cost and tax. At 3.1% the need is about 85,000.
- Same medians allow at most about $0.48 per install on marketing. At a $2 cost per 1,000 views, 1 million views ($2,000) must bring about 4,200 installs, a 0.42% view-to-install rate, just to break even. No reliable view-to-install benchmark was found, so test small.
- A planner is harder to show in a video than "upload notes, get a quiz". The demonstrable moment is a big scary assignment becoming a short list of steps.
- Cheapest sensible order for a tiny team: founder-made videos daily for several weeks; direct contact with students at one or two schools; App Store search basics aimed at student planner terms; then 5-10 student creators on base-plus-capped-bonus with view conditions. Time pushes to late July-September and January. Opinion.
- Creator marketing to teens needs clear paid-partnership disclosure, and creators under 18 add contract and consent work.

### Gaps
- No trustworthy cost or return figures were found for campus ambassadors, referral programs or App Store search for a student planner. Do not treat these as proven.
- No low-budget planner (as opposed to AI study tool) growth case with verified numbers was found.

## 4. Rules: ages 13-17 and under 13

### Takeaway
At 13-17, federal COPPA does not apply, but Apple's AI-consent rule and new state app-store age laws do. Under 13, COPPA requires verifiable parental consent before collecting data and is a different, heavier product. A 13+ app aimed at high school and college students, with a neutral age check and no under-13 accounts, is the workable route for a tiny team.

### Cited Findings
COPPA, under 13 (amended rule effective 23 June 2025; main compliance date 22 April 2026, now passed)
- Dates confirmed in the rule. — [Federal Register, 22 April 2025](https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm)
- COPPA covers services directed to under-13s, and general-audience services with actual knowledge that a user is under 13. It does not cover teenagers. A general-audience operator is not required to ask age. — [FTC COPPA FAQ](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- An age screen must be neutral, for example free entry of month and year of birth, without hinting at the "right" answer. A child-directed "mixed audience" service may age-screen but may not simply shut children out. — [FTC COPPA FAQ](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- Penalties can reach $53,088 per violation (figure on the FTC page as read December 2026). — [FTC COPPA FAQ](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- Verifiable parental consent is required before collecting, using or disclosing a child's personal information. Parents must be able to refuse third-party disclosure unless it is "integral" to the service, and such disclosure needs separate consent (section 312.5(a)). — [Federal Register](https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm)
- The FTC states that disclosures "to train or otherwise develop artificial intelligence technologies, are not integral" and need that separate consent. — [Federal Register](https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm)
- Children's information "may not be retained indefinitely"; a written, published retention policy with a deletion timeframe is required (section 312.10). — [Federal Register](https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm)

Federal bills for teens (not law)
- As of 11 December 2026 neither KOSA, COPPA 2.0 nor the combined KIDS Act (H.R. 7757) had been enacted. COPPA 2.0 would extend coverage to under-17s. The House reportedly passed the KIDS Act on 29 June 2026, but sources disagree on vote details (search summary). — [Recording Law](https://www.recordinglaw.com/us-laws/age-verification-laws/kosa-coppa-2/); [Usercentrics](https://usercentrics.com/knowledge-hub/childrens-online-privacy-protection-act-coppa/)

State app-store and operating-system age laws

| State | Status at 24 Dec 2026 | What it means for a developer |
|---|---|---|
| Texas SB 2420 | In force since 4 June 2026. Injunction of Dec 2025 stayed by the Fifth Circuit; Supreme Court declined to step in on 6 July; argued 4 August, decision pending | Rate the app and each purchase; use the store's age and consent signal; give notice of significant changes; delete store-supplied data after verification |
| California AB 1043 | Starts 1 Jan 2027 | Request the age signal at download and launch; receiving it counts as actual knowledge of age range; no parental-consent step; for apps downloaded before 2027, request by 1 July 2027 |
| Alabama HB 161 | Statutory start 1 Jan 2027; lawsuit filed 28 Oct 2026, no ruling reported; rules still being written | Request age or consent data; Apple has paused its rollout |
| Utah (HB 498 amendments) | Developer duties start 6 May 2027 | Similar model; enforced by private lawsuits only |
| Louisiana Act 185 | Starts 1 July 2027, replacing the 2025 act | Similar model; attorney general enforcement, cure period (search summary) |

- Status and duties. — [Security Boulevard, Dec 2026](https://securityboulevard.com/2026/12/app-store-age-laws-what-changes-on-january-1-2027/); [Apple age assurance page](https://developer.apple.com/support/age-assurance); [Future of Privacy Forum](https://fpf.org/blog/comparing-enacted-app-store-accountability-acts/). Sources conflict on whether the Fifth Circuit stay was issued on 28 May or 4 June; both agree the law is in effect.
- Texas text: consent is needed for "each individual download or purchase" by a minor, obtained by the store, with no blanket consent. "Minor" here means under 18, in line with Apple's Texas account rules. Violations are deceptive trade practices. No small-business exemption. Good-faith reliance on the store's age and consent data is a developer defence. — [SB 2420 enrolled text](https://capitol.texas.gov/tlodocs/89R/billtext/html/SB02420F.HTM); [Apple account ages](https://support.apple.com/en-us/125666)
- Texas and similar laws bar enforcing terms against a minor without verifiable parental consent, and sharing age data. — [McDermott](https://www.mcdermottlaw.com/insights/app-store-accountability-acts/)
- A "significant change" includes new data collection, a changed age rating, or adding monetization where none existed. — [Security Boulevard](https://securityboulevard.com/2026/12/app-store-age-laws-what-changes-on-january-1-2027/)
- Apple supplies the tools: Declared Age Range, `AgeRangeService.isEligibleForAgeFeatures` or `requiredRegulatoryFeatures` instead of a home-made state list, a significant-change consent flow, and a `RESCIND_CONSENT` server notice. Texas scope is accounts created on or after 4 June 2026. — [Apple](https://developer.apple.com/support/age-assurance)

Apple review rules (all ages)
- 5.1.2(i): "You must clearly disclose where personal data will be shared with third parties, including with third-party AI, and obtain explicit permission before doing so." — [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- 5.1.4: apps that collect a minor's personal information need a privacy policy and must follow children's privacy laws. Birthdate may be requested only to comply with those laws. Apps aimed mainly at kids should not have third-party analytics or ads. — [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- 2.3.8: "For Kids" and similar wording is reserved for the Kids Category. — [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- 3.1.2: subscriptions must give ongoing value, last at least seven days, and clearly state what the user gets for the price before purchase. 5.1.1(v): in-app account deletion is mandatory if accounts can be created. — [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)

Subscription and cancellation law
- The FTC's 2024 click-to-cancel amendments were vacated on 8 July 2025. The FTC restarted rulemaking in March 2026 with no new proposed rule as of 11 December 2026. ROSCA (clear terms, express consent, simple cancellation) and state auto-renewal laws still apply (search summary). — [Jones Day](https://www.jonesday.com/en/insights/2026/05/ftc-revives-clicktocancel-rule-new-risks-for-subscription-businesses); [Overspend status page](https://overspend.me/blog/click-to-cancel-rule-2026/)

Sending student work to AI providers
- OpenAI API: do not process personal data of under-13s (or under the local age of digital consent) unless zero data retention is set up first. Organizations serving under-18s must take reasonable safety steps, with filters, monitoring and escalation suggested, and may be audited. — [OpenAI under-18 guidance](https://developers.openai.com/api/docs/guides/safety-checks/under-18-api-guidance)
- Anthropic: organizations serving minors must add safeguards (such as age checks, filtering and monitoring), tell users they are dealing with AI, comply with laws such as COPPA and say so on their website. — [Anthropic guidance](https://support.claude.com/en/articles/9307344-responsible-use-of-anthropic-s-models-guidelines-for-organizations-serving-minors)

### Inferences

| Topic | Ages 13-17 | Under 13 |
|---|---|---|
| Federal privacy | COPPA does not apply; general FTC and state privacy law still do | Verifiable parental consent before collection; separate consent for non-integral sharing; written retention and security programs |
| Store age laws | Parent consent handled by the store in Texas now, more states in 2027 | Same, plus COPPA. An age signal showing under 13 likely ends any "we did not know" position |
| Payment | A parent may need to approve each purchase; expect lost conversions | Parent buys |
| AI | Apple consent screen; provider safety duties; exclude from training | Also provider zero-retention or similar; training use needs separate parental consent |
| Marketing | Avoid "for kids" wording | Kids-style product rules may apply |

- Minimum practical checklist for a tiny team, 13+: neutral birth-month/year check that blocks and deletes under-13 entries; Declared Age Range support using Apple's eligibility check; an "AI will read this text; provider named; allow?" screen before the first send; send only the assignment text, never name or school; provider no-training terms and shortest retention; deletion in-app; set store ratings honestly; parent-facing purchase page.
- Launching with a paywall already present avoids a later "added monetization" significant change that would trigger fresh parental consent.
- Avoid middle-school positioning. Imagery and marketing aimed at under-13s can make a service child-directed regardless of its terms.
- Selling to schools would bring separate student-data contracts and laws. Not covered here; avoid at first.

### Gaps
- Not verified: state teen-privacy laws (for example Connecticut or Maryland) and AI-specific laws covering minors. These need a lawyer's check, especially before targeted ads or AI chat features.
- Whether each subscription renewal needs new parental consent in Texas is not answered by the sources read.
- Minors' general right to cancel contracts, and state auto-renewal details, were not verified.
- Texas litigation, Alabama's suit and California's start date could move within weeks. Recheck in January 2027.

## 5. Why student and planner apps fail, and the case against this business

### Takeaway
The recurring causes are weak ongoing motivation, late charging and measuring, overspending, strong free substitutes and yearly churn. There is little public postmortem evidence for student planners specifically, so much of the case rests on benchmarks and adjacent failures.

### Cited Findings
- Everest (goal-planning app) raised about $2.2 million, got about 300,000 downloads, burned $90,000-$105,000 a month and closed within two years of launch. Its founder blamed adding features, not measuring for over eight months, weak differentiation and not charging: "One mistake we made was not making the user pay." — [Everest postmortem](https://www.alexanderjarvis.com/everest-failed-startup-postmortem-learnings/)
- About 72% of annual subscribers cancelled auto-renewal in year one (56% a year earlier); 35% of those cancellations came in month one. — [RevenueCat post](https://www.revenuecat.com/blog/growth/subscription-app-trends-benchmarks-2026.md)
- Median one-year retention is 28% for yearly and 8% for monthly plans. — [RevenueCat report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- "Anyone who pays during exam week can cancel the day after the test." — [Trends.vc](https://podcast.trends.vc/episodes/the-20-year-olds-who-built-a-10m-business-empire/transcript)
- Free substitutes are strong: Notion's education plan is free for college students, and Microsoft To Do is free with no project cap (2021 source). — [Routinery](https://www.routinery.app/blog/free-discounted-routine-apps-students-budget-what-student-pricing-really-covers); [Zapier](https://zapier.com/blog/free-todoist-account-five-project-limit/)

### Inferences
Against the business
- At median numbers this is a side income, not a salary: tens of thousands of installs a year are needed to pay one person.
- The buyer (often a parent, now sometimes legally required to approve) is not the user.
- Students graduate and stop in summer, so the customer base must be replaced each year.
- A general AI assistant can break down an assignment at no extra charge. The defence has to be follow-through (daily plan, reminders, rescheduling), not the breakdown itself.
- One-gate monetization at about double the category price stacks two weaknesses.

For the business
- A tiny team can run it cheaply: 15% store fee, modest hosting, and AI cost that a cap keeps bounded (AI cost per plan not measured here).
- Education has the highest median prices and above-average iOS conversion (3.1% against 2.6%).
- Student apps have repeatedly reached large audiences through founder-made short video.
- MyStudyLife shows families will be sold student planners at $39.99-$59.99 a year, although its revenue is unknown.

Suggested go / no-go tests before heavy spending (thresholds are opinion)
- 20 students complete two real assignments, and at least 40% still use it in week four.
- At least 3% of installs from non-friends start paying, at a price near $40-$50 a year.
- One repeatable content format brings installs below about $0.50 each.
- If two of the three fail after one semester, treat it as a hobby or change the product.

### Gaps
- No verified shutdown postmortem was found for a student planner that failed because students would not pay. Absence of evidence is not evidence of success.
- No public revenue or retention figures were found for MyStudyLife, Shovel or Structured.
