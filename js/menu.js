document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("menu-grid");
  const filterButtons = document.querySelectorAll("[data-filter]");
  if (!grid || typeof BUN_DATA === "undefined") return;

  const limit = grid.dataset.limit ? parseInt(grid.dataset.limit, 10) : null;

  function renderMenu(category = "all") {
    let items = BUN_DATA.menuItems;
    if (category !== "all") {
      items = items.filter((item) => item.category === category);
    }
    if (limit && category === "all") {
      items = items.slice(0, limit);
    }

    grid.innerHTML = items
      .map(
        (item) => `
        <article class="menu-card reveal-up is-revealed">
          <div class="menu-card__media">
            <img class="menu-card__img" src="${item.image}" alt="${item.name}" loading="lazy">
            <span class="menu-card__tag">
              <span class="diet-dot diet-dot--${item.diet}"></span>
              ${item.badge}
            </span>
          </div>
          <div class="menu-card__body">
            <div class="menu-card__top">
              <h3 class="menu-card__title">${item.name}</h3>
              <span class="menu-card__price">₹${item.price}</span>
            </div>
            <p class="menu-card__desc">${item.desc}</p>
            <div class="menu-card__footer">
              <span>${item.category.toUpperCase()}</span>
              <span>Freshly Made to Order</span>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  renderMenu("all");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderMenu(btn.dataset.filter);
    });
  });
});
