-- Paste into the Supabase SQL Editor to see how the test is going.
-- Bars are in docs/demand-tests.md. Counts are per browser, not proven people.

-- 1. The whole test, by where people came from.
select coalesce(source, 'ALL') as source,
       sum(n) filter (where event = 'visit') as visits,
       sum(n) filter (where event = 'cut')   as cut_something,
       sum(n) filter (where event = 'join')  as joined,
       round(100.0 * sum(n) filter (where event = 'join')
             / nullif(sum(n) filter (where event = 'visit'), 0), 1) as join_percent
from page_counts group by rollup (source) order by visits desc nulls last;

-- 2. Headlines. Don't call a winner under about 300 visits each.
select headline,
       sum(n) filter (where event = 'visit') as visits,
       sum(n) filter (where event = 'join')  as joined
from page_counts group by headline order by headline;

-- 3. Who joined, and what they would pick.
select grade, coalesce(plan, 'no answer') as plan, count(*) from waitlist group by 1, 2 order by 1, 2;
