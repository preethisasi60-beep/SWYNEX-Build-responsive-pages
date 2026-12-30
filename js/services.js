// Services listing page: dynamic rendering, search, slot filter, sorting, and reset.

document.addEventListener("DOMContentLoaded", initServicesPage);

function initServicesPage() {
  const grid = document.querySelector("#services-grid");
  const searchInput = document.querySelector("#search-input");
  const slotFilter = document.querySelector("#slot-filter");
  const sortSelect = document.querySelector("#sort-select");
  const resetButton = document.querySelector("#reset-filters");
  const resultCount = document.querySelector("#results-count");
  const emptyState = document.querySelector("#empty-state");
  const emptyResetButton = document.querySelector("#empty-reset-filters");

  if (!grid) return;

  let allServices = [];

  /**
   * Adds unique available_slot options from the dataset to the slot filter dropdown.
   */
  function populateSlotOptions(services) {
    if (!slotFilter) return;
    const uniqueSlots = Array.from(new Set(services.map((s) => s.available_slot))).sort();
    uniqueSlots.forEach((slot) => {
      const option = document.createElement("option");
      option.value = slot;
      option.textContent = slot;
      slotFilter.appendChild(option);
    });
  }

  /**
   * Filters and sorts the service records according to the current controls.
   */
  function getFilteredServices() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const selectedSlot = slotFilter ? slotFilter.value : "all";
    const sortBy = sortSelect ? sortSelect.value : "default";

    const filtered = allServices.filter((service) => {
      const matchesQuery =
        !query ||
        service.name.toLowerCase().includes(query) ||
        service.service_id.toLowerCase().includes(query);

      const matchesSlot = selectedSlot === "all" || service.available_slot === selectedSlot;
      return matchesQuery && matchesSlot;
    });

    // Sort a shallow copy so the original dataset order is preserved for "default".
    const sorted = filtered.slice();
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "duration-asc") {
      sorted.sort((a, b) => a.duration_min - b.duration_min);
    } else if (sortBy === "duration-desc") {
      sorted.sort((a, b) => b.duration_min - a.duration_min);
    }

    return sorted;
  }

  /**
   * Renders the filtered list of cards and updates the count / empty state.
   */
  function renderServices() {
    const filtered = getFilteredServices();
    grid.innerHTML = "";

    if (resultCount) {
      resultCount.textContent = `Showing ${filtered.length} of ${allServices.length} services`;
    }

    if (filtered.length === 0) {
      grid.hidden = true;
      if (emptyState) emptyState.hidden = false;
      return;
    }

    grid.hidden = false;
    if (emptyState) emptyState.hidden = true;

    const fragment = document.createDocumentFragment();
    filtered.forEach((service) => {
      fragment.appendChild(createServiceCard(service, "booking.html"));
    });
    grid.appendChild(fragment);
  }

  /**
   * Clears all search, filter, and sort controls and shows the full catalog again.
   */
  function resetAllFilters() {
    if (searchInput) searchInput.value = "";
    if (slotFilter) slotFilter.value = "all";
    if (sortSelect) sortSelect.value = "default";
    renderServices();
    if (searchInput) searchInput.focus();
  }

  // Bind control events.
  if (searchInput) searchInput.addEventListener("input", renderServices);
  if (slotFilter) slotFilter.addEventListener("change", renderServices);
  if (sortSelect) sortSelect.addEventListener("change", renderServices);
  if (resetButton) resetButton.addEventListener("click", resetAllFilters);
  if (emptyResetButton) emptyResetButton.addEventListener("click", resetAllFilters);

  // Load JSON dataset and initialize the listing.
  loadServices()
    .then((services) => {
      allServices = services;
      populateSlotOptions(allServices);
      renderServices();
    })
    .catch((error) => {
      console.error("Failed to load services list:", error);
      grid.hidden = false;
      grid.innerHTML = "";
      if (emptyState) emptyState.hidden = true;
      if (resultCount) resultCount.textContent = "Unable to load services.";

      // Disable controls when data is unavailable.
      [searchInput, slotFilter, sortSelect, resetButton].forEach((control) => {
        if (control) control.disabled = true;
      });

      grid.appendChild(
        createStatusBanner(
          "Service catalog could not be loaded",
          getDataLoadErrorMessage(error),
          "error"
        )
      );
    });
}
