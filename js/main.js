// Shared UI behavior across all ServiceHub pages:
// 1. Accessible mobile navigation menu
// 2. Reusable service card builder (shared by Home and Services pages)
// 3. Home page dynamic stats and featured services

(function initNavigation() {
  const menuButton = document.querySelector(".menu-button");
  const siteNav = document.querySelector("#site-nav");
  if (!menuButton || !siteNav) return;

  function setMenuOpen(isOpen) {
    siteNav.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "Close" : "Menu";
  }

  menuButton.addEventListener("click", () => {
    const currentlyOpen = siteNav.classList.contains("open");
    setMenuOpen(!currentlyOpen);
  });

  // Close the mobile menu when a link is selected or Escape is pressed.
  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("open")) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
})();

/**
 * Builds a single service card using safe DOM methods (textContent).
 * Shared by index.html (featured services) and pages/services.html (full list).
 *
 * @param {object} service - Record from data/services.json
 * @param {string} bookingPagePath - Relative path to booking.html
 */
function createServiceCard(service, bookingPagePath) {
  const card = document.createElement("article");
  card.className = "service-card";

  const header = document.createElement("div");
  header.className = "service-card__header";

  const idLabel = document.createElement("span");
  idLabel.className = "service-card__id";
  idLabel.textContent = service.service_id;

  const slotBadge = document.createElement("span");
  slotBadge.className = "service-card__slot";
  slotBadge.textContent = `Slot ${service.available_slot}`;

  header.appendChild(idLabel);
  header.appendChild(slotBadge);

  const title = document.createElement("h3");
  title.className = "service-card__title";
  title.textContent = service.name;

  const meta = document.createElement("dl");
  meta.className = "service-card__meta";

  const rows = [
    ["Duration", formatDuration(service.duration_min)],
    ["Price", formatPrice(service.price)],
    ["Available Slot", service.available_slot],
  ];

  rows.forEach(([labelText, valueText]) => {
    const row = document.createElement("div");
    row.className = "service-card__row";

    const dt = document.createElement("dt");
    dt.textContent = labelText;

    const dd = document.createElement("dd");
    dd.textContent = valueText;

    row.appendChild(dt);
    row.appendChild(dd);
    meta.appendChild(row);
  });

  const actionWrap = document.createElement("div");
  actionWrap.className = "service-card__action";

  const bookLink = document.createElement("a");
  bookLink.className = "button button--full";
  bookLink.href = `${bookingPagePath}?service=${encodeURIComponent(service.service_id)}`;
  bookLink.textContent = "Book Now";
  bookLink.setAttribute(
    "aria-label",
    `View booking layout for ${service.name} (${service.service_id}), slot ${service.available_slot}`
  );

  actionWrap.appendChild(bookLink);

  card.appendChild(header);
  card.appendChild(title);
  card.appendChild(meta);
  card.appendChild(actionWrap);

  return card;
}

/**
 * Picks up to 3 featured services directly from the dataset:
 * the first record for each unique available_slot (sorted chronologically).
 */
function pickFeaturedServices(services) {
  const uniqueSlots = Array.from(new Set(services.map((s) => s.available_slot))).sort();
  const featured = [];

  uniqueSlots.forEach((slot) => {
    const match = services.find((s) => s.available_slot === slot);
    if (match) featured.push(match);
  });

  return featured.slice(0, 3);
}

/**
 * Initializes the Home page dynamic dataset summary and featured services.
 */
function initHomePage() {
  const featuredGrid = document.querySelector("#featured-services-grid");
  if (!featuredGrid || typeof loadServices !== "function") return;

  loadServices()
    .then((services) => {
      // Populate live statistics derived straight from services.json.
      const uniqueSlots = new Set(services.map((s) => s.available_slot));
      const prices = services.map((s) => Number(s.price));
      const durations = services.map((s) => Number(s.duration_min));

      const statMap = {
        total: String(services.length),
        slots: String(uniqueSlots.size),
        priceRange: `${Math.min(...prices)}–${Math.max(...prices)}`,
        durationRange: `${Math.min(...durations)}–${Math.max(...durations)} min`,
      };

      document.querySelectorAll("[data-stat]").forEach((el) => {
        const key = el.getAttribute("data-stat");
        if (key && statMap[key]) {
          el.textContent = statMap[key];
        }
      });

      // Render featured service cards.
      featuredGrid.innerHTML = "";
      const featured = pickFeaturedServices(services);
      featured.forEach((service) => {
        featuredGrid.appendChild(createServiceCard(service, "pages/booking.html"));
      });
    })
    .catch((error) => {
      console.error("Failed to render featured services:", error);
      featuredGrid.innerHTML = "";
      const banner = createStatusBanner(
        "Featured services could not be loaded",
        getDataLoadErrorMessage(error),
        "error"
      );
      featuredGrid.appendChild(banner);
    });
}

document.addEventListener("DOMContentLoaded", initHomePage);
