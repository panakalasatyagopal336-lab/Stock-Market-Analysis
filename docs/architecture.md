# StockVision System Architecture

## 1. Architectural style

Start with a **modular monolith**: one React frontend and one FastAPI backend, with internal domain modules. This is simpler to develop and run on a laptop than microservices. Extract services later only when measured scale or team boundaries justify it.

## 2. Logical system

```text
Browser
  |
  v
React + Vite (pages, components, charts, API client)
  |
  | HTTPS / JSON REST
  v
FastAPI application
  |
  +--> API routers and request validation
  +--> Domain services
  |      +--> Market overview
  |      +--> Company and listing directory
  |      +--> Fundamental analysis engine
  |      +--> Technical indicator engine
  |      +--> Comparison and screener
  |      +--> Watchlists and authentication
  |      +--> News and AI research
  +--> Repository/data-access layer
  |      +--> PostgreSQL
  |      +--> Redis cache (optional)
  +--> Provider adapters
         +--> Market data
         +--> Financial statements
         +--> Exchange/company announcements
         +--> News providers
```

## 3. Backend request flow

`HTTP router -> Pydantic validation -> domain service -> repository/provider adapter -> normalized result -> response schema`

Keep provider-specific response formats out of domain services. Keep financial formulas in pure, independently tested functions.

## 4. Data ingestion flow

```text
Provider API -> provider adapter -> validation/normalization
             -> source and freshness metadata -> persistence/cache
             -> API response -> frontend visualization
```

Observations should retain source, retrieval time, market timestamp or reporting period, currency, exchange, and freshness classification. Do not label delayed data as live.

## 5. Frontend responsibilities

- Pages own route-level composition.
- Components render reusable tables, cards, forms, and charts.
- Services own HTTP calls.
- TanStack Query owns server-state caching and request lifecycle.
- Local state is limited to transient interface state.
- Financial calculations belong in tested backend modules.

## 6. Backend module boundaries

- `api/`: HTTP routing and request/response validation.
- `services/`: use cases and orchestration.
- `repositories/`: persistence queries.
- `engines/`: pure financial and technical calculations.
- `integrations/`: provider adapters and external clients.
- `models/`: SQLAlchemy persistence models.
- `schemas/`: Pydantic API contracts.
- `core/`: configuration, security, logging, shared infrastructure.

## 7. Operational principles

- Use environment variables for secrets.
- Use migrations for schema changes.
- Use explicit timeouts and bounded retries for providers.
- Cache only with a defined freshness policy.
- Add rate limits to expensive endpoints.
- Log provider failures without credentials or sensitive user data.
- Test calculations with known examples and edge cases.
- Start with local PostgreSQL; add Redis when there is a concrete need.
- Use background jobs for scheduled ingestion after provider and licensing choices are settled.

## 8. Data integrity

Market prices, financial statements, and corporate actions are different data domains. Store raw-source metadata and normalized values. Handle splits, dividends, adjusted prices, fiscal-year differences, consolidated versus standalone statements, restatements, and missing fields explicitly.

## 9. Deployment

- Frontend: static hosting (for example Vercel).
- API: managed Python hosting.
- Database: managed PostgreSQL.
- Cache: managed Redis, optional.
- CI: GitHub Actions for lint, tests, and build.

Never place provider credentials in frontend environment variables. A `VITE_*` variable is public at build time.
