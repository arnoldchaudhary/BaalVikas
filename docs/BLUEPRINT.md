# BaalVikas — Product & Technical Blueprint

## 1. Vision & Positioning
**BaalVikas** is a cloud-based Montessori Management System that bridges the gap between **school operations** (like Brightwheel) and **authentic child-development documentation** (like Transparent Classroom & Storypark) — built for Admins, Teachers (Guides), and Parents in one calm, real-time web app (PWA-ready).

## 2. Global Benchmark Summary
| Reference | Strength Adopted by BaalVikas |
| :--- | :--- |
| **Brightwheel** | Fast check-in/attendance, fee/tuition tracking, clean real-time parent feed |
| **Transparent Classroom** | Montessori milestone/skill progression matrix & observation notes |
| **Lillio (HiMama)** | One-hand mobile daily logging (meals, naps, mood, activities) |
| **Storypark** | Warm, timeline-based parent view focused on child growth |

## 3. Core Roles & Permissions (RBAC)
| Role | Access Scope |
| :--- | :--- |
| **ADMIN** | Full school management: users (create teachers/parents), students, attendance, fees, complaints, notices, audit logs, CCTV consent settings |
| **TEACHER** | Assigned classes only: attendance, one-tap daily logs, behavior/awards, observations, parent messaging, complaints |
| **PARENT** | Own linked child only: daily timeline, attendance, behavior points, fees/receipts, direct teacher messaging, complaints, AI assistant (RBAC-scoped) |

## 4. Architecture
- **Frontend (`client/`):** React 19 + Vite SPA (mobile-first PWA planned in Phase 3), Socket.IO client with JWT handshake auth, centralized `API_BASE`/`SOCKET_URL` config.
- **Backend (`server/`):** Express REST API + Socket.IO real-time layer + Prisma ORM over MongoDB. Clean layered structure: `routes/` -> `controllers/` -> `services/` -> `prisma` + `validators/` (Zod).
- **AI Assistant (`/api/chatbot`):** Uses Groq with strict data-grounded prompts and parent-child ownership checks (no hallucination, no cross-student leaks).
- **Excluded for v1 (YAGNI):** Multi-school/multi-campus stack (`/schools`), legacy prototype HTML, unused deps (`react-router-dom`, `@google/generative-ai`, root `mongodb`). Can be reintroduced as a Phase 4 module if multi-branch support is needed.

## 5. Data Model (`server/prisma/schema.prisma`)
- **Core:** `User`, `Student`, `AttendanceRecord`, `Activity`, `Fee`, `Notice`
- **Communication:** `MessageThread`, `MessageChat`, `Complaint`, `ComplaintReply`, `Notification`
- **Flexible / Extensible:** `DataBlob` (daily logs, teacher tags, behavior entries — migrate high-volume keys to typed collections as usage scales)
- **Planned Additions (Phase 3):** `ConsentRecord` (photo/CCTV/data processing), `AuditLog` (who changed attendance/records/fees), `MontessoriMilestone` (area, skill, status: introduced/practicing/mastered)

## 6. Security & Compliance Baseline (COPPA / GDPR / FERPA)
- JWT auth required on all `/api/*` (except `/api/auth/*`) **and** Socket.IO handshakes.
- Public registration strictly creates `PARENT` accounts with email normalization and >=8-char passwords; `ADMIN`/`TEACHER` provisioned only by authenticated `ADMIN`.
- Demo login disabled by default (`ENABLE_DEMO_AUTH=false` in `.env.example`, blocked in `production`).
- Parent-child ownership enforced on chatbot queries; exact student matching for complaints.
- **Still needed before production launch:** auth-specific rate limit, Zod validation on `/api/auth/*` and `/api/chatbot`, parent-child RBAC checks audited across every remaining controller (`students`, `attendance`, `fees`, `messages`, `dataBlob`), encrypted backups, and explicit consent UI.

## 7. Design & UX Direction (WCAG 2.2 AA)
- **Tone:** Calm, trustworthy, warm Montessori — NOT noisy preschool clipart or generic SaaS templates.
- **Color Tokens:** Deep teal/slate primary, soft sage/earth secondary, neutral warm surfaces; high-contrast semantic red (allergy/safety/overdue) and green (present/paid/safe pickup).
- **Typography & Layout:** Readable `16px+` body, `4.5:1` contrast, `48×48px` minimum touch targets, keyboard-navigable modals, responsive desktop dashboard + mobile teacher/parent experience.

## 8. Phased Roadmap
- **Phase 1 — Foundation & Hygiene (Complete in this fresh repo)**
  - Clean repo without `node_modules/` bloat, `.env` secrets, or dead boilerplate.
  - Critical security & bug fixes (auth bypass, admin self-register, Socket.IO JWT + payload mismatch, broken ESM `require` in `NotificationPanel`, chatbot IDOR/leak, broken `/app` route & `check_counts.js`, API body double-read).
  - Project rules (`AGENTS.md`, `CLAUDE.md`), `docs/MAP.md`, `docs/CHECKPOINT.md`, `graphify` AST index.
- **Phase 2 — Brand, Design System & Visual QA**
  - Pick 1 calm `DESIGN.md` style, refine logo & 16px favicons (`logo-design-skill`), polish UI (`taste-skill`), visually test Admin/Teacher/Parent flows on desktop & mobile (`playwright-cli`).
  - Wire existing `FeesPage` + fee modals into navigation (`App.jsx` + `Sidebar.jsx`).
- **Phase 3 — Global-Standard Montessori Features**
  - Audit remaining backend controllers for strict RBAC + Zod validation + auth rate limits.
  - One-tap bulk daily logging + allergy/pickup-authorization badges.
  - Lightweight Montessori milestone tracking (Practical Life, Sensorial, Math, Language, Culture).
  - `ConsentRecord` (photo/CCTV) + basic `AuditLog` + PWA manifest/service worker for mobile installability.
- **Phase 4 — Scale & Validation (Optional)**
  - Test new pricing/features with AI customer simulation (`MiroFish` + `FreeLLMAPI`) before building.
  - Re-introduce multi-campus (`School`) module, automated Playwright E2E CI suite, and online payment gateway (e.g., eSewa/Khalti/Stripe).
