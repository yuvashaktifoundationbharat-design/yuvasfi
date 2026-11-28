# Yuva Shakti Foundation (India) — Website

English marketing site for Yuva Shakti Foundation. Static Next.js export, content-driven activities, free volunteer/contact forms via Web3Forms.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Static export (`output: "export"`) — free hosting on Vercel or GitHub Pages
- No backend / no paid services required

## Local development

```bash
npm install
cp .env.example .env.local
# Add your free Web3Forms key to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Forms (free)

1. Create a free access key at [web3forms.com](https://web3forms.com).
2. Set `NEXT_PUBLIC_WEB3FORMS_KEY` in `.env.local` (and in Vercel env vars for production).
3. Volunteer and Contact submissions email your inbox.

Without a key, the form shows a clear setup message instead of failing silently.

## Adding activities later

See [ADDING_ACTIVITIES.md](ADDING_ACTIVITIES.md). Short version: append one object to `content/activities.json`, drop photos under `public/assets/activities/{slug}/`, rebuild.

## Build & deploy (free)

```bash
npm run build
```

Output is in `out/`.

**Vercel (recommended):** Import the GitHub repo, set `NEXT_PUBLIC_WEB3FORMS_KEY`, deploy on the free hobby plan.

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
