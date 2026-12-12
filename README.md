<!-- © 2026 Apoorva Deep Singh. All rights reserved. -->
<div align="center">
  <img src="docs/banner.svg" alt="FlaT-FiT — Good homes. Better roommates." width="100%"/>
  <br/><br/>
  <a href="https://flatfit.onrender.com"><img alt="Explore the app" src="https://img.shields.io/badge/EXPLORE_THE_APP-176B61?style=for-the-badge&logo=render&logoColor=white"/></a>
  <a href="https://flatfit.onrender.com/discover"><img alt="Try discovery" src="https://img.shields.io/badge/TRY_DISCOVERY-F8CE70?style=for-the-badge&logoColor=black"/></a>
  <a href="LICENSE"><img alt="All rights reserved" src="https://img.shields.io/badge/LICENSE-All_Rights_Reserved-203832?style=for-the-badge"/></a>
  <br/><br/>
  <strong>Find a roommate, not just a room.</strong>
  <p>A mobile-first, lifestyle-driven platform for finding people you can actually live with.</p>
</div>

---

## 01 / The idea

Finding a place is hard. Finding someone whose budget, sleep schedule and cleaning habits actually align with yours is harder. FlaT-FiT is my attempt to make that decision simpler: **shared habits over random listings.** It is exclusively a roommate platform, not a dating service.

| Looking for a room | Have a room |
| :--- | :--- |
| Find people to search for a place together. | Find a compatible person to share your existing home. |

## 02 / The experience

- 🏠 **Discover** — browse roommate cards; swipe, tap or use arrow keys.
- 🎯 **Compatibility** — weighted lifestyle scores, budget overlap and strict deal-breakers.
- 🤝 **Mutual interest** — a private chat unlocks only after both people show interest.
- 🔐 **Identity** — password or Google sign-in, age confirmation, private account display name.
- 🌙 **Your space, your rules** — profile wizard, dark mode, filters, privacy controls.
- 🛡️ **Safety** — block, report, unmatch, admin review and area-level location.

The public preview includes 30 explicitly fictional profiles. Real accounts and sample profiles are kept separate; new signed-in users can explore the preview while finishing onboarding.

## 03 / Under the hood

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-0EA5E9?style=flat-square&logo=tailwindcss&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-203832?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=flat-square&logo=socketdotio&logoColor=white)

</div>

```mermaid
flowchart LR
    A[React / Vite PWA] --> B[Express API]
    A <-->|Socket.IO| B
    B --> C[(PostgreSQL / Prisma)]
    B --> D[Google Identity]
    B --> E[Resend]
    B --> F[Cloudinary + moderation]
    B --> G[OSM Nominatim]
```

The frontend and API share a single Render origin, simplifying cookies, CSRF and WebSocket connections.

### Matching engine

The engine first eliminates profiles outside the mutual search radius, incompatible currency/budget range, strict lifestyle preferences, blocked profiles and prior swipes. It calculates a normalized weighted score from 0 to 100 and explains the strongest matching factors. Protected characteristics are never used for scoring or filtering.

## 04 / Getting started

Requires Node.js 22 and PostgreSQL 16.

```bash
git clone https://github.com/apoorva5ingh/FlatFiT.git
cd FlatFiT
cp .env.example .env
npm install
# Set DATABASE_URL and JWT_SECRET in .env
npm run migrate
npm test
npm run build
npm start
```

Open http://localhost:3000. Set PUBLIC_URL to this origin for the built app. For development, use PUBLIC_URL=http://localhost:5173, run node server.js and npm run dev in separate terminals.

Demo-only mode works without database credentials. Database demo records can be inserted with npm run seed and removed with npm run seed -- --delete; they never enter the real feed.

### Project structure

```text
FlatFiT/
├── src/                 React pages and responsive styles
├── public/              Logo, manifest and service worker
├── docs/                Project artwork
├── prisma/              Schema, migrations and demo seed
├── test/                Compatibility tests
├── server.js            REST API, security, realtime messaging
├── shared.js            Matching engine and profile definitions
├── render.yaml          Infrastructure blueprint
├── .env.example         Environment variable reference
└── LICENSE              All rights reserved
```

## 05 / Deployment & integrations

The app is hosted at **[flatfit.onrender.com](https://flatfit.onrender.com)**. Render's Blueprint creates a free Singapore web service and PostgreSQL database, with an automatically generated JWT secret. Configure provider values only in the Render Environment tab.

| Variable | Purpose |
| :--- | :--- |
| DATABASE_URL | Internal Postgres connection |
| JWT_SECRET | Random secret, at least 32 characters |
| PUBLIC_URL | Exact app HTTPS origin (Render provides RENDER_EXTERNAL_URL) |
| GOOGLE_CLIENT_ID | Web OAuth client ID |
| RESEND_API_KEY, EMAIL_FROM | Verification and reset email |
| CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET | Image storage |
| MODERATION_WEBHOOK_URL | HTTPS endpoint accepting raw image bytes and returning {"safe":true} for approved uploads |
| ADMIN_EMAIL | Verified operator email |
| ALLOWED_ORIGINS | Optional comma-separated exact allowed origins |

### Enable Google sign-in

1. Open [Google Auth Platform](https://console.cloud.google.com/auth/clients) in your Google Cloud project.
2. Set up Branding and Audience (External for public users); publish or add test users as appropriate.
3. Create a **Web application** OAuth client. Set Authorized JavaScript origins to https://flatfit.onrender.com (no trailing slash). Add localhost origins only for development.
4. Copy its client ID to GOOGLE_CLIENT_ID in [Render Environment](https://dashboard.render.com/web/srv-dceq5q7f3r2c73dgos90/env). Save and deploy. No client secret is required for the Google Identity Services ID-token flow.
5. Open the signup or login page. First-time users confirm 18+; Google-authenticated users land in Discover and see their private Google name in the header. The backend checks token signature, audience, nonce, and stable subject. Gmail and Workspace addresses are supported; third-party email Google accounts require a separate verification flow that is not enabled.

### Email, photos and moderation

Verify a sender domain in Resend, then set its API key and sender. Configure Cloudinary and a working image moderation endpoint before enabling uploads. No secrets belong in GitHub. Phone/selfie verification is explicitly disabled. Nominatim uses explicit submitted searches rather than prohibited public-server autocomplete.

## 06 / Engineering notes

- Real matching requires verified email and a complete profile; demo matches are simulated.
- New email/password accounts can be created before email delivery is configured but remain unverified.
- Google sign-in and photo uploads require provider setup; Google cannot be tested without a valid client ID.
- Same-currency budget comparison only; no exchange-rate conversion.
- Free Render infrastructure can sleep and the free database expires; use durable hosting and backups before a real launch.
- Before opening to real users: complete integration and security testing, add Cloudinary ownership/deletion cleanup, review the privacy/terms and define retention and a privacy contact. This is a student-built project, not a certified production service.

### Troubleshooting

| Symptom | What to check |
| :--- | :--- |
| Build fails | Node 22, npm install, pinned dependencies |
| Database errors | DATABASE_URL, npm run migrate |
| Account signup unavailable | Database and JWT secret |
| Email remains unverified | Resend sender and API key |
| Google button disabled | GOOGLE_CLIENT_ID and authorized origin |
| Google popup fails | Browser popup settings, consent status and test users |
| Photo upload fails | Credentials, moderation, type and 5 MB limit |
| Location search rate limited | Submit one area search at a time |
| No matches | Widen lifestyle, budget and distance constraints |
| Chat fails | Verified account, mutual interest, service availability |

---

<div align="center">
  <img src="public/logo.svg" width="54" alt="FlaT-FiT logo"/>
  <h3>Made with intent, not just code.</h3>
  <p>Designed and built by <strong>Apoorva Deep Singh</strong> · B.Tech CSE</p>
  <a href="https://github.com/apoorva5ingh">GitHub</a> · <a href="https://www.linkedin.com/in/apoorvasingh24/">LinkedIn</a>
  <br/><br/>
  <sub>© 2026 Apoorva Deep Singh. All rights reserved.</sub>
</div>
