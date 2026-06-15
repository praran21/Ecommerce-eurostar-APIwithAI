const express = require('express');
const router = express.Router();
const healthController = require('../controllers/healthController');

router.get('/healthcheck', healthController.health);

module.exports = router;
