# Graph Report - BaalVikas  (2026-12-28)

## Corpus Check
- 126 files · ~71,645 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 3, .example 2, .ico 1)

## Summary
- 608 nodes · 1493 edges · 41 communities (35 shown, 6 thin omitted)
- Extraction: 90% EXTRACTED · 10% INFERRED · 0% AMBIGUOUS · INFERRED: 144 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dd13759d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AppContext.jsx
- notificationService.js
- client/package.json
- messageController.js
- dataBlobController.js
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
- authMiddleware.js
- LeaderboardPage.jsx
- AttendanceReportsPage.jsx
- BaalVikas — Design System (`DESIGN.md`)
- BaalVikas — Privacy Policy (Nepal Launch Draft)
- RewardTiers.jsx
- FeesPage.jsx
- DailyLogPage.jsx
- sw.js
- routes/index.js
- prisma.js
- auth.js
- AppContent
- consent.js
- chatbot.js
- StudentsPage.jsx
- AIChatbotModal.jsx

## God Nodes (most connected - your core abstractions)
1. `useApp()` - 98 edges
2. `react` - 49 edges
3. `lucide-react` - 44 edges
4. `requestJSON()` - 25 edges
5. `prisma` - 23 edges
6. `AppContent()` - 19 edges
7. `API_BASE` - 19 edges
8. `getIO()` - 18 edges
9. `express` - 18 edges
10. `logAudit()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Checkpoint — BaalVikas` --references--> `ChangePasswordModal()`  [INFERRED]
  docs/CHECKPOINT.md → client/src/components/Modals/ChangePasswordModal.jsx
- `Checkpoint — BaalVikas` --references--> `payOnline()`  [INFERRED]
  docs/CHECKPOINT.md → server/src/services/feeService.js
- `Backend (`server/`)` --references--> `logAudit()`  [INFERRED]
  docs/MAP.md → server/src/services/auditService.js
- `Frontend (`client/src/`)` --references--> `adToBS()`  [INFERRED]
  docs/MAP.md → client/src/utils/nepal.js
- `Frontend (`client/src/`)` --references--> `formatDualDate()`  [INFERRED]
  docs/MAP.md → client/src/utils/nepal.js

## Import Cycles
- None detected.

## Communities (41 total, 6 thin omitted)

### Community 0 - "AppContext.jsx"
Cohesion: 0.13
Nodes (25): fetchAllData(), login(), register(), requestJSON(), safeFetch(), safeFetchRaw(), MONTESSORI_AREAS, NEXT_STATUS (+17 more)

### Community 1 - "notificationService.js"
Cohesion: 0.08
Nodes (43): createNewActivity(), listActivities(), listByDate(), listByStudent(), markAttendance(), monthlyReport(), weeklyReport(), clearAllRead() (+35 more)

### Community 2 - "client/package.json"
Cohesion: 0.08
Nodes (34): dependencies, lucide-react@^1.16.0, react@^19.2.6, react-dom@^19.2.6, socket.io-client@^4.8.3, devDependencies, eslint@^10.3.0, @eslint/js@^10.0.1 (+26 more)

### Community 3 - "messageController.js"
Cohesion: 0.20
Nodes (16): createChatMessage(), createNewThread(), listEligibleUsers(), listMessages(), markAllRead(), markRead(), express, addMessageChat() (+8 more)

### Community 4 - "dataBlobController.js"
Cohesion: 0.23
Nodes (14): EMPTY_DEFAULT_BLOBS, getBlobByKey(), listAllBlobs(), notifyParentsAboutDailyLogs(), PARENT_ALLOWED_BLOBS, putBlob(), removeBlob(), express (+6 more)

### Community 5 - "studentService.js"
Cohesion: 0.13
Nodes (26): awardPointsToStudent(), createNewStudent(), deleteStudent(), editStudent(), listStudents(), updateBehaviourScoreOfStudent(), updateStudentParent(), express (+18 more)

### Community 6 - "fees.js"
Cohesion: 0.15
Nodes (28): createNewFee(), deleteFeeRecord(), feeSummary(), listFees(), listFeesByStudent(), payFeeOnline(), recordFeePayment(), sendFeeReminder() (+20 more)

### Community 7 - "App.jsx"
Cohesion: 0.09
Nodes (21): MODAL_MAP, AddFeeModal(), AnnouncementModal(), AssignClassModal(), AttendanceModal(), STATUSES, ComplaintModal(), PRIORITY_CONFIG (+13 more)

### Community 8 - "getIO"
Cohesion: 0.18
Nodes (20): createNewComplaint(), escalateComplaintById(), listComplaints(), replyToComplaintById(), resolveComplaintById(), express, router, logAudit() (+12 more)

### Community 9 - "DashboardPage.jsx"
Cohesion: 0.29
Nodes (11): ActivityFeed(), BehaviorOverview(), MiniLBList(), MiniPodium(), StatsGrid(), AwardModal(), POINT_OPTIONS, useApp() (+3 more)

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
Cohesion: 0.18
Nodes (17): AppLayout(), getAvatarKey(), NavIcon(), Sidebar(), SUBTITLES, Topbar(), NAV_DEFS, adToBS() (+9 more)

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
Cohesion: 0.13
Nodes (10): assert, auth, authRoutes, feeService, fs, indexRoutes, manifest, path (+2 more)

### Community 23 - "BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)"
Cohesion: 0.09
Nodes (17): BaalVikas — Project Rules, 1. Vision & Positioning, 2. Benchmark (Global + Nepal), 3. Core Roles & Permissions (RBAC), 4. Nepal Localization Standards (Core Differentiators), 5. Architecture, 6. Data Model (`server/prisma/schema.prisma`), 7. Security & Child-Privacy Compliance (Nepal Privacy Act 2075 + Children's Act 2075) (+9 more)

### Community 24 - "authMiddleware.js"
Cohesion: 0.23
Nodes (10): BaalVikas — Project Map, Backend (`server/`), Top-Level Layout, authMiddleware(), DEMO_PROFILES, jwt, requireRole(), verifyToken() (+2 more)

### Community 25 - "LeaderboardPage.jsx"
Cohesion: 0.36
Nodes (7): ConsentPanel(), DEFAULT_CONSENT, LeaderboardRow(), Podium(), MilestonesPanel(), LeaderboardPage(), lucide-react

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

### Community 30 - "FeesPage.jsx"
Cohesion: 0.43
Nodes (4): RecordPaymentModal(), SendReminderModal(), FeesPage(), formatNPR()

### Community 31 - "DailyLogPage.jsx"
Cohesion: 0.24
Nodes (9): LegoBrickIcon(), ACTIVITIES, DailyLogPage(), MOODS, todayStr(), ACTIVITIES_FULL, isLive(), MyChildPage() (+1 more)

### Community 33 - "routes/index.js"
Cohesion: 0.19
Nodes (11): express, express, router, router, router, express, router, express (+3 more)

### Community 35 - "auth.js"
Cohesion: 0.18
Nodes (11): bcrypt, jwt, login(), register(), authLimiter, changePasswordSchema, express, loginSchema (+3 more)

### Community 36 - "AppContent"
Cohesion: 0.18
Nodes (7): App(), AppContent(), Toast(), GlobalSearch(), ComplaintsPage(), DetectionPage(), MessagesPage()

### Community 37 - "consent.js"
Cohesion: 0.14
Nodes (13): zod, zod@^3.23.8, validate(), consentBodySchema, express, router, studentParamSchema, { z } (+5 more)

### Community 38 - "chatbot.js"
Cohesion: 0.32
Nodes (6): buildContext(), express, getWeekDates(), Groq, router, toDateStr()

### Community 39 - "StudentsPage.jsx"
Cohesion: 0.43
Nodes (5): AttendanceBar(), C, StudentCard(), useStudentAvatar(), StudentsPage()

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Checkpoint — BaalVikas` connect `BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)` to `AppContext.jsx`, `fees.js`?**
  _High betweenness centrality (0.418) - this node is a cross-community bridge._
- **Should `AppContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13063063063063063 - nodes in this community are weakly interconnected._
- **Why does `ChangePasswordModal()` connect `AppContext.jsx` to `App.jsx`, `DashboardPage.jsx`, `nepal.js`, `BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)`?**
  _High betweenness centrality (0.393) - this node is a cross-community bridge._
- **Should `notificationService.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08392156862745098 - nodes in this community are weakly interconnected._
- **Why does `changePassword()` connect `BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)` to `getIO`, `auth.js`?**
  _High betweenness centrality (0.270) - this node is a cross-community bridge._
- **Should `client/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07657657657657657 - nodes in this community are weakly interconnected._
- **Should `studentService.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12903225806451613 - nodes in this community are weakly interconnected._