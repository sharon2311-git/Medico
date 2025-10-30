let orders = JSON.parse(localStorage.getItem('medshop-orders')) || [];
let suggestions = JSON.parse(localStorage.getItem('medico-suggestions')) || [];

document.addEventListener('DOMContentLoaded', function() {
    loadOrders();
    loadSuggestions();
    updateStats();
});

function loadOrders() {
    const tbody = document.getElementById('orders-tbody');
    tbody.innerHTML = '';
    
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No orders found</td></tr>';
        return;
    }
    
    orders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${order.id}</td>
            <td>${order.customer}<br><small>${order.email || ''}<br>${order.phone || ''}<br><strong>Address:</strong> ${order.address || 'N/A'}</small></td>
            <td>${order.items.map(item => `${item.name} (${item.quantity})`).join(', ')}</td>
            <td>₹${order.total.toFixed(2)}</td>
            <td><span class="status ${order.status.toLowerCase()}">${order.status}</span></td>
            <td>${new Date(order.date).toLocaleDateString()}</td>
            <td>
                ${order.status === 'Pending' ? `<button class="action-btn process-btn" onclick="updateOrderStatus(${order.id}, 'Processing')">Process</button>` : ''}
                ${order.status === 'Processing' ? `<button class="action-btn deliver-btn" onclick="updateOrderStatus(${order.id}, 'Delivered')">Deliver</button>` : ''}
            </td>
        `;
        tbody.appendChild(row);
    });
}

function updateOrderStatus(orderId, newStatus) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        localStorage.setItem('medshop-orders', JSON.stringify(orders));
        loadOrders();
        updateStats();
    }
}

function updateStats() {
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    
    document.getElementById('total-orders').textContent = totalOrders;
    document.getElementById('pending-orders').textContent = pendingOrders;
    document.getElementById('total-revenue').textContent = `₹${totalRevenue.toFixed(2)}`;
}

function loadSuggestions() {
    suggestions = JSON.parse(localStorage.getItem('medico-suggestions')) || [];
    const tbody = document.getElementById('suggestions-tbody');
    tbody.innerHTML = '';
    
    if (suggestions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align: center;">No suggestions found</td></tr>';
        return;
    }
    
    suggestions.forEach(suggestion => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${suggestion.id}</td>
            <td>${suggestion.medicineName}</td>
            <td>${suggestion.category}</td>
            <td>${suggestion.description || 'N/A'}</td>
            <td>${suggestion.suggesterName}</td>
            <td>${new Date(suggestion.date).toLocaleDateString()}</td>
            <td><span class="status ${suggestion.status.toLowerCase()}">${suggestion.status}</span></td>
            <td>
                ${suggestion.status === 'Pending' ? `
                    <button class="action-btn approve-btn" onclick="updateSuggestionStatus(${suggestion.id}, 'Approved')">Approve</button>
                    <button class="action-btn reject-btn" onclick="updateSuggestionStatus(${suggestion.id}, 'Rejected')">Reject</button>
                ` : ''}
            </td>
        `;
        tbody.appendChild(row);
    });
}

function updateSuggestionStatus(suggestionId, newStatus) {
    const suggestion = suggestions.find(s => s.id === suggestionId);
    if (suggestion) {
        suggestion.status = newStatus;
        localStorage.setItem('medico-suggestions', JSON.stringify(suggestions));
        loadSuggestions();
    }
}