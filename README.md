# FlaT-FiT
© 2026 Apoorva Deep Singh. All rights reserved.

A lifestyle-first roommate matching web app. Never a dating service.

## Run locally
Node 22 and PostgreSQL 16 are recommended. Copy .env.example to .env (never commit it). Set DATABASE_URL and a random JWT_SECRET of at least 32 characters.
```sh
npm install
npm run migrate
npm test
npm run build
npm start
```
Open http://localhost:3000 (set PUBLIC_URL to that origin). For Vite development, set PUBLIC_URL=http://localhost:5173, run node server.js and npm run dev in separate terminals.
Without DATABASE_URL and JWT_SECRET, the app deliberately runs in public preview mode. Demo profiles are fictional, no live messages or accounts are stored. Seed 30 flagged database examples using npm run seed; remove with npm run seed -- --delete. These are never mixed into the real feed.

## Deployment
The included render.yaml creates a free Singapore Node web service and PostgreSQL, with a generated JWT secret. The compiled React frontend is served by Express on the same origin for safer cookies and Socket.io. Set DATABASE_URL to the database's internal URL if using an existing service; set JWT_SECRET using a secure random generator. Start command: npm run migrate && npm start. On the Render dashboard Environment page, add:
- PUBLIC_URL: exact HTTPS service URL (Render also supplies RENDER_EXTERNAL_URL).
- RESEND_API_KEY and EMAIL_FROM: create a Resend account, verify a sender domain and copy its API key into Render.
- GOOGLE_CLIENT_ID: create a Google Cloud OAuth web client, add the exact authorized JavaScript origin (the live URL), copy client ID.
- CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET: from the Cloudinary dashboard.
- MODERATION_WEBHOOK_URL: HTTPS image safety provider endpoint accepting raw image bytes and returning JSON {"safe":true} only for approved photos. Uploads fail closed without it.
- ADMIN_EMAIL: your verified administrator email. Keep it controlled.
- ALLOWED_ORIGINS: optional comma separated exact origins. Default same-origin.
Do not paste secrets in a repository or public issue. Free database expiry is provider-dependent; migrate to persistent hosting before a real launch.
For a new GitHub repo: git init, git add ., git commit -m "Initial release", git branch -M main, git remote add origin YOUR_REPO_URL, git push -u origin main. This repository already contains source.
For a new Render deployment, choose New > Blueprint, select repo main, review free resources, apply; open the service URL displayed on the dashboard.

## Troubleshooting
1. Build error: use Node 22 and npm install.
2. Prisma initialization: run npm run migrate with DATABASE_URL set.
3. Preview mode: set database URL and JWT secret.
4. Signup disabled: configure Resend and verified sender.
5. Verification missing: check spam and resend.
6. Google sign-in failure: check client ID and authorized origin.
7. Upload rejected: check image type, 5 MB limit and moderation provider.
8. Area search rate limited: wait between explicit searches; public Nominatim forbids autocomplete.
9. Socket disconnected: check exact origin and signed-in verified account.
10. No feed: complete profile, widen radius/budget and strict preferences; demo data is excluded from real feed.

## Launch limitations
Phone/selfie verification is explicitly disabled. Public Nominatim usage is manual submitted search, not typeahead, per its usage policy. Currency matching is same currency, not FX conversion. Demo matches are simulated locally. The default public preview has no account persistence. Before inviting real users: configure and test providers, conduct security and accessibility review, add Cloudinary media ownership/deletion lifecycle, review terms and privacy with legal counsel, configure backups, and test two-account chat/report/block/deletion flows. No production readiness certification is claimed.
