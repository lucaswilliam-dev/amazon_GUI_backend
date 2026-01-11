const express = require('express');
const router = express.Router();
const profitController = require('../controllers/profitController');

// GET /api/profit/:period - Get profit data for a specific period (daily, weekly, monthly, yearly)
router.get('/:period', profitController.getProfitByPeriod);

module.exports = router;
