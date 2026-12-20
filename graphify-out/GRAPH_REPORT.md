# Graph Report - BaalVikas  (2026-12-20)

## Corpus Check
- 122 files · ~69,204 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 3, .example 2, .ico 1)

## Summary
- 590 nodes · 1416 edges · 39 communities (34 shown, 5 thin omitted)
- Extraction: 90% EXTRACTED · 10% INFERRED · 0% AMBIGUOUS · INFERRED: 141 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `537120e4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AppContext.jsx
- notificationService.js
- client/package.json
- messageController.js
- authMiddleware.js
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
- react
- lucide-react
- AttendanceReportsPage.jsx
- BaalVikas — Design System (`DESIGN.md`)
- BaalVikas — Privacy Policy (Nepal Launch Draft)
- AIChatbotModal.jsx
- FeesPage.jsx
- MyChildPage.jsx
- sw.js
- routes/index.js
- prisma.js
- auth.js
- messages.js
- consent.js
- chatbot.js

## God Nodes (most connected - your core abstractions)
1. `useApp()` - 90 edges
2. `react` - 45 edges
3. `lucide-react` - 41 edges
4. `prisma` - 23 edges
5. `AppContent()` - 18 edges
6. `getIO()` - 18 edges
7. `express` - 18 edges
8. `requestJSON()` - 17 edges
9. `API_BASE` - 15 edges
10. `logAudit()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Checkpoint — BaalVikas` --references--> `logAudit()`  [INFERRED]
  docs/CHECKPOINT.md → server/src/services/auditService.js
- `Backend (`server/`)` --references--> `logAudit()`  [INFERRED]
  docs/MAP.md → server/src/services/auditService.js
- `Checkpoint — BaalVikas` --references--> `formatDualDate()`  [INFERRED]
  docs/CHECKPOINT.md → client/src/utils/nepal.js
- `Frontend (`client/src/`)` --references--> `adToBS()`  [INFERRED]
  docs/MAP.md → client/src/utils/nepal.js
- `Frontend (`client/src/`)` --references--> `formatDualDate()`  [INFERRED]
  docs/MAP.md → client/src/utils/nepal.js

## Import Cycles
- None detected.

## Communities (39 total, 5 thin omitted)

### Community 0 - "AppContext.jsx"
Cohesion: 0.13
Nodes (23): fetchAllData(), login(), register(), requestJSON(), safeFetch(), safeFetchRaw(), AddBehaviourModal(), POINT_OPTIONS (+15 more)

### Community 1 - "notificationService.js"
Cohesion: 0.08
Nodes (43): createNewActivity(), listActivities(), getBlobByKey(), listAllBlobs(), notifyParentsAboutDailyLogs(), PARENT_ALLOWED_BLOBS, putBlob(), removeBlob() (+35 more)

### Community 2 - "client/package.json"
Cohesion: 0.08
Nodes (34): dependencies, lucide-react@^1.16.0, react@^19.2.6, react-dom@^19.2.6, socket.io-client@^4.8.3, devDependencies, eslint@^10.3.0, @eslint/js@^10.0.1 (+26 more)

### Community 3 - "messageController.js"
Cohesion: 0.29
Nodes (12): createChatMessage(), createNewThread(), listEligibleUsers(), listMessages(), markAllRead(), markRead(), addMessageChat(), createThread() (+4 more)

### Community 4 - "authMiddleware.js"
Cohesion: 0.14
Nodes (22): BaalVikas — Project Map, Backend (`server/`), Top-Level Layout, listByDate(), listByStudent(), markAttendance(), monthlyReport(), weeklyReport() (+14 more)

### Community 5 - "studentService.js"
Cohesion: 0.13
Nodes (26): awardPointsToStudent(), createNewStudent(), deleteStudent(), editStudent(), listStudents(), updateBehaviourScoreOfStudent(), updateStudentParent(), express (+18 more)

### Community 6 - "fees.js"
Cohesion: 0.15
Nodes (28): createNewFee(), deleteFeeRecord(), feeSummary(), listFees(), listFeesByStudent(), payFeeOnline(), recordFeePayment(), sendFeeReminder() (+20 more)

### Community 7 - "App.jsx"
Cohesion: 0.10
Nodes (22): App(), AppContent(), MODAL_MAP, Toast(), GlobalSearch(), AddFeeModal(), AnnouncementModal(), AssignClassModal() (+14 more)

### Community 8 - "getIO"
Cohesion: 0.21
Nodes (19): createNewComplaint(), escalateComplaintById(), listComplaints(), replyToComplaintById(), resolveComplaintById(), express, logAudit(), createComplaint() (+11 more)

### Community 9 - "DashboardPage.jsx"
Cohesion: 0.20
Nodes (14): ActivityFeed(), BehaviorOverview(), MiniLBList(), MiniPodium(), StatsGrid(), LegoBrickIcon(), AttendanceModal(), STATUSES (+6 more)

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
Cohesion: 0.15
Nodes (8): assert, auth, fs, indexRoutes, manifest, path, root, schema

### Community 23 - "BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)"
Cohesion: 0.10
Nodes (16): BaalVikas — Project Rules, 1. Vision & Positioning, 2. Benchmark (Global + Nepal), 3. Core Roles & Permissions (RBAC), 4. Nepal Localization Standards (Core Differentiators), 5. Architecture, 6. Data Model (`server/prisma/schema.prisma`), 7. Security & Child-Privacy Compliance (Nepal Privacy Act 2075 + Children's Act 2075) (+8 more)

### Community 24 - "react"
Cohesion: 0.43
Nodes (5): AttendanceBar(), C, StudentCard(), useStudentAvatar(), StudentsPage()

### Community 25 - "lucide-react"
Cohesion: 0.14
Nodes (13): LeaderboardRow(), Podium(), RewardTiers(), TIER_BORDERS, TIER_COLORS, TIER_ICONS, AwardModal(), POINT_OPTIONS (+5 more)

### Community 26 - "AttendanceReportsPage.jsx"
Cohesion: 0.28
Nodes (8): AttendanceReportsPage(), COLORS, DAY_ABBR, LABELS, MiniCalendar(), SEG_ORDER, todayGlobal, TrendChart()

### Community 27 - "BaalVikas — Design System (`DESIGN.md`)"
Cohesion: 0.33
Nodes (5): 1. Visual Direction, 2. Color Tokens (`client/src/index.css`), 3. Typography (English + नेपाली), 4. Layout & Interaction Standards, BaalVikas — Design System (`DESIGN.md`)

### Community 28 - "BaalVikas — Privacy Policy (Nepal Launch Draft)"
Cohesion: 0.25
Nodes (7): 1. Purpose & Data Minimization, 2. Child Privacy & Zero Contact Sharing, 3. Consent (Photos, CCTV & AI Assistant), 4. Parent Rights (Access, Correction & Deletion), 5. Security Safeguards, BaalVikas — Privacy Policy (Nepal Launch Draft), नेपाली सारांश (Short Summary)

### Community 30 - "FeesPage.jsx"
Cohesion: 0.43
Nodes (4): RecordPaymentModal(), SendReminderModal(), FeesPage(), formatNPR()

### Community 31 - "MyChildPage.jsx"
Cohesion: 0.60
Nodes (4): ACTIVITIES_FULL, isLive(), MyChildPage(), timeAgo()

### Community 33 - "routes/index.js"
Cohesion: 0.19
Nodes (11): express, router, express, router, router, router, express, express (+3 more)

### Community 34 - "prisma.js"
Cohesion: 0.19
Nodes (7): prisma, { PrismaClient }, express, milestoneBodySchema, router, studentParamSchema, { z }

### Community 35 - "auth.js"
Cohesion: 0.18
Nodes (11): bcrypt, jwt, login(), register(), authLimiter, express, loginSchema, rateLimit (+3 more)

### Community 36 - "messages.js"
Cohesion: 0.27
Nodes (6): validate(), express, router, messageParamSchema, postChatSchema, { z }

### Community 37 - "consent.js"
Cohesion: 0.22
Nodes (7): zod, zod@^3.23.8, consentBodySchema, express, router, studentParamSchema, { z }

### Community 38 - "chatbot.js"
Cohesion: 0.32
Nodes (6): buildContext(), express, getWeekDates(), Groq, router, toDateStr()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Checkpoint — BaalVikas` connect `BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)` to `getIO`, `nepal.js`?**
  _High betweenness centrality (0.437) - this node is a cross-community bridge._
- **Should `AppContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `logAudit()` connect `getIO` to `authMiddleware.js`, `studentService.js`, `fees.js`, `BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)`, `prisma.js`, `consent.js`?**
  _High betweenness centrality (0.423) - this node is a cross-community bridge._
- **Should `notificationService.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08313725490196078 - nodes in this community are weakly interconnected._
- **Why does `formatDualDate()` connect `nepal.js` to `AppContext.jsx`, `BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)`, `FeesPage.jsx`?**
  _High betweenness centrality (0.413) - this node is a cross-community bridge._
- **Should `client/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07657657657657657 - nodes in this community are weakly interconnected._
- **Should `authMiddleware.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13675213675213677 - nodes in this community are weakly interconnected._