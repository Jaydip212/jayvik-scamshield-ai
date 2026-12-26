# FormReady Web - Step by Step Plan (Jayvik Labs)

Namaskar Jaydip! Aapan he website halu halu, step by step banavnar aahot.

## Frontend mhanje kay?
Frontend mhanje user la disnari screen - buttons, cards, colors.
He browser madhe chalte, React ne banavto.

## Backend mhanje kay?
Backend mhanje padadya-magcha server - file process karne, size kami karne.
He user la disat nahi, pan khare kaam tech karte.

## Aapla Plan
- Step 1: Frontend screen - FormReady Web home page (aaj cha step)
- Step 2: Backend server - chhota server setup karne
- Step 3: Photo exact-KB - photo exact 50KB / pahije tya size madhe karne
- Step 4: JPG to PDF - photo cha PDF banavne
- Step 5: PDF compress - PDF chi size kami karne
- Step 6: GitHub upload - code GitHub var save / publish karne

Ek vel ekach step. Samajla ki pudhcha step.

## Step 2 DONE - Backend server
- server/index.js madhe Express server banavla, port 4000 var chalto.
- Backend mhanje padadya-magcha server, frontend tyala API ne bolte.
- API mhanje address: frontend request pathavte, backend uttar dete.
- GET /api/health -> server chalu ahe ka sangte.
- POST /api/photo -> Step 3 exact-KB cha placeholder.
- Documents save karat nahi - memory madhech process honar.
- Packages: express, multer, sharp, pdf-lib. Run: npm run server

## Step 3 DONE - Photo Exact-KB
- Backend POST /api/photo: photo memory madhe gheto, save karat nahi.
- sharp ne resize (default passport 413x531) + JPEG quality binary search.
- Shevti padding takun exact targetKB (50KB = 51200 bytes) karte.
- Frontend: Photo Exact KB card var tool ughadte, presets (not official),
  before/after KB, preview aani download button.
- Vite proxy: /api -> localhost:4000 (vite.config.js)
- Editor madhe lihila.

## PAUSED
FormReady paused 2026-12-26, complete later. Do not delete its changes.
