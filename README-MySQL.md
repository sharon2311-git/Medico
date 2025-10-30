# MEDICO - MySQL Database Integration

## Setup Instructions

### 1. Database Setup
1. Install XAMPP or WAMP server
2. Start Apache and MySQL services
3. Open phpMyAdmin (http://localhost/phpmyadmin)
4. Import `database.sql` to create the database and tables

### 2. File Structure
```
sharon/
├── api/
│   ├── auth.php          # Authentication endpoints
│   ├── products.php      # Products API
│   ├── orders.php        # Orders management
│   └── suggestions.php   # Suggestions API
├── config.php            # Database configuration
├── database.sql          # Database schema
├── script-db.js          # Database-enabled customer script
├── login-script-db.js    # Database-enabled login script
├── admin-script-db.js    # Database-enabled admin script
└── [other existing files]
```

### 3. Configuration
Edit `config.php` with your database credentials:
```php
$host = 'localhost';
$dbname = 'medico_db';
$username = 'root';
$password = 'your_password';
```

### 4. Switch to Database Version
Replace script references in HTML files:

**In index.html:**
```html
<script src="script-db.js"></script>
```

**In login.html:**
```html
<script src="login-script-db.js"></script>
```

**In admin.html:**
```html
<script src="admin-script-db.js"></script>
```

### 5. Features
- **User Authentication:** Secure password hashing with PHP
- **Product Management:** Products stored in MySQL database
- **Order Processing:** Complete order lifecycle with database persistence
- **Suggestions System:** Customer suggestions stored and managed
- **Admin Dashboard:** Real-time data from database

### 6. API Endpoints

#### Authentication
- `POST api/auth.php` - Login/Register users

#### Products
- `GET api/products.php` - Fetch all products

#### Orders
- `GET api/orders.php` - Fetch all orders
- `POST api/orders.php` - Create new order
- `PUT api/orders.php` - Update order status

#### Suggestions
- `GET api/suggestions.php` - Fetch all suggestions
- `POST api/suggestions.php` - Create new suggestion
- `PUT api/suggestions.php` - Update suggestion status

### 7. Database Tables
- **users:** User accounts and profiles
- **products:** Medicine catalog
- **orders:** Customer orders
- **order_items:** Order line items
- **suggestions:** Customer medicine suggestions

### 8. Security Features
- Password hashing with PHP password_hash()
- SQL injection prevention with prepared statements
- CORS headers for API access
- Input validation and sanitization

### 9. Running the Application
1. Start XAMPP/WAMP
2. Place files in htdocs/www directory
3. Access via http://localhost/sharon/
4. Database operations will work automatically

This MySQL integration provides a robust backend for the MEDICO platform with proper data persistence and security.