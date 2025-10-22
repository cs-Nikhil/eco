# E-commerce API

A simple Node.js + Express API for managing products in an e-commerce application.

## Features

- Get all products
- Get single product by ID
- Add new products
- System information endpoint
- CORS enabled
- Request logging

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Server

```bash
node index.js
```

The server will start on http://localhost:4000

## API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get a single product by ID
- `POST /api/products` - Add a new product
- `GET /api/system-info` - Get system information

## Example Requests

### Get all products
```bash
curl http://localhost:4000/api/products
```

### Add a new product
```bash
curl -X POST -H "Content-Type: application/json" -d '{"name":"New Product","price":99.99,"category":"Test"}' http://localhost:4000/api/products
```
