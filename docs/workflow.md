# Workflow

## Internship Task Roadmap

1. **Task 1 — Build responsive pages (Current)**
   - Inspect base files and verify `data/services.json` matches `data/practice-data.csv` (24 records, 0 mismatches).
   - Build responsive HTML5/CSS3 layouts across all five pages (`index.html`, `pages/services.html`, `pages/booking.html`, `pages/confirmation.html`, `pages/bill.html`) matching the Stitch colors and typography.
   - Implement accessible mobile navigation (`js/main.js`).
   - Keep live `data/services.json` loading on Home (featured services + stats) and Services (all 24 dynamic cards with client-side search, filter, sort, and reset).
   - Keep clean, clearly labeled static layout previews on Booking, Confirmation, and Bill until Task 2.
   - Verify zero console errors and zero horizontal overflow at `1440px`, `1024px`, `768px`, and `390px`.
2. **Task 2 — Implement booking form (Locked)**
   - Enable form inputs, validation (`js/validation.js`), booking reference generation, LocalStorage persistence (`js/booking.js`), dynamic confirmation (`js/confirmation.js`), dynamic bill (`js/bill.js`), and execute `T01–T03` validation tests.
3. **Task 3 — Integrate mock API (Locked)**
4. **Task 4 — Test and deploy (Locked)**
