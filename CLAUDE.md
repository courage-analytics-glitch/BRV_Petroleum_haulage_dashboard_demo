# BRV Petroleum Haulage Dashboard

## Project overview

Build a live, interactive web dashboard for a petroleum haulage client. The client runs a fleet of BRVs (Bulk Road Vehicles) that transport petroleum products from depots to retail and industrial destinations.

Phase 1 is complete: an illustrative Excel workbook (`BRV_Petroleum_Haulage_Dashboard.xlsx`) with a Trip Log, a Fleet sheet, a Compliance & Maintenance sheet, and a Dashboard sheet. Phase 2 is this repo: a web version of the same dashboard, built for daily use by operations staff.

Confirmed with client: loss tolerance threshold is -0.5% variance. Flag any trip below that line.

## Data model

Source data lives in `data/trips.csv` (exported from the Trip Log sheet). One row per trip.

Columns:
- trip_id
- brv_reg_no
- truck_make
- capacity_litres
- driver
- product (PMS, AGO, LPG, DPK)
- rate_ghs_per_litre
- loading_depot
- destination
- region
- distance_km
- load_date
- discharge_date
- loaded_litres
- discharged_litres
- variance_litres (discharged - loaded)
- variance_pct
- duration_hours
- freight_revenue_ghs
- waybill_no
- npa_permit_no
- status (Completed, Completed - Delayed, Completed - Short Delivery, In Transit)

Treat `data/trips.csv` as the single source of truth for trip data. Do not hardcode trip data in components.

A second file, `data/compliance.csv`, tracks per-BRV compliance and maintenance status. One row per truck.

Columns:
- brv_reg_no
- capacity_litres
- compartments
- insurer
- insurance_expiry
- npa_permit_expiry
- calibration_expiry (Weights & Measures / NPA tank calibration certificate)
- last_service_date
- next_service_due
- operating_status (Active, At Workshop, Out of Service)
- workshop_name
- workshop_reason
- workshop_expected_out
- overall_alert (computed: EXPIRED / OVERDUE, RENEW WITHIN 30 DAYS, DUE WITHIN 90 DAYS, OK)

Compute `overall_alert` client-side from the three expiry dates, the same way the xlsx Compliance & Maintenance sheet does it: overdue if any date is in the past, 30-day warning if any date is within 30 days, 90-day warning if any date is within 90 days, otherwise OK.

## Core screens

1. Dashboard (home)
   - KPI cards: total trips, total volume discharged, total freight revenue, average variance %, delayed trips, active fleet size
   - Compliance KPI cards: documents expired/overdue, renewals due within 30 days, BRVs currently at workshop
   - Chart: volume discharged by product
   - Chart: trips by region
   - Chart: revenue trend by week or month
   - Chart: variance % trend, flag any trip below -0.5% (confirmed NPA loss tolerance threshold)

2. Trip Log
   - Full trip table, sortable and searchable
   - Filters: date range, product, region, depot, truck, driver, status
   - Row detail view: waybill number, NPA permit number, full trip timeline

3. Fleet
   - One row per BRV: registration, make, capacity, compartments, trip count, total volume hauled, average variance %
   - Flag trucks with variance % worse than fleet average
   - Compliance panel per truck: insurance expiry, NPA permit expiry, calibration expiry, last and next service date, operating status
   - Alert banner at the top of the Fleet screen listing every truck with an EXPIRED / OVERDUE or RENEW WITHIN 30 DAYS status, sorted by most urgent first
   - Workshop trucks show workshop name, reason, and expected return date

4. Reports
   - Export filtered trip data to CSV
   - Print-friendly summary view for a selected date range

## Tech stack and live data source

- Vite + React + TypeScript
- Tailwind for styling
- Recharts for charts

Live data source: Google Sheets, not a static CSV redeploy and not a custom backend.

Reasoning: dispatch and ops staff at a haulage company update trip and compliance records by hand, day to day. They are not developers. A Google Sheet gives them a familiar interface to add trips, update insurance and permit dates, and mark a truck as "At Workshop", with no code involved. The web app reads the sheet on a timer (poll every 5 to 10 minutes, or on page load plus a manual refresh button) using the Sheets API or a published CSV endpoint. No backend to host, patch, or pay for.

This is a starting point, not a permanent ceiling. If the client later gets a telematics system on the trucks (GPS, fuel sensors) or an ERP with trip data, replace the Sheets read with an API integration. The component layer (KPI cards, tables, charts) stays the same either way, since it only depends on the data shape defined in the Data model section above, not on where the data comes from.

Two Google Sheets, one per data model above: a Trip Log sheet and a Compliance & Maintenance sheet. The original plan was two tabs in one workbook; in practice they're two separate Sheets files ("BRV Trip Log (Live)" and "BRV Compliance & Maintenance (Live)") because the available tooling for provisioning them couldn't add a second tab to one spreadsheet. Functionally equivalent — the app just reads two CSV endpoints either way. IDs are configured via `VITE_TRIPS_SHEET_ID` / `VITE_COMPLIANCE_SHEET_ID` in `.env.local` (see `.env.example`).

Both Sheets must be shared as "Anyone with the link – Viewer" (File > Share) for the app's published-CSV read to work without OAuth. Without that, or without the env vars set, the app falls back to the bundled `data/*.csv` files automatically and shows a "Sample data" badge in the nav bar.

Access control: confirmed with the client — private link only, no login. Relies on an unguessable/shared dashboard URL plus the Sheets' own read-only sharing settings.

## Design

- Clean, high-contrast, dense information layout. Operations staff need to scan numbers fast, not admire whitespace.
- Color code status: green (Completed), amber (Completed - Delayed), red (Completed - Short Delivery), blue (In Transit)
- Currency in GHS, volumes in litres, distances in km
- Mobile-responsive, but optimize first for desktop and tablet (dispatch office use)

## Build order

1. Scaffold the Vite + React + TypeScript app, build against `data/trips.csv` and `data/compliance.csv` locally
2. Load and parse both CSVs, confirm the row count and a few sample values match the source workbook
3. Build the KPI cards on the Dashboard screen, including the compliance KPIs, confirm each number against the xlsx Dashboard sheet
4. Build the charts on the Dashboard screen
5. Build the Trip Log table with filters
6. Build the Fleet screen, with the compliance panel and the alert banner
7. Build CSV export
8. Swap the local CSV read for the Google Sheets read, confirm the numbers still match
9. Review with the client, then set up deployment

Confirm each numbered step with the client before moving to the next one.

## Repository structure

```
brv-dashboard/
  data/
    trips.csv          sample trip data, replace with live Sheets read in step 8
    compliance.csv      sample compliance data, replace with live Sheets read in step 8
  src/
    components/         KpiCard, TripTable, FleetTable, charts
    lib/                 CSV/Sheets loading, alert calculation, formatting helpers
    pages/               Dashboard, TripLog, Fleet, Reports
  reference/
    BRV_Petroleum_Haulage_Dashboard.xlsx   phase 1 workbook, source of truth for KPI formulas
  CLAUDE.md
  README.md
```

## Conventions

- Plain, direct component names: `KpiCard`, `TripTable`, `FleetTable`, `VolumeByProductChart`
- No placeholder or Lorem Ipsum content. Use the illustrative trip data throughout
- Every currency and volume figure rounds and formats consistently: `#,##0` for litres, `GHS #,##0` for currency, `0.00%` for variance
- Keep the data transformation logic (filtering, aggregation) separate from the chart and table components

## Open questions for the client

- Real name of the client company, depots used, and retail destinations, to replace the illustrative data
- Real insurer, workshop names, and actual expiry dates for insurance, NPA permit, and calibration certificates, per truck
- Hosting preference (client's own domain, or a subdomain)
- Whether the client wants email or SMS alerts for expired or soon-to-expire documents, on top of the dashboard banner

Resolved: no login required, dashboard sits on a private link (confirmed with the client).
