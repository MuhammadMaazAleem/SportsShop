const express = require('express');
const router = express.Router();
const { 
  processStripe, 
  processPaypal, 
  processEasyPaisa,
  processJazzCash,
  processBankTransfer,
  verifyPayment,
  paymentWebhook 
} = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

router.post('/stripe', protect, processStripe);
router.post('/paypal', protect, processPaypal);
router.post('/easypaisa', protect, processEasyPaisa);
router.post('/jazzcash', protect, processJazzCash);
router.post('/bank-transfer', protect, processBankTransfer);
router.post('/verify', protect, verifyPayment);
router.post('/webhook', paymentWebhook);

module.exports = router;
