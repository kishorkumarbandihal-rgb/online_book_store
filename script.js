// Load data is now in data.js

function initPage() {
  const path = window.location.pathname;
  if (path.includes('index.html') || path === '/' || path.endsWith('Projects') || path.endsWith('Projects/')) {
    loadHomepage();
  } else if (path.includes('products.html')) {
    loadProducts();
  } else if (path.includes('product.html')) {
    loadProductDetail();
  } else if (path.includes('cart.html')) {
    loadCart();
  } else if (path.includes('favorites.html')) {
    loadFavorites();
  } else if (path.includes('checkout.html')) {
    loadCheckout();
  }
}

// ... rest of the code ...

// Initialize on load
window.addEventListener('load', initPage);

// Utility functions
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function getFavorites() {
  return JSON.parse(localStorage.getItem('favorites')) || [];
}

function saveFavorites(favorites) {
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

function getBookById(id) {
  return books.find(book => book.id === parseInt(id));
}

// Homepage
function loadHomepage() {
  const featuredBooks = books.slice(0, 10);
  const container = document.getElementById('featured-books');
  container.innerHTML = featuredBooks.map(book => `
    <div class="book-card">
      <img src="${book.image}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <p>$${book.price}</p>
      <a href="product.html?id=${book.id}">View Details</a>
    </div>
  `).join('');

  document.getElementById('search-btn').addEventListener('click', () => {
    const query = document.getElementById('search-input').value;
    window.location.href = `products.html?search=${encodeURIComponent(query)}`;
  });
}

// Products
function loadProducts() {
  const urlParams = new URLSearchParams(window.location.search);
  const searchQuery = urlParams.get('search') || '';
  let filteredBooks = books;
  if (searchQuery) {
    filteredBooks = books.filter(book =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  const container = document.getElementById('books-grid');
  container.innerHTML = filteredBooks.map(book => `
    <div class="book-card">
      <img src="${book.image}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <p>$${book.price}</p>
      <a href="product.html?id=${book.id}">View Details</a>
    </div>
  `).join('');

  document.getElementById('search-btn').addEventListener('click', () => {
    const query = document.getElementById('search-input').value;
    window.location.href = `products.html?search=${encodeURIComponent(query)}`;
  });
}

// Product Detail
function loadProductDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get('id');
  const book = getBookById(id);
  if (!book) return;

  document.getElementById('product-detail').innerHTML = `
    <div class="product-image">
      <img src="${book.image}" alt="${book.title}">
    </div>
    <div class="product-info">
      <h1>${book.title}</h1>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Price:</strong> $${book.price}</p>
      <p>${book.description}</p>
      <button class="add-to-cart" onclick="addToCart(${book.id})">Add to Cart</button>
      <button class="add-to-favorites" onclick="toggleFavorite(${book.id})">Add to Favorites</button>
    </div>
  `;
}

function addToCart(id) {
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }
  saveCart(cart);
  alert('Added to cart!');
}

function toggleFavorite(id) {
  const favorites = getFavorites();
  const index = favorites.indexOf(id);
  if (index > -1) {
    favorites.splice(index, 1);
    alert('Removed from favorites!');
  } else {
    favorites.push(id);
    alert('Added to favorites!');
  }
  saveFavorites(favorites);
}

// Cart
function loadCart() {
  const cart = getCart();
  const container = document.getElementById('cart-items');
  let total = 0;
  container.innerHTML = cart.map(item => {
    const book = getBookById(item.id);
    const subtotal = book.price * item.quantity;
    total += subtotal;
    return `
      <div class="cart-item">
        <img src="${book.image}" alt="${book.title}">
        <div class="info">
          <h3>${book.title}</h3>
          <p>${book.author}</p>
          <p>Quantity: ${item.quantity}</p>
          <p>Price: $${subtotal.toFixed(2)}</p>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `;
  }).join('');
  document.getElementById('total').textContent = `Total: $${total.toFixed(2)}`;
}

function removeFromCart(id) {
  const cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
  loadCart();
}

// Favorites
function loadFavorites() {
  const favorites = getFavorites();
  const container = document.getElementById('favorites-items');
  container.innerHTML = favorites.map(id => {
    const book = getBookById(id);
    return `
      <div class="favorite-item">
        <img src="${book.image}" alt="${book.title}">
        <div class="info">
          <h3>${book.title}</h3>
          <p>${book.author}</p>
          <p>$${book.price}</p>
        </div>
        <button class="remove-btn" onclick="removeFavorite(${id})">Remove</button>
      </div>
    `;
  }).join('');
}

function removeFavorite(id) {
  const favorites = getFavorites().filter(fav => fav !== id);
  saveFavorites(favorites);
  loadFavorites();
}

// Checkout
function loadCheckout() {
  // Assume cart is loaded, but for simplicity, just the form
  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Purchase successful! (This is a demo)');
    localStorage.removeItem('cart');
    window.location.href = 'index.html';
  });
}