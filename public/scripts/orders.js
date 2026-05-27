const orderList = document.getElementById('orderList');
const backBtn = document.getElementById('backBtn');
const currentUser = JSON.parse(localStorage.getItem('user') || 'null');
const apiBase = '/api';

const fetchOrders = async () => {
  if (!currentUser) {
    alert('Please login to view your orders.');
    window.location.assign('/');
    return;
  }

  const response = await fetch(`${apiBase}/orders`, {
    headers: {
      Authorization: `Bearer ${currentUser.token}`,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    orderList.innerHTML = `<p>${error.message || 'Unable to load orders.'}</p>`;
    return;
  }

  const orders = await response.json();
  if (!orders.length) {
    orderList.innerHTML = '<p>You have no orders yet.</p>';
    return;
  }

  orderList.innerHTML = orders.map((order) => `
    <div class="order-card">
      <div class="order-header">
        <div><strong>Order #${order._id.slice(-6)}</strong></div>
        <div>${new Date(order.createdAt).toLocaleString()}</div>
      </div>
      <div><strong>Status:</strong> ${order.status}</div>
      <div><strong>Total:</strong> $${order.total.toFixed(2)}</div>
      <div class="order-items">
        ${order.items.map((item) => `<div>${item.quantity}× ${item.name} @ $${item.price.toFixed(2)}</div>`).join('')}
      </div>
    </div>
  `).join('');
};

document.addEventListener('DOMContentLoaded', () => {
  backBtn?.addEventListener('click', () => window.location.assign('/'));
  fetchOrders();
});
