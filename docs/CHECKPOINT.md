# Checkpoint — BaalVikas

- **Goal:** Launch a clean, secure, **Nepal-ready** `BaalVikas` Montessori SaaS (mobile-first Web/PWA) with rules, blueprint, map, and `graphify` index.
- **Status:** Phase 1 complete locally (`a03eee5` + Nepal blueprint commit); GitHub repo creation pending (`arnoldchaudhary/BaalVikas`).
- **Done:**
  - Copied 116 necessary files from `Baal-Vikas-System` (dropped 2,904 `node_modules/` files, `.env`, boilerplate, dead `/schools` stack, 3 unused modals).
  - Fixed critical security/bugs: gated `demo-token`, restricted `/api/auth/register` to `PARENT`, added Socket.IO JWT auth (shared `verifyToken`), fixed `recipientId`/`recipientIds` & `NotificationPanel` ESM `io` import, fixed chatbot IDOR/substring/`JSON.parse`, removed broken `/app` route, fixed `check_counts.js` & `api/index.js` double-body read, removed unused deps.
  - Updated `docs/BLUEPRINT.md` and `AGENTS.md` for **Nepal launch** (NPR, eSewa/Khalti/Fonepay, BS/AD dual calendar, EN/नेपाली, PWA, Privacy Act 2075 & Children's Act 2075, replace public leaderboard with private growth badges).
- **Key Decisions:** Web-first PWA over native apps for v1; keep `FeesPage` ready to wire with NPR (`Rs.`); defer multi-campus (`School`) & live merchant gateways to Phase 4.
- **Exact Next Step:** Confirm Phase 2 start (install `taste-skill`, `logo-design-skill`, `playwright-cli`; wire `FeesPage` in NPR; add EN/नेपाली + BS date helper; refactor `LeaderboardPage` -> private Growth/Milestones) and push to GitHub once repo exists.
