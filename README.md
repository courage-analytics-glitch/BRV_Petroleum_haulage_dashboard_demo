# BRV Petroleum Haulage Dashboard

Interactive operations dashboard for a petroleum haulage company. Tracks trip volumes, revenue, transit variance, fleet status, and compliance renewals for a fleet of BRVs (Bulk Road Vehicles).

Status: phase 2, web build in progress. Phase 1 (Excel prototype) is in `reference/`.

## What it does

- Trip Log: every haul, with product, depot, destination, volume loaded and discharged, and variance against the client's -0.5% loss tolerance
- Fleet: per-truck trip totals, average variance, and compliance status
- Compliance & Maintenance: insurance, NPA permit, and calibration expiry per truck, service due dates, workshop status, with automatic renewal alerts
- Dashboard: KPI cards and charts summarizing all of the above
- Reports: filtered CSV export and a print-friendly summary view

See `CLAUDE.md` for the full data model, screen specs, and build plan.

## Data

The app reads two data sources, both with the same shape whether local or live:

- `data/trips.csv` (or a Trip Log Google Sheet tab)
- `data/compliance.csv` (or a Compliance & Maintenance Google Sheet tab)

Current data is illustrative, generated for the phase 1 workbook. Replace it with the client's real trip and compliance records before go-live.

## Stack

- Vite, React, TypeScript
- Tailwind
- Recharts
- Google Sheets as the live data source (ops staff update the sheet directly, no backend to maintain)

## Getting started

```bash
npm install
npm run dev
```

Runs against the local CSVs in `data/` by default. Swapping to the live Google Sheets read is step 8 of the build order in `CLAUDE.md`.

## Project files

- `CLAUDE.md`: project brief and build instructions for Claude Code
- `reference/BRV_Petroleum_Haulage_Dashboard.xlsx`: phase 1 workbook. Source of truth for KPI formulas and the compliance alert logic
- `data/trips.csv`, `data/compliance.csv`: sample data matching the workbook

## Open items

Tracked in the Open questions section of `CLAUDE.md`: real client data to replace the sample set, login requirement, hosting domain, and whether renewal alerts should also go out by email or SMS.
