require('dotenv').config();
const express = require('express');
const productsRouter = require('./routes/products');
const cartRouter = require('./routes/cart');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Bind standardized architecture routers 
app.use('/api/products', productsRouter);
app.use('/api/cart', cartRouter);

// Base routing check
app.get('/', (req, res) => {
    res.status(200).json({
        message: "Welcome to the SnapShop Transformed RESTful API production cluster."
    });
});

// Catch-all route missing handling
app.use((req, res) => {
    res.status(404).json({ success: false, message: "Resource endpoint route not found." });
});

app.listen(PORT, () => {
    console.log(`🚀 SnapShop REST server successfully deployed on port ${PORT}`);
    console.log(`- Product Catalog API: http://localhost:${PORT}/api/products`);
    console.log(`- Shopping Cart API:   http://localhost:${PORT}/api/cart`);
});
