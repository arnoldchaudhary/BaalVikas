# BaalVikas — Product & Technical Blueprint (Nepal Launch Edition)

## 1. Vision & Positioning
**BaalVikas** is a cloud-based **Montessori Management System built for Nepal** that bridges **school operations** (like Brightwheel & Veda) with **authentic child-development documentation** (like Transparent Classroom & Storypark) — delivered as a lightweight, mobile-first **Web App / PWA** for Admins, Teachers (Guides), and Parents.

## 2. Benchmark (Global + Nepal)
| Reference | Strength Adopted by BaalVikas |
| :--- | :--- |
| **Brightwheel** | Fast check-in/attendance, tuition/fee tracking, real-time parent feed |
| **Transparent Classroom** | Montessori milestone/skill progression matrix & observation notes |
| **Lillio (HiMama)** | One-hand mobile daily logging (meals, naps, mood, activities) |
| **Storypark** | Warm, timeline-based parent view focused on individual child growth |
| **Veda / Digital Nepal** | Nepal-ready localization: **BS/AD dual calendar**, **NPR fees**, **eSewa/Khalti/Fonepay**, **EN/NE bilingual UI**, SMS notices |

## 3. Core Roles & Permissions (RBAC)
| Role | Access Scope |
| :--- | :--- |
| **ADMIN** | Full school management: users (create teachers/parents), students, attendance, NPR fees & receipts, complaints, notices, consent & audit logs |
| **TEACHER** | Assigned classes only: attendance, one-tap daily logs, observations, private growth badges, parent messaging, complaints |
| **PARENT** | Own linked child only: daily timeline, attendance, growth badges, NPR fees & online/QR payment receipts, direct teacher messaging, complaints, AI assistant (RBAC-scoped) |

## 4. Nepal Localization Standards (Core Differentiators)
- **Web-First PWA (Android-friendly):** Works seamlessly on budget Android phones and intermittent 4G/Wi-Fi without requiring Play Store/App Store downloads on day 1.
- **Dual Calendar (BS / AD):** Store canonical ISO dates (`YYYY-MM-DD`) in DB; display **Bikram Sambat (BS)** primary with AD secondary across attendance, daily logs, notices, and fee due dates (academic year Baisakh–Chaitra, fiscal year Shrawan–Ashadh).
- **Bilingual UI (English + नेपाली):** Clean i18n dictionary for UI labels, daily log buttons, notices, and fee receipts, using a crisp Devanagari-capable font (`Noto Sans Devanagari` + sans-serif).
- **Nepal Fee & Payment Support (NPR / `Rs.`):** Start with `Rs.` formatting + manual Cash/Bank/Cheque/Static QR receipt tracking (Phase 2), then integrate merchant APIs (**eSewa, Khalti, Fonepay / ConnectIPS**) with PAN-ready receipts (Phase 3–4).
- **In-App Real-Time Communication Hub (Flagship Feature — Zero Contact Sharing):**
  - **Private In-App Chat:** Parents are automatically connected to their child's assigned Teacher(s) and Admin inside the app — **no searching contacts or sharing personal phone numbers/emails**.
  - **Live Notice Board:** Real-time school-wide, class-targeted, or role-targeted notices pushed instantly via Socket.IO.
  - **Automated & One-Click Fee Reminders:** NPR fee due/overdue reminders delivered directly as in-app notifications (with quick view of due amount & BS/AD due date).
  - **Live Child Activity Notifications:** Instant alerts for check-in/out attendance, daily logs (meals, naps, mood), teacher observations, growth badges, and complaint updates.
  - *Offline fallback:* Optional **Nepal SMS gateway** (Sparrow/Aakash SMS) strictly for urgent alerts when a parent has no internet — never exposing personal numbers to other users.

## 5. Architecture
- **Frontend (`client/`):** React 19 + Vite SPA -> installable **PWA** (Phase 3), Socket.IO client with JWT handshake auth, centralized `API_BASE`/`SOCKET_URL` config.
- **Backend (`server/`):** Express REST API + Socket.IO real-time layer + Prisma ORM over MongoDB. Layered structure: `routes/` -> `controllers/` -> `services/` -> `prisma` + `validators/` (Zod).
- **AI Assistant (`/api/chatbot`):** Uses Groq with strict data-grounded prompts and parent-child ownership checks (no hallucination, no cross-student leaks; optional Nepali/English reply support).
- **Excluded for v1 (YAGNI):** Multi-campus stack (`/schools`), native iOS/Android apps, unused deps (`react-router-dom`, `@google/generative-ai`, root `mongodb`). Revisit multi-branch in Phase 4 once piloted in 1+ Montessori school.

## 6. Data Model (`server/prisma/schema.prisma`)
- **Core:** `User`, `Student`, `AttendanceRecord`, `Activity`, `Fee` (NPR), `Notice`
- **Communication:** `MessageThread`, `MessageChat`, `Complaint`, `ComplaintReply`, `Notification`
- **Flexible / Extensible:** `DataBlob` (daily logs, teacher tags, behavior entries — migrate high-volume keys to typed collections as usage scales)
- **Planned Additions (Phase 3):** `ConsentRecord` (photo/CCTV/data processing), `AuditLog` (who changed attendance/records/fees), `MontessoriMilestone` (area, skill, status: introduced/practicing/mastered)

## 7. Security & Child-Privacy Compliance (Nepal Privacy Act 2075 + Children's Act 2075)
Aligned with **Individual Privacy Act, 2075 (2018)**, **Act Relating to Children, 2075**, and global COPPA/GDPR/FERPA principles:
- **No public child rankings:** Replace competitive cross-child leaderboards (`LeaderboardPage.jsx`) with **private per-child growth badges & Montessori milestones** (protects child privacy *and* matches authentic Montessori pedagogy).
- **Verifiable parental consent:** Explicit opt-in for child photos, CCTV access, and AI/data processing; no pre-checked boxes.
- **Strict RBAC & Auth:** JWT required on all `/api/*` (except `/api/auth/*`) **and** Socket.IO handshakes; public signup creates `PARENT` only; `ENABLE_DEMO_AUTH=false` in production.
- **Data rights:** Parent right to view, correct, and request deletion of child data (subject to legally retained financial records).
- **Still needed before production launch:** auth rate limit, Zod validation on `/api/auth/*` and `/api/chatbot`, full RBAC audit across remaining controllers (`students`, `attendance`, `fees`, `messages`, `dataBlob`), encrypted backups, and published Nepali/English Privacy Policy.

## 8. Design & UX Direction (WCAG 2.2 AA)
- **Tone:** Calm, trustworthy, warm Montessori — modern and reassuring for Nepali parents (no noisy clipart or generic SaaS templates).
- **Color Tokens:** Deep teal/slate primary, soft sage/earth secondary, warm neutral surfaces; high-contrast red (allergy/safety/overdue) and green (present/paid/safe pickup).
- **Typography & Layout:** `Noto Sans Devanagari` + clean sans-serif, `16px+` readable body, `4.5:1` contrast, `48×48px` touch targets for one-hand teacher logging, keyboard-accessible modals.

## 9. Phased Roadmap
- **Phase 1 — Foundation & Hygiene (Complete)**
  - Clean repo (144 files, zero `node_modules/`/`.env` bloat), critical security/bug fixes, rules, map, checkpoint, `graphify` index.
- **Phase 2 — Nepal Brand, Design System & Core UI**
  - Pick 1 calm `DESIGN.md` style, refine logo & favicons (`logo-design-skill`), polish UI (`taste-skill`), visually check Admin/Teacher/Parent on mobile & desktop (`playwright-cli`).
  - Wire existing `FeesPage` with **NPR (`Rs.`)** formatting & BS/AD display; refactor `LeaderboardPage` into private **Child Growth & Milestones** view.
  - Add lightweight **EN / नेपाली** toggle + **BS date converter** helper.
- **Phase 3 — Nepal Production Readiness & PWA**
  - Full RBAC/Zod audit + auth rate limits + privacy policy page.
  - Installable **PWA** (manifest + offline shell/graceful retry for weak 4G).
  - One-tap bulk daily logging + allergy/authorized-pickup badges + Montessori milestone matrix.
  - `ConsentRecord` (photo/CCTV) + `AuditLog` + smart fee-reminder triggers + live notice/activity notification polish.
- **Phase 4 — Payments, Validation & Scale**
  - Live **eSewa, Khalti, Fonepay/ConnectIPS** merchant integration + SMS gateway (Sparrow/Aakash SMS).
  - Pilot with 1–2 Kathmandu/valley Montessori schools (optional `MiroFish` simulation before pricing launch).
  - Re-introduce multi-campus (`School`) module + automated Playwright E2E CI suite.
