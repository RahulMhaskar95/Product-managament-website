document
  .getElementById('addForm')
  .addEventListener('submit', async event => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const product = Object.fromEntries(
      formData.entries()
    );

    product.price = Number(product.price);

    const result = document.getElementById('result');

    result.textContent = 'Adding product...';

    try {
      const response = await fetch(
        `${API_URL}/products/add`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(product)
        }
      );

      if (!response.ok) {
        throw new Error('Could not add product.');
      }

      const saved = await response.json();

      result.innerHTML = `
        <div class="success">
          <strong>Product added successfully!</strong>
          <br>
          Created product ID: ${saved.id}
          <br>
          Title: ${escapeHTML(saved.title)}
          <br>
          Price: $${Number(saved.price).toFixed(2)}
          <br>
          <small>
            DummyJSON simulates this response;
            it does not permanently save new products.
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