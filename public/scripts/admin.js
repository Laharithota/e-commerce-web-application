const orderList = document.getElementById('orderList');
const backBtn = document.getElementById('backBtn');

const currentUser = JSON.parse(localStorage.getItem('user') || 'null');
const apiBase = '/api';

const fetchOrders = async () => {
  if (!currentUser) {
    alert('Admin must log in first');
    window.location.assign('/');
    return;
  }
  const response = await fetch(`${apiBase}/orders`, {
    headers: {
      Authorization: `Bearer ${currentUser.token}`,
    },
  });
  if (!response.ok) {
    alert('Unable to load orders');
    return;
  }
  const orders = await response.json();
  orderList.innerHTML = orders.length
    ? orders.map((order) => `
        <div class="order-card">
          <div class="order-header">
            <div><strong>Order #${order._id.slice(-6)}</strong></div>
            <div>${new Date(order.createdAt).toLocaleString()}</div>
          </div>
          <div><strong>User:</strong> ${order.user?.name || 'Unknown'} (${order.user?.email || 'N/A'})</div>
          <div><strong>Status:</strong> ${order.status}</div>
          <div><strong>Total:</strong> $${order.total.toFixed(2)}</div>
          <div class="order-items">
            ${order.items.map((item) => `<div>${item.quantity}× ${item.name} @ $${item.price.toFixed(2)}</div>`).join('')}
          </div>
        </div>
      `).join('')
    : '<p>No orders yet.</p>';
};

document.addEventListener('DOMContentLoaded', () => {
  if (!currentUser || currentUser.user.role !== 'admin') {
    alert('Admin access only');
    window.location.assign('/');
  }
  fetchOrders();
});
