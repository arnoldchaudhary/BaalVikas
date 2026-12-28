# Checkpoint — BaalVikas

- **Goal:** Clean, secure, **Nepal-ready** `BaalVikas` Montessori SaaS (mobile-first Web/PWA) with zero-contact-sharing in-app messaging, rules, blueprint, map, and `graphify` index.
- **Status:** **Full stack LIVE** + **Split-screen Login, Forgot Password & Email Verification OTP ready** (backup tag `backup/pre-auth-ux` at `6a1fd3f`).
- **Live URLs:**
  - Frontend (Vercel): `https://baalvikas.vercel.app` (`VITE_API_BASE` + `VITE_SOCKET_URL` set)
  - Backend (Render): `https://baalvikas-api.onrender.com` (`CORS_ORIGIN=https://baalvikas.vercel.app`)
  - Database (Atlas): `baalvikas` on `cluster0.pmhrq9g.mongodb.net`
- **Completed (since `6a1fd3f`):**
  - Schema: `User.emailVerified` / `emailVerifiedAt`, `AuthCode` model + `AuthCodePurpose` enum (`VERIFY_EMAIL`, `RESET_PASSWORD`).
  - Email & API: Zero-dep Resend HTTP sender (`server/src/services/emailService.js`), OWASP anti-enumeration `forgot-password`, `reset-password`, `verify-email`, `resend-verification` (`authController.js` + `otpLimiter`), SHA-256 keyed OTP hashes, 15-min TTL, 5-attempt cap, 30s cooldown, audit logs (`PASSWORD_RESET`, `EMAIL_VERIFIED`).
  - UI: Calm split-screen `Login.jsx` (EN/ने, 5 views, `<form>` Enter submit, accessible eye toggles, `48px` mobile targets), shared `OtpInput.jsx`, `VerifyEmailModal.jsx`, and soft-enforce banner in `AppLayout.jsx`.
- **Key Files:** `server/prisma/schema.prisma`, `server/src/services/emailService.js`, `server/src/controllers/authController.js`, `server/src/routes/auth.js`, `client/src/pages/Login.jsx`, `client/src/components/OtpInput.jsx`, `client/src/components/Modals/VerifyEmailModal.jsx`.
- **Exact Next Step:** Add `RESEND_API_KEY` (+ optional `EMAIL_FROM`) in Render env vars to deliver real emails in production; run live browser check on `/login` desktop + mobile; next feature: live eSewa/Khalti/Fonepay payment gateway integration.
