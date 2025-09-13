const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');

// Plus de protect ici
router.get('/stock', analyticsController.stockSummary);
router.get('/transactions', analyticsController.transactionSummary);

module.exports = router;
