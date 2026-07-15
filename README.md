# Repair Risk Review — MVP

Personalized vehicle repair risk reports for agents and dealers. Enter a VIN (or vehicle details) and get a web report, downloadable PDF, lead record, and CRM-ready summary in seconds.

## Quick start

Open `index.html` in a browser (or serve the folder locally):

```bash
cd RepairRiskReview
python3 -m http.server 8080
```

Then visit http://localhost:8080

## Login

MVP skips the login screen — opening the app signs you in as demo agent **Alex Morgan** and goes straight to the dashboard.

## MVP features

- Prefilled login / session
- Dashboard: VIN + mileage + ZIP → generate report
- Optional lead contact fields
- Full Repair Risk Review UI (gauge, drivers, repairs, timeline, financials)
- Download PDF / print
- QR code for sharing
- Copy CRM-ready summary
- Admin: lead list, export JSON, clear leads, data foundation overview

## Demo VINs

- `2GNAXUEV3L6123456` — 2020 Chevrolet Equinox LT
- `1HGCV1F30LA000001` — 2020 Honda Accord Sport
- `5YJ3E1EA1KF000002` — 2019 Tesla Model 3 Long Range

Data is demo-only (localStorage). No backend required.

## Stack

HTML / CSS / JS · html2pdf.js (CDN) · QR via qrserver.com API
