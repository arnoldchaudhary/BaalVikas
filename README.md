# BaalVikas

Cloud-based **Montessori Management System** unifying classroom operations (attendance, daily logs, fees, messaging, complaints) with child-centered Montessori progress tracking and AI-assisted parent updates.

## Stack
- **Frontend (`client/`):** React 19 + Vite + Lucide React + Socket.IO Client
- **Backend (`server/`):** Node.js + Express + Socket.IO (JWT-authenticated)
- **Database (`server/prisma/`):** MongoDB + Prisma ORM
- **AI Assistant:** Groq (`llama-3.1-8b-instant`, RBAC-scoped per linked child)

## Quick Start
1. **Backend:**
   ```bash
   cd server
   cp .env.example .env   # fill DATABASE_URL, JWT_SECRET, GROQ_API_KEY
   npm install
   npm run prisma:generate
   npm run prisma:push
   npm run dev
   ```
2. **Frontend:**
   ```bash
   cd client
   cp .env.example .env   # default points to http://localhost:8011
   npm install
   npm run dev
   ```

## Docs & Workflow
- [Blueprint](docs/BLUEPRINT.md) — product vision, global benchmark, security & UX standards, roadmap
- [Project Map](docs/MAP.md) — folder & entrypoint index
- [Checkpoint](docs/CHECKPOINT.md) — current progress, latest commit, exact next step
- [Agent Rules](AGENTS.md) — project-specific security, UX, and workflow rules
