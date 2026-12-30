# Graph Report - BaalVikas  (2026-12-30)

## Corpus Check
- 129 files · ~76,870 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 3, .example 2, .ico 1)

## Summary
- 663 nodes · 1623 edges · 38 communities (34 shown, 4 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 154 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a6ae61dd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AppContext.jsx
- notificationService.js
- client/package.json
- messages.js
- Login.jsx
- routes/index.js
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
- attendance.js
- dataBlobController.js
- AttendanceReportsPage.jsx
- BaalVikas — Design System (`DESIGN.md`)
- BaalVikas — Privacy Policy (Nepal Launch Draft)
- RewardTiers.jsx
- milestones.js
- DailyLogPage.jsx
- sw.js
- prisma.js
- authMiddleware.js
- auth.js
- chatbot.js
- StudentsPage.jsx

## God Nodes (most connected - your core abstractions)
1. `useApp()` - 102 edges
2. `react` - 51 edges
3. `lucide-react` - 46 edges
4. `requestJSON()` - 25 edges
5. `prisma` - 23 edges
6. `getIO()` - 20 edges
7. `AppContent()` - 19 edges
8. `API_BASE` - 19 edges
9. `express` - 18 edges
10. `logAudit()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Checkpoint — BaalVikas` --references--> `errorHandler()`  [INFERRED]
  docs/CHECKPOINT.md → server/src/middleware/errorHandler.js
- `Checkpoint — BaalVikas` --references--> `computeStatus()`  [INFERRED]
  docs/CHECKPOINT.md → server/src/services/feeService.js
- `Checkpoint — BaalVikas` --references--> `notifyParent()`  [INFERRED]
  docs/CHECKPOINT.md → server/src/services/notificationService.js
- `Backend (`server/`)` --references--> `logAudit()`  [INFERRED]
  docs/MAP.md → server/src/services/auditService.js
- `Backend (`server/`)` --references--> `requireRole()`  [INFERRED]
  docs/MAP.md → server/src/middleware/authMiddleware.js

## Import Cycles
- None detected.

## Communities (38 total, 4 thin omitted)

### Community 0 - "AppContext.jsx"
Cohesion: 0.13
Nodes (24): fetchAllData(), login(), requestJSON(), safeFetch(), safeFetchRaw(), DEFAULT_CONSENT, MONTESSORI_AREAS, NEXT_STATUS (+16 more)

### Community 1 - "notificationService.js"
Cohesion: 0.07
Nodes (55): createNewActivity(), listActivities(), clearAllRead(), deleteOne(), DEMO_IDS, getMyNotifications(), markAllRead(), markRead() (+47 more)

### Community 2 - "client/package.json"
Cohesion: 0.08
Nodes (34): dependencies, lucide-react@^1.16.0, react@^19.2.6, react-dom@^19.2.6, socket.io-client@^4.8.3, devDependencies, eslint@^10.3.0, @eslint/js@^10.0.1 (+26 more)

### Community 3 - "messages.js"
Cohesion: 0.15
Nodes (20): createChatMessage(), createNewThread(), listEligibleUsers(), listMessages(), markAllRead(), markRead(), chatParamSchema, express (+12 more)

### Community 4 - "Login.jsx"
Cohesion: 0.33
Nodes (11): forgotPassword(), postAuthJSON(), register(), resendVerification(), resetPassword(), verifyEmail(), VerifyEmailModal(), OtpInput() (+3 more)

### Community 5 - "routes/index.js"
Cohesion: 0.16
Nodes (13): express, express, router, router, router, express, router, router (+5 more)

### Community 6 - "fees.js"
Cohesion: 0.14
Nodes (30): createNewFee(), deleteFeeRecord(), feeSummary(), listFees(), listFeesByStudent(), payFeeOnline(), recordFeePayment(), sendFeeReminder() (+22 more)

### Community 7 - "App.jsx"
Cohesion: 0.08
Nodes (34): App(), AppContent(), MODAL_MAP, Toast(), ConsentPanel(), GlobalSearch(), LeaderboardRow(), Podium() (+26 more)

### Community 8 - "getIO"
Cohesion: 0.21
Nodes (18): createNewComplaint(), escalateComplaintById(), listComplaints(), replyToComplaintById(), resolveComplaintById(), express, createComplaint(), escalateComplaint() (+10 more)

### Community 9 - "DashboardPage.jsx"
Cohesion: 0.20
Nodes (14): ActivityFeed(), BehaviorOverview(), MiniLBList(), MiniPodium(), StatsGrid(), LegoBrickIcon(), DashboardPage(), isLive() (+6 more)

### Community 10 - "dependencies"
Cohesion: 0.13
Nodes (20): cors, express-rate-limit, groq-sdk, helmet, jsonwebtoken, morgan, socket.io, dependencies (+12 more)

### Community 11 - "app.js"
Cohesion: 0.22
Nodes (9): cors, corsRaw, express, helmet, limiter, morgan, rateLimit, errorHandler() (+1 more)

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
Cohesion: 0.07
Nodes (23): assert, auth, authRoutes, blobCtrlSrc, { buildCodeTemplate }, complaintSvcSrc, feeService, feesRouteSrc (+15 more)

### Community 23 - "BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)"
Cohesion: 0.10
Nodes (16): BaalVikas — Project Rules, 1. Vision & Positioning, 2. Benchmark (Global + Nepal), 3. Core Roles & Permissions (RBAC), 4. Nepal Localization Standards (Core Differentiators), 5. Architecture, 6. Data Model (`server/prisma/schema.prisma`), 7. Security & Child-Privacy Compliance (Nepal Privacy Act 2075 + Children's Act 2075) (+8 more)

### Community 24 - "attendance.js"
Cohesion: 0.22
Nodes (15): listByDate(), listByStudent(), markAttendance(), monthlyReport(), weeklyReport(), express, router, studentParamSchema (+7 more)

### Community 25 - "dataBlobController.js"
Cohesion: 0.24
Nodes (14): EMPTY_DEFAULT_BLOBS, getBlobByKey(), listAllBlobs(), notifyParentsAboutDailyLogs(), PARENT_ALLOWED_BLOBS, putBlob(), removeBlob(), express (+6 more)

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

### Community 30 - "milestones.js"
Cohesion: 0.16
Nodes (12): zod, zod@^3.23.8, validate(), express, milestoneBodySchema, router, studentParamSchema, { z } (+4 more)

### Community 31 - "DailyLogPage.jsx"
Cohesion: 0.50
Nodes (4): ACTIVITIES, DailyLogPage(), MOODS, todayStr()

### Community 33 - "prisma.js"
Cohesion: 0.17
Nodes (7): prisma, { PrismaClient }, consentBodySchema, express, router, studentParamSchema, { z }

### Community 34 - "authMiddleware.js"
Cohesion: 0.23
Nodes (10): BaalVikas — Project Map, Backend (`server/`), Top-Level Layout, authMiddleware(), DEMO_PROFILES, jwt, requireRole(), verifyToken() (+2 more)

### Community 35 - "auth.js"
Cohesion: 0.09
Nodes (32): bcrypt, changePassword(), consumeAuthCode(), crypto, forgotPassword(), generateOtp(), hashOtp(), issueAuthCode() (+24 more)

### Community 36 - "chatbot.js"
Cohesion: 0.32
Nodes (6): buildContext(), express, getWeekDates(), Groq, router, toDateStr()

### Community 39 - "StudentsPage.jsx"
Cohesion: 0.27
Nodes (8): AIChatbotModal(), TypingDots(), AttendanceBar(), C, StudentCard(), useStudentAvatar(), StudentsPage(), react

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `BaalVikas — Project Map` connect `authMiddleware.js` to `nepal.js`, `BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)`?**
  _High betweenness centrality (0.418) - this node is a cross-community bridge._
- **Should `AppContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13213213213213212 - nodes in this community are weakly interconnected._
- **Why does `Frontend (`client/src/`)` connect `nepal.js` to `authMiddleware.js`?**
  _High betweenness centrality (0.406) - this node is a cross-community bridge._
- **Should `notificationService.js` be split into smaller, more focused modules?**
  _Cohesion score 0.0679563492063492 - nodes in this community are weakly interconnected._
- **Why does `Backend (`server/`)` connect `authMiddleware.js` to `auth.js`?**
  _High betweenness centrality (0.393) - this node is a cross-community bridge._
- **Should `client/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07657657657657657 - nodes in this community are weakly interconnected._
- **Should `fees.js` be split into smaller, more focused modules?**
  _Cohesion score 0.14260249554367202 - nodes in this community are weakly interconnected._