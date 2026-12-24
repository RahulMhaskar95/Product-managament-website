const searchForm = document.getElementById('searchForm');
const searchGrid = document.getElementById('productGrid');
const searchStatus = document.getElementById('status');

searchForm.addEventListener('submit', async event => {
  event.preventDefault();

  const query = document
    .getElementById('query')
    .value
    .trim();

  searchStatus.textContent = 'Searching...';
  searchGrid.innerHTML = '';

  try {
    const response = await fetch(
      `${API_URL}/products/search?q=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      throw new Error('Search failed.');
    }

    const data = await response.json();

    searchGrid.innerHTML = data.products.length
      ? data.products.map(productCard).join('')
      : '<p class="empty">No products found.</p>';

    searchStatus.textContent =
      `${data.products.length} result(s) found.`;
  } catch (error) {
    searchStatus.textContent = error.message;
  }
});