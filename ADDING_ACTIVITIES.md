# Adding a new activity

The site is content-driven. New camps, visits, and drives appear automatically after you add one JSON object and rebuild—no new React pages.

## Steps

1. Open [`content/activity.template.json`](content/activity.template.json) and copy the object.
2. Paste it into the array in [`content/activities.json`](content/activities.json) (keep valid JSON: commas between objects).
3. Fill every field:
   - `slug` — URL id, e.g. `amba-medical-camp-2027` (lowercase, hyphens)
   - `program` — one of: `education` | `health` | `environment` | `community` | `employment`
   - `date` — ISO date `YYYY-MM-DD` (used for sorting and year filters)
   - `title`, `location`, `summary`, `body` (array of paragraphs)
   - `featured` — `true` to show on the Home page
4. Create a folder and add a cover image:

```text
public/assets/activities/{slug}/cover.jpg
```

   Point `coverImage` to that path (e.g. `/assets/activities/amba-medical-camp-2027/cover.jpg`). SVG or JPG/PNG/WebP all work.

5. Optionally update totals in [`content/site-stats.json`](content/site-stats.json).
6. Rebuild and redeploy:

```bash
npm run build
```

   On Vercel (free), push to GitHub and the site redeploys automatically.

## What updates automatically

- `/impact` list and filters
- `/impact/{slug}` detail page
- Related list on `/programs/{program}`
- Home “featured” section (if `featured: true`)

## New program pillar (rare)

Append an object to [`content/programs.json`](content/programs.json) with a new `slug`, then use that slug in activities. Also add the slug to the `ProgramSlug` union in [`lib/types.ts`](lib/types.ts).
