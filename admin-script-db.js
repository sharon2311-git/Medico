// Database-enabled version of admin-script.js
const API_BASE = 'api/';

let orders = [];
let suggestions = [];

document.addEventListener('DOMContentLoaded', function() {
    loadOrdersFromDB();
    loadSuggestionsFromDB();
    updateStats();
});

async function loadOrdersFromDB() {
    try {
        const response = await fetch(API_BASE + 'orders.php');
        const data = await response.json();
        
        if (data.success) {
            orders = data.orders;
            loadOrders();
            updateStats();
        }
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

async function loadSuggestionsFromDB() {
    try {
        const response = await fetch(API_BASE + 'suggestions.php');
        const data = await response.json();
        
        if (data.success) {
            suggestions = data.suggestions;
            loadSuggestions();
        }
    } catch (error) {
        console.error('Error loading suggestions:', error);
    }
}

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
            <td>${order.customer_name}<br><small>${order.email}<br>${order.phone}<br><strong>Address:</strong> ${order.address}</small></td>
            <td>${order.items}</td>
            <td>₹${parseFloat(order.total).toFixed(2)}</td>
            <td><span class="status ${order.status.toLowerCase()}">${order.status}</span></td>
            <td>${new Date(order.created_at).toLocaleDateString()}</td>
            <td>
                ${order.status === 'Pending' ? `<button class="action-btn process-btn" onclick="updateOrderStatus(${order.id}, 'Processing')">Process</button>` : ''}
                ${order.status === 'Processing' ? `<button class="action-btn deliver-btn" onclick="updateOrderStatus(${order.id}, 'Delivered')">Deliver</button>` : ''}
            </td>
        `;
        tbody.appendChild(row);
    });
}

async function updateOrderStatus(orderId, newStatus) {
    try {
        const response = await fetch(API_BASE + 'orders.php', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                order_id: orderId,
                status: newStatus
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            loadOrdersFromDB();
        } else {
            alert('Failed to update order status');
        }
    } catch (error) {
        console.error('Error updating order status:', error);
        alert('Failed to update order status');
    }
}

function updateStats() {
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.total), 0);
    
    document.getElementById('total-orders').textContent = totalOrders;
    document.getElementById('pending-orders').textContent = pendingOrders;
    document.getElementById('total-revenue').textContent = `₹${totalRevenue.toFixed(2)}`;
}

function loadSuggestions() {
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
            <td>${suggestion.medicine_name}</td>
            <td>${suggestion.category}</td>
            <td>${suggestion.description || 'N/A'}</td>
            <td>${suggestion.suggester_name}</td>
            <td>${new Date(suggestion.created_at).toLocaleDateString()}</td>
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

async function updateSuggestionStatus(suggestionId, newStatus) {
    try {
        const response = await fetch(API_BASE + 'suggestions.php', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                suggestion_id: suggestionId,
                status: newStatus
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            loadSuggestionsFromDB();
        } else {
            alert('Failed to update suggestion status');
        }
    } catch (error) {
        console.error('Error updating suggestion status:', error);
        alert('Failed to update suggestion status');
    }
}