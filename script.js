const products = [
    { id: 1, name: "Paracetamol 500mg", price: 25, category: "Pain Relief", image: "https://5.imimg.com/data5/SELLER/Default/2021/4/IU/YX/GH/3775055/paracetamol-500mg-tablet-500x500.jpg" },
    { id: 2, name: "Vitamin C Tablets", price: 120, category: "Vitamins", image: "https://5.imimg.com/data5/SELLER/Default/2022/8/KL/WY/QH/39444095/vitamin-c-tablets-500x500.jpg" },
    { id: 3, name: "Blood Pressure Monitor", price: 2500, category: "Medical Devices", image: "https://5.imimg.com/data5/SELLER/Default/2021/9/YF/KH/WZ/3775055/digital-blood-pressure-monitor-500x500.jpg" },
    { id: 4, name: "First Aid Kit", price: 450, category: "Emergency", image: "https://5.imimg.com/data5/SELLER/Default/2021/6/QR/YT/HG/3775055/first-aid-kit-500x500.jpg" },
    { id: 5, name: "Digital Thermometer", price: 350, category: "Medical Devices", image: "https://5.imimg.com/data5/SELLER/Default/2021/7/MN/PQ/RS/3775055/digital-thermometer-500x500.jpg" },
    { id: 6, name: "Antiseptic Cream", price: 85, category: "Topical", image: "https://5.imimg.com/data5/SELLER/Default/2021/5/AB/CD/EF/3775055/antiseptic-cream-500x500.jpg" },
    { id: 7, name: "Amoxicillin 250mg", price: 180, category: "Antibiotics", image: "https://via.placeholder.com/200x150/0d7377/white?text=Amoxicillin" },
    { id: 8, name: "Vitamin D3 Tablets", price: 200, category: "Vitamins", image: "https://via.placeholder.com/200x150/0d7377/white?text=Vitamin+D3" },
    { id: 9, name: "Ibuprofen 400mg", price: 45, category: "Pain Relief", image: "https://via.placeholder.com/200x150/0d7377/white?text=Ibuprofen" },
    { id: 10, name: "Glucometer", price: 1200, category: "Diabetes", image: "https://via.placeholder.com/200x150/0d7377/white?text=Glucometer" },
    { id: 11, name: "Aspirin 75mg", price: 35, category: "Heart Care", image: "https://via.placeholder.com/200x150/0d7377/white?text=Aspirin" },
    { id: 12, name: "Cough Syrup", price: 95, category: "Pain Relief", image: "https://via.placeholder.com/200x150/0d7377/white?text=Cough+Syrup" },
    { id: 13, name: "Insulin Pen", price: 850, category: "Diabetes", image: "https://via.placeholder.com/200x150/0d7377/white?text=Insulin+Pen" },
    { id: 14, name: "Multivitamin Tablets", price: 250, category: "Vitamins", image: "https://via.placeholder.com/200x150/0d7377/white?text=Multivitamin" },
    { id: 15, name: "Bandages Pack", price: 75, category: "Emergency", image: "https://via.placeholder.com/200x150/0d7377/white?text=Bandages" },
    { id: 16, name: "Antacid Tablets", price: 55, category: "Pain Relief", image: "https://via.placeholder.com/200x150/0d7377/white?text=Antacid" },
    { id: 17, name: "Omega-3 Capsules", price: 320, category: "Heart Care", image: "https://via.placeholder.com/200x150/0d7377/white?text=Omega-3" },
    { id: 18, name: "Antibiotic Ointment", price: 125, category: "Topical", image: "https://via.placeholder.com/200x150/0d7377/white?text=Antibiotic+Ointment" }
];

let filteredProducts = [...products];

let cart = [];

document.addEventListener('DOMContentLoaded', function() {
    checkUserLogin();
    loadProducts();
    updateCartDisplay();
});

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
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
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
        totalPrice += item.price * item.quantity;
    });
    
    total.textContent = totalPrice.toFixed(2);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
}

function checkout() {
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
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const order = {
        id: Date.now(),
        customer: currentUser.name,
        email: currentUser.email,
        phone: currentUser.phone,
        address: currentUser.address,
        items: cart.map(item => ({name: item.name, quantity: item.quantity, price: item.price})),
        total: total,
        status: 'Pending',
        date: new Date().toISOString()
    };
    
    let orders = JSON.parse(localStorage.getItem('medshop-orders')) || [];
    orders.push(order);
    localStorage.setItem('medshop-orders', JSON.stringify(orders));
    
    alert(`Thank you ${currentUser.name}! Order placed successfully.\nTotal: ₹${total.toFixed(2)}\nYour medicines will be delivered to:\n${currentUser.address}\n\nDelivery within 2-3 business days.`);
    
    cart = [];
    updateCartDisplay();
}

function submitSuggestion() {
    const medicineName = document.getElementById('medicine-name').value;
    const medicineCategory = document.getElementById('medicine-category').value;
    const medicineDescription = document.getElementById('medicine-description').value;
    const suggesterName = document.getElementById('suggester-name').value;
    
    if (!medicineName || !medicineCategory || !suggesterName) {
        alert('Please fill in all required fields!');
        return;
    }
    
    const suggestion = {
        id: Date.now(),
        medicineName: medicineName,
        category: medicineCategory,
        description: medicineDescription,
        suggesterName: suggesterName,
        date: new Date().toISOString(),
        status: 'Pending'
    };
    
    let suggestions = JSON.parse(localStorage.getItem('medico-suggestions')) || [];
    suggestions.push(suggestion);
    localStorage.setItem('medico-suggestions', JSON.stringify(suggestions));
    
    alert(`Thank you ${suggesterName}! Your suggestion for ${medicineName} has been submitted.`);
    
    document.getElementById('medicine-name').value = '';
    document.getElementById('medicine-category').value = '';
    document.getElementById('medicine-description').value = '';
    document.getElementById('suggester-name').value = '';
}

// Gemini AI Configuration
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY'; // Replace with your actual API key
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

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

async function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    addMessage(message, 'user');
    input.value = '';
    
    // Show typing indicator
    addTypingIndicator();
    
    try {
        const response = await getGeminiResponse(message);
        removeTypingIndicator();
        addMessage(response, 'bot');
    } catch (error) {
        console.log('Gemini API unavailable, using fallback responses');
        removeTypingIndicator();
        const fallbackResponse = getBotResponse(message);
        addMessage(fallbackResponse, 'bot');
    }
}

function addMessage(message, sender) {
    const messagesContainer = document.getElementById('chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = sender === 'user' ? 'user-message' : 'bot-message';
    messageDiv.textContent = message;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

async function getGeminiResponse(message) {
    if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY') {
        throw new Error('API key not configured');
    }
    
    const medicalPrompt = `You are Dr. MEDICO Assistant, a helpful medical chatbot for an online pharmacy. 
    Provide brief, helpful medical guidance for: "${message}"
    
    Guidelines:
    - Keep responses under 100 words
    - Always recommend consulting a doctor for serious symptoms
    - Suggest relevant medicines from our catalog when appropriate
    - Be professional and caring
    - Include safety disclaimers when needed
    
    Available medicines: Paracetamol, Vitamin C, Ibuprofen, Aspirin, Cough Syrup, Antacid, Blood Pressure Monitor, Thermometer, First Aid Kit, Antiseptic Cream`;
    
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: medicalPrompt
                }]
            }]
        })
    });
    
    if (!response.ok) {
        throw new Error('API request failed');
    }
    
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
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

function addTypingIndicator() {
    const messagesContainer = document.getElementById('chatbot-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'bot-message typing-indicator';
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = 'Dr. MEDICO is typing<span class="dots">...</span>';
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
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

// Close dropdown when clicking outside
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