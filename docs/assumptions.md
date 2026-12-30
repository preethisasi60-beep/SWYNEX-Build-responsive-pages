# Assumptions and Scope (Task 1)

- **Current task scope:** Only **Task 1 — Build responsive pages** is implemented right now. Booking form logic, validation, and LocalStorage persistence belong to **Task 2**, mock API integration belongs to **Task 3**, and full end-to-end testing/deployment belong to **Task 4**.
- **Dataset loading kept for catalog pages:** `index.html` and `pages/services.html` load real records directly from `data/services.json` (24 records, matching `data/practice-data.csv`).
- **No currency specified:** Because `data/practice-data.csv` and `data/services.json` do not specify a currency symbol, prices are displayed as plain numbers (for example, `306`).
- **No added charges:** No taxes, GST, discounts, or fees are invented on the receipt layout preview.
- **Navigation structure:** About and Contact are sections on the homepage/footer rather than separate pages, matching the base project structure.
- **Visual design basis:** Styling preserves the Stitch color tokens (`#640017`, `#EFEFC9`, `#FAF9E6`, `#2F1B1A`, `#D4D2A9`) and Google Fonts (`Playfair Display`, `Cormorant Garamond`, `Lora`) already configured in the base `css/style.css`, using rectangular buttons and clean editorial borders.
- **Fictional data notice:** All services, contact details (`concierge@servicehub.example`), and placeholders are fictional and intended solely for the Web Development Internship assignment.
