# Graph Report - BaalVikas  (2026-12-20)

## Corpus Check
- 115 files · ~66,945 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .example 2, .ico 1)

## Summary
- 541 nodes · 1312 edges · 30 communities (26 shown, 4 thin omitted)
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 139 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `414f04f3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AppContext.jsx
- notificationService.js
- client/package.json
- routes/index.js
- socket.js
- studentService.js
- fees.js
- App.jsx
- notificationService.js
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
- RewardTiers.jsx
- vercel.json
- BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)
- react
- lucide-react
- AttendanceReportsPage.jsx
- BaalVikas — Design System (`DESIGN.md`)
- DailyLogPage.jsx
- AIChatbotModal.jsx

## God Nodes (most connected - your core abstractions)
1. `useApp()` - 90 edges
2. `react` - 45 edges
3. `lucide-react` - 41 edges
4. `prisma` - 19 edges
5. `AppContent()` - 18 edges
6. `getIO()` - 18 edges
7. `requestJSON()` - 17 edges
8. `API_BASE` - 15 edges
9. `express` - 15 edges
10. `DashboardPage()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Backend (`server/`)` --references--> `verifyToken()`  [INFERRED]
  docs/MAP.md → server/src/middleware/authMiddleware.js
- `Checkpoint — BaalVikas` --references--> `adToBS()`  [INFERRED]
  docs/CHECKPOINT.md → client/src/utils/nepal.js
- `Frontend (`client/src/`)` --references--> `adToBS()`  [INFERRED]
  docs/MAP.md → client/src/utils/nepal.js
- `Checkpoint — BaalVikas` --references--> `formatDualDate()`  [INFERRED]
  docs/CHECKPOINT.md → client/src/utils/nepal.js
- `Frontend (`client/src/`)` --references--> `formatDualDate()`  [INFERRED]
  docs/MAP.md → client/src/utils/nepal.js

## Import Cycles
- None detected.

## Communities (30 total, 4 thin omitted)

### Community 0 - "AppContext.jsx"
Cohesion: 0.12
Nodes (25): fetchAllData(), login(), register(), requestJSON(), safeFetch(), safeFetchRaw(), AddBehaviourModal(), POINT_OPTIONS (+17 more)

### Community 1 - "notificationService.js"
Cohesion: 0.10
Nodes (32): createNewActivity(), listActivities(), listByDate(), listByStudent(), markAttendance(), monthlyReport(), weeklyReport(), getBlobByKey() (+24 more)

### Community 2 - "client/package.json"
Cohesion: 0.08
Nodes (34): dependencies, lucide-react@^1.16.0, react@^19.2.6, react-dom@^19.2.6, socket.io-client@^4.8.3, devDependencies, eslint@^10.3.0, @eslint/js@^10.0.1 (+26 more)

### Community 3 - "routes/index.js"
Cohesion: 0.07
Nodes (39): express, bcrypt, jwt, login(), register(), createChatMessage(), createNewThread(), listEligibleUsers() (+31 more)

### Community 4 - "socket.js"
Cohesion: 0.21
Nodes (9): BaalVikas — Project Map, Backend (`server/`), Top-Level Layout, authMiddleware(), DEMO_PROFILES, jwt, verifyToken(), { Server } (+1 more)

### Community 5 - "studentService.js"
Cohesion: 0.13
Nodes (26): awardPointsToStudent(), createNewStudent(), deleteStudent(), editStudent(), listStudents(), updateBehaviourScoreOfStudent(), updateStudentParent(), express (+18 more)

### Community 6 - "fees.js"
Cohesion: 0.15
Nodes (29): createNewFee(), deleteFeeRecord(), feeSummary(), listFees(), listFeesByStudent(), payFeeOnline(), recordFeePayment(), sendFeeReminder() (+21 more)

### Community 7 - "App.jsx"
Cohesion: 0.12
Nodes (15): App(), AppContent(), MODAL_MAP, Toast(), GlobalSearch(), AnnouncementModal(), AssignClassModal(), EditParentModal() (+7 more)

### Community 8 - "notificationService.js"
Cohesion: 0.09
Nodes (40): createNewComplaint(), escalateComplaintById(), listComplaints(), replyToComplaintById(), resolveComplaintById(), clearAllRead(), deleteOne(), DEMO_IDS (+32 more)

### Community 9 - "DashboardPage.jsx"
Cohesion: 0.18
Nodes (14): ActivityFeed(), BehaviorOverview(), MiniLBList(), MiniPodium(), StatsGrid(), LegoBrickIcon(), AddFeeModal(), EditStudentModal() (+6 more)

### Community 10 - "dependencies"
Cohesion: 0.12
Nodes (22): cors, express-rate-limit, groq-sdk, helmet, jsonwebtoken, morgan, socket.io, zod (+14 more)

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
Nodes (22): AppLayout(), getAvatarKey(), NavIcon(), Sidebar(), SUBTITLES, Topbar(), RecordPaymentModal(), SendReminderModal() (+14 more)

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

### Community 23 - "BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)"
Cohesion: 0.11
Nodes (15): BaalVikas — Project Rules, 1. Vision & Positioning, 2. Benchmark (Global + Nepal), 3. Core Roles & Permissions (RBAC), 4. Nepal Localization Standards (Core Differentiators), 5. Architecture, 6. Data Model (`server/prisma/schema.prisma`), 7. Security & Child-Privacy Compliance (Nepal Privacy Act 2075 + Children's Act 2075) (+7 more)

### Community 24 - "react"
Cohesion: 0.19
Nodes (10): AttendanceModal(), STATUSES, PRESET_TAGS, TeacherTagModal(), AttendanceBar(), C, StudentCard(), useStudentAvatar() (+2 more)

### Community 25 - "lucide-react"
Cohesion: 0.21
Nodes (9): LeaderboardRow(), Podium(), AwardModal(), POINT_OPTIONS, ComplaintModal(), PRIORITY_CONFIG, LeaderboardPage(), MILESTONES (+1 more)

### Community 26 - "AttendanceReportsPage.jsx"
Cohesion: 0.28
Nodes (8): AttendanceReportsPage(), COLORS, DAY_ABBR, LABELS, MiniCalendar(), SEG_ORDER, todayGlobal, TrendChart()

### Community 27 - "BaalVikas — Design System (`DESIGN.md`)"
Cohesion: 0.33
Nodes (5): 1. Visual Direction, 2. Color Tokens (`client/src/index.css`), 3. Typography (English + नेपाली), 4. Layout & Interaction Standards, BaalVikas — Design System (`DESIGN.md`)

### Community 28 - "DailyLogPage.jsx"
Cohesion: 0.50
Nodes (4): ACTIVITIES, DailyLogPage(), MOODS, todayStr()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `BaalVikas — Project Map` connect `socket.js` to `nepal.js`?**
  _High betweenness centrality (0.479) - this node is a cross-community bridge._
- **Should `AppContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12233285917496443 - nodes in this community are weakly interconnected._
- **Should `notificationService.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10365853658536585 - nodes in this community are weakly interconnected._
- **Should `client/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07657657657657657 - nodes in this community are weakly interconnected._
- **Should `routes/index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06753246753246753 - nodes in this community are weakly interconnected._
- **Should `studentService.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12903225806451613 - nodes in this community are weakly interconnected._
- **Should `fees.js` be split into smaller, more focused modules?**
  _Cohesion score 0.14772727272727273 - nodes in this community are weakly interconnected._