const productGrid = document.getElementById('productGrid');
const statusMessage = document.getElementById('status');

async function loadProducts() {
  statusMessage.textContent = 'Loading products...';
  productGrid.innerHTML = '';

  try {
    const response = await fetch(
      `${API_URL}/products?limit=100`
    );

    if (!response.ok) {
      throw new Error('Could not load products.');
    }

    const data = await response.json();

    productGrid.innerHTML = data.products
      .map(productCard)
      .join('');

    statusMessage.textContent =
      `${data.products.length} products loaded.`;
  } catch (error) {
    statusMessage.textContent = error.message;
  }
}

document
  .getElementById('refreshBtn')
  .addEventListener('click', loadProducts);

loadProducts();