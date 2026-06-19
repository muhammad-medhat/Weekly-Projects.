// ===============================
// Shopping Cart Simulator
// ===============================

// 1. Product Data
let product1 = "  laptop bag  ";
let product2 = "  sale headphones  ";
let product3 = "  wireless mouse  ";

let price1 = 45;
let price2 = 60;
let price3 = 25;

let discountPercent = 10;

// 2. Clean & Format Names
let cleanProduct1 = product1.trim();
let cleanProduct2 = product2.trim();
let cleanProduct3 = product3.trim();

let displayProduct1 = cleanProduct1.toUpperCase();
let displayProduct2 = cleanProduct2.toUpperCase();
let displayProduct3 = cleanProduct3.toUpperCase();

// Check if any product contains "sale"
let hasSale =
  cleanProduct1.toLowerCase().includes("sale") ||
  cleanProduct2.toLowerCase().includes("sale") ||
  cleanProduct3.toLowerCase().includes("sale");

// 3. Calculate the Cart
let subtotal = price1 + price2 + price3;

let discountAmount = subtotal * (discountPercent / 100);

let finalTotal = subtotal - discountAmount;

let roundedTotal = Math.round(finalTotal);

let mostExpensivePrice = Math.max(price1, price2, price3);

// 4. Validate & Check Shipping
let validData =
  price1 > 0 &&
  price2 > 0 &&
  price3 > 0 &&
  discountPercent >= 0;

let freeShipping = roundedTotal >= 100;

// 5. Date
let today = new Date();

let receiptDate = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;

// 6. Print Receipt
console.log(`
========== SHOPPING RECEIPT ==========

Product 1: ${displayProduct1}
Price: $${price1}

Product 2: ${displayProduct2}
Price: $${price2}

Product 3: ${displayProduct3}
Price: $${price3}

Contains Sale Item: ${hasSale}

Subtotal: $${subtotal}
Discount: ${discountPercent}%
Discount Amount: $${discountAmount}

Final Total: $${roundedTotal}

Most Expensive Item Price: $${mostExpensivePrice}

Valid Data: ${validData}
Free Shipping: ${freeShipping}

Receipt Date: ${receiptDate}

======================================
`);