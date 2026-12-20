# Graph Report - BaalVikas  (2026-12-20)

## Corpus Check
- 113 files · ~65,252 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .example 2, .ico 1)

## Summary
- 520 nodes · 1246 edges · 23 communities (20 shown, 3 thin omitted)
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 133 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- useApp
- notificationService.js
- client/package.json
- routes/index.js
- socket.js
- studentService.js
- fees.js
- messageController.js
- getIO
- DashboardPage.jsx
- dependencies
- app.js
- bcryptjs
- server/package.json
- Sidebar.jsx
- dbSync.js
- @prisma/client
- server.js
- scripts
- RewardTiers.jsx
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `useApp()` - 90 edges
2. `react` - 45 edges
3. `lucide-react` - 41 edges
4. `prisma` - 19 edges
5. `getIO()` - 18 edges
6. `AppContent()` - 17 edges
7. `requestJSON()` - 17 edges
8. `API_BASE` - 15 edges
9. `express` - 15 edges
10. `DashboardPage()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Checkpoint — BaalVikas` --references--> `verifyToken()`  [INFERRED]
  docs/CHECKPOINT.md → server/src/middleware/authMiddleware.js
- `Backend (`server/`)` --references--> `verifyToken()`  [INFERRED]
  docs/MAP.md → server/src/middleware/authMiddleware.js
- `RewardTiers()` --calls--> `useApp()`  [EXTRACTED]
  client/src/components/Leaderboard/RewardTiers.jsx → client/src/contexts/AppContext.jsx
- `AppContent()` --calls--> `AppLayout()`  [EXTRACTED]
  client/src/App.jsx → client/src/components/Layout/AppLayout.jsx
- `AppContent()` --calls--> `DashboardPage()`  [EXTRACTED]
  client/src/App.jsx → client/src/pages/DashboardPage.jsx

## Import Cycles
- None detected.

## Communities (23 total, 3 thin omitted)

### Community 0 - "useApp"
Cohesion: 0.05
Nodes (80): fetchAllData(), login(), register(), requestJSON(), safeFetch(), safeFetchRaw(), App(), AppContent() (+72 more)

### Community 1 - "notificationService.js"
Cohesion: 0.07
Nodes (50): listByDate(), listByStudent(), markAttendance(), monthlyReport(), weeklyReport(), getBlobByKey(), listAllBlobs(), notifyParentsAboutDailyLogs() (+42 more)

### Community 2 - "client/package.json"
Cohesion: 0.08
Nodes (34): dependencies, lucide-react@^1.16.0, react@^19.2.6, react-dom@^19.2.6, socket.io-client@^4.8.3, devDependencies, eslint@^10.3.0, @eslint/js@^10.0.1 (+26 more)

### Community 3 - "routes/index.js"
Cohesion: 0.08
Nodes (27): express, createNewActivity(), listActivities(), bcrypt, jwt, login(), register(), express (+19 more)

### Community 4 - "socket.js"
Cohesion: 0.07
Nodes (25): BaalVikas — Project Rules, 1. Vision & Positioning, 2. Global Benchmark Summary, 3. Core Roles & Permissions (RBAC), 4. Architecture, 5. Data Model (`server/prisma/schema.prisma`), 6. Security & Compliance Baseline (COPPA / GDPR / FERPA), 7. Design & UX Direction (WCAG 2.2 AA) (+17 more)

### Community 5 - "studentService.js"
Cohesion: 0.13
Nodes (26): awardPointsToStudent(), createNewStudent(), deleteStudent(), editStudent(), listStudents(), updateBehaviourScoreOfStudent(), updateStudentParent(), express (+18 more)

### Community 6 - "fees.js"
Cohesion: 0.15
Nodes (26): createNewFee(), deleteFeeRecord(), feeSummary(), listFees(), listFeesByStudent(), payFeeOnline(), recordFeePayment(), sendFeeReminder() (+18 more)

### Community 7 - "messageController.js"
Cohesion: 0.17
Nodes (17): createChatMessage(), createNewThread(), listEligibleUsers(), listMessages(), markAllRead(), markRead(), validate(), express (+9 more)

### Community 8 - "getIO"
Cohesion: 0.21
Nodes (18): createNewComplaint(), escalateComplaintById(), listComplaints(), replyToComplaintById(), resolveComplaintById(), express, createComplaint(), escalateComplaint() (+10 more)

### Community 9 - "DashboardPage.jsx"
Cohesion: 0.29
Nodes (9): ActivityFeed(), BehaviorOverview(), MiniLBList(), MiniPodium(), StatsGrid(), LegoBrickIcon(), DashboardPage(), isLive() (+1 more)

### Community 10 - "dependencies"
Cohesion: 0.14
Nodes (14): groq-sdk, helmet, jsonwebtoken, morgan, socket.io, zod, dependencies, express@^4.19.2 (+6 more)

### Community 11 - "app.js"
Cohesion: 0.18
Nodes (11): cors, cors@^2.8.5, cors, express, helmet, limiter, morgan, rateLimit (+3 more)

### Community 12 - "bcryptjs"
Cohesion: 0.17
Nodes (8): bcryptjs, bcryptjs@^3.0.3, bcrypt, prisma, { PrismaClient }, bcrypt, prisma, { PrismaClient }

### Community 13 - "server/package.json"
Cohesion: 0.20
Nodes (11): express-rate-limit, nodemon, prisma, express-rate-limit@^7.4.0, description, devDependencies, nodemon@^3.1.4, prisma@^5.16.2 (+3 more)

### Community 14 - "Sidebar.jsx"
Cohesion: 0.36
Nodes (7): AppLayout(), getAvatarKey(), NavIcon(), Sidebar(), SUBTITLES, Topbar(), NAV_DEFS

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

### Community 19 - "RewardTiers.jsx"
Cohesion: 0.40
Nodes (4): RewardTiers(), TIER_BORDERS, TIER_COLORS, TIER_ICONS

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `express` connect `routes/index.js` to `notificationService.js`, `studentService.js`, `fees.js`, `messageController.js`, `getIO`, `dependencies`, `app.js`, `server/package.json`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `useApp` be split into smaller, more focused modules?**
  _Cohesion score 0.052868391451068614 - nodes in this community are weakly interconnected._
- **Why does `prisma` connect `notificationService.js` to `routes/index.js`, `studentService.js`, `fees.js`, `messageController.js`, `getIO`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `notificationService.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `client/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07657657657657657 - nodes in this community are weakly interconnected._
- **Should `routes/index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08253968253968254 - nodes in this community are weakly interconnected._
- **Should `socket.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07056451612903226 - nodes in this community are weakly interconnected._