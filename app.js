
/* =========================================
   INTERACTUP | APPLICATION ENTRY POINT
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const initiativeGrid = document.getElementById("initiativeGrid");
  const filterContainer = document.getElementById("initiativeFilters");

  // RENDER INITIATIVES

  function renderInitiatives(filter = "all") {

    if (!initiativeGrid) return;

    const filteredInitiatives = initiatives.filter(item => {
      return filter === "all" || item.category === filter;
    });

    initiativeGrid.innerHTML = filteredInitiatives.map(item => `

      <article class="initiative-card">

        <div class="initiative-icon">
          <i class="fa-solid ${item.icon}"></i>
        </div>

        <small>${item.label}</small>

        <h3>${item.name}</h3>

        <p>${item.description}</p>

        <a href="${item.link}"
           target="_blank"
           rel="noopener noreferrer">

          Discover more
          <i class="fa-solid fa-arrow-right"></i>

        </a>

      </article>

    `).join("");

  }

  // FILTER INITIATIVES

  if (filterContainer) {

    filterContainer.addEventListener("click", event => {

      const button = event.target.closest(".filter-btn");

      if (!button) return;

      filterContainer.querySelectorAll(".filter-btn")
        .forEach(btn => btn.classList.remove("active"));

      button.classList.add("active");

      renderInitiatives(button.dataset.filter);

    });

  }

  renderInitiatives();

});
