// Mock in-memory database representing SnapShop data
let products = [
    { id: 1, name: "Wireless Mouse", price: 25.99, stock: 15 },
    { id: 2, name: "Mechanical Keyboard", price: 89.99, stock: 8 },
    { id: 3, name: "Gaming Monitor 27\"", price: 249.99, stock: 5 }
];

let cart = [
    { id: 1, productId: 1, quantity: 2 },
    { id: 2, productId: 2, quantity: 1 }
];

module.exports = { products, cart };
