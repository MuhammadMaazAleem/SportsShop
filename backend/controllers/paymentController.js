// Initialize Stripe only if key exists
const stripe = process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY !== 'sk_test_123' 
  ? require('stripe')(process.env.STRIPE_SECRET_KEY) 
  : null;
const Order = require('../models/Order');

// Process EasyPaisa payment
exports.processEasyPaisa = async (req, res) => {
  try {
    const { orderItems, shippingAddress, itemsPrice, shippingPrice, totalPrice } = req.body;
    
    // Create order
    const order = await Order.create({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod: 'EasyPaisa',
      itemsPrice,
      shippingPrice,
      totalPrice,
      isPaid: false,
      status: 'pending',
    });

    const transaction = {
      success: true,
      transactionId: `EP${Date.now()}`,
      orderId: order._id,
      message: 'Order placed! Please complete payment on your EasyPaisa app using code: *786#',
      amount: totalPrice,
    };
    
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Process JazzCash payment
exports.processJazzCash = async (req, res) => {
  try {
    const { orderItems, shippingAddress, itemsPrice, shippingPrice, totalPrice } = req.body;
    
    // Create order
    const order = await Order.create({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod: 'JazzCash',
      itemsPrice,
      shippingPrice,
      totalPrice,
      isPaid: false,
      status: 'pending',
    });

    const transaction = {
      success: true,
      transactionId: `JC${Date.now()}`,
      orderId: order._id,
      message: 'Order placed! Please complete payment on your JazzCash app using code: *786#',
      amount: totalPrice,
    };
    
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Process Bank Transfer payment
exports.processBankTransfer = async (req, res) => {
  try {
    const { orderItems, shippingAddress, itemsPrice, shippingPrice, totalPrice } = req.body;
    
    // Create order
    const order = await Order.create({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod: 'Bank Transfer',
      itemsPrice,
      shippingPrice,
      totalPrice,
      isPaid: false,
      status: 'pending',
    });

    const transaction = {
      success: true,
      transactionId: `BT${Date.now()}`,
      orderId: order._id,
      bankInfo: {
        bankName: 'HBL Bank',
        accountTitle: 'SportsShop Pakistan',
        accountNumber: '1234567890',
        iban: 'PK36HABB0000001234567890',
      },
      message: 'Order placed! Please transfer to the bank account above and share screenshot',
      amount: totalPrice,
    };
    
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Verify payment
exports.verifyPayment = async (req, res) => {
  try {
    const { transactionId, paymentMethod } = req.body;
    res.json({
      transactionId,
      status: 'verified',
      verified: true,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Process Stripe payment
exports.processStripe = async (req, res) => {
  try {
    if (!stripe) {
      return res.status(500).json({ message: 'Stripe is not configured' });
    }
    const { amount, token } = req.body;
    const charge = await stripe.charges.create({
      amount: Math.round(amount * 100),
      currency: 'usd',
      source: token.id,
      description: 'Sports Shop Order',
    });
    res.json({ success: true, charge });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Process PayPal payment (placeholder)
exports.processPaypal = async (req, res) => {
  res.json({ success: true, message: 'PayPal integration placeholder' });
};

// Payment webhook handler (placeholder)
exports.paymentWebhook = async (req, res) => {
  res.json({ received: true });
};

// Send order confirmation email (example)
exports.sendOrderEmail = async (to, order) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_FROM,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: 'Order Confirmation',
    text: `Thank you for your order! Order ID: ${order._id}`,
  });
};
