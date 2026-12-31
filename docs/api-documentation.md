# StockVision API Contract (Draft)

Base prefix: `/api/v1`. At this stage only `GET /health` is implemented.

## Health
- `GET /health` — application liveness check.

## Authentication
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`

## Market
- `GET /market/overview`
- `GET /market/indices`
- `GET /market/gainers`
- `GET /market/losers`
- `GET /market/active-stocks`

## Stocks
- `GET /stocks/search?q=&exchange=&limit=&cursor=`
- `GET /stocks/{symbol}`
- `GET /stocks/{symbol}/overview`
- `GET /stocks/{symbol}/prices?range=&interval=`

## Fundamentals
- `GET /fundamentals/{symbol}`
- `GET /fundamentals/{symbol}/ratios?period=`
- `GET /fundamentals/{symbol}/growth?period=`
- `GET /fundamentals/{symbol}/valuation`

## Financial statements
- `GET /financials/{symbol}/income?frequency=&basis=`
- `GET /financials/{symbol}/balance-sheet?frequency=&basis=`
- `GET /financials/{symbol}/cash-flow?frequency=&basis=`

## Technical analysis
- `GET /technicals/{symbol}?range=&interval=&indicators=`

## Comparison and screening
- `POST /comparison/stocks`
- `POST /screener/search`

## Watchlists
- `GET /watchlists`
- `POST /watchlists`
- `POST /watchlists/{watchlist_id}/stocks`
- `DELETE /watchlists/{watchlist_id}/stocks/{symbol}`

## News and AI research
- `GET /news?symbol=&page=&limit=`
- `POST /ai/analyze/{symbol}`
- `GET /ai/reports/{symbol}`

## Conventions
- JSON request/response bodies validated with Pydantic.
- Consistent error objects with stable codes and safe messages.
- Pagination for large collections.
- Include source, retrieval time, market time or reporting period, currency, and freshness metadata where applicable.
- Distinguish unavailable values from numeric zero.
- Require authentication and ownership checks for private watchlists and reports.
- Publish endpoint models in generated OpenAPI docs.
