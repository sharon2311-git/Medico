# MEDICO - Online Medical Store

A modern, responsive online medical store platform with admin management system, built with HTML, CSS, JavaScript, and integrated with Google Gemini AI.

## 🚀 Live Demo

- **Customer Interface**: [https://yourusername.github.io/medico](https://yourusername.github.io/medico)
- **Admin Dashboard**: [https://yourusername.github.io/medico/admin.html](https://yourusername.github.io/medico/admin.html)

## ✨ Features

### Customer Interface
- 🛒 **E-commerce Functionality**: Browse and purchase medical products
- 🔍 **Smart Search & Filter**: Find medicines by name or category
- 🤖 **AI Medical Chatbot**: Get medical guidance powered by Google Gemini AI
- 👤 **User Authentication**: Secure login and registration system
- 📱 **Responsive Design**: Works on all devices
- 💡 **Medicine Suggestions**: Suggest new medicines to be added

### Admin Dashboard
- 📊 **Real-time Statistics**: Track orders, revenue, and performance
- 📦 **Order Management**: Process orders from pending to delivered
- 👥 **Customer Management**: View customer details and delivery information
- 💬 **Suggestion Reviews**: Approve or reject customer medicine suggestions
- 📈 **Business Intelligence**: Monitor sales and order patterns

## 🎨 Design System

- **Material Design 3**: Google's latest design guidelines
- **Typography**: Roboto font family with proper type scale
- **Color Palette**: Medical purple theme with accessibility compliance
- **Components**: Modern cards, buttons, and form elements
- **Animations**: Smooth transitions and hover effects

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript ES6
- **Design**: Material Design 3 (Material You)
- **AI Integration**: Google Gemini AI API
- **Storage**: LocalStorage for data persistence
- **Icons**: Material Icons
- **Fonts**: Google Fonts (Roboto family)

## 📦 Product Catalog

18+ medical products across 9 categories:
- Pain Relief (Paracetamol, Ibuprofen, Cough Syrup, Antacid)
- Vitamins (Vitamin C, Vitamin D3, Multivitamin)
- Medical Devices (BP Monitor, Thermometer, Glucometer)
- Emergency (First Aid Kit, Bandages)
- Antibiotics, Topical, Diabetes, Heart Care

## 🚀 Getting Started

### Prerequisites
- Modern web browser
- Internet connection (for fonts and AI features)
- Google Gemini API key (optional, for AI chatbot)

### Installation
1. Clone the repository
```bash
git clone https://github.com/yourusername/medico.git
cd medico
```

2. Open `index.html` in your browser or serve with a local server

3. For AI chatbot functionality:
   - Get a free API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Replace `YOUR_GEMINI_API_KEY` in `script.js` with your actual key

## 📁 Project Structure

```
medico/
├── index.html              # Customer interface
├── login.html              # Authentication page
├── admin.html              # Admin dashboard
├── style.css               # Main styles (Material Design)
├── login-style.css         # Login page styles
├── admin-style.css         # Admin styles
├── script.js               # Customer functionality
├── login-script.js         # Authentication logic
├── admin-script.js         # Admin features
├── presentation.html       # Project documentation
├── database.sql            # MySQL schema (optional)
├── api/                    # Backend API files (optional)
└── README.md               # This file
```

## 🔧 Configuration

### Gemini AI Setup (Optional)
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a free account and generate an API key
3. Replace the API key in `script.js`:
```javascript
const GEMINI_API_KEY = 'your-actual-api-key-here';
```

## 🎯 Usage

### Customer Flow
1. **Browse Products**: View medical products with search and filter
2. **Register/Login**: Create account with delivery address
3. **Add to Cart**: Select medicines and quantities
4. **Checkout**: Complete order with auto-filled details
5. **AI Consultation**: Ask medical questions to the chatbot
6. **Suggest Medicines**: Request new products to be added

### Admin Flow
1. **Dashboard**: View real-time statistics and metrics
2. **Order Management**: Process customer orders
3. **Customer Data**: Access complete customer information
4. **Suggestions**: Review and approve medicine requests

## 🔒 Security Features

- Client-side form validation
- Secure data handling with localStorage
- Input sanitization
- Session management
- Privacy-focused design

## 📱 Responsive Design

- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interactions
- Accessible design (WCAG AA)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Google Material Design team for design guidelines
- Google AI team for Gemini API
- Medical professionals for guidance on healthcare UX
- Open source community for inspiration

## 📞 Support

For support, email support@medico.com or create an issue in this repository.

---

**Made with ❤️ for better healthcare accessibility**