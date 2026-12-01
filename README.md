# Studio Portfolio

The portfolio site for our Digital Product Studio, built from **Template 04 "Ember"**
(warm brown and gold, work first, no prices).

> We build digital solutions that move businesses forward.

| Layer    | Choice                                                         |
| -------- | -------------------------------------------------------------- |
| UI       | React 19 + React Router 7, bundled with Vite                   |
| Backend  | Node.js API as Vercel Functions (`/api`)                       |
| Database | PostgreSQL (Neon on Vercel in production, local Postgres for dev) |
| Hosting  | Vercel                                                         |

## Pages

- `/` Home: hero, project gallery with filters, who we are (vision and mission), testimonials, closing call to action
- `/projects/rudho`: full Rudho case study (problem, what we built, 16 features, screens, stack, results)
- `/projects/expense-tracker`: flagship product page (placeholder until details and screenshots arrive)
- `/contact`: contact channels, FAQ and the enquiry form (saved to the database)

## Why PostgreSQL

The data is small and relational: project pages, the gallery cards that point at them, and
contact enquiries. PostgreSQL gives us real constraints and foreign keys for that, `JSONB`
for the flexible case-study content, and text arrays for card categories, all in one store.
Vercel's recommended Postgres is Neon (Vercel Marketplace): it has a free tier, a pooled
connection string built for serverless functions, and it is set up from the Vercel dashboard
in a couple of clicks. Because it is standard Postgres, we can move to AWS RDS later with no
code changes.

## Folder structure

```
.
├── api/                     Vercel Functions (thin HTTP handlers)
│   ├── contact.js           POST /api/contact
│   ├── health.js            GET  /api/health
│   ├── work.js              GET  /api/work           (gallery cards + filters)
│   └── projects/[slug].js   GET  /api/projects/:slug (one project page)
├── server/                  Backend code shared by all functions
│   ├── data/seed.js         Portfolio content (seeded into the DB; also the no-DB fallback)
│   ├── lib/db.js            pg connection pool
│   ├── lib/http.js          JSON helpers, method routing, error handling
│   ├── repositories/        SQL queries (projects, contact messages)
│   ├── services/            Business rules (contact: honeypot, validation, rate limit)
│   └── dev-server.js        Local stand-in for Vercel Functions
├── shared/contact.js        Validation rules used by both the form and the API
├── db/
│   ├── migrations/          SQL schema (idempotent)
│   ├── migrate.js           npm run db:migrate
│   └── seed.js              npm run db:seed
├── client/                  React app (Vite root)
│   ├── index.html
│   ├── public/              favicon, Rudho product photos
│   └── src/
│       ├── api/             fetch wrapper for /api
│       ├── components/
│       │   ├── ui/          Button, Section, SectionHeader, TagList, Marquee, Photo, Logo…
│       │   ├── layout/      SiteLayout, TopBand, Navbar, Footer
│       │   ├── mockups/     Browser, dashboard, phone, concept and growth art, Rudho screens
│       │   ├── projects/    ProjectCard, ProjectFilter, ProjectGrid, CaseStudy, PlaceholderProject
│       │   ├── sections/    Hero, WorkSection, AboutSection, Testimonials, Closer
│       │   └── contact/     ContactForm, FormField, ContactChannels, Faq
│       ├── content/site.js  Studio copy not stored in the DB (name, email, about, FAQ…)
│       ├── hooks/           useApi, useScrollToHash
│       ├── pages/           HomePage, ProjectPage, ContactPage, NotFoundPage
│       └── styles/          base.css, ember.css (template), app.css
├── tests/                   node:test suites (validation + API)
├── vercel.json
└── docker-compose.yml       optional local Postgres
```

## Run it locally

Needs Node.js 20 or newer.

```bash
npm install
cp .env.example .env          # then fill DATABASE_URL (see below), or leave it empty
npm run dev                   # web on http://localhost:5173, API on http://localhost:3001
```

With `DATABASE_URL` empty the site still works: the API serves the content in
`server/data/seed.js`, and the contact form replies that it is not connected yet.

To use a real database locally:

```bash
docker compose up -d          # or use any Postgres 14+
# .env: DATABASE_URL=postgres://studio:studio@localhost:5432/studio
npm run db:migrate
npm run db:seed
```

Other scripts: `npm test`, `npm run lint`, `npm run build`, `npm run preview`.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, **Add New → Project**, import the repository. The settings come from
   `vercel.json` (Vite build, output `dist`, functions in `/api`). Click **Deploy**.
   The site is live straight away using the seed content.
3. Add the database: in the project, **Storage → Create Database → Neon (Postgres)**, and
   connect it to the project. Vercel adds `DATABASE_URL` (pooled) to the environment.
4. Redeploy (Deployments → ⋯ → Redeploy). Every build runs `npm run vercel-build`, which
   creates the tables and loads the content from `server/data/seed.js` whenever
   `DATABASE_URL` is set, then builds the site. No commands to run by hand.
5. Check `https://<your-site>/api/health` shows `"database": "connected"`, and send a test
   message from the contact page.
6. Custom domain: **Settings → Domains**, add the domain and follow the DNS steps.

Every push to `main` then deploys automatically; pull requests get preview URLs.

## Editing content

- Studio name, email, phone, socials, about text, testimonials, FAQ: `client/src/content/site.js`
  (search for `PLACEHOLDER`).
- Projects and gallery cards: `server/data/seed.js`. The next deploy upserts it into the database
  (locally: `npm run db:seed`). The seed file is the source of truth for project content. A card links to a project page through `projectSlug`.
- Reading enquiries: `SELECT * FROM contact_messages ORDER BY created_at DESC;` in the Neon
  console. Mark them with `status = 'replied'` or `'archived'`.

## Still to add

- Expense tracker: real name, screenshots, features, stack and results.
- Real testimonials (Rudho founder, tracker users).
- Studio name, contact details and social links.
- Optional: email notification when an enquiry arrives (e.g. Resend), and an admin view for enquiries.
