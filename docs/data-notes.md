# Data Notes

## Source Files

- **Original CSV:** `data/practice-data.csv` (24 records, header + 24 rows)
- **Website JSON source:** `data/services.json` (24 records, loaded dynamically via `fetch()` in `js/data.js`)

Both files contain the exact same 24 records (`SERVICE-0001` through `SERVICE-0024`), field names, and values. In `services.json`, `duration_min` and `price` are stored as numbers while `service_id`, `name`, and `available_slot` are stored as strings.

## Data Dictionary

| Field | Type (JSON) | Meaning | Notes |
| --- | --- | --- | --- |
| `service_id` | String | Unique synthetic service identifier | Ranges from `SERVICE-0001` to `SERVICE-0024`. Displayed on cards, booking summary, confirmation, and bill because names repeat. |
| `name` | String | Fictional service name | Values repeat across records: `Sample A`, `Sample B`, `Sample C`. |
| `duration_min` | Number | Service duration in minutes | Ranges from `16` to `85` minutes. Displayed as `<value> min`. |
| `price` | Number | Service price | Ranges from `81` to `433`. No currency is specified, so it is displayed as a plain number. |
| `available_slot` | String | Available booking time (`HH:MM`) | Three unique values in the dataset: `09:00` (4 services), `11:00` (11 services), `15:30` (9 services). |

## How JSON Data Is Used

1. `js/data.js` resolves `../data/services.json` relative to the script URL using `new URL("../data/services.json", document.currentScript.src)`, so the same file works from both `index.html` and `pages/*.html`.
2. `loadServices()` caches the fetch promise so each page requests `services.json` only once, validates that the response is a non-empty array containing all five required fields, and throws a readable error if loading fails.
3. On `index.html`, `js/main.js` computes summary statistics (total count, slot count, duration range, price range) and renders three featured cards dynamically (first record per unique slot).
4. On `pages/services.html`, `js/services.js` populates the slot filter options from the unique `available_slot` values and dynamically builds all 24 service cards with search, filter, sort, and reset features.
5. On `pages/booking.html`, `js/booking.js` populates the service dropdown, displays the selected record's exact values, restricts the time slot options to that record's `available_slot`, and preserves the record details inside the saved LocalStorage booking object.
6. `pages/confirmation.html` and `pages/bill.html` read the saved booking object from LocalStorage and display the preserved dataset values without adding taxes, discounts, or currency symbols.

## Error Handling

If `services.json` cannot be loaded (for example, if `index.html` is opened directly with `file://` instead of a local HTTP server), `js/data.js` and the calling page scripts catch the error, log it to the console, disable unavailable controls, and display a clear user-facing error banner explaining how to run the site locally.
