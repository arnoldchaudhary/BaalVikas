# BaalVikas — Project Rules

1. **Lazy Senior Dev (`ponytail`):** Reuse existing helpers, stdlib, and native features first. Ship the minimum complete change without skipping validation, security, or error handling.
2. **Resume Order (Token Economy):** `docs/CHECKPOINT.md` -> `docs/MAP.md` -> `claude-mem` -> `graphify-out/` (`graphify query|explain|path`). Only read source files being edited or verified.
3. **Version Control, Backup & Test Gate:** Before risky/multi-file changes, create a rollback tag (`git tag -f backup/<name>`). Always run checks (`client: npm run build`, `server: node --check`, relevant tests/browser check) *before* committing — never commit broken code or `node_modules/` / `.env` / `dist/`. Once checks pass, update `docs/CHECKPOINT.md` (<25 lines), update `docs/MAP.md` if layout changed, run `graphify update .`, and auto-commit scoped files (`checkpoint: <summary>`). Use `git revert` or `backup/<name>` to undo mistakes safely.
4. **Child-Data Security & Privacy (Nepal Privacy Act 2075, Children's Act 2075, COPPA/GDPR baseline):**
   - Never bypass JWT auth in production (`ENABLE_DEMO_AUTH` must remain `false` outside local dev).
   - Public `/api/auth/register` always creates `PARENT`; only authenticated `ADMIN` creates staff accounts.
   - Parents may only access their own linked child across REST, Socket.IO, and AI chatbot queries; no public cross-child rankings/leaderboards.
   - Socket.IO connections must verify JWT on handshake and only join `socket.userId`'s room.
   - Never swallow errors silently or leak another student's data via substring matching.
   - Keep communication **in-app first** (auto-linked parent ↔ child's teacher ↔ admin via Socket.IO); never expose personal phone numbers or emails between users in chat/notice UIs.
5. **Nepal Localization, UX & Accessibility (WCAG 2.2 AA + Mobile-First PWA):**
   - Display **NPR (`Rs.`)** for fees, store canonical ISO dates (`YYYY-MM-DD`) and render **BS (Bikram Sambat) + AD**, and support **English + नेपाली** (`Noto Sans Devanagari`).
   - Calm Montessori palette (deep teal/slate primary, warm earth/green accents, high-contrast status badges).
   - `48x48px` minimum touch targets for one-hand teacher logging, `16px+` readable body text, `4.5:1` contrast, keyboard-accessible modals.
6. **Ask Before Acting:** Confirm before destructive git ops, package/skill installs, heavy jobs, or large refactors (unless already requested).
