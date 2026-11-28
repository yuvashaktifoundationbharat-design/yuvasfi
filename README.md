# Yuva Shakti Foundation (India) — Website

English marketing site for Yuva Shakti Foundation. Static Next.js export, content-driven activities, free volunteer/contact forms via FormSubmit.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Static export (`output: "export"`) — free hosting on Vercel or GitHub Pages
- No backend / no paid services required

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Forms (free)

Volunteer and Contact forms email `yuvashaktifoundation.bharat@gmail.com` via [FormSubmit](https://formsubmit.co). No API key or Vercel env vars needed.

**First-time setup:** After the first form submit, open Gmail for that address and click FormSubmit’s activation/confirmation link. After that, submissions arrive normally.

## Adding activities later

See [ADDING_ACTIVITIES.md](ADDING_ACTIVITIES.md). Short version: append one object to `content/activities.json`, drop photos under `public/assets/activities/{slug}/`, rebuild.

## Build & deploy (free)

```bash
npm run build
```

Output is in `out/`.

**Vercel (recommended):** Import the GitHub repo and deploy on the free hobby plan.

**GitHub Pages:** Serve the `out/` folder (enable static export + Actions, or upload `out`).

## Project layout

```text
app/                 Pages (Home, About, Programs, Impact, Volunteer, Contact)
components/          UI building blocks
content/             programs.json, activities.json, objectives.json, site-stats.json
lib/content.ts       Helpers that power lists, filters, and detail routes
public/assets/       Logos and activity photos
```

## Assets to replace

- Real logo and favicon
- Photos from camps/visits under `public/assets/activities/...`
- Phone / WhatsApp on the Contact page when ready
