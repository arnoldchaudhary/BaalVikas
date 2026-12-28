# Checkpoint — BaalVikas

- **Goal:** Clean, secure, **Nepal-ready** `BaalVikas` Montessori SaaS (mobile-first Web/PWA) with zero-contact-sharing in-app messaging, rules, blueprint, map, and `graphify` index.
- **Status:** **Full stack LIVE** + **Phase 4a security hardening ready** (Vercel frontend + Render backend + MongoDB Atlas).
- **Live URLs:**
  - Frontend (Vercel): `https://baalvikas.vercel.app` (`VITE_API_BASE` + `VITE_SOCKET_URL` set)
  - Backend (Render): `https://baalvikas-api.onrender.com` (`CORS_ORIGIN=https://baalvikas.vercel.app`)
  - Database (Atlas): `baalvikas` on `cluster0.pmhrq9g.mongodb.net`
- **Completed (since `dd13759`, backup tag `backup/pre-phase-4`):**
  - Replaced hardcoded default password in `server/prisma/seed.js` and `server/seed-users.js` with required `SEED_PASSWORD` env var (min 8 chars).
  - Added authenticated `PATCH /api/auth/password` (`authController.changePassword` + Zod validation + `PASSWORD_CHANGED` audit log) and wired `ChangePasswordModal` in `Sidebar.jsx`, `App.jsx`, and EN/नेपाली `nepal.js`.
  - Guarded `feeService.payOnline()` to fail closed with HTTP `501` in production until live eSewa/Khalti/Fonepay verification is configured (`ENABLE_MOCK_PAYMENTS=false`).
  - Expanded `tests/rbac-smoke.js`; verified `node --check`, `rbac-smoke.js` PASS, secret scan clean, and `client` Vite build OK.
- **Key Files:** `server/src/controllers/authController.js`, `server/src/routes/auth.js`, `server/src/services/feeService.js`, `server/.env.example`, `client/src/components/Modals/ChangePasswordModal.jsx`, `tests/rbac-smoke.js`.
- **Exact Next Step:** Push triggers Render/Vercel redeploys; rotate live account passwords in-app via **Change Password** (plus rotate the previously shared Composio key & lock Atlas IP list before public launch). Next feature: wire live eSewa/Khalti/Fonepay credentials or automated E2E tests.
