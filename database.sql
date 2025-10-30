-- MEDICO Database Schema
CREATE DATABASE medico_db;
USE medico_db;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) NOT NULL,
    password VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(50) NOT NULL,
    image VARCHAR(255) NOT NULL,
    stock_quantity INT DEFAULT 100,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    customer_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    address TEXT NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    status ENUM('Pending', 'Processing', 'Delivered') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Order items table
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    product_name VARCHAR(100) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Suggestions table
CREATE TABLE suggestions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    medicine_name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT,
    suggester_name VARCHAR(100) NOT NULL,
    status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample products
INSERT INTO products (name, price, category, image) VALUES
('Paracetamol 500mg', 25.00, 'Pain Relief', 'https://5.imimg.com/data5/SELLER/Default/2021/4/IU/YX/GH/3775055/paracetamol-500mg-tablet-500x500.jpg'),
('Vitamin C Tablets', 120.00, 'Vitamins', 'https://5.imimg.com/data5/SELLER/Default/2022/8/KL/WY/QH/39444095/vitamin-c-tablets-500x500.jpg'),
('Blood Pressure Monitor', 2500.00, 'Medical Devices', 'https://5.imimg.com/data5/SELLER/Default/2021/9/YF/KH/WZ/3775055/digital-blood-pressure-monitor-500x500.jpg'),
('First Aid Kit', 450.00, 'Emergency', 'https://5.imimg.com/data5/SELLER/Default/2021/6/QR/YT/HG/3775055/first-aid-kit-500x500.jpg'),
('Digital Thermometer', 350.00, 'Medical Devices', 'https://5.imimg.com/data5/SELLER/Default/2021/7/MN/PQ/RS/3775055/digital-thermometer-500x500.jpg'),
('Antiseptic Cream', 85.00, 'Topical', 'https://5.imimg.com/data5/SELLER/Default/2021/5/AB/CD/EF/3775055/antiseptic-cream-500x500.jpg'),
('Amoxicillin 250mg', 180.00, 'Antibiotics', 'https://via.placeholder.com/200x150/0d7377/white?text=Amoxicillin'),
('Vitamin D3 Tablets', 200.00, 'Vitamins', 'https://via.placeholder.com/200x150/0d7377/white?text=Vitamin+D3'),
('Ibuprofen 400mg', 45.00, 'Pain Relief', 'https://via.placeholder.com/200x150/0d7377/white?text=Ibuprofen'),
('Glucometer', 1200.00, 'Diabetes', 'https://via.placeholder.com/200x150/0d7377/white?text=Glucometer'),
('Aspirin 75mg', 35.00, 'Heart Care', 'https://via.placeholder.com/200x150/0d7377/white?text=Aspirin'),
('Cough Syrup', 95.00, 'Pain Relief', 'https://via.placeholder.com/200x150/0d7377/white?text=Cough+Syrup'),
('Insulin Pen', 850.00, 'Diabetes', 'https://via.placeholder.com/200x150/0d7377/white?text=Insulin+Pen'),
('Multivitamin Tablets', 250.00, 'Vitamins', 'https://via.placeholder.com/200x150/0d7377/white?text=Multivitamin'),
('Bandages Pack', 75.00, 'Emergency', 'https://via.placeholder.com/200x150/0d7377/white?text=Bandages'),
('Antacid Tablets', 55.00, 'Pain Relief', 'https://via.placeholder.com/200x150/0d7377/white?text=Antacid'),
('Omega-3 Capsules', 320.00, 'Heart Care', 'https://via.placeholder.com/200x150/0d7377/white?text=Omega-3'),
('Antibiotic Ointment', 125.00, 'Topical', 'https://via.placeholder.com/200x150/0d7377/white?text=Antibiotic+Ointment');