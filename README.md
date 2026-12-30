# Sakthi Dental Clinic – Full Stack Website

A complete website for **Sakthi Dental Clinic, Hosur** – a public-facing, multi-page website
built with the MERN stack and Tailwind CSS. Visitors can browse treatments, read FAQs,
meet the team and send a message through a contact form that is validated in the browser,
validated again on the server and stored in a MongoDB database. Staff can view the saved
messages in a protected inbox page.

Everything is written in plain JavaScript (`.js` / `.jsx`). There is no TypeScript.

---

## Table of contents

1. [Features](#1-features)
2. [Technology stack](#2-technology-stack)
3. [Project structure](#3-project-structure)
4. [Requirements](#4-requirements)
5. [Running locally](#5-running-locally)
6. [Environment variables](#6-environment-variables)
7. [Database configuration (MongoDB Atlas)](#7-database-configuration-mongodb-atlas)
8. [API reference](#8-api-reference)
9. [Deploying on Netlify](#9-deploying-on-netlify)
10. [Design system (colours, typography, dark mode)](#10-design-system)
11. [Security checklist](#11-security-checklist)
12. [Image credits and content notes](#12-image-credits-and-content-notes)
13. [Troubleshooting](#13-troubleshooting)

---

## 1. Features

| Area | What it does |
| --- | --- |
| Home page | Hero with the clinic's headline and "Fix an Appointment" / "Emergency Dental Support" CTAs, welcome/assurance banner, "Why choose" cards, six highlighted services, rotating testimonials, clinic facilities and footer |
| About page | Dr. Anupriya's profile, vision & mission, the team of nine doctors and a photo gallery |
| Treatments page | All 15 treatments with a category filter, expandable descriptions and deep links such as `/treatments#veneers` |
| FAQ page | 14 questions in an accessible accordion |
| Contact page | "We would love to hear from you" form on the left and "Reach us" details on the right |
| Privacy Policy | The clinic's full policy text |
| Contact form → database | Browser validation, server validation, unique reference ID and timestamp generated per submission, saved to MongoDB, success / error messages shown to the visitor |
| Staff inbox (`/admin`) | Lists stored submissions, looks one up by reference ID, protected by an admin key |
| Theme | Global light / dark mode toggle in the navbar (remembered in `localStorage`, follows the system preference on the first visit) |
| Responsive | Layouts for mobile, tablet and desktop; accessible menus, focus states and reduced-motion support |
| SEO & performance | Per-page titles and descriptions, Open Graph tags, self-hosted fonts, optimised WebP images, ~115 KB gzipped JavaScript |

## 2. Technology stack

**Front end** (`frontend/`)

| Package | Purpose |
| --- | --- |
| React 19 | UI library |
| Vite 7 | Development server and production bundler |
| Tailwind CSS 4 (with `@tailwindcss/vite`) | Utility-first styling, including the dark mode variants |
| React Router 7 | Client-side routing |
| lucide-react | Icons |
| Fontsource (Plus Jakarta Sans, Inter) | Self-hosted variable fonts |

**Back end** (`backend/`)

| Package | Purpose |
| --- | --- |
| Node.js 20.19+ / 22 | Runtime |
| Express 5 | HTTP framework and routing |
| mongoose 8 | MongoDB object modelling (schema + validation + timestamps) |
| express-validator 7 | Server-side field validation |
| helmet, cors, express-rate-limit | Security headers, cross-origin control and abuse protection |
| serverless-http | Runs the same Express app as a Netlify Function |
| MongoDB Atlas (free tier) | Database |

## 3. Project structure

```
sakthi-dental-clinic/
├── backend/                      # Express API (plain JavaScript, CommonJS)
│   ├── .env.example              # Template for environment variables
│   ├── package.json
│   └── src/
│       ├── server.js             # Starts the API locally (node src/server.js)
│       ├── app.js                # Express app: middleware, security, routes
│       ├── config/db.js          # MongoDB connection (cached for serverless)
│       ├── models/Submission.js  # Mongoose schema: submissionId, name, email, phone, message, intent, createdAt
│       ├── validators/contactRules.js   # Server-side validation rules
│       ├── controllers/contactController.js   # Create / get / list submissions
│       ├── routes/contact.js     # POST + GET /api/contact
│       ├── middleware/           # sanitizeBody, adminAuth, errors
│       └── utils/submissionId.js # Generates SDC-YYMMDD-XXXXXX reference IDs
├── frontend/                     # React + Vite + Tailwind
│   ├── index.html                # Meta tags, theme bootstrap script
│   ├── vite.config.js            # Tailwind plugin + /api proxy to the backend
│   ├── package.json
│   ├── public/
│   │   ├── _headers              # Security and caching headers (Netlify)
│   │   ├── favicon.svg, robots.txt
│   │   └── images/               # Optimised WebP photos
│   └── src/
│       ├── main.jsx              # Entry point
│       ├── App.jsx               # Theme provider, scroll restoration, routes
│       ├── index.css             # Tailwind theme tokens, semantic colours, base styles
│       ├── lib/
│       │   ├── api.js            # fetch wrapper for /api/*
│       │   ├── validation.js     # Browser-side validation (mirrors the server rules)
│       │   ├── useTheme.jsx      # Light / dark theme context
│       │   └── usePageMeta.js    # Per-page <title> and meta description
│       ├── data/                 # All website content (clinic info, treatments, FAQs…)
│       ├── components/
│       │   ├── layout/           # Navbar (with theme toggle), Footer, Layout, ScrollToTop
│       │   ├── ui/               # Button, Container, Reveal, SectionHeading, Accordion…
│       │   ├── forms/            # ContactForm, Field
│       │   ├── home/, about/, treatments/, contact/
│       └── pages/                # Home, About, Treatments, Faq, Contact, Privacy, Admin, NotFound
├── netlify/
│   └── functions/api.js          # Netlify Function that wraps the Express app
├── netlify.toml                  # Netlify build settings and /api/* → function redirect
├── .env.example                  # Environment variables used on Netlify
├── package.json                  # Root: API dependencies + "npm run dev" for both servers
├── package-lock.json
└── README.md
```

## 4. Requirements

- Node.js **20.19 or newer** (Node 22 LTS recommended, see `.nvmrc`) and npm
- A free MongoDB Atlas account (or a local MongoDB for development)
- Git, and a Netlify account for deployment

## 5. Running locally

### Option A – start both servers with one command

```bash
# from the project root
npm run install-all                 # installs root + backend + frontend dependencies
cp backend/.env.example backend/.env # then fill in MONGODB_URI and ADMIN_KEY
npm run dev
```

`npm run dev` starts the API on http://localhost:5000 and the website on http://localhost:5173.
The Vite dev server proxies every `/api/*` request to the API, so the browser only ever
talks to `localhost:5173`.

### Option B – run the two parts separately

```bash
# terminal 1 – API
cd backend
npm install
cp .env.example .env    # then fill in MONGODB_URI and ADMIN_KEY
npm run dev             # http://localhost:5000 (auto-restarts on save)

# terminal 2 – website
cd frontend
npm install
npm run dev             # http://localhost:5173
```

### Production build of the front end

```bash
npm run build --prefix frontend     # output in frontend/dist/
npm run preview --prefix frontend   # serve the build locally
```

## 6. Environment variables

Secrets never go into the code or git. `.env` files are listed in `.gitignore`; only
`.env.example` templates are committed.

| Variable | Used by | Description |
| --- | --- | --- |
| `MONGODB_URI` | API | Connection string, e.g. `mongodb+srv://user:password@cluster0.xxxxx.mongodb.net/sakthi-dental-clinic` |
| `ADMIN_KEY` | API | Any long random string. Required to open the staff inbox (`/admin`). |
| `CLIENT_URL` | API (optional) | Comma-separated list of front-end URLs allowed to call the API. Defaults to `http://localhost:5173`; every `https://*.netlify.app` URL is allowed automatically. |
| `PORT` | API (optional, local only) | Defaults to `5000`. Netlify manages the port itself. |

Generate a strong admin key with `node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"`.

## 7. Database configuration (MongoDB Atlas)

1. Sign up at https://www.mongodb.com/cloud/atlas and create a **free M0 cluster**.
2. **Database Access** → add a database user (username + password). Keep the password handy.
3. **Network Access** → add `0.0.0.0/0` ("allow from anywhere") so Netlify's servers can connect.
4. **Connect** → Drivers → copy the Node.js connection string; replace `<password>`.
5. Put the string in `MONGODB_URI` (`backend/.env` locally, Netlify environment variables in production).
6. The first submission creates the database `sakthi-dental-clinic` and the collection `submissions` automatically.

Each document in the `submissions` collection:

| Field | Type | Notes |
| --- | --- | --- |
| `submissionId` | String | Unique, indexed – format `SDC-YYMMDD-XXXXXX` (UTC date + 6 random characters) |
| `name` | String | required, trimmed, 2–80 characters |
| `email` | String | required, validated format, lower-case |
| `phone` | String | required, 7–15 digits |
| `message` | String | optional, up to 1000 characters |
| `intent` | String | `general`, `appointment` or `emergency` |
| `createdAt` / `updatedAt` | Date | Added automatically by Mongoose (`timestamps: true`) |

## 8. API reference

Base URL: `/api` (same domain as the website – local dev via the Vite proxy, production via Netlify).

| Method | Route | Body / headers | Response |
| --- | --- | --- | --- |
| `GET` | `/api/health` | – | `{ status, database, time }` |
| `POST` | `/api/contact` | `{ name, email, phone, message?, intent? }` JSON | `201` `{ message, data: { submissionId, createdAt, … } }` |
| | | invalid input | `422` `{ message, errors: { field: "reason" } }` |
| | | database unreachable | `503` with a friendly "try again later" message |
| | | too many requests | `429` (20 requests per IP per 15 minutes) |
| `GET` | `/api/contact/:submissionId` | – | `200` `{ data }` or `404` |
| `GET` | `/api/contact` | header `x-admin-key: <ADMIN_KEY>` | `200` `{ count, data: [latest 100] }`, `401` if the key is wrong, `503` if `ADMIN_KEY` is not set |

Example with `curl`:

```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Patient","email":"test@example.com","phone":"+91 98765 43210","message":"Hello","intent":"general"}'
```

## 9. Deploying on Netlify

The React app is published as a static site and the Express API runs as a **Netlify Function**.
`netlify.toml` takes care of everything:

- `command`: installs the API dependencies at the root (used by `netlify/functions/api.js`),
  installs and builds the front end
- `publish`: `frontend/dist`
- `functions`: `netlify/functions`
- redirects: `/api/*` → the function, everything else → `index.html` so React Router deep links work

### Where to see saved submissions

1. In MongoDB Atlas: **Browse Collections → sakthi-dental-clinic → submissions**.
2. On the website: open `https://your-site.netlify.app/admin`, enter the `ADMIN_KEY`.
   The inbox re-opens after a refresh and can look up a single reference ID.

## 10. Design system

- **Palette**: lavender primary (`brand`), soft pink accent (`accent`, used for the Submit button),
  deep violet night surfaces in dark mode. All tokens live in `frontend/src/index.css`
  under `@theme` and the `:root` / `.dark` blocks.
- **Semantic colours** such as `bg-surface`, `text-ink`, `text-ink-muted` and `border-line`
  automatically switch between light and dark, so components rarely need `dark:` duplicates.
- **Dark mode** is class based (`<html class="dark">`), toggled from `ThemeToggle` through the
  context in `src/lib/useTheme.jsx`. A small script in `index.html` applies the saved theme before
  the first paint to avoid a flash.
- **Typography**: Plus Jakarta Sans for headings, Inter for body text.
- **Content**: every piece of website copy (clinic details, treatments, testimonials, FAQs,
  privacy policy) lives in `frontend/src/data/`, so text can be changed without touching components.

## 11. Security checklist

- Credentials only in environment variables; `.env` is git-ignored and never shipped to the browser.
- Server-side validation with `express-validator` on every field; length limits and whitelist
  picking of fields in the controller (Mongoose schemas add a second layer).
- NoSQL operator keys (`$ne`, `$where`, dotted paths) are rejected before reaching the database.
- `helmet` sets secure HTTP headers; `frontend/public/_headers` adds a CSP and HSTS for the site.
- Rate limiting: 20 requests per IP every 15 minutes on `/api/*`.
- Admin listing protected by a timing-safe key comparison; the key is typed by staff and kept only
  in `sessionStorage`.
- Hidden honeypot field on the form to drop simple spam bots.
- JSON body limit of 20 KB and graceful 400/413 responses for malformed or oversized requests.

## 12. Image credits and content notes

Most photos are free-license stock images (Unsplash Licence / Pexels Licence – free to use,
attribution not required). The hero portrait is a digitally created image made for this
project: it is not a photograph of a real person, so no model release is needed and it can
be used commercially. All of them are placeholders: replace them with the clinic's own
photographs before going live.

| File | Source |
| --- | --- |
| `doctor-portrait.webp`, `og-cover.jpg` | Digitally created portrait of a woman doctor in a white coat with a stethoscope (made for this project; not a real person; free for commercial use) |
| `clinic-interior-wide.webp` | Unsplash, photo `1629909613654-28e377c37b09` |
| `clinic-interior-teal.webp` | Unsplash, photo `1629909615957-be38d48fbbe6` |
| `dental-exam.webp` | Unsplash, photo `1606265752439-1f18756aa5fc` |
| `xray-screen.webp` | Unsplash, photo `1588776814546-1ffcf47267a5` |
| `aligner.webp` | Unsplash, photo `1609840114035-3c981b782dfe` |
| `clinic-chair.jpg` | Pexels, photo `3845810` |

**Founder photo:** the About page intentionally shows a quote card instead of a stock
model's face for Dr. Anupriya. To use her real photo, save it as
`frontend/public/images/founder-portrait.webp` (800×1000 works best) and set
`photo: '/images/founder-portrait.webp'` in `frontend/src/data/about.js`.

All text (headlines, services, testimonials, FAQs, address, phone numbers and privacy policy)
comes from the client's brief. All timings shown across the site are driven by `SITE.timings`
in `frontend/src/data/site.js` (currently **9 AM – 7 PM**). If the clinic confirms different
hours, update `SITE.timings` once and every section will stay in sync.

Footer social icons stay hidden until real profile URLs are added to `SOCIALS` in
`frontend/src/data/site.js` (entries left as `#` are skipped automatically).

## 13. Troubleshooting

| Problem | Fix |
| --- | --- |
| `MONGODB_URI is not set` | Create `backend/.env` from `backend/.env.example` and restart the API |
| `Database connection failed` / `querySrv` errors | Check the Atlas connection string, the database user password and Network Access (`0.0.0.0/0`) |
| Contact form shows "Network error" locally | The API is not running on port 5000 – start it with `npm run dev` |
| Form works locally but not on Netlify | Add `MONGODB_URI` and `ADMIN_KEY` in Site configuration → Environment variables, then redeploy |
| Netlify build fails with "Cannot find module …" | Make sure the **base directory** points at the folder that contains `netlify.toml` |
| Page opens at the wrong scroll position after navigation | Hash links (`/treatments#veneers`) scroll to the card on purpose; plain links scroll to the top |
