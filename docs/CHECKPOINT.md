# Checkpoint — BaalVikas

- **Goal:** Clean, secure, **Nepal-ready** `BaalVikas` Montessori SaaS (mobile-first Web/PWA) with zero-contact-sharing in-app messaging, rules, blueprint, map, and `graphify` index.
- **Status:** **Frontend live on Vercel** (`https://baalvikas.vercel.app`, `READY` / `PROMOTED` from `0cdb492`).
- **Done:**
  - Connected Vercel via Composio (`AXINOS` / `axinos1`), created project `baalvikas` (`prj_iosxFtexXIQen21p0rzlSWdHrIuw`, linked to `arnoldchaudhary/BaalVikas`, `rootDirectory: client`, Vite).
  - Deployed `0cdb492` (`dpl_97ZWKdf34qYMV6FvzX33gZ3zZKTE`); verified live HTTP 200 for `/`, `/manifest.webmanifest`, `/sw.js` (`Cache-Control: no-cache`), and security headers (`nosniff`, `DENY`, `strict-origin-when-cross-origin`).
  - Phase 3c UI complete (`MilestonesPanel`, `ConsentPanel`, Admin `AuditLogPage`, parent badge fix); local MongoDB Atlas `baalvikas` seeded and verified for all 3 role logins.
- **Key Files:** `client/vercel.json`, `docs/BLUEPRINT.md`, `docs/MAP.md`, `server/.env.example`.
- **Exact Next Step:** Deploy `server/` to a persistent Node host (Render/Railway) with `DATABASE_URL`, `JWT_SECRET`, `GROQ_API_KEY`, `CORS_ORIGIN=https://baalvikas.vercel.app`, `ENABLE_DEMO_AUTH=false`; then add `VITE_API_BASE` and `VITE_SOCKET_URL` to Vercel env and redeploy (and rotate `password123` + Composio key).
