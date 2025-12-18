require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');

const categories = [
  { name: 'Running', slug: 'running', description: 'Running shoes and gear', image: '', icon: '' },
  { name: 'Football', slug: 'football', description: 'Football boots and equipment', image: '', icon: '' },
  { name: 'Basketball', slug: 'basketball', description: 'Basketball shoes and gear', image: '', icon: '' },
  { name: 'Gym Equipment', slug: 'gym-equipment', description: 'Gym and fitness equipment', image: '', icon: '' },
  { name: 'Cycling', slug: 'cycling', description: 'Cycling gear and accessories', image: '', icon: '' },
];

const products = [
  {
    name: 'Nike Air Zoom Pegasus',
    description: 'Responsive running shoes for everyday training.',
    price: 120,
    category: null, // to be set after category insert
    brand: 'Nike',
    images: ['https://static.nike.com/a/images/t_PDP_864_v1/f_auto,q_auto:eco/pegasus.jpg'],
    sizes: ['8', '9', '10', '11'],
    colors: ['Black', 'White'],
    stock: 50,
    isFeatured: true,
    tags: ['running', 'shoes'],
  },
  {
    name: 'Adidas Predator Edge',
    description: 'Control the game with these football boots.',
    price: 150,
    category: null,
    brand: 'Adidas',
    images: ['https://assets.adidas.com/images/predator.jpg'],
    sizes: ['8', '9', '10', '11'],
    colors: ['Red', 'Blue'],
    stock: 30,
    isFeatured: true,
    tags: ['football', 'boots'],
  },
  {
    name: 'Nike Elite Basketball',
    description: 'Premium basketball for indoor and outdoor play.',
    price: 60,
    category: null,
    brand: 'Nike',
    images: ['https://static.nike.com/a/images/basketball.jpg'],
    sizes: ['Standard'],
    colors: ['Orange'],
    stock: 40,
    isFeatured: false,
    tags: ['basketball', 'gear'],
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Category.deleteMany();
  await Product.deleteMany();
  const insertedCategories = await Category.insertMany(categories);
  products[0].category = insertedCategories[0]._id;
  products[1].category = insertedCategories[1]._id;
  products[2].category = insertedCategories[2]._id;
  await Product.insertMany(products);
  console.log('Database seeded!');
  process.exit();
}

seed();
