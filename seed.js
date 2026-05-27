const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

const seed = async () => {
  await connectDB();
  await User.deleteMany();
  await Product.deleteMany();

  const adminPassword = await bcrypt.hash('Admin123!', 10);
  await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: adminPassword,
    role: 'admin',
  });

  const products = [
    {
      title: 'Classic Sneakers',
      description: 'Comfortable daily sneakers for all-day wear.',
      price: 59.99,
      image: '/images/sneakers.jpg',
      stock: 24,
      category: 'Footwear',
    },
    {
      title: 'Wireless Headphones',
      description: 'Noise-isolating headphones with long battery life.',
      price: 129.99,
      image: '/images/headphones.jpg',
      stock: 12,
      category: 'Electronics',
    },
    {
      title: 'Smart Watch',
      description: 'Track fitness, messages, and sleep with one device.',
      price: 199.99,
      image: '/images/watch.jpg',
      stock: 18,
      category: 'Wearables',
    },
  ];

  await Product.insertMany(products);
  console.log('Seed data created');
  process.exit();
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
