const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware Setup
app.use(cors()); // Allows React frontend to talk to this Node backend
app.use(express.json()); // Allows parsing of JSON data in checkout

// Database Connection Settings (Update password if yours is different)
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'password', // <--- PUT YOUR MYSQL PASSWORD HERE
  database: process.env.DB_NAME || 'namma_bengaluru_sports'
};

let pool;

async function initializeDatabase() {
  try {
    pool = mysql.createPool(dbConfig);
    const conn = await pool.getConnection();
    console.log('✅ Successfully connected to the MySQL Database.');

    // 1. Create Categories Table
    await conn.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        parent_id INT NULL
      )
    `);

    // 2. Create Products Table
    await conn.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category_id INT NOT NULL,
        sub_category VARCHAR(100) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        rating DECIMAL(3, 2) DEFAULT 4.5,
        reviews INT DEFAULT 0,
        image_url TEXT NOT NULL,
        tag VARCHAR(50) DEFAULT NULL,
        description TEXT,
        specs JSON DEFAULT NULL,
        variants JSON DEFAULT NULL
      )
    `);

    // 3. Create Orders Table
    await conn.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        invoice_id VARCHAR(50) UNIQUE NOT NULL,
        customer_name VARCHAR(150) NOT NULL,
        customer_phone VARCHAR(20) NOT NULL,
        customer_email VARCHAR(150) NOT NULL,
        shipping_method VARCHAR(50) NOT NULL,
        address TEXT,
        pincode VARCHAR(10) NOT NULL,
        subtotal DECIMAL(10, 2) NOT NULL,
        cgst DECIMAL(10, 2) NOT NULL,
        sgst DECIMAL(10, 2) NOT NULL,
        grand_total DECIMAL(10, 2) NOT NULL,
        payment_method VARCHAR(50) NOT NULL,
        payment_status VARCHAR(50) DEFAULT 'Pending'
      )
    `);

    // Auto-Seed Data if empty
    const [rows] = await conn.query('SELECT COUNT(*) as count FROM products');
    if (rows[0].count === 0) {
      console.log('📦 Database is empty. Seeding Namma Bengaluru Sports inventory...');
      
      await conn.query("INSERT INTO categories (id, name) VALUES (1, 'Badminton'), (2, 'Cricket'), (3, 'Football'), (4, 'Volleyball')");

      const seedProducts = [
        ['Yonex Nanoflare 1000 Play Badminton Racket', 1, 'Rackets', 3675.00, 4.8, 351, 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&q=80', 'Bestseller', 'Engineered for rapid swing speeds.', JSON.stringify({ Weight: '4U', Balance: 'Head Light' }), JSON.stringify(['G5', 'G6'])],
        ['Yonex Astrox 88 Play Graphite Racquet', 1, 'Rackets', 3368.00, 4.9, 98, 'https://racquetshop.com.au/cdn/shop/files/3ax88-pl_076_1_02_YONEX_RACQUETSHOP_1200x1200.jpg?v=1737623586', 'Pro Choice', 'Unleash devastating smash power.', JSON.stringify({ Weight: '4U', Balance: 'Head Heavy' }), JSON.stringify(['G5'])],
        ['DSC Spliit English Willow Attacking Bat', 2, 'English Willow', 10677.00, 5.0, 16, 'https://www.cricketflow.co.uk/cdn/shop/files/DSC-BLU-3000-UK-RANGE-ENGLISH-Willow-Cricket-Bat-1.jpg?v=1773501218', 'Grade 1 English', 'Handcrafted Grade 1 English Willow.', JSON.stringify({ Willow: 'English', Weight: '1180g' }), JSON.stringify(['Short Handle', 'Harrow'])],
        ['YONEX Mavis 350 Nylon Shuttlecock (6 Pack)', 1, 'Shuttle', 575.00, 4.5, 1420, 'https://www.sportsuncle.com/image/cache/catalog/images/yonex/mavis350-blue-2-1200x1200.webp', 'Club Standard', 'Precision nylon construction.', JSON.stringify({ Type: 'Nylon', Speed: 'Medium' }), JSON.stringify(['Yellow', 'White'])],
        ['SG Scorer Classic Kashmir Willow Cricket Bat', 2, 'Kashmir Willow', 1999.00, 4.2, 42, 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80', 'Value Pick', 'Traditionally pressed Kashmir Willow bat.', JSON.stringify({ Willow: 'Kashmir Willow', Handle: '3-Way Insertion', Weight: '1170-1210g' }), JSON.stringify(['Short Handle (SH)', 'Size 6'])]
      ];

      for (const prod of seedProducts) {
        await conn.query(`
          INSERT INTO products (name, category_id, sub_category, price, rating, reviews, image_url, tag, description, specs, variants)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, prod);
      }
      console.log('✅ Inventory Seeding Complete!');
    }
    conn.release();
  } catch (error) {
    console.error('❌ Database connection failed. Please check MySQL credentials in server.js:', error.message);
  }
}

// -----------------------------
// REST API ENDPOINTS
// -----------------------------

// GET: Fetch all products to display on the frontend
app.get('/api/products', async (req, res) => {
  try {
    if (!pool) return res.status(500).json({ error: "DB Offline" });
    const [rows] = await pool.query(`
      SELECT p.*, c.name as category_name 
      FROM products p JOIN categories c ON p.category_id = c.id
    `);
    
    // Parse JSON strings back into objects for React
    const formattedProducts = rows.map(item => ({
      ...item,
      category: item.category_name, // Mapping to match React expectation
      specs: typeof item.specs === 'string' ? JSON.parse(item.specs) : item.specs,
      variants: typeof item.variants === 'string' ? JSON.parse(item.variants) : item.variants
    }));
    
    res.json(formattedProducts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST: Save a new order to the database
app.post('/api/orders', async (req, res) => {
  try {
    const { customerName, customerPhone, customerEmail, shippingMethod, address, pincode, subtotal, cgst, sgst, grandTotal, paymentMethod } = req.body;
    const invoiceId = 'NBSS-' + Math.floor(100000 + Math.random() * 900000);
    
    await pool.query(`
      INSERT INTO orders (invoice_id, customer_name, customer_phone, customer_email, shipping_method, address, pincode, subtotal, cgst, sgst, grand_total, payment_method)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [invoiceId, customerName, customerPhone, customerEmail, shippingMethod, address, pincode, subtotal, cgst, sgst, grandTotal, paymentMethod]);
    
    res.status(201).json({ success: true, invoiceId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start Server
initializeDatabase().then(() => {
  app.listen(PORT, () => console.log(`🚀 API Server running on http://localhost:${PORT}`));
});