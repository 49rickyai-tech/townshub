const searchInput = document.querySelector("#searchInput");
const cards = [...document.querySelectorAll(".product-card")];
const categoryButtons = [...document.querySelectorAll(".categories button")];

let activeCategory = "";

function filterProducts() {
  const term = searchInput.value.trim().toLowerCase();
  cards.forEach((card) => {
    const matchesText = card.dataset.name.toLowerCase().includes(term);
    const matchesCategory = !activeCategory || card.dataset.category === activeCategory;
    card.classList.toggle("hidden", !(matchesText && matchesCategory));
  });
}

searchInput.addEventListener("input", filterProducts);

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (activeCategory === button.dataset.category) {
      activeCategory = "";
      button.classList.remove("selected");
    } else {
      categoryButtons.forEach((item) => item.classList.remove("selected"));
      activeCategory = button.dataset.category;
      button.classList.add("selected");
    }
    filterProducts();
  });
});

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
  });
});
