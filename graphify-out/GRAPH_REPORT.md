# Graph Report - BaalVikas  (2026-12-28)

## Corpus Check
- 129 files · ~75,212 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 3, .example 2, .ico 1)

## Summary
- 644 nodes · 1583 edges · 32 communities (28 shown, 4 thin omitted)
- Extraction: 90% EXTRACTED · 10% INFERRED · 0% AMBIGUOUS · INFERRED: 151 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6a1fd3fd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AppContext.jsx
- notificationService.js
- client/package.json
- routes/index.js
- Login.jsx
- studentService.js
- fees.js
- App.jsx
- getIO
- DashboardPage.jsx
- dependencies
- app.js
- bcryptjs
- devDependencies
- nepal.js
- dbSync.js
- @prisma/client
- server.js
- scripts
- rbac-smoke.js
- vercel.json
- BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)
- AttendanceReportsPage.jsx
- BaalVikas — Design System (`DESIGN.md`)
- BaalVikas — Privacy Policy (Nepal Launch Draft)
- RewardTiers.jsx
- DailyLogPage.jsx
- sw.js
- auth.js
- StudentsPage.jsx

## God Nodes (most connected - your core abstractions)
1. `useApp()` - 102 edges
2. `react` - 51 edges
3. `lucide-react` - 46 edges
4. `requestJSON()` - 25 edges
5. `prisma` - 23 edges
6. `AppContent()` - 19 edges
7. `API_BASE` - 19 edges
8. `getIO()` - 18 edges
9. `express` - 18 edges
10. `logAudit()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Backend (`server/`)` --references--> `logAudit()`  [INFERRED]
  docs/MAP.md → server/src/services/auditService.js
- `Frontend (`client/src/`)` --references--> `adToBS()`  [INFERRED]
  docs/MAP.md → client/src/utils/nepal.js
- `Frontend (`client/src/`)` --references--> `formatDualDate()`  [INFERRED]
  docs/MAP.md → client/src/utils/nepal.js
- `Frontend (`client/src/`)` --references--> `t()`  [INFERRED]
  docs/MAP.md → client/src/utils/nepal.js
- `Backend (`server/`)` --references--> `requireRole()`  [INFERRED]
  docs/MAP.md → server/src/middleware/authMiddleware.js

## Import Cycles
- None detected.

## Communities (32 total, 4 thin omitted)

### Community 0 - "AppContext.jsx"
Cohesion: 0.13
Nodes (24): fetchAllData(), login(), requestJSON(), safeFetch(), safeFetchRaw(), DEFAULT_CONSENT, MONTESSORI_AREAS, NEXT_STATUS (+16 more)

### Community 1 - "notificationService.js"
Cohesion: 0.05
Nodes (67): BaalVikas — Project Map, Backend (`server/`), Top-Level Layout, createNewActivity(), listActivities(), listByDate(), listByStudent(), markAttendance() (+59 more)

### Community 2 - "client/package.json"
Cohesion: 0.08
Nodes (34): dependencies, lucide-react@^1.16.0, react@^19.2.6, react-dom@^19.2.6, socket.io-client@^4.8.3, devDependencies, eslint@^10.3.0, @eslint/js@^10.0.1 (+26 more)

### Community 3 - "routes/index.js"
Cohesion: 0.06
Nodes (46): express, zod, zod@^3.23.8, createChatMessage(), createNewThread(), listEligibleUsers(), listMessages(), markAllRead() (+38 more)

### Community 4 - "Login.jsx"
Cohesion: 0.33
Nodes (11): forgotPassword(), postAuthJSON(), register(), resendVerification(), resetPassword(), verifyEmail(), VerifyEmailModal(), OtpInput() (+3 more)

### Community 5 - "studentService.js"
Cohesion: 0.14
Nodes (26): awardPointsToStudent(), createNewStudent(), deleteStudent(), editStudent(), listStudents(), updateBehaviourScoreOfStudent(), updateStudentParent(), express (+18 more)

### Community 6 - "fees.js"
Cohesion: 0.14
Nodes (29): createNewFee(), deleteFeeRecord(), feeSummary(), listFees(), listFeesByStudent(), payFeeOnline(), recordFeePayment(), sendFeeReminder() (+21 more)

### Community 7 - "App.jsx"
Cohesion: 0.08
Nodes (34): App(), AppContent(), MODAL_MAP, Toast(), ConsentPanel(), GlobalSearch(), LeaderboardRow(), Podium() (+26 more)

### Community 8 - "getIO"
Cohesion: 0.20
Nodes (19): createNewComplaint(), escalateComplaintById(), listComplaints(), replyToComplaintById(), resolveComplaintById(), express, router, createComplaint() (+11 more)

### Community 9 - "DashboardPage.jsx"
Cohesion: 0.20
Nodes (14): ActivityFeed(), BehaviorOverview(), MiniLBList(), MiniPodium(), StatsGrid(), LegoBrickIcon(), DashboardPage(), isLive() (+6 more)

### Community 10 - "dependencies"
Cohesion: 0.13
Nodes (20): cors, express-rate-limit, groq-sdk, helmet, jsonwebtoken, morgan, socket.io, dependencies (+12 more)

### Community 11 - "app.js"
Cohesion: 0.22
Nodes (9): cors, express, helmet, limiter, morgan, rateLimit, errorHandler(), notFoundHandler() (+1 more)

### Community 12 - "bcryptjs"
Cohesion: 0.17
Nodes (8): bcryptjs, bcryptjs@^3.0.3, bcrypt, prisma, { PrismaClient }, bcrypt, prisma, { PrismaClient }

### Community 13 - "devDependencies"
Cohesion: 0.40
Nodes (5): nodemon, prisma, devDependencies, nodemon@^3.1.4, prisma@^5.16.2

### Community 14 - "nepal.js"
Cohesion: 0.14
Nodes (21): AppLayout(), getAvatarKey(), NavIcon(), Sidebar(), SUBTITLES, Topbar(), RecordPaymentModal(), SendReminderModal() (+13 more)

### Community 15 - "dbSync.js"
Cohesion: 0.39
Nodes (8): apiFetch(), getToken(), loadBlobFromDB(), queueSyncToDB(), syncAllFromDB(), syncAllToDB(), syncBlobToDB(), syncQueue

### Community 16 - "@prisma/client"
Cohesion: 0.22
Nodes (6): @prisma/client, prisma, { PrismaClient }, @prisma/client@^5.16.2, prisma, { PrismaClient }

### Community 17 - "server.js"
Cohesion: 0.25
Nodes (6): dotenv, dotenv@^16.4.5, app, http, PORT, server

### Community 18 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, db:cleanup, db:seed, dev, prisma:generate, prisma:push, start

### Community 19 - "rbac-smoke.js"
Cohesion: 0.09
Nodes (17): assert, auth, authRoutes, { buildCodeTemplate }, feeService, fs, h1, h2 (+9 more)

### Community 23 - "BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)"
Cohesion: 0.10
Nodes (16): BaalVikas — Project Rules, 1. Vision & Positioning, 2. Benchmark (Global + Nepal), 3. Core Roles & Permissions (RBAC), 4. Nepal Localization Standards (Core Differentiators), 5. Architecture, 6. Data Model (`server/prisma/schema.prisma`), 7. Security & Child-Privacy Compliance (Nepal Privacy Act 2075 + Children's Act 2075) (+8 more)

### Community 26 - "AttendanceReportsPage.jsx"
Cohesion: 0.28
Nodes (8): AttendanceReportsPage(), COLORS, DAY_ABBR, LABELS, MiniCalendar(), SEG_ORDER, todayGlobal, TrendChart()

### Community 27 - "BaalVikas — Design System (`DESIGN.md`)"
Cohesion: 0.33
Nodes (5): 1. Visual Direction, 2. Color Tokens (`client/src/index.css`), 3. Typography (English + नेपाली), 4. Layout & Interaction Standards, BaalVikas — Design System (`DESIGN.md`)

### Community 28 - "BaalVikas — Privacy Policy (Nepal Launch Draft)"
Cohesion: 0.25
Nodes (7): 1. Purpose & Data Minimization, 2. Child Privacy & Zero Contact Sharing, 3. Consent (Photos, CCTV & AI Assistant), 4. Parent Rights (Access, Correction & Deletion), 5. Security Safeguards, BaalVikas — Privacy Policy (Nepal Launch Draft), नेपाली सारांश (Short Summary)

### Community 29 - "RewardTiers.jsx"
Cohesion: 0.40
Nodes (4): RewardTiers(), TIER_BORDERS, TIER_COLORS, TIER_ICONS

### Community 31 - "DailyLogPage.jsx"
Cohesion: 0.50
Nodes (4): ACTIVITIES, DailyLogPage(), MOODS, todayStr()

### Community 35 - "auth.js"
Cohesion: 0.09
Nodes (32): bcrypt, changePassword(), consumeAuthCode(), crypto, forgotPassword(), generateOtp(), hashOtp(), issueAuthCode() (+24 more)

### Community 39 - "StudentsPage.jsx"
Cohesion: 0.27
Nodes (8): AIChatbotModal(), TypingDots(), AttendanceBar(), C, StudentCard(), useStudentAvatar(), StudentsPage(), react

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `BaalVikas — Project Map` connect `notificationService.js` to `nepal.js`, `BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)`?**
  _High betweenness centrality (0.452) - this node is a cross-community bridge._
- **Should `AppContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13213213213213212 - nodes in this community are weakly interconnected._
- **Why does `Backend (`server/`)` connect `notificationService.js` to `auth.js`?**
  _High betweenness centrality (0.427) - this node is a cross-community bridge._
- **Should `notificationService.js` be split into smaller, more focused modules?**
  _Cohesion score 0.053164556962025315 - nodes in this community are weakly interconnected._
- **Why does `Frontend (`client/src/`)` connect `nepal.js` to `notificationService.js`?**
  _High betweenness centrality (0.415) - this node is a cross-community bridge._
- **Should `client/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07657657657657657 - nodes in this community are weakly interconnected._
- **Should `routes/index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05924920850293985 - nodes in this community are weakly interconnected._