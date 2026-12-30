# ServiceHub (Task 1: Build Responsive Pages)

ServiceHub is a fictional service-booking website created for a Web Development Internship assignment. This repository currently covers **Task 1 — Build responsive pages**, keeping clean frontend-only HTML5, CSS3, vanilla JavaScript, and JSON data loading while leaving booking form logic, mock API integration, and full testing/deployment cleanly scoped to later tasks.

## Task Progress

- **Task 1 — Build responsive pages** *(Completed in this folder)*
- **Task 2 — Implement booking form** *(Locked — placeholder layout ready)*
- **Task 3 — Integrate mock API** *(Locked)*
- **Task 4 — Test and deploy** *(Locked)*

## Technologies Used

- **HTML5** (semantic landmarks, accessible labels, skip links, `aria-current`)
- **CSS3** (custom properties, CSS Grid, Flexbox, responsive media queries, `@media print`)
- **Vanilla JavaScript** (ES6+, `fetch`, DOM rendering, mobile menu toggle)
- **JSON** (`data/services.json`, verified identical to `data/practice-data.csv`)

## What Is Implemented in Task 1

- **Consistent Header, Navigation & Footer** across all five pages with an accessible mobile menu toggle (`Menu` / `Close`, `aria-expanded`, `Escape` key support).
- **Home (`index.html`):** Responsive hero with `hero.jpg`, about section with `about.jpg` and dynamic dataset statistics (`24` services, `3` slots, `16–85 min`, `81–433`), three featured service cards loaded from `data/services.json`, how-it-works section, CTA band, and footer.
- **Services (`pages/services.html`):** Responsive grid displaying all 24 records loaded dynamically from `data/services.json`, with client-side search (name or ID), slot filter, sort (price/duration), reset button, empty state, and error handling.
- **Booking (`pages/booking.html`):** Responsive 2-column form and summary layout preview ready for Task 2 (inputs disabled and clearly labeled as Task 2).
- **Confirmation (`pages/confirmation.html`):** Responsive confirmation card layout preview ready for Task 2 (clearly labeled placeholders; no fake saved bookings).
- **Booked Bill (`pages/bill.html`):** Responsive and print-ready receipt layout preview with a working **Print Bill Preview** button and `@media print` styling.

## Folder Structure

```text
ServiceHub/
├── index.html
├── pages/
│   ├── services.html
│   ├── booking.html
│   ├── confirmation.html
│   └── bill.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── data.js          # JSON loader + formatting helpers (no LocalStorage yet)
│   ├── main.js          # Mobile nav + shared card builder + Home featured services
│   ├── services.js      # Dynamic catalog rendering, search, filter, sort, reset
│   ├── booking.js       # Task 2 placeholder (prevents accidental submit)
│   ├── validation.js    # Task 2 placeholder
│   ├── confirmation.js  # Task 2 placeholder
│   └── bill.js          # Task 2 placeholder + Print Preview trigger
├── data/
│   ├── practice-data.csv
│   └── services.json
├── assets/images/
│   ├── hero.jpg
│   └── about.jpg
├── docs/
│   ├── assumptions.md
│   ├── data-notes.md
│   ├── validation.csv
│   └── workflow.md
├── evidence/
│   ├── home-desktop.png
│   ├── home-mobile-390.png
│   ├── services-desktop.png
│   ├── booking-desktop.png
│   ├── confirmation-desktop.png
│   └── bill-desktop.png
├── .gitignore
└── README.md
```

## How to Run Locally

Because browsers restrict `fetch()` requests to local JSON files under `file://`, open the project using a local HTTP server:

- **VS Code Live Server:** Right-click `index.html` → **Open with Live Server**.
- **Python HTTP Server:** Run `python -m http.server 5500` inside `ServiceHub/`, then open `http://127.0.0.1:5500`.

## Dataset Notes

- `data/services.json` preserves all **24** original records (`SERVICE-0001` to `SERVICE-0024`), field names, and values from `data/practice-data.csv`.
- No currency symbol is specified in the dataset, so prices appear as plain numeric values (`81`–`433`).
- See [docs/data-notes.md](docs/data-notes.md) and [docs/assumptions.md](docs/assumptions.md) for details.

## Validation Status

- Responsive layout and console checks were verified across `1440px`, `1024px`, `768px`, and `390px` viewports on all five pages (screenshots in `evidence/`).
- Booking form validation tests (`T01`, `T02`, `T03`) in [docs/validation.csv](docs/validation.csv) are marked **Pending (Task 2)** so no unimplemented feature is falsely marked as passed.
