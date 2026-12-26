# Jayvik ScamShield AI

Defensive cybersecurity app by Jayvik Labs. User pastes SMS / WhatsApp message / link / UPI ID, backend risk engine scores 0-100 with reasons in Marathi/Hindi/English and safe action steps. History + dashboard stats.

Defensive only. No real phishing, no OTP collection, no document storage.

## v1 (now)
- Message/link/UPI risk score 0-100
- Reasons: urgency, OTP ask, suspicious link, bank/KYC, prize, remote app
- Safe steps, history, dashboard
- Backend: GET /api/health, POST /api/check, GET /api/history, GET /api/stats (port 4100)
- Frontend: scamshield/src/App.jsx screen + scamshield/public/index.html preview served by backend

## Roadmap 2027-2028
- AI voice / deepfake scam check
- WhatsApp bot
- Marathi voice report
- Family alert
- Bank/UPI risk API

FormReady paused 2026-12-26, complete later.