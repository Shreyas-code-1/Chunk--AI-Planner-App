# Market size and demand: paid iPhone study planner for US high-school and college students

State as of 24 December 2026. Data years are marked on each figure. "Assumption" means no source supports the number. Prices used for this app ($7.99/mo billed as $95.88 yearly, or $10.99 monthly) come from the repo's `docs/decision-log.md` and `docs/revenuecat-integration-review.md`.

## How big is the reachable US student population?

### Takeaway
About 25 million US high-school and undergraduate students carry an iPhone, and roughly 15 million of those plausibly have the problem. The audience is large. The amount of money it yields at normal app conversion rates is small: about $3M a year for a whole category in the middle case, before any one app's share.

### Cited Findings
**Enrolment**
- US public schools enrolled 15,516,000 students in grades 9-12 in fall 2024 (actual), against 15,547,000 in fall 2022 — [NCES Digest 2025, Table 203.10](https://nces.ed.gov/programs/digest/d25/tables/dt25_203.10.asp)
- Private schools enrolled 1,402,110 students in grades 9-12 in fall 2021, the latest actual count found — [NCES Digest 2023, Table 205.20](https://nces.ed.gov/programs/digest/d23/tables/dt23_205.20.asp)
- NCES projected (in its 2022 edition) that public grades 9-12 would fall to 14.92M in fall 2026 and 14.51M in fall 2029. Actual fall 2024 came in slightly above that projection (15.52M against 15.44M) — [NCES Digest 2022, Table 105.30](https://nces.ed.gov/programs/digest/d22/tables/dt22_105.30.asp)
- Undergraduates at degree-granting institutions numbered 16,385,717 in fall 2024. Of these, 9,970,535 were full-time and 6,415,182 part-time; 11.69M were at 4-year and 4.70M at 2-year institutions — [NCES Digest 2025, Table 303.70](https://nces.ed.gov/programs/digest/d25/tables/dt25_303.70.asp)
- National Student Clearinghouse counted 16.2M undergraduates in fall 2025, up 1.2% (different method from NCES) — [NSC final fall enrollment trends](https://nscresearchcenter.org/final-fall-enrollment-trends/) (read through a search extract)
- Preliminary fall 2026 undergraduate enrolment is up 0.6%; subject to revision, 46% of institutions reporting — [NSC preliminary fall trends](https://nscresearchcenter.org/prelim-fall-enrollment-trends/) (read through a search extract)
- About 2.8M high-school students took dual-enrolment college courses during 2023-24, so the two enrolment counts overlap — [CCRC](https://ccrc.tc.columbia.edu/easyblog/high-school-dual-enrollment-grows.html) (search extract)

**iPhone share**
- 87% of US teens reported owning an iPhone in fall 2025, down from 88% in spring 2025. The survey had 10,969 respondents with an average age of 15.7 — [Piper Sandler](https://www.pipersandler.com/teens), [Business Wire, Oct 2025](https://www.businesswire.com/news/home/20251009050234/en) (search extracts; direct fetch was blocked)
- Apple held 73.7% of the installed smartphone base among US adults aged 18-29 across Q3 2025 to Q1 2026; 248,279 US respondents of all ages, with phone model detected rather than self-reported — [Light Reading / Recon Analytics](https://www.lightreading.com/5g/apple-is-dominating-young-smartphone-buyers-they-re-also-the-most-likely-to-leave)
- 95% of US teens aged 13-17 have access to a smartphone — [Pew Research Center, 2024 report](https://www.pewresearch.org/internet/2024/03/11/how-teens-and-parents-approach-screen-time/) (search extract)

**Digital planner use (weak evidence)**
- One high school's student newspaper survey (University of Illinois Laboratory High School, December 2017, sample size not given) found 52% used paper planners, 25% Google Calendar and 25% a notes app. About half of male respondents used no method — [The Gargoyle](https://gargoyle.uni.illinois.edu/2048/uncategorized/planner-usage-at-uni)

**Other English-speaking markets**
- The UK had 2,863,180 higher-education students of all levels in 2024/25, about 685,565 of them from overseas — [HESA via GOV.UK](https://www.gov.uk/government/statistics/higher-education-student-enrolments-uk-2024-to-2025) (search extract)

### Inferences
**Bottom-up estimate**

| Step | High school | Undergraduate | Total |
|---|---|---|---|
| Enrolment | 15.516M public + 1.402M private = 16.92M | 16.39M | 33.30M |
| Remove dual-enrolment overlap (2.8M, taken off college) | 16.92M | 13.59M | 30.50M |
| iPhone share (87% / 73.7%) | 14.72M | 10.01M | **24.73M** |
| Has the problem (55% / 72.3%, see next section) | 8.10M | 7.24M | **15.33M** |
| Open to planning in an app: 25% (**assumption**) | 2.02M | 1.81M | **3.83M** |

- **Category value, middle:** 3.83M all install a planner x 2.6% pay x $26.07 first-year revenue per payer = about 100,000 payers and **$2.6M a year** gross.
- **Category value, high:** 3.83M x 6.0% x $46 = about 230,000 payers and $10.6M a year gross. The rates are sourced in the scenario section.
- **At this app's list price:** 100,000 payers x $95.88 = $9.6M a year, if everyone paid a full year with no refunds.
- The "every iPhone student pays list price" figure (24.73M x $95.88 = $2.4B) is arithmetic only. It should not be presented as a market size.
- These figures assume today's freemium-style conversion. A product people clearly need could convert better, so $2.6M is a benchmark, not a hard ceiling. The 25% planning-in-an-app step scales the answer directly: at 10% the middle figure is about $1.0M, at 50% about $5.2M.
- The likely error in iPhone share is upward. Piper Sandler's teens are not a random national sample, and the 18-29 figure covers all young adults, not students, and leaves out older undergraduates.
- The high-school audience is shrinking slowly, so growth must come from share, not demographics.
- Part-time undergraduates (39%) and 2-year students (29%) may have less money and different schedules. A tighter first audience is the 9.97M full-time undergraduates.

### Gaps
- No current, representative survey was found on how many US students use a digital planner. The 25% step is an assumption that happens to match one small 2017 school survey. **This is the weakest link in the estimate, and a short student survey would fix it.**
- No fall 2026 Piper Sandler figure was found, only fall 2025.
- No current Pew split of iPhone against Android for ages 18-29 was found.
- Comparable counts for Canada, Australia and UK secondary schools were not collected.

## How common and how strong is the problem? Is ADHD the better first segment?

### Takeaway
The problem is very common and well measured, especially procrastination in college. The case that a planner *fixes* it is weak: a trial with over 9,000 students found scheduling help did not change grades. ADHD is a sharper first segment, about 3.4M to 3.9M iPhone-carrying students, but the evidence supports it on need, not on proven willingness to pay.

### Cited Findings
**How common**
- 72.3% of US college students reported problems with procrastination in the last 12 months. This was the top item listed, ahead of personal appearance (50.7%), finances (48.4%) and academics (45.5%). Spring 2025 national reference group: 97 institutions, 65,950 students, mean response 11% — [ACHA-NCHA national figures in Ithaca College's report](https://www.ithaca.edu/sites/default/files/2025-10/2025-ncha-ithaca-college.pdf)
- Stress negatively affected academic performance for 36.6% of students nationally in the same survey, and anxiety for 30.4% — [same report](https://www.ithaca.edu/sites/default/files/2025-10/2025-ncha-ithaca-college.pdf) (read from chart labels; confirm national against campus series before quoting)
- 47.6% of University of Iowa undergraduates said procrastination hurt their academic performance in spring 2025, down from 50.5% in 2023; 1,530 respondents, 7.0% response rate — [University of Iowa NCHA summary](https://studentwellness.uiowa.edu/sites/studentwellness.uiowa.edu/files/2025-07/NCHA%20Undergraduate%20Student%20Summary.pdf) (search extract)
- 55% of surveyed high-school students called "procrastination or time management" a major source of stress. Average homework was 2.8 hours a night. The schools were high-performing ones, so this overstates the national picture; article dated 2019 — [ASCD / Challenge Success](https://ascd.org/el/articles/give-teens-more-downtime-and-support-with-time-management)

**Poor time estimates**
- Psychology students predicted finishing their thesis in 33.9 days on average and took 55.5; only 29.7% finished by their own best estimate. In a separate classroom survey, students said 68% of past projects finished later than expected. Small samples, 1994 — [Buehler, Griffin & Ross](https://bear.warrington.ufl.edu/brenner/mar7588/Papers/buehler-et-al-1994.pdf)

**ADHD**
- 14.3% of US children aged 12-17 had ever been diagnosed with ADHD (boys 17.9%, girls 10.4%), parent-reported, 2020-2022 — [CDC/NCHS Data Brief 499](https://www.cdc.gov/nchs/products/databriefs/db499.htm)
- Ever-diagnosed ADHD among ages 5-17 rose from 9.9% in 2019 to 13.8% in 2025 — [CDC, October 2026](https://www.cdc.gov/mmwr/volumes/75/wr/mm7542a2.htm) (search extract)
- 17.5% of college students nationally said they have ADD or ADHD (spring 2025) — [ACHA-NCHA figures in Ithaca report](https://www.ithaca.edu/sites/default/files/2025-10/2025-ncha-ithaca-college.pdf). A secondary source citing the same survey reports 12.7% for a *diagnosis* ([University of Northern Iowa listing](https://scholarworks.uni.edu/facpub/6901), search extract). The two conflict; the wording of the question may explain it, but this was not confirmed.
- College students with ADHD had lower GPAs and used fewer study strategies than peers, and academic difficulties lasted across two annual assessments of 456 students at 10 universities — [longitudinal study](https://pmc.ncbi.nlm.nih.gov/articles/PMC8797030), [related study](https://pmc.ncbi.nlm.nih.gov/articles/PMC6586431) (search extracts; which paper carries which finding should be checked before citation)
- About 55% of users of Tiimo, a visual planner built for neurodivergent people and Apple's iPhone App of the Year 2025, identify as neurodivergent. Its annual recurring revenue grew 66% from 1 December 2025 to 31 January 2026, after the award — [RevenueCat case study](https://www.revenuecat.com/blog/growth/tiimo-app-of-the-year)

**Evidence against demand or effect**
- A randomised trial of more than 9,000 students at three colleges tested a weekly schedule-building module with reminders and coaching. Study time rose slightly at two sites, but effects on credits, grades and retention were precisely zero — [Oreopoulos et al., Journal of Human Resources 2022](https://jhr.uwpress.org/content/57/1/1), [NBER version](https://www.nber.org/papers/w25036) (search extracts)
- 41% of teachers said they assign less homework than two years ago; 3% said more. A related poll found 24% assign none. Among those assigning less, 47% said students refuse to do it and 29% blamed technology such as AI; 279 teachers, December 2025 to January 2026 — [EdWeek Research Center](https://www.edweek.org/leadership/are-schools-assigning-less-homework-a-new-survey-offers-answers/2026/02)
- One smaller trial is more positive: a scheduling intervention in an online course (about 157 students) raised achievement for students with the weakest time management, though without reducing procrastination — [Research in Higher Education](https://www.doi.org/10.1007/S11162-018-9521-3) (search extract)

### Inferences
- ADHD segment, high school: 16.92M x 14.3% x 87% iPhone = 2.10M.
- ADHD segment, college: 13.59M x 17.5% x 73.7% = 1.75M. Using the 12.7% figure instead gives 1.27M.
- **Total: about 3.4M to 3.9M iPhone students with ADHD.** That is 14% to 16% of iPhone students.
- ADHD looks like the stronger *first message*: the need is lasting, easy to describe, and reachable through specific communities. Breaking work into short sessions matches the stated difficulty. It also brings specialised competitors and more care over health claims.
- The need repeats: assignments arrive throughout each term, and homework is most school nights where it is still assigned. Surveys measure yearly prevalence, not weekly frequency, so "weekly problem" is an inference.
- Do not promise better grades. The best trial points the other way. "Know what to do tonight" or "finish on time" is safer. That trial tested light-touch planning help, not an app that re-plans automatically, so it does not rule this product out.
- Procrastination is partly avoidance. People who procrastinate may also avoid opening a planner, which threatens retention.

### Gaps
- No data was found on how often students with ADHD pay for planners compared with others.
- No national high-school procrastination figure from a representative sample was found.
- No weekly-frequency measure of the problem was found.

## What do students do today, and does anyone pay?

### Takeaway
Students mostly use free substitutes: paper, a phone calendar, their school's system, or memory. Students have clearly paid at scale for tools that give answers or do work (Chegg, AI subscriptions). Proof that they pay for *planning* was not found, and the direct-competitor signal is weak.

### Cited Findings
- Paper planners (52%) led Google Calendar (25%) and notes apps (25%) in one small 2017 high-school survey — [The Gargoyle](https://gargoyle.uni.illinois.edu/2048/uncategorized/planner-usage-at-uni)
- **Students do pay for study help.** Chegg had 7.66M paying subscribers during 2023 and $640.5M in subscription revenue. This is worldwide and includes the Busuu language app — [Chegg investor data sheet](https://s21.q4cdn.com/596622263/files/doc_financials/2023/q4/chegg-q4-23-data-sheet.pdf)
- **That market is collapsing under free AI.** Chegg ended Q4 2024 with 3.6M subscribers, down 21% in a year — [Chegg Q4 2024 results](https://www.businesswire.com/news/home/20250223441916/en) (search extract). It announced cutting about 640 jobs, roughly 56% of staff, across May and October 2025, and names free and paid AI tools as a cause of its subscriber decline — [Chegg 2025 10-K](https://www.boardroomalpha.com/sec/chgg-10-k-2026-03-09-0001364954-26-000021)
- 30% of Harvard undergraduates who use generative AI paid for a premium AI subscription in spring 2024; 273 valid responses at one elite college, so not typical — [Harvard Undergraduate Survey on Generative AI](https://arxiv.org/abs/2406.00833) (search extract)
- MyStudyLife, a direct student planner competitor, claims 24M students in 197 countries (company claim) — [App Store listing](https://apps.apple.com/us/app/my-study-life-school-planner/id910639339) (search extract). It charges $6.99 monthly and $39.99 yearly, with family plans from $59.99 to $119.99 yearly. Adapty estimates its monthly revenue below $1K — [Adapty paywall library, December 2026](https://adapty.io/paywall-library/my-study-life/). Treat the estimate as unreliable: the same page gives both under 1K and about 5K monthly downloads.
- Saturn, a social class-schedule app for high-schoolers, grew from an estimated 52K downloads in 2019 to 169K in 2021 and 950K in 2022. No revenue was reported — [Appfigures](https://appfigures.com/resources/insights/20230811?f=1)
- US teens reported spending $2,213 a year in total in fall 2025, down 6% on the year — [Piper Sandler](https://www.pipersandler.com/teens) (search extract)
- Parents said they would be willing to pay an average $357 a month for a child's tutoring in July 2025. This is stated willingness, not actual spending — [EdChoice](https://www.edchoice.org/2025-a-kaleidoscope-view-of-k12-tutoring-in-america/) (search extract)
- Tutoring participation rose from 19% to 24% between 2024 and 2025 in a survey of over 23,000 parents — [50CAN/Edge via The 74](https://www.the74million.org/article/widespread-tutoring-is-here-to-stay-now-lets-make-it-universal/) (search extract)

### Inferences
- Chegg averaged $640.5M / 7.658M = about $84 per subscriber in 2023. So a price near $96 a year is not unheard of for students, but Chegg sold finished answers to urgent homework.
- $95.88 a year is about 4% of a teen's reported total yearly spending ($95.88 / $2,213). For high-schoolers a parent is the realistic buyer.
- Parents' tutoring budgets make a "calmer evenings, fewer missed deadlines" family pitch plausible. No source shows that tutoring money moves to planner apps.
- MyStudyLife shows free student planners can attract many users. It does not show that they can charge.

### Gaps
- No figure was found for the share of students, or of parents of teens, who pay for any planner or productivity app.
- No teen app-spending breakdown was found from Pew, Common Sense or Piper Sandler.
- No reliable revenue figure was found for any direct student-planner competitor.

## How seasonal is it, and how long do subscribers stay?

### Takeaway
Late August to mid-September is the main window, with a smaller one in January. Expect about three in four yearly subscribers not to renew. Summer is a real churn risk, though the one hard example, Chegg, dipped by single digits, not a collapse.

### Cited Findings
**Seasonality**
- Chegg gains most of its subscribers in the last two weeks of August and first two of September, and to a lesser degree in January and February — [Chegg 2023 10-K](https://www.sec.gov/Archives/edgar/data/1364954/000136495424000009/chgg-20231231.htm) (search extract). Its later 10-K says it is "generally not subject to significant seasonal fluctuations" — [Chegg 2025 10-K](https://www.boardroomalpha.com/sec/chgg-10-k-2026-03-09-0001364954-26-000021)
- Chegg's paying subscribers went 5.07M, 4.81M, 4.40M, 4.58M across the four quarters of 2023; subscription revenue went $168.4M, $165.9M, $139.9M, $166.3M — [Chegg data sheet](https://s21.q4cdn.com/596622263/files/doc_financials/2023/q4/chegg-q4-23-data-sheet.pdf)
- Student apps climb the App Store charts in August and September; Saturn reached 5th overall in early August 2023 — [Appfigures](https://appfigures.com/resources/insights/20230811?f=1)

**Retention (RevenueCat, 2025 data, published 2026)**
- North American first renewal, median: 55% for monthly plans, 26% for yearly plans — [RevenueCat 2026](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- Productivity apps have the lowest first yearly renewal of any category at 23%, and the highest median refund rate at 4.7% — [same report](https://www.revenuecat.com/state-of-subscription-apps-2026-productivity)
- Higher prices renew worse: the first yearly renewal is 37% for low-priced apps, 27% for mid and 24% for high — [same report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- After 12 months, a median 28% of yearly subscriptions and 8% of monthly ones are still active, down from 31% and 10% — [same report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- AI apps keep 21.1% of yearly subscribers after a year, against 30.7% for other apps — [same report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)

### Inferences
- Chegg's paying subscribers fell 8.5% from Q2 to Q3 2023, and subscription revenue fell 15.6%. Overall subscribers were also declining that year, so not all of it is summer. In 2022, a steadier year, the same drop was 9.2% (5.27M to 4.78M).
- Chegg counted 7.66M paying subscribers in the year but only 4.4M to 5.1M in any quarter. Students join and leave around need.
- Launch timing matters a lot. Late December is too late for the January window unless the app is ready now; August 2027 is the main realistic target.
- A yearly plan sold in August covers the summer gap and collects cash upfront. A monthly plan bought in September faces winter break within four months.
- Graduation removes customers permanently: about a quarter of a four-year audience each year (arithmetic, not sourced).

### Gaps
- RevenueCat's education-specific renewal figures were not readable in the page text (charts only).
- No retention data specific to student planners was found.

## What could first-year revenue look like?

### Takeaway
On benchmark conversion, first-year net revenue is about $1K in the conservative case, $14K in the middle and $235K in the optimistic one. The middle case already beats most new subscription apps. Downloads are the number that decides it, and they are an assumption.

### Cited Findings
**Conversion**
- Median download-to-paid within 35 days: 2.6% on iOS overall, 3.1% for Education on iOS; 2.6% to 2.8% in North America, with a top quartile above 6.0% — [RevenueCat 2026, Education](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- Median by paywall type: 10.7% where the app needs payment or a trial to use (hard paywall), 2.1% for freemium — [same report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- 7.1% of North American downloads start a trial (median) and 34.2% of trials there convert. Trials of 5-9 days convert at 37.4%; 17-32 days at 42.5% — [same report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)

**Price and revenue per payer**
- Median yearly price: $44.99 in Education (highest of all categories), $39.99 in North America. Common monthly price: $9.99 — [same report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- Median revenue per payer over the first year: $22.82 Education, $24.95 Productivity, $26.07 North America (top quartile above $46), $62.19 high-priced apps — [same report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- Median revenue per install by day 60 in North America: $0.55 — [same report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)

**How new apps usually do**
- One year after launch the median app earns about $72 a month; the top quartile starts at $429 and the top 10% at $2,574. Within two years, 17.3% of new apps reach $1K a month and 4.6% reach $10K — [same report](https://www.revenuecat.com/state-of-subscription-apps-2026-education)
- Apple takes 15% from developers earning up to $1M a year in proceeds who enrol in its Small Business Program — [Apple](https://developer.apple.com/app-store/small-business-program/)

### Inferences
**First-year scenarios (US, iPhone)**

| | Conservative | Middle | Optimistic |
|---|---|---|---|
| Downloads (**assumption**) | 5,000 | 25,000 | 100,000 |
| Share who pay | 1.3% (**assumption**: half the median) | 2.6% (iOS median) | 6.0% (North America top quartile) |
| Payers | 65 | 650 | 6,000 |
| First-year revenue per payer | $22.82 (Education median) | $26.07 (North America median) | $46 (North America top quartile) |
| Gross revenue | $1,483 | $16,946 | $276,000 |
| **After Apple's 15%** | **$1,261** | **$14,404** | **$234,600** |
| Average gross per month | $124 | $1,412 | $23,000 |

**Assumptions**
1. Downloads have no direct source. For scale, Saturn got an estimated 52K in its first year and 950K in its fourth. 100,000 in year one would beat Saturn's first year by almost double.
2. Every payer is credited with a full 12 months of revenue. Someone joining in month 9 has not paid that yet on a monthly plan, so real calendar-year revenue would be lower.
3. The revenue-per-payer figures are treated as before Apple's cut. If RevenueCat's figure is already after it, net is about 18% higher.
4. Medians for conversion and revenue per payer come from separate groups of apps. Multiplying them is illustrative.
5. Marketing, AI running costs, tax and refunds are not deducted.

**What moves the result most**
- **Paywall type:** 25,000 downloads x 10.7% x $26.07 = $69,700 gross, about four times the middle case. A hard paywall may also cut downloads and reviews, and these apps are not directly comparable.
- **High price working:** 25,000 x 2.8% x $62.19 = $43,500 gross. This is the best sourced argument for keeping a premium price, but those apps are mostly not aimed at teenagers.
- **Paid ads:** the middle case earns 2.6% x $26.07 x 85% = $0.58 per install after Apple. If an install costs more than that, ads lose money in year one. Free channels (school communities, TikTok, App Store features) have to carry growth unless conversion is far better.
- **To net $100,000** at middle rates takes about 174,000 downloads and 4,500 payers.

**Reality check**
- The middle case averages about $1,400 a month. That is above RevenueCat's top-quartile line ($429) and below its top-10% line ($2,574). The optimistic case is well past the top 10%. The conservative case ($124 a month) is still above the median app ($72).

**Price flag**
- $95.88 a year is 2.1 times the Education median ($44.99) and 2.4 times both the North American median and MyStudyLife's price ($39.99). The $10.99 monthly price is close to normal ($9.99). Yearly is the outlier, and higher-priced apps renew worse. A price test near $40 to $50 a year is well supported.

**Overall reading**
- **For:** a very common problem, about 25M iPhone students, students and parents already pay for school help, and a sharper ADHD niche of 3.4M to 3.9M.
- **Against:** free substitutes, no proof of payment for planning, falling homework, free AI erasing the nearest paid comparison, zero grade effect in the largest trial, and the weakest yearly renewal of any app category.
- The evidence supports a cheap test of willingness to pay before heavy spending. It does not support a claim that demand for a *paid* planner is proven. A useful pass mark is beating 2.6% download-to-paid, or 7.1% trial start with 34.2% trial conversion, on a few hundred real students.

### Gaps
- No sourced cost per install for US students was found, so the paid-ads break-even has nothing to compare against.
- No sourced benchmark for year-one downloads of a small student planner was found.
- RevenueCat defines revenue per payer as "the net value of an average paying user" without saying what is netted off, so whether Apple's cut is already removed is unconfirmed.
