const productList = document.getElementById('productList');
const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const adminBtn = document.getElementById('adminBtn');
const ordersBtn = document.getElementById('ordersBtn');
const productSearch = document.getElementById('productSearch');
const categoryFilter = document.getElementById('categoryFilter');

let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let currentUser = JSON.parse(localStorage.getItem('user') || 'null');
let allProducts = [];

const apiBase = '/api';

const buildProductCard = (product) => {
  return `
    <article class="product-card">
      <div class="product-image" style="background-image:url('${product.image || 'https://via.placeholder.com/260'}')"></div>
      <div class="product-body">
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <p class="price">$${product.price.toFixed(2)}</p>
        <button data-id="${product._id}" class="addCartBtn">Add to Cart</button>
      </div>
    </article>
  `;
};

const getFilteredProducts = () => {
  const search = productSearch?.value.toLowerCase() || '';
  const category = categoryFilter?.value || 'all';
  return allProducts.filter((product) => {
    const matchesText = product.title.toLowerCase().includes(search) || product.description.toLowerCase().includes(search);
    const matchesCategory = category === 'all' || product.category === category;
    return matchesText && matchesCategory;
  });
};

const renderProducts = async () => {
  const response = await fetch(`${apiBase}/products`);
  const products = await response.json();
  allProducts = products;
  const filtered = getFilteredProducts();
  productList.innerHTML = filtered.map(buildProductCard).join('');
  document.querySelectorAll('.addCartBtn').forEach((button) => {
    button.addEventListener('click', () => addToCart(button.dataset.id, filtered));
  });
};

const addToCart = (productId, products) => {
  const product = products.find((p) => p._id === productId);
  const existing = cart.find((item) => item._id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  updateCartUI();
};

const saveCart = () => {
  localStorage.setItem('cart', JSON.stringify(cart));
};

const updateCartUI = () => {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartItems.innerHTML = cart.length ? cart.map((item) => `
      <div class="cart-item">
        <div>
          <strong>${item.title}</strong>
          <p>${item.quantity} × $${item.price.toFixed(2)}</p>
        </div>
        <div>
          <button class="qtyBtn" data-id="${item._id}" data-action="decrease">-</button>
          <button class="qtyBtn" data-id="${item._id}" data-action="increase">+</button>
        </div>
      </div>
    `).join('') : '<p>Your cart is empty.</p>';
  cartTotal.textContent = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
  document.querySelectorAll('.qtyBtn').forEach((button) => {
    button.addEventListener('click', () => changeQuantity(button.dataset.id, button.dataset.action));
  });
};

const changeQuantity = (productId, action) => {
  cart = cart.map((item) => {
    if (item._id !== productId) return item;
    const quantity = action === 'increase' ? item.quantity + 1 : item.quantity - 1;
    return { ...item, quantity: Math.max(quantity, 0) };
  }).filter((item) => item.quantity > 0);
  saveCart();
  updateCartUI();
};

const showCart = () => cartDrawer.classList.remove('hidden');
const hideCart = () => cartDrawer.classList.add('hidden');

const initNavigation = () => {
  cartBtn.addEventListener('click', showCart);
  closeCart.addEventListener('click', hideCart);
  checkoutBtn.addEventListener('click', openCheckout);
  ordersBtn?.addEventListener('click', () => window.location.assign('/orders.html'));
  productSearch?.addEventListener('input', renderProducts);
  categoryFilter?.addEventListener('change', renderProducts);
  if (adminBtn) {
    adminBtn.addEventListener('click', () => window.location.assign('/admin.html'));
  }
  if (backBtn) {
    backBtn.addEventListener('click', () => window.location.assign('/'));
  }
};

const openCheckout = () => {
  if (!currentUser) {
    alert('Please login before checkout.');
    return;
  }
  if (!cart.length) {
    alert('Your cart is empty.');
    return;
  }
  document.getElementById('checkoutModal').classList.remove('hidden');
};

const placeOrder = async () => {
  const orderPayload = {
    items: cart.map((item) => ({ product: item._id, name: item.title, quantity: item.quantity, price: item.price })),
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
  };
  const response = await fetch(`${apiBase}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${currentUser?.token}`,
    },
    body: JSON.stringify(orderPayload),
  });
  const data = await response.json();
  if (response.ok) {
    cart = [];
    saveCart();
    updateCartUI();
    alert('Order placed successfully!');
    document.getElementById('checkoutModal').classList.add('hidden');
  } else {
    alert(data.message || 'Checkout failed');
  }
};

document.getElementById('closeCheckout').addEventListener('click', () => {
  document.getElementById('checkoutModal').classList.add('hidden');
});
document.getElementById('placeOrderBtn').addEventListener('click', placeOrder);

document.addEventListener('DOMContentLoaded', async () => {
  initNavigation();
  await renderProducts();
  updateCartUI();
  if (currentUser?.user?.role === 'admin') {
    adminBtn?.classList.remove('hidden');
  }
});
