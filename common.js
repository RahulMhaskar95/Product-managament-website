const API_URL = 'https://dummyjson.com';

document.getElementById('navbar').innerHTML = `
  <nav class="navbar">
    <div class="nav-inner">
      <a class="brand" href="index.html">
        ProductHub
      </a>

      <div class="nav-links">
        <a href="index.html">Home</a>
        <a href="add.html">Add</a>
        <a href="delete.html">Delete</a>
        <a href="search.html">Search</a>
        <a href="products.html">All Products</a>
      </div>
    </div>
  </nav>
`;

const currentPage =
  location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

function escapeHTML(value = '') {
  return String(value).replace(
    /[&<>'"]/g,
    character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[character])
  );
}

function productCard(product) {
  return `
    <article class="product-card">
      <img
        src="${escapeHTML(product.thumbnail || '')}"
        alt="${escapeHTML(product.title)}"
      />

      <div class="product-card-body">
        <h3>${escapeHTML(product.title)}</h3>

        <p class="price">
          $${Number(product.price).toFixed(2)}
        </p>

        <p>
          ${escapeHTML(product.category || 'Uncategorized')}
          · Rating: ${product.rating ?? 'N/A'}
        </p>

        <p>ID: ${product.id}</p>
      </div>
    </article>
  `;
}