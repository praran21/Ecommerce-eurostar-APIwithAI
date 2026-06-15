const checkoutService = require('../services/checkoutService');

function checkout(req, res) {
  try {
    const payload = req.body;
    const result = checkoutService.checkout(payload);
    res.json(result);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

module.exports = { checkout };
