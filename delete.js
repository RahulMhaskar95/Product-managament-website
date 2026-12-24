document
  .getElementById('deleteForm')
  .addEventListener('submit', async event => {
    event.preventDefault();

    const id = document
      .getElementById('productId')
      .value;

    const result = document.getElementById('result');

    result.textContent = 'Deleting product...';

    try {
      const response = await fetch(
        `${API_URL}/products/${id}`,
        {
          method: 'DELETE'
        }
      );

      if (!response.ok) {
        throw new Error(
          'Product not found or delete failed.'
        );
      }

      const deleted = await response.json();

      result.innerHTML = `
        <div class="success">
          <strong>
            Product deleted successfully!
          </strong>
          <br>
          Deleted: ${escapeHTML(deleted.title)}
          (ID: ${deleted.id})
          <br>
          <small>
            DummyJSON simulates deletion;
            the original dataset is restored on later requests.
          </small>
        </div>
      `;

      event.target.reset();
    } catch (error) {
      result.innerHTML = `
        <div class="error">
          ${escapeHTML(error.message)}
        </div>
      `;
    }
  });