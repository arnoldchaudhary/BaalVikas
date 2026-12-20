# BaalVikas — Project Map

Clean Montessori Management System (React 19 + Vite | Express + Socket.IO | MongoDB + Prisma).

## Top-Level Layout
- `client/` — React 19 + Vite frontend (`package.json`, `vite.config.js`, `eslint.config.js`, `vercel.json`, `.env.example`)
- `server/` — Express + Socket.IO + Prisma backend (`package.json`, `.env.example`, `prisma/schema.prisma`)
- `assets/` — Brand favicons (`favicon.ico`, `favicon.svg`)
- `docs/` — `BLUEPRINT.md`, `MAP.md`, `CHECKPOINT.md`
- `scripts/`, `tests/` — Reserved for helper scripts and automated tests
- `graphify-out/` — Local AST code graph (`graph.json`, `GRAPH_REPORT.md`, `graph.html`)
- `AGENTS.md`, `CLAUDE.md`, `README.md`, `.gitignore` — Rules, docs, Git hygiene

## Frontend (`client/src/`)
- Entry: `main.jsx` -> `App.jsx` (state-switched pages + `MODAL_MAP`)
- Core: `config.js`, `api/index.js`, `contexts/AppContext.jsx`, `hooks/useSocket.js`
- Active Pages (9 + Login): `DashboardPage`, `StudentsPage`, `DetectionPage`, `LeaderboardPage`, `MessagesPage`, `ComplaintsPage`, `MyChildPage`, `AttendanceReportsPage`, `DailyLogPage`, `Login`
- Ready to Wire (1): `FeesPage.jsx` (+ `AddFeeModal`, `RecordPaymentModal`, `SendReminderModal`)
- Components: `Layout/`, `Dashboard/`, `Leaderboard/`, `Students/`, `GlobalSearch.jsx`, `NotificationPanel.jsx`, `LegoBrickIcon.jsx`, `Modals/`
- Utils: `utils/dbSync.js`, `utils/seedData.js`

## Backend (`server/`)
- Entry: `src/server.js` -> `src/app.js` -> `src/routes/index.js` | Realtime: `src/socket.js` | DB: `src/lib/prisma.js`
- Middleware: `authMiddleware.js` (exports `verifyToken`), `errorHandler.js`, `validate.js`
- Mounted Routes (`/api/*`): `auth`, `messages`, `complaints`, `students`, `activities`, `attendance`, `fees`, `users`, `data`, `chatbot`, `notifications`
- DB Scripts: `prisma/schema.prisma`, `prisma/seed.js`, `prisma/cleanup.js`, `seed-users.js`, `check_counts.js`
