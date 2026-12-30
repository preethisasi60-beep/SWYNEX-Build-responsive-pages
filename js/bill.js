// Task 1 placeholder.
// Dynamic receipt population from LocalStorage will be implemented in Task 2.
// Print button preview stays enabled so the responsive/print layout can be checked.

document.addEventListener("DOMContentLoaded", () => {
  const printButton = document.querySelector("#print-bill");
  if (printButton) {
    printButton.addEventListener("click", () => {
      window.print();
    });
  }
});
