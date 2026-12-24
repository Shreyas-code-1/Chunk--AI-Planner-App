# Landing page

One page: cut an assignment, say which price you'd pick, join the waitlist. Sizes
and days come from `src/planner/`; step names are fixed lists in `src/cut.ts`.

```bash
node marketing/landing/build.js     # preview in out/index.html, saves nothing
node marketing/landing/check.js     # end-to-end check against a fake server
npx jest marketing                  # cutter and age check
```

Going live: `marketing/launch-kit.md`. Database: `supabase/migrations/0004_waitlist.sql`,
checked by `supabase/tests/waitlist.sql`. Builds need ImageMagick (`convert`).
