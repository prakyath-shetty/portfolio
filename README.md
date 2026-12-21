# G. Prakyath S. Shetty — Developer Portfolio

Full-stack developer portfolio built with **React 19**, **TypeScript**, and **Vite** on the frontend, paired with an **Express 5**, **Prisma**, and **PostgreSQL 17** backend API.

---

## Key Features

- **Cosmic Hero & Interactive Code Card**: Particle canvas with an interactive 3D-tilted `developer.ts` / `AerisStack.java` switcher, live console drawer, and `Ctrl K` (`⌘K`) Command Palette.
- **Dual Theme Support**: Cosmic Dark (`#05050d`) and Daylight Light mode toggle persisted cleanly across reloads.
- **About & Career Tracks**: Narrative switcher (`About Me` / `Career Objective`), clickable professional interests, and an interactive Career Direction explorer covering Java Full-Stack Development, Backend Engineering, and DevOps & Cloud Engineering.
- **Experience & Academic Foundation**: Tabbed internship workbench (`FlyRankAI`) and interactive academic stage inspector (`B.E. ISE` at DSCE Bengaluru, PUC, and SSLC).
- **Projects Showcase & System Inspector**: Filterable and searchable showcase cards with `ProjectVisualPreview` frames, clickable architecture nodes, and an interactive Case Study modal with simulated request-flow tracing:
  1. **AERIS** — AI-Powered Disaster Management and Emergency Response System (`React.js`, `TypeScript`, `Java 21`, `Spring Boot 4`, `MongoDB`, `STOMP/WebSockets`, `JWT`, `Leaflet`, `Ollama`, `Docker`)
  2. **Cryptocurrency Portfolio Tracker** (`React.js`, `Node.js`, `Express.js`, `PostgreSQL`, `CoinGecko API`)
  3. **Usage Metering and Billing System** (`Node.js`, `Express.js`, `PostgreSQL`, `Docker`, HMAC-SHA256 verification & idempotency)
- **Core Stack & Certifications**: Curated 10-technology stack grid with custom SVG emblems that cross-filter projects, alongside verified credentials (`FlyRankAI` and `NPTEL · IIT Kharagpur`).
- **Contact Composer**: Direct inquiry form backed by `POST /api/v1/contact` with Zod validation, starter templates, and live JSON payload inspection, plus automatic static fallback when the API server is offline.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, Oxlint, Custom CSS |
| **Backend** | Node.js, Express 5, TypeScript, Zod, Helmet, CORS, Pino, Express Rate Limit |
| **Database & ORM** | PostgreSQL 17, Prisma ORM (`@prisma/orm-postgres`), Docker Compose |

---

## Project Structure

```text
portfolio/
├── frontend/                  # React + TypeScript + Vite client
│   ├── public/                # Static assets & optional project screenshots
│   └── src/
│       ├── components/        # UI sections, 3D/particle visuals, modals & icons
│       ├── data/              # Portfolio profile, projects, education & certs data
│       ├── services/          # Typed API client (/api/v1/*)
│       └── types/             # Shared TypeScript interfaces
├── backend/                   # Express 5 + Prisma REST API
│   ├── migrations/            # Database migrations & snapshots
│   ├── src/
│   │   ├── config/            # DB & environment config
│   │   ├── controllers/       # Route handlers
│   │   ├── middlewares/       # Validation, rate limiting & error handling
│   │   ├── prisma/            # Prisma schema contract, DB client & seed script
│   │   ├── routes/            # /api/v1/* route definitions
│   │   ├── services/          # Business & query logic
│   │   └── validators/        # Zod request schemas
│   └── docker-compose.yml     # PostgreSQL 17 container setup
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js (v20+ recommended) & npm
- Docker & Docker Compose (optional, for running the PostgreSQL 17 database)

### 1. Run the Frontend

The frontend works standalone (using built-in portfolio data) or connected to the backend API:

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`. To point to a custom API URL, set `VITE_API_BASE_URL` (defaults to `http://localhost:5000/api/v1`).

#### Frontend Scripts

```bash
npm run lint     # Run oxlint across frontend source files
npm run build    # Type-check with tsc -b and build production bundle
npm run preview  # Preview the production build locally
```

### 2. Run the Backend (Optional Live API & Database)

Start PostgreSQL 17 via Docker Compose (mapped to host port `5433`):

```bash
cd backend
docker compose up -d
```

Configure `backend/.env` based on `backend/.env.example`, install dependencies, and run the server:

```bash
npm install
npx tsx src/server.ts
```

The API listens on `http://localhost:5000` by default (`PORT` env variable overrides this).

---

## API Endpoints (`/api/v1`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/health` | API & database health check |
| `GET` | `/api/v1/profile` | Profile metadata & headline |
| `GET` | `/api/v1/projects` | Portfolio project list |
| `GET` | `/api/v1/projects/:slug` | Single project details |
| `GET` | `/api/v1/experience` | Internship & work history |
| `GET` | `/api/v1/skills` | Technical skill entries |
| `GET` | `/api/v1/education` | Academic background |
| `GET` | `/api/v1/certificates` | Certifications list |
| `POST` | `/api/v1/contact` | Submit contact inquiry (Zod validated) |

---

## Customization

- Update personal contact links (`emailPlaceholder`, `githubUrl`, `linkedinUrl`, `resumeUrl`) and profile records in `frontend/src/data/portfolioData.ts`.
- To display real project screenshots inside the project showcase frames, place images inside `frontend/public/projects/` and set each project's `imageUrl` field (for example `/projects/aeris.png`).
