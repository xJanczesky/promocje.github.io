document.addEventListener("DOMContentLoaded", () => {
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const products = document.querySelectorAll(".product-card");

function filterProducts() {
const searchText = searchInput.value.toLowerCase();
const category = categorySelect.value;


products.forEach(product => {
  const title = product.querySelector("h2").textContent.toLowerCase();
  const productCategory = product.dataset.category;

  const matchesSearch = title.includes(searchText);
  const matchesCategory = category === "all" || category === productCategory;

  if (matchesSearch && matchesCategory) {
    product.style.display = "block";
  } else {
    product.style.display = "none";
  }
});


}

searchInput.addEventListener("input", filterProducts);
categorySelect.addEventListener("change", filterProducts);
});
