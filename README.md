# G. Prakyath S. Shetty — Developer Portfolio

Full-stack developer portfolio built with **React 19**, **TypeScript**, and **Vite** on the frontend, paired with an **Express 5**, **Prisma**, and **PostgreSQL 17** backend API.

---

## Featured Projects

1. **AERIS** — *AI-Assisted Emergency Response and Incident Support System*
   - Multilingual citizen SOS reporting, authority coordination dashboard, Leaflet incident mapping, JWT/RBAC, STOMP/SockJS updates, Ollama advisory incident analysis, and Geoapify nearby-resource discovery.
   - Architecture: `React 19 + TypeScript + Vite` → `Java 21 + Spring Boot 4 + Spring Security` → `MongoDB`.
   - Repository: [github.com/prakyath-shetty/AERIS-Disaster-Management-System](https://github.com/prakyath-shetty/AERIS-Disaster-Management-System).
2. **Cryptocurrency Portfolio Tracker (CryptoTrack)**
   - Full-stack platform unifying portfolio holdings, exchange trade sync, live market data via cached CoinGecko proxy, watchlists, price alerts, and news feeds.
   - Repository: [github.com/prakyath-shetty/crypto-zip-fresh](https://github.com/prakyath-shetty/crypto-zip-fresh) · Live Frontend (Vercel): [crypto-zip-fresh-chi.vercel.app](https://crypto-zip-fresh-chi.vercel.app) · Backend API (Render): `https://crypto-zip-fresh.onrender.com`.
3. **Usage Metering and Billing System**
   - Multi-tenant API usage metering (`POST /generate`, `POST /usage/record`), token-aware cost calculation, Free/Pro monthly quotas (`HTTP 429`), `Idempotency-Key` safeguards, and signed mock checkout webhooks with PostgreSQL persistence & Docker Compose.
   - Repository: [github.com/prakyath-shetty/flyrank-capstone-metering-billing](https://github.com/prakyath-shetty/flyrank-capstone-metering-billing).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, Oxlint, Modular CSS |
| **Backend** | Node.js, Express 5, TypeScript, Zod, Helmet, CORS, Express Rate Limit |
| **Database & ORM** | PostgreSQL 17, Prisma ORM (`@prisma/orm-postgres`), Docker Compose |
| **Testing & CI** | Vitest, Supertest, GitHub Actions |

---

## Project Structure

```text
portfolio/
├── .github/workflows/ci.yml   # Frontend + Backend CI pipeline
├── frontend/                  # React + TypeScript + Vite client
│   ├── .env.example           # Frontend API URL template
│   ├── public/                # Static assets & optional project screenshots
│   └── src/
│       ├── components/        # Hero, About, Experience, Education, Projects, Skills, Certificates, Contact
│       ├── data/              # Portfolio content & verified metadata
│       ├── services/          # Typed /api/v1/* API client
│       ├── styles/            # Modular CSS (tokens, layout, sections, modals)
│       └── types/             # TypeScript interfaces
├── backend/                   # Express 5 + Prisma REST API
│   ├── .env.example           # Database, server & optional Resend env template
│   ├── migrations/            # Database schema snapshots
│   ├── src/
│   │   ├── controllers/       # Route handlers
│   │   ├── middlewares/       # Validation, rate limiting & HTTP error handling
│   │   ├── prisma/            # Prisma contract, DB client & seed script
│   │   ├── routes/            # /api/v1/* route definitions
│   │   ├── services/          # Database & notification logic
│   │   └── validators/        # Zod schemas
│   ├── tests/                 # Vitest + Supertest API test suite
│   └── docker-compose.yml     # PostgreSQL 17 container setup
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js**: `v20.0.0+` (developed and verified with Node `v24.14.0` and npm `11.9.0`)
- **Docker & Docker Compose**: Optional, for running PostgreSQL 17 locally

### 1. Frontend Setup

```bash
cd frontend
npm ci
npm run dev
```

Runs at `http://localhost:5173`. Copy `frontend/.env.example` if pointing to a custom deployed API URL (`VITE_API_BASE_URL`).

```bash
npm run lint     # Run oxlint across frontend source files
npm run build    # Type-check with tsc -b and build production bundle
npm run preview  # Preview the production build locally
```

### 2. Backend Setup (Live API & PostgreSQL)

Start PostgreSQL 17 with Docker Compose (exposed on host port `5433`):

```bash
cd backend
docker compose up -d
```

Copy `backend/.env.example` to `backend/.env`, verify `DATABASE_URL`, and initialize + seed tables:

```bash
npm ci
npm run db:init
npm run db:seed
npm run dev
```

#### Backend Scripts

```bash
npm run dev        # Start development API with tsx watch (http://localhost:5000)
npm run typecheck  # Type-check backend source with tsc --noEmit
npm test           # Run Vitest + Supertest API test suite
npm run build      # Compile TypeScript to dist/ and copy contract.json
npm start          # Start compiled production build (node dist/server.js)
npm run db:init    # Initialize Prisma tables in PostgreSQL
npm run db:seed    # Seed profile, 3 projects, experience, skills, education & certs
```

---

## API Endpoints (`/api/v1`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/health` | API & database connectivity health check |
| `GET` | `/api/v1/profile` | Profile metadata & headline |
| `GET` | `/api/v1/projects` | Portfolio project list |
| `GET` | `/api/v1/projects/:slug` | Single project details |
| `GET` | `/api/v1/experience` | Internship history |
| `GET` | `/api/v1/skills` | Technical skill entries |
| `GET` | `/api/v1/education` | Academic background |
| `GET` | `/api/v1/certificates` | Certifications list |
| `POST` | `/api/v1/contact` | Submit contact inquiry (Zod validated; optional Resend alert) |
