# BaalVikas — Project Map

Clean Montessori Management System (React 19 + Vite | Express + Socket.IO | MongoDB + Prisma).

## Top-Level Layout
- `client/` — React 19 + Vite frontend (`package.json`, `vite.config.js`, `eslint.config.js`, `vercel.json`, `.env.example`)
- `server/` — Express + Socket.IO + Prisma backend (`package.json`, `.env.example`, `prisma/schema.prisma`)
- `assets/` — Brand favicons (`favicon.ico`, `favicon.svg`)
- `docs/` — `BLUEPRINT.md`, `DESIGN.md`, `PRIVACY_POLICY.md`, `MAP.md`, `CHECKPOINT.md`
- `scripts/`, `tests/` — `tests/rbac-smoke.js` (RBAC, demo-token lock, PWA manifest checks)
- `graphify-out/` — Local AST code graph (`graph.json`, `GRAPH_REPORT.md`, `graph.html`)
- `AGENTS.md`, `CLAUDE.md`, `README.md`, `.gitignore` — Rules, docs, Git hygiene

## Frontend (`client/src/`)
- Entry: `main.jsx` (registers `/sw.js` in prod) -> `App.jsx` (state-switched pages + `MODAL_MAP`)
- PWA: `client/public/manifest.webmanifest`, `client/public/sw.js` (static shell only, never caches `/api/` or sockets)
- Core: `config.js`, `api/index.js`, `contexts/AppContext.jsx`, `hooks/useSocket.js`
- Active Pages (11 + Login): `DashboardPage`, `StudentsPage`, `DetectionPage`, `FeesPage` (NPR + BS/AD + in-app reminders), `AuditLogPage` (Admin only), `LeaderboardPage` (live Montessori milestones & consent; private child view for parents), `MessagesPage`, `ComplaintsPage`, `MyChildPage`, `AttendanceReportsPage`, `DailyLogPage`, `Login`
- Components: `Layout/`, `Dashboard/`, `Leaderboard/`, `Students/`, `MilestonesPanel.jsx`, `ConsentPanel.jsx`, `GlobalSearch.jsx`, `NotificationPanel.jsx`, `OtpInput.jsx`, `LegoBrickIcon.jsx`, `Modals/` (`AddFeeModal`, `RecordPaymentModal`, `SendReminderModal`, `ChangePasswordModal`, `VerifyEmailModal` wired)
- Utils: `utils/nepal.js` (`formatNPR`, `adToBS`, `formatDualDate`, EN/नेपाली `t()`), `utils/dbSync.js`, `utils/seedData.js`

## Backend (`server/`)
- Entry: `src/server.js` -> `src/app.js` -> `src/routes/index.js` | Realtime: `src/socket.js` | DB: `src/lib/prisma.js`
- Middleware: `authMiddleware.js` (exports `verifyToken`, `requireRole`), `errorHandler.js`, `validate.js`
- Mounted Routes (`/api/*`): `auth`, `messages`, `complaints`, `students`, `activities`, `attendance`, `fees`, `users`, `data`, `chatbot`, `notifications`, `consent`, `milestones`, `audit`
- Services: `services/auditService.js` (`logAudit`), `services/emailService.js` (Resend HTTP OTP sender), `feeService.js`, `messageService.js`, `studentService.js`, `activityService.js`, `dataBlobService.js`, ...
- DB Scripts: `prisma/schema.prisma`, `prisma/seed.js`, `prisma/cleanup.js`, `seed-users.js`, `check_counts.js`
