# StockVision Database Design

This is the initial logical schema proposal. Implement physical tables through SQLAlchemy models and Alembic migrations after reviewing provider data requirements.

## Core entities

| Entity | Purpose | Key relationships |
|---|---|---|
| users | Accounts and preferences | one-to-many watchlists and reports |
| companies | Issuers | one-to-many listings, statements, news |
| listings | Exchange-specific symbols and identifiers | many-to-one company |
| stock_prices | Time-series OHLCV observations | many-to-one listing |
| financial_statements | Periodic reported financial facts | many-to-one company |
| financial_ratios | Derived ratio observations | many-to-one company |
| watchlists | User-owned lists | many-to-one user |
| watchlist_stocks | Membership records | many-to-one watchlist and listing |
| news | Company or market articles | optional company association |
| analysis_reports | Generated analysis snapshots | company and optional user |

## Important design choices

1. **Separate company from listing.** One issuer can have multiple exchange listings or instruments.
2. **Price uniqueness.** A likely unique key is listing, interval, and market timestamp; include provider identity where overlapping feeds require it.
3. **Financial-period metadata.** Store statement type, fiscal period, period start/end, frequency, currency, accounting basis (standalone/consolidated), source, reported/retrieved timestamps, and restatement/version metadata.
4. **Use decimal database types.** Avoid binary floating point for stored monetary values and prices.
5. **Reproducible ratios.** Store formula/version, input period, source references, calculation timestamp, and unavailable reason where appropriate.
6. **Corporate actions.** Model splits, dividends, and adjustments before relying on long-term return comparisons.
7. **News scope.** Support market-wide stories and many-to-many company tagging if needed.
8. **Watchlist uniqueness.** Prevent duplicate listing membership within one watchlist.

## Proposed relationships

```text
users 1---N watchlists 1---N watchlist_stocks N---1 listings N---1 companies
companies 1---N financial_statements
companies 1---N financial_ratios
listings 1---N stock_prices
companies 1---N analysis_reports
companies 1---N news (initial model; may become many-to-many)
users 1---N analysis_reports (user_id nullable for public/system reports)
```

## Initial indexes

- Unique listing key: exchange + symbol + instrument type.
- Stock prices: listing_id + interval + timestamp.
- Financial statements: company_id + statement_type + period_end + basis.
- Financial ratios: company_id + ratio_code + period_end + formula_version.
- Watchlists: user_id + created_at.
- Watchlist stocks: unique watchlist_id + listing_id.
- News: published_at and company association.
- Analysis reports: company_id + generated_at and user_id + generated_at.

## Open decisions before production

- Select authoritative market and fundamentals providers.
- Confirm rights to store and redistribute provider data.
- Define consolidated/standalone defaults.
- Define fiscal-period conventions and currency conversion policy.
- Define corporate-action adjustment policy.
