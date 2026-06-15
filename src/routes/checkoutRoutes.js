const express = require('express');
const router = express.Router();
const checkoutController = require('../controllers/checkoutController');
const { requireAuth } = require('../middleware/authMiddleware');

router.post('/checkout', requireAuth, checkoutController.checkout);

module.exports = router;
