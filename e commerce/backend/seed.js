const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const products = [
  // Electronics
  {
    name: "iPhone 15 Pro Max",
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800",
    description: "The ultimate iPhone experience with the A17 Pro chip and titanium design.",
    category: "Electronics",
    price: 1199,
    stock: 15,
    rating: 4.8,
    numReviews: 124
  },
  {
    name: "MacBook Air M3",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800",
    description: "Supercharged by M3 chip, incredibly thin and fast.",
    category: "Electronics",
    price: 1099,
    stock: 10,
    rating: 4.9,
    numReviews: 89
  },
  {
    name: "Sony WH-1000XM5",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800",
    description: "Industry-leading noise canceling headphones.",
    category: "Electronics",
    price: 349,
    stock: 25,
    rating: 4.7,
    numReviews: 256
  },
  {
    name: "Apple Watch Series 9",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=800",
    description: "The world's most popular watch, now even more powerful.",
    category: "Electronics",
    price: 399,
    stock: 30,
    rating: 4.6,
    numReviews: 145
  },
  // Men
  {
    name: "Nike Air Jordan 1",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800",
    description: "Classic design with modern comfort and style.",
    category: "Men",
    price: 180,
    stock: 12,
    rating: 4.9,
    numReviews: 532
  },
  {
    name: "Levi's 501 Original",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800",
    description: "The original blue jean since 1873.",
    category: "Men",
    price: 69,
    stock: 50,
    rating: 4.5,
    numReviews: 1200
  },
  {
    name: "Classic Leather Jacket",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800",
    description: "Timeless black leather jacket for a bold look.",
    category: "Men",
    price: 249,
    stock: 8,
    rating: 4.7,
    numReviews: 86
  },
  {
    name: "Ralph Lauren Polo Shirt",
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800",
    description: "Iconic mesh polo shirt in premium cotton.",
    category: "Men",
    price: 95,
    stock: 40,
    rating: 4.4,
    numReviews: 320
  },
  // Women
  {
    name: "Chanel No. 5 Perfume",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800",
    description: "The most famous fragrance in the world.",
    category: "Women",
    price: 165,
    stock: 20,
    rating: 4.9,
    numReviews: 450
  },
  {
    name: "Silk Evening Gown",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800",
    description: "Elegant emerald silk gown for special occasions.",
    category: "Women",
    price: 299,
    stock: 5,
    rating: 4.8,
    numReviews: 42
  },
  {
    name: "Gucci Marmont Bag",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800",
    description: "Small matelassé shoulder bag with GG logo.",
    category: "Women",
    price: 1590,
    stock: 3,
    rating: 4.9,
    numReviews: 128
  },
  {
    name: "Pandora Charm Bracelet",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
    description: "Beautiful silver bracelet with custom charms.",
    category: "Women",
    price: 120,
    stock: 25,
    rating: 4.6,
    numReviews: 890
  },
  // Shoes
  {
    name: "Adidas Ultraboost Light",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800",
    description: "High-performance running shoes with boost technology.",
    category: "Shoes",
    price: 190,
    stock: 18,
    rating: 4.8,
    numReviews: 645
  },
  {
    name: "Dr. Martens 1460",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800",
    description: "The original 8-eye boot in smooth leather.",
    category: "Shoes",
    price: 170,
    stock: 15,
    rating: 4.7,
    numReviews: 1200
  },
  {
    name: "Nike Air Force 1",
    image: "https://images.unsplash.com/photo-1597044768588-bc4697df27c4?auto=format&fit=crop&q=80&w=800",
    description: "Iconic low-top sneakers in white leather.",
    category: "Shoes",
    price: 110,
    stock: 30,
    rating: 4.8,
    numReviews: 2300
  },
  {
    name: "Yeezy Boost 350",
    image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&q=80&w=800",
    description: "Fashion-forward sneakers with premium cushioning.",
    category: "Shoes",
    price: 230,
    stock: 10,
    rating: 4.9,
    numReviews: 420
  }
];

const seedData = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Data Seeded Successfully');
    process.exit();
  } catch (error) {
    console.error('Error Seeding Data:', error);
    process.exit(1);
  }
};

seedData();
