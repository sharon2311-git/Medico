// Database-enabled version of script.js
const API_BASE = 'api/';

let products = [];
let filteredProducts = [];
let cart = [];

document.addEventListener('DOMContentLoaded', function() {
    checkUserLogin();
    loadProductsFromDB();
    updateCartDisplay();
});

async function loadProductsFromDB() {
    try {
        const response = await fetch(API_BASE + 'products.php');
        const data = await response.json();
        
        if (data.success) {
            products = data.products;
            filteredProducts = [...products];
            loadProducts();
        }
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function checkUserLogin() {
    const currentUser = JSON.parse(localStorage.getItem('medico-current-user'));
    
    if (currentUser) {
        document.getElementById('login-btn').style.display = 'none';
        document.getElementById('logout-btn').style.display = 'block';
        
        document.getElementById('customer-name').value = currentUser.name;
        document.getElementById('customer-email').value = currentUser.email;
        document.getElementById('customer-phone').value = currentUser.phone;
        document.getElementById('delivery-address').value = currentUser.address;
    } else {
        document.getElementById('login-btn').style.display = 'block';
        document.getElementById('logout-btn').style.display = 'none';
    }
}

function logout() {
    localStorage.removeItem('medico-current-user');
    window.location.href = 'login.html';
}

function loadProducts() {
    const productGrid = document.getElementById('product-grid');
    productGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <div class="price">₹${product.price}</div>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productGrid.appendChild(productCard);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id == productId);
    const existingItem = cart.find(item => item.id == productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartDisplay();
    alert(`${product.name} added to cart!`);
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const total = document.getElementById('total');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    cartItems.innerHTML = '';
    let totalPrice = 0;
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div>
                <strong>${item.name}</strong><br>
                ₹${item.price} x ${item.quantity}
            </div>
            <div>
                <button onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
        totalPrice += parseFloat(item.price) * item.quantity;
    });
    
    total.textContent = totalPrice.toFixed(2);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id != productId);
    updateCartDisplay();
}

async function checkout() {
    const currentUser = JSON.parse(localStorage.getItem('medico-current-user'));
    
    if (!currentUser) {
        alert('Please login to place an order!');
        window.location.href = 'login.html';
        return;
    }
    
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0);
    
    const orderData = {
        user_id: currentUser.id,
        customer: currentUser.name,
        email: currentUser.email,
        phone: currentUser.phone,
        address: currentUser.address,
        items: cart,
        total: total
    };
    
    try {
        const response = await fetch(API_BASE + 'orders.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert(`Thank you ${currentUser.name}! Order placed successfully.\nTotal: ₹${total.toFixed(2)}\nYour medicines will be delivered to:\n${currentUser.address}\n\nDelivery within 2-3 business days.`);
            cart = [];
            updateCartDisplay();
        } else {
            alert('Failed to place order. Please try again.');
        }
    } catch (error) {
        console.error('Error placing order:', error);
        alert('Failed to place order. Please try again.');
    }
}

async function submitSuggestion() {
    const medicineName = document.getElementById('medicine-name').value;
    const medicineCategory = document.getElementById('medicine-category').value;
    const medicineDescription = document.getElementById('medicine-description').value;
    const suggesterName = document.getElementById('suggester-name').value;
    
    if (!medicineName || !medicineCategory || !suggesterName) {
        alert('Please fill in all required fields!');
        return;
    }
    
    const suggestionData = {
        medicineName: medicineName,
        category: medicineCategory,
        description: medicineDescription,
        suggesterName: suggesterName
    };
    
    try {
        const response = await fetch(API_BASE + 'suggestions.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(suggestionData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert(`Thank you ${suggesterName}! Your suggestion for ${medicineName} has been submitted.`);
            document.getElementById('medicine-name').value = '';
            document.getElementById('medicine-category').value = '';
            document.getElementById('medicine-description').value = '';
            document.getElementById('suggester-name').value = '';
        } else {
            alert('Failed to submit suggestion. Please try again.');
        }
    } catch (error) {
        console.error('Error submitting suggestion:', error);
        alert('Failed to submit suggestion. Please try again.');
    }
}

function searchProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    loadProducts();
}

function filterByCategory(category) {
    if (category === 'All') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => product.category === category);
    }
    
    loadProducts();
    toggleCategories();
}

function toggleCategories() {
    const dropdown = document.getElementById('category-dropdown');
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

// Chatbot functionality remains the same
const medicalResponses = {
    'fever': 'For fever, you can take Paracetamol 500mg. Drink plenty of fluids and rest. If fever persists above 102°F or lasts more than 3 days, consult a doctor.',
    'headache': 'For headaches, try Paracetamol or rest in a quiet, dark room. Stay hydrated. If headaches are severe or frequent, please consult a doctor.',
    'cold': 'For cold symptoms, rest and drink warm fluids. Vitamin C tablets may help boost immunity. If symptoms worsen or persist beyond a week, see a doctor.',
    'cough': 'For cough, stay hydrated and use a humidifier. Avoid smoking. If cough persists for more than 2 weeks or has blood, consult a doctor immediately.',
    'pain': 'For general pain, Paracetamol can help. Apply ice for acute injuries or heat for muscle pain. Persistent pain requires medical evaluation.',
    'blood pressure': 'Monitor your blood pressure regularly with a digital monitor. Maintain a low-salt diet and exercise. Always follow your doctor\'s medication schedule.',
    'vitamin': 'Vitamin supplements like Vitamin C can boost immunity. Take as directed on the package. A balanced diet is the best source of vitamins.',
    'first aid': 'Keep a first aid kit handy for emergencies. Clean wounds with antiseptic and cover with sterile bandages. Seek medical help for serious injuries.'
};

function toggleChatbot() {
    const container = document.getElementById('chatbot-container');
    const toggle = document.getElementById('chatbot-toggle');
    
    if (container.style.display === 'none' || container.style.display === '') {
        container.style.display = 'flex';
        toggle.style.display = 'none';
    } else {
        container.style.display = 'none';
        toggle.style.display = 'block';
    }
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    addMessage(message, 'user');
    input.value = '';
    
    setTimeout(() => {
        const response = getBotResponse(message);
        addMessage(response, 'bot');
    }, 1000);
}

function addMessage(message, sender) {
    const messagesContainer = document.getElementById('chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = sender === 'user' ? 'user-message' : 'bot-message';
    messageDiv.textContent = message;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    for (const [keyword, response] of Object.entries(medicalResponses)) {
        if (lowerMessage.includes(keyword)) {
            return response;
        }
    }
    
    return 'I understand your concern. For specific medical advice, please consult with a qualified healthcare professional. You can also browse our medicines or contact our support team for product information.';
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

document.addEventListener('click', function(event) {
    const categoryMenu = document.querySelector('.category-menu');
    const dropdown = document.getElementById('category-dropdown');
    
    if (!categoryMenu.contains(event.target)) {
        dropdown.style.display = 'none';
    }
});

document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});