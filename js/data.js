// Shared dataset loader and formatting helpers for ServiceHub (Task 1).
// Resolves data/services.json relative to this script so it works from both
// index.html and pages/*.html without changing paths.
// Note: Booking storage (LocalStorage) is deferred to Task 2.
const DATA_URL = new URL("../data/services.json", document.currentScript.src);

const REQUIRED_SERVICE_FIELDS = [
  "service_id",
  "name",
  "duration_min",
  "price",
  "available_slot",
];

// Cache the fetch promise so multiple callers on one page share a single request.
let servicesPromise = null;

/**
 * Loads all service records from data/services.json.
 * Rejects with a readable Error if the file cannot be fetched or is malformed.
 */
function loadServices() {
  if (!servicesPromise) {
    servicesPromise = fetch(DATA_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: Could not load services.json`);
        }
        return response.json();
      })
      .then((records) => {
        if (!Array.isArray(records) || records.length === 0) {
          throw new Error("services.json did not contain a valid list of services.");
        }

        const allValid = records.every((item) =>
          item && REQUIRED_SERVICE_FIELDS.every((field) => field in item)
        );
        if (!allValid) {
          throw new Error("One or more service records are missing required fields.");
        }

        return records;
      })
      .catch((error) => {
        servicesPromise = null;
        throw error;
      });
  }
  return servicesPromise;
}

/**
 * Returns a beginner-friendly error message when JSON data fails to load.
 */
function getDataLoadErrorMessage(error) {
  if (window.location.protocol === "file:") {
    return (
      "Unable to load service data because this page was opened directly as a file. " +
      "Please run it with a local server (for example, VS Code Live Server or " +
      "'python -m http.server 5500') and reload the page."
    );
  }
  const detail = error && error.message ? ` (${error.message})` : "";
  return (
    "Unable to load the service catalog right now. Please confirm that " +
    "data/services.json is available and try refreshing the page." +
    detail
  );
}

/**
 * Formats a price as a plain number because the dataset specifies no currency.
 */
function formatPrice(price) {
  const numeric = Number(price);
  return Number.isFinite(numeric) ? String(numeric) : String(price ?? "");
}

/**
 * Formats duration in minutes cleanly.
 */
function formatDuration(minutes) {
  return `${minutes} min`;
}

/**
 * Creates a clean alert element for data-loading or status messages.
 */
function createStatusBanner(title, message, variant = "error") {
  const box = document.createElement("div");
  box.className = `status-banner status-banner--${variant}`;
  box.setAttribute("role", variant === "error" ? "alert" : "status");

  const heading = document.createElement("p");
  heading.className = "status-banner__title";
  heading.textContent = title;

  const body = document.createElement("p");
  body.className = "status-banner__body";
  body.textContent = message;

  box.appendChild(heading);
  box.appendChild(body);
  return box;
}

// Update any service-count placeholders present on the current page.
loadServices()
  .then((services) => {
    document.querySelectorAll("[data-service-count]").forEach((el) => {
      el.textContent = String(services.length);
    });
  })
  .catch((error) => {
    console.error("ServiceHub data load error:", error);
    document.querySelectorAll("[data-service-count]").forEach((el) => {
      el.textContent = "Unavailable";
      el.setAttribute("data-error", "true");
    });
  });
