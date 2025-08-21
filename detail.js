// detail.js
async function loadProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  if (!productId) {
    document.getElementById("product-detail").innerHTML = "<p>Məhsul tapılmadı!</p>";
    return;
  }

  const response = await fetch("products.json");
  const products = await response.json();
  const product = products.find(p => p.id == productId);

  if (!product) {
    document.getElementById("product-detail").innerHTML = "<p>Məhsul mövcud deyil!</p>";
    return;
  }

  document.getElementById("product-detail").innerHTML = `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <h2>${product.name}</h2>
      <p><strong>Qiymət:</strong> ${product.price} ₼</p>
      <p><strong>Kateqoriya:</strong> ${product.category}</p>
      <p><strong>Rəng:</strong> ${product.color}</p>
      <p>${product.description}</p>
    </div>
  `;
}

loadProductDetail();
