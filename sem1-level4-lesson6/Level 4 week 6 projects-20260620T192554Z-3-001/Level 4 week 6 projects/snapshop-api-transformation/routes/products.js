const express = require('express');
const router = express.Router();
let { products } = require('../data/mockDb');

/* =============================================================================
  STEP 01 & 03: Legacy action-based routes VS Transformed Resource-based routes
  -----------------------------------------------------------------------------
  LEGACY (Non-REST):
  - GET /api/products/getAllProducts       -> Verb in URL, bad method use
  - POST /api/products/createNewProduct     -> Explicit action verb in URL
  - POST /api/products/updatePrice?id=1     -> Action verb + Query string mutation
  - GET /api/products/deleteProduct?id=1    -> Highly destructive action over GET
  
  TRANSFORMED (RESTful):
  - GET    /api/products                    -> Read all products
  - POST   /api/products                    -> Create a product
  - PATCH  /api/products/:id                -> Update resource piece-by-piece
  - DELETE /api/products/:id                -> Delete explicit target resource
  =============================================================================
*/

// STEP 05: Standardize RESTful Route Design (Fetch all products)
router.get('/', (req, res) => {
    // STEP 06: Add Professional Status Codes (200 OK)
    res.status(200).json({
        success: true,
        count: products.length,
        data: products
    });
});

// STEP 04: Implement Dynamic Resource IDs (Fetch a single product)
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        // STEP 06: Standardized Failure Error Code (404 Not Found)
        return res.status(404).json({
            success: false,
            error: `Product with ID ${id} could not be found.`
        });
    }

    res.status(200).json({ success: true, data: product });
});

// STEP 02: Choose the Correct HTTP Method (POST for creation)
router.post('/', (req, res) => {
    const { name, price, stock } = req.body;

    if (!name || !price) {
        return res.status(400).json({
            success: false,
            error: "Please provide a valid product name and price fields."
        });
    }

    const newProduct = {
        id: products.length > 0 ? products[products.length - 1].id + 1 : 1,
        name,
        price: parseFloat(price),
        stock: stock ? parseInt(stock) : 0
    };

    products.push(newProduct);
    // STEP 06: Professional Status Codes (201 Created)
    res.status(201).json({ success: true, data: newProduct });
});

// STEP 02 & 04: PATCH method with Route Parameter for mutations
router.patch('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ success: false, error: "Product not found." });
    }

    const { name, price, stock } = req.body;
    if (name) product.name = name;
    if (price) product.price = parseFloat(price);
    if (stock) product.stock = parseInt(stock);

    res.status(200).json({ success: true, data: product });
});

// STEP 02: Correct HTTP Method (DELETE for removal operations)
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ success: false, error: "Product not found." });
    }

    products.splice(index, 1);
    // STEP 06: Professional Status Codes (204 No Content for successful deletes)
    res.status(204).send(); 
});

module.exports = router;
