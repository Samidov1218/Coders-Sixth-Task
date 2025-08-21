const productsContainer = document.getElementById("products");
const categoryFilter = document.getElementById("categoryFilter");
const colorFilter = document.getElementById("colorFilter");

let productsData = [];

// Məhsulları yüklə
fetch("products.json")
  .then(res => res.json())
  .then(data => {
    productsData = data;
    displayProducts(productsData);
  });

// Məhsulları göstər
function displayProducts(products) {
  if (!productsContainer) return;

  productsContainer.innerHTML = "";
  products.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.price} AZN</p>
      <button onclick="viewDetail(${p.id})">Detala Bax</button>
      <button onclick="deleteProduct(${p.id})">Sil</button>
    `;
    productsContainer.appendChild(card);
  });
}

// Filterlər
if (categoryFilter && colorFilter) {
  categoryFilter.addEventListener("change", applyFilters);
  colorFilter.addEventListener("change", applyFilters);
}

function applyFilters() {
  let filtered = productsData;

  if (categoryFilter.value) {
    filtered = filtered.filter(p => p.category === categoryFilter.value);
  }

  if (colorFilter.value) {
    filtered = filtered.filter(p => p.color === colorFilter.value);
  }

  displayProducts(filtered);
}

// Məhsul detalları
function viewDetail(id) {
  window.location.href = `detail.html?id=${id}`;
}

if (window.location.pathname.includes("detail.html")) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  fetch("products.json")
    .then(res => res.json())
    .then(data => {
      const product = data.find(p => p.id == id);
      if (product) {
        document.getElementById("productDetail").innerHTML = `
          <h2>${product.name}</h2>
          <img src="${product.image}" alt="${product.name}" style="width:300px">
          <p>Qiymət: ${product.price} AZN</p>
          <p>Rəng: ${product.color}</p>
          <p>${product.description}</p>
          <a href="index.html">← Geri</a>
        `;
      }
    });
}

// Məhsul silmək
function deleteProduct(id) {
  productsData = productsData.filter(p => p.id !== id);
  displayProducts(productsData);
}
products.forEach(product => {
  const productCard = document.createElement('div');
  productCard.classList.add('product-card');

  let buttonHTML = product.addToCart ? '<button class="add-to-cart">Səbətə Əlavə Et</button>' : '';

  productCard.innerHTML = `
    <img src="${product.image}" alt="${product.title}">
    <h3>${product.title}</h3>
    <p>$${product.price}</p>
    ${buttonHTML}
  `;

  productsContainer.appendChild(productCard);
});
