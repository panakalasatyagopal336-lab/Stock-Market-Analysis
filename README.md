# StockVision — Intelligent Stock Market Analysis Platform

StockVision is a modular research platform for Indian NSE and BSE listed companies. Planned capabilities include market overview, company profiles, fundamental and technical analysis, financial statements, screening, comparisons, watchlists, news, and explainable AI-assisted research.

> **Data integrity:** This repository begins with scaffolding only. No live provider is configured. Demo data must be labelled as demo and never represented as real-time market data.

## Technology
- Frontend: React, Vite, TypeScript, Tailwind CSS
- Backend: Python, FastAPI, Pydantic, SQLAlchemy, Alembic
- Data: PostgreSQL; optional Redis cache
- Charts: TradingView Lightweight Charts and Recharts
- Testing: Vitest and Pytest

## Repository layout
- `frontend/` — React application
- `backend/` — FastAPI application
- `docs/` — architecture, database, and API design
- `.github/workflows/` — continuous integration

## Quick start

### Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### Backend
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

The API health endpoint is `http://127.0.0.1:8000/api/v1/health`; interactive API docs are at `http://127.0.0.1:8000/docs`.

## Principles
1. Keep API routes, domain services, repositories, calculation engines, and provider adapters separate.
2. Keep financial calculations in tested backend modules.
3. Preserve data source, currency, reporting period, timestamp, and freshness metadata.
4. Never invent financial data or call delayed data live.
5. Never commit real credentials. Copy `.env.example` to a local, ignored `.env`.

## Development status
- [x] Initial repository documentation
- [x] Frontend and backend scaffolding
- [x] Architecture and API design documents
- [ ] PostgreSQL models and migrations
- [ ] Market-data provider adapters
- [ ] Fundamental and technical analysis
- [ ] Screening, comparisons, watchlists, news, and AI research
- [ ] Production deployment

See `docs/` for design notes.

## Disclaimer
StockVision is a software and educational research project, not investment advice. Market data can be delayed or incomplete. Users should independently verify information and assess risks.
