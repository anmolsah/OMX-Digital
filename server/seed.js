require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

const seedData = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    
    console.log('Cleared existing data');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: adminPassword,
      role: 'admin'
    });
    console.log('Admin user created:', admin.email);

    // Create customer user
    const customerPassword = await bcrypt.hash('customer123', 10);
    const customer = await User.create({
      name: 'Customer User',
      email: 'customer@example.com',
      password: customerPassword,
      role: 'customer'
    });
    console.log('Customer user created:', customer.email);

    // Create sample products
    const products = [
      {
        name: 'Wireless Bluetooth Headphones',
        description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
        price: 2999,
        stock: 50,
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300',
        isAvailable: true,
        createdBy: admin._id
      },
      {
        name: 'Smart Watch Pro',
        description: 'Feature-packed smartwatch with health monitoring, GPS, and water resistance.',
        price: 7999,
        stock: 30,
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300',
        isAvailable: true,
        createdBy: admin._id
      },
      {
        name: 'Cotton Casual T-Shirt',
        description: 'Comfortable 100% cotton t-shirt available in multiple colors.',
        price: 599,
        stock: 100,
        category: 'clothing',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300',
        isAvailable: true,
        createdBy: admin._id
      },
      {
        name: 'JavaScript: The Good Parts',
        description: 'The definitive guide to JavaScript by Douglas Crockford.',
        price: 450,
        stock: 25,
        category: 'books',
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300',
        isAvailable: true,
        createdBy: admin._id
      },
      {
        name: 'Yoga Mat Premium',
        description: 'Non-slip premium yoga mat with carrying strap. Perfect for home workouts.',
        price: 1299,
        stock: 40,
        category: 'sports',
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=300',
        isAvailable: true,
        createdBy: admin._id
      },
      {
        name: 'LED Desk Lamp',
        description: 'Adjustable LED desk lamp with multiple brightness levels and USB charging port.',
        price: 1499,
        stock: 35,
        category: 'home',
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300',
        isAvailable: true,
        createdBy: admin._id
      },
      {
        name: 'Running Shoes',
        description: 'Lightweight running shoes with excellent cushioning and breathable mesh.',
        price: 3499,
        stock: 20,
        category: 'sports',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300',
        isAvailable: true,
        createdBy: admin._id
      },
      {
        name: 'Portable Power Bank',
        description: '20000mAh power bank with fast charging support for all devices.',
        price: 1999,
        stock: 60,
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=300',
        isAvailable: true,
        createdBy: admin._id
      }
    ];

    await Product.insertMany(products);
    console.log(`${products.length} products created`);

    console.log('\n=== Seed Data Complete ===');
    console.log('\nTest Credentials:');
    console.log('Admin: admin@example.com / admin123');
    console.log('Customer: customer@example.com / customer123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
