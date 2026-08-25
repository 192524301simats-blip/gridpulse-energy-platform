# GridPulse — Renewable Energy Plant Operations & Performance Monitoring Platform

A full-stack platform for monitoring renewable power generation, equipment health,
maintenance schedules, and alerts across solar, wind, hydro, and battery storage
plants. Built with React (Vite), Node.js/Express, and MongoDB, containerized with
Docker.

## Architecture

```
energy-platform/
├── backend/     Express REST API + MongoDB (Mongoose) + JWT auth + rules engine
├── frontend/    React (Vite) dashboard — GridPulse control console
└── docker-compose.yml
```

## Quick Start (Docker)

```bash
cp backend/.env.example backend/.env
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Health check: http://localhost:5000/api/health

Seed demo data (plants, assets, users, 48h of readings) once containers are up:

```bash
docker compose exec backend npm run seed
```

Demo login: `manager@energyplatform.dev` / `password123`

## Local Development (without Docker)

**Backend**
```bash
cd backend
cp .env.example .env      # point MONGO_URI at a local/Atlas MongoDB instance
npm install
npm run seed               # optional demo data
npm run dev                 # http://localhost:5000
```

**Frontend**
```bash
cd frontend
cp .env.example .env
npm install
npm run dev                 # http://localhost:3000
```

## Key Features

| Module | Description |
|---|---|
| Generation monitoring | Live dashboard chart of actual vs. expected output per plant |
| Equipment health | Per-asset health score with a circular "health ring" gauge |
| Maintenance | Scheduled/in-progress/completed work order tracking |
| Alerts | Configurable anomaly rules (generation deviation, vibration, temperature, low SOC) raise CRITICAL/WARNING alerts in real time |
| Reports | 30-day performance summaries: total generation, alert counts, maintenance status |
| Auth | JWT-based login with role-based access (operator, maintenance engineer, plant manager, regulator, admin) |

## Anomaly Rules Engine

`backend/src/services/anomalyRules.service.js` evaluates each incoming telemetry
reading against configurable thresholds (generation deviation %, vibration mm/s,
temperature °C, battery state-of-charge %) and raises `Alert` documents. This is
the same rules-engine design referenced in the accompanying Code Review Report.

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` / `/api/auth/login` | Auth |
| GET | `/api/plants` | List plants |
| GET | `/api/assets?plant=<id>` | List assets for a plant |
| POST | `/api/readings` | Ingest a telemetry reading (triggers anomaly rules) |
| GET | `/api/readings/plant/:plantId` | Recent readings for dashboard chart |
| GET/POST | `/api/maintenance` | List / create maintenance tasks |
| PATCH | `/api/maintenance/:id/status` | Update task status |
| GET | `/api/alerts` | List alerts |
| PATCH | `/api/alerts/:id/acknowledge` | Acknowledge an alert |
| GET | `/api/reports/plant/:plantId` | Performance report for a date range |

## Notes for the Code Review Report

This scaffold mirrors the repository structure, code style, rules-engine design,
and commit-message conventions described in `CO3_Code_Review_Report.docx`. Push it
to a GitHub repository under feature branches with conventional commits
(`feat:`, `fix:`, `docs:`, `refactor:`, `test:`) to reproduce the version-control
evidence described in that report.
