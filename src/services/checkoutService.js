const products = require('../models/products');

function calculateTotal(items) {
  let total = 0;
  for (const it of items) {
    const p = products.find(px => px.id === it.productId);
    if (!p) {
      const err = new Error(`Product not found: ${it.productId}`);
      err.status = 400;
      throw err;
    }
    const qty = Number(it.quantity) || 0;
    total += p.price * qty;
  }
  return total;
}

function checkout({ items, paymentMethod }) {
  if (!['cash', 'card'].includes(paymentMethod)) {
    const err = new Error('Payment method must be "cash" or "card"');
    err.status = 400;
    throw err;
  }
  const total = calculateTotal(items);
  const discount = paymentMethod === 'cash' ? total * 0.1 : 0;
  const finalAmount = Number((total - discount).toFixed(2));
  return { total: Number(total.toFixed(2)), discount: Number(discount.toFixed(2)), finalAmount };
}

module.exports = { checkout };
