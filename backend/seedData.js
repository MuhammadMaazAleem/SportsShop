require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');

const products = [
  {
    name: 'Nike Air Max 270',
    description: 'The Nike Air Max 270 delivers visible cushioning under every step. The sleek upper features a mix of materials for a fast look.',
    price: 15000,
    category: 'Shoes',
    brand: 'Nike',
    stock: 50,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    ],
    rating: 4.8,
    numReviews: 245,
  },
  {
    name: 'Adidas Predator Elite',
    description: 'Precision and power come together in the Adidas Predator Elite. Designed for footballs elite players.',
    price: 25000,
    category: 'Shoes',
    brand: 'Adidas',
    stock: 30,
    images: [
      'https://images.unsplash.com/photo-1612902456551-333ac5afa26e?w=500',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500',
    ],
    rating: 4.9,
    numReviews: 189,
  },
  {
    name: 'Wilson Evolution Basketball',
    description: 'The Wilson Evolution is the most popular indoor basketball. Unmatched feel and grip.',
    price: 8500,
    category: 'Equipment',
    brand: 'Wilson',
    stock: 100,
    images: [
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500',
      'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?w=500',
    ],
    rating: 4.7,
    numReviews: 432,
  },
  {
    name: 'Puma Training Jersey',
    description: 'Stay cool and comfortable with this moisture-wicking training jersey from Puma.',
    price: 3500,
    category: 'Apparel',
    brand: 'Puma',
    stock: 75,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500',
    ],
    rating: 4.5,
    numReviews: 156,
  },
  {
    name: 'Nike Pro Compression Shorts',
    description: 'Nike Pro compression shorts provide a locked-in feel and help keep you dry during intense workouts.',
    price: 4500,
    category: 'Apparel',
    brand: 'Nike',
    stock: 60,
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
    ],
    rating: 4.6,
    numReviews: 203,
  },
  {
    name: 'Adidas Tiro Training Pants',
    description: 'Classic soccer pants built for training. Features Adidas moisture-absorbing Climalite fabric.',
    price: 5500,
    category: 'Apparel',
    brand: 'Adidas',
    stock: 45,
    images: [
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500',
    ],
    rating: 4.7,
    numReviews: 178,
  },
  {
    name: 'Reebok Yoga Mat',
    description: 'Premium yoga mat with superior grip and cushioning. Perfect for all yoga styles.',
    price: 3000,
    category: 'Equipment',
    brand: 'Reebok',
    stock: 120,
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    ],
    rating: 4.4,
    numReviews: 289,
  },
  {
    name: 'Under Armour Gym Bag',
    description: 'Spacious gym bag with multiple compartments. Water-resistant material keeps gear dry.',
    price: 6500,
    category: 'Accessories',
    brand: 'Under Armour',
    stock: 85,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    ],
    rating: 4.6,
    numReviews: 167,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin user (password will be hashed by User model pre-save hook)
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@sportsshop.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log('👤 Admin user created');
    console.log('   Email: admin@sportsshop.com');
    console.log('   Password: admin123');

    // Create regular user (password will be hashed by User model pre-save hook)
    await User.create({
      name: 'Test User',
      email: 'user@test.com',
      password: 'user123',
      role: 'customer',
    });
    console.log('👤 Test user created');
    console.log('   Email: user@test.com');
    console.log('   Password: user123');

    // Create products
    await Product.insertMany(products);
    console.log(`📦 ${products.length} products created`);

    console.log('\n✨ Database seeded successfully!');
    console.log('\n🚀 You can now:');
    console.log('   1. Login as admin: admin@sportsshop.com / admin123');
    console.log('   2. Login as user: user@test.com / user123');
    console.log('   3. Visit /admin to access the admin panel');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
