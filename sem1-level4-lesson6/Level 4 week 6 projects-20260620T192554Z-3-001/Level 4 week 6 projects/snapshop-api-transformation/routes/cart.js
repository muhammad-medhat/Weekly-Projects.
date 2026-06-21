const express = require('express');
const router = express.Router();
let { cart, products } = require('../data/mockDb');

// GET /api/cart - Fetch all items inside user cart resources
router.get('/', (req, res) => {
    res.status(200).json({ success: true, count: cart.length, data: cart });
});

// POST /api/cart - Add a resource item to the cart container
router.post('/', (req, res) => {
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
        return res.status(400).json({ success: false, error: "productId and quantity are required." });
    }

    const productExists = products.some(p => p.id === parseInt(productId));
    if (!productExists) {
        return res.status(404).json({ success: false, error: "Target product doesn't exist." });
    }

    const newCartItem = {
        id: cart.length > 0 ? cart[cart.length - 1].id + 1 : 1,
        productId: parseInt(productId),
        quantity: parseInt(quantity)
    };

    cart.push(newCartItem);
    res.status(201).json({ success: true, data: newCartItem });
});

// DELETE /api/cart/:id - Remove structural sub-resources with clean dynamic parameters
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = cart.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({ success: false, error: "Cart item not found." });
    }

    cart.splice(index, 1);
    res.status(204).send();
});

module.exports = router;
