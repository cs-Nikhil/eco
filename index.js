const express = require('express');
const http = require('http');
const os = require('os');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 4000;

// In-memory product storage (replace with a database in production)
let products = [
  { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics' },
  { id: 2, name: 'Smartphone', price: 699.99, category: 'Electronics' },
  { id: 3, name: 'Headphones', price: 149.99, category: 'Accessories' }
];

// Helper function to get the next available ID
const getNextId = () => {
  return Math.max(...products.map(p => p.id), 0) + 1;
};

// ====================
// Controller Functions
// ====================

// Get all products
const getAllProducts = (req, res) => {
  res.json(products);
};

// Get single product by ID
const getProductById = (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return res.status(404).json({ 
      success: false,
      message: `Product with ID ${productId} not found`
    });
  }
  
  res.json({
    success: true,
    data: product
  });
};

// Create a new product
const createProduct = (req, res) => {
  const { name, price, category } = req.body;
  
  // Input validation
  if (!name || !price || !category) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, price, and category',
      requiredFields: ['name', 'price', 'category']
    });
  }
  
  // Create new product
  const newProduct = {
    id: getNextId(),
    name: name.trim(),
    price: parseFloat(price),
    category: category.trim()
  };
  
  // Add to our in-memory array
  products.push(newProduct);
  
  // Return success response
  res.status(201).json({
    success: true,
    message: 'Product created successfully',
    data: newProduct
  });
};

// Update an existing product
const updateProduct = (req, res) => {
  const productId = parseInt(req.params.id);
  const { name, price, category } = req.body;
  
  // Find product index
  const productIndex = products.findIndex(p => p.id === productId);
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Product with ID ${productId} not found`
    });
  }
  
  // Update product
  const updatedProduct = {
    ...products[productIndex],
    ...(name && { name: name.trim() }),
    ...(price && { price: parseFloat(price) }),
    ...(category && { category: category.trim() })
  };
  
  // Update in array
  products[productIndex] = updatedProduct;
  
  res.json({
    success: true,
    message: 'Product updated successfully',
    data: updatedProduct
  });
};

// Delete a product
const deleteProduct = (req, res) => {
  const productId = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === productId);
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Product with ID ${productId} not found`
    });
  }
  
  // Remove product from array
  const [deletedProduct] = products.splice(productIndex, 1);
  
  res.json({
    success: true,
    message: 'Product deleted successfully',
    data: deletedProduct
  });
};

// Get system information
const getSystemInfo = (req, res) => {
  const systemInfo = {
    platform: os.platform(),
    arch: os.arch(),
    cpus: os.cpus().length,
    totalMemory: `${(os.totalmem() / (1024 ** 3)).toFixed(2)} GB`,
    freeMemory: `${(os.freemem() / (1024 ** 3)).toFixed(2)} GB`,
    uptime: `${(os.uptime() / 60).toFixed(2)} minutes`,
    nodeVersion: process.version,
    environment: process.env.NODE_ENV || 'development'
  };
  
  res.json({
    success: true,
    data: systemInfo
  });
};

// ============
// Middleware
// ============
app.use(cors());
app.use(express.json());

// Request logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// =======
// Routes
// =======

// Serve static files from 'public' directory
app.use(express.static('public'));

// Root route - serve the static HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API Routes
app.get('/api/products', getAllProducts);
app.get('/api/products/:id', getProductById);
app.post('/api/products', createProduct);
app.put('/api/products/:id', updateProduct);
app.delete('/api/products/:id', deleteProduct);
app.get('/api/system-info', getSystemInfo);

// Start server
const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('System Information:');
  console.log(`- Platform: ${os.platform()}`);
  console.log(`- CPU Cores: ${os.cpus().length}`);
  console.log(`- Total Memory: ${(os.totalmem() / (1024 ** 3)).toFixed(2)} GB`);
});

module.exports = { app, server }; // For testing purposes
