const express = require('express');
const Product = require('../models/Product');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add sample products (for development)
router.post('/seed', async (req, res) => {
  try {
    const sampleProducts = [
      {
        name: 'Organic Apples',
        description: 'Fresh organic apples from local farms',
        price: 3.99,
        category: 'Fruits',
        image: 'https://via.placeholder.com/300x200?text=Apples',
        stock: 50
      },
      {
        name: 'Bananas',
        description: 'Sweet and ripe bananas',
        price: 1.99,
        category: 'Fruits',
        image: 'https://via.placeholder.com/300x200?text=Bananas',
        stock: 30
      },
      {
        name: 'Carrots',
        description: 'Fresh organic carrots',
        price: 2.49,
        category: 'Vegetables',
        image: 'https://via.placeholder.com/300x200?text=Carrots',
        stock: 25
      },
      {
        name: 'Milk',
        description: 'Fresh whole milk 1L',
        price: 2.99,
        category: 'Dairy',
        image: 'https://via.placeholder.com/300x200?text=Milk',
        stock: 20
      },
      {
        name: 'Bread',
        description: 'Whole wheat bread',
        price: 3.49,
        category: 'Bakery',
        image: 'https://via.placeholder.com/300x200?text=Bread',
        stock: 15
      },
      {
        name: 'Eggs',
        description: 'Free-range eggs 12 pieces',
        price: 4.99,
        category: 'Dairy',
        image: 'https://via.placeholder.com/300x200?text=Eggs',
        stock: 40
      }
    ];

    await Product.deleteMany({});
    const products = await Product.insertMany(sampleProducts);
    res.json({ message: 'Sample products added', products });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;