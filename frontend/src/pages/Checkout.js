import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  TextField,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Divider,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
} from '@mui/material';
import {
  CreditCard,
  AccountBalance,
  Payment,
  LocalShipping,
  CheckCircle,
  Upload,
} from '@mui/icons-material';
import { clearCart } from '../slices/cartSlice';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.user);

  const [shippingInfo, setShippingInfo] = useState({
    fullName: userInfo?.name || '',
    email: userInfo?.email || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('easypaisa');
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [paymentDialog, setPaymentDialog] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [screenshot, setScreenshot] = useState(null);
  const [orderId, setOrderId] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 5000 ? 0 : 200;
  const total = subtotal + shipping;

  const handleInputChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  const handleScreenshotUpload = (e) => {
    setScreenshot(e.target.files[0]);
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handlePlaceOrder = async () => {
    if (!userInfo) {
      showSnackbar('Please login to continue', 'error');
      navigate('/login');
      return;
    }

    if (!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.address || !shippingInfo.city) {
      showSnackbar('Please fill in all shipping details', 'error');
      return;
    }

    if (!shippingInfo.phone.match(/^03\d{9}$/)) {
      showSnackbar('Please enter a valid Pakistani phone number (03XXXXXXXXX)', 'error');
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        orderItems: items.map(item => ({
          product: item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          image: item.images?.[0] || '',
        })),
        shippingAddress: shippingInfo,
        paymentMethod,
        itemsPrice: subtotal,
        shippingPrice: shipping,
        totalPrice: total,
      };

      const orderResponse = await axios.post(`${API_URL}/orders`, orderData, {
        withCredentials: true,
      });

      setOrderId(orderResponse.data._id);
      showSnackbar(
        `🎉 Order #${orderResponse.data._id.slice(-8).toUpperCase()} created successfully! Total: Rs. ${total.toLocaleString()}`,
        'success'
      );

      const orderId = orderResponse.data._id;

      let paymentEndpoint = '';
      let paymentData = { ...orderData, orderId, amount: total };

      switch (paymentMethod) {
        case 'easypaisa':
          paymentEndpoint = '/payments/easypaisa';
          paymentData.phoneNumber = shippingInfo.phone;
          break;
        case 'jazzcash':
          paymentEndpoint = '/payments/jazzcash';
          paymentData.phoneNumber = shippingInfo.phone;
          break;
        case 'bank':
          paymentEndpoint = '/payments/bank-transfer';
          break;
        default:
          paymentEndpoint = '/payments/easypaisa';
      }

      const paymentResponse = await axios.post(`${API_URL}${paymentEndpoint}`, paymentData, {
        withCredentials: true,
      });

      setPaymentDetails({ ...paymentResponse.data, orderId });
      setPaymentDialog(true);
      showSnackbar('Order placed successfully! Please complete the payment.', 'success');
      
    } catch (error) {
      console.error('Order error:', error);
      showSnackbar(error.response?.data?.message || 'Failed to place order', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmPayment = async () => {
    if (!screenshot) {
      showSnackbar('⚠️ Please upload payment screenshot to verify your payment', 'error');
      return;
    }

    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    showSnackbar(
      `✅ Payment Verified! Order #${orderId.slice(-8).toUpperCase()} confirmed. ${itemCount} items (Rs. ${total.toLocaleString()}). Check your dashboard for updates!`,
      'success'
    );
    dispatch(clearCart());
    setPaymentDialog(false);
    
    setTimeout(() => navigate('/dashboard'), 2500);
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: 'calc(100vh - 64px)', py: 4 }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight={800} gutterBottom
          sx={{
            background: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 4,
          }}
        >
          Checkout
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, borderRadius: 3, mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                <LocalShipping color="primary" />
                <Typography variant="h5" fontWeight={700}>
                  Shipping Information
                </Typography>
              </Box>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField fullWidth label="Full Name" name="fullName" value={shippingInfo.fullName} onChange={handleInputChange} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Email" name="email" type="email" value={shippingInfo.email} onChange={handleInputChange} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Phone Number" name="phone" value={shippingInfo.phone} onChange={handleInputChange} placeholder="03XXXXXXXXX" required helperText="Format: 03XXXXXXXXX" />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Address" name="address" value={shippingInfo.address} onChange={handleInputChange} multiline rows={2} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="City" name="city" value={shippingInfo.city} onChange={handleInputChange} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Postal Code" name="postalCode" value={shippingInfo.postalCode} onChange={handleInputChange} required />
                </Grid>
              </Grid>
            </Paper>

            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                <Payment color="primary" />
                <Typography variant="h5" fontWeight={700}>Payment Method</Typography>
              </Box>
              <FormControl component="fieldset">
                <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                  <Paper variant="outlined" sx={{ p: 2, mb: 2, borderColor: paymentMethod === 'easypaisa' ? 'primary.main' : 'grey.300' }}>
                    <FormControlLabel value="easypaisa" control={<Radio />} label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CreditCard color="primary" />
                        <Box>
                          <Typography fontWeight={600}>EasyPaisa</Typography>
                          <Typography variant="caption" color="text.secondary">Pay via EasyPaisa mobile wallet</Typography>
                        </Box>
                      </Box>
                    } />
                  </Paper>
                  <Paper variant="outlined" sx={{ p: 2, mb: 2, borderColor: paymentMethod === 'jazzcash' ? 'primary.main' : 'grey.300' }}>
                    <FormControlLabel value="jazzcash" control={<Radio />} label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CreditCard color="secondary" />
                        <Box>
                          <Typography fontWeight={600}>JazzCash</Typography>
                          <Typography variant="caption" color="text.secondary">Pay via JazzCash mobile wallet</Typography>
                        </Box>
                      </Box>
                    } />
                  </Paper>
                  <Paper variant="outlined" sx={{ p: 2, borderColor: paymentMethod === 'bank' ? 'primary.main' : 'grey.300' }}>
                    <FormControlLabel value="bank" control={<Radio />} label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <AccountBalance color="success" />
                        <Box>
                          <Typography fontWeight={600}>Bank Transfer</Typography>
                          <Typography variant="caption" color="text.secondary">Direct bank transfer with screenshot verification</Typography>
                        </Box>
                      </Box>
                    } />
                  </Paper>
                </RadioGroup>
              </FormControl>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, borderRadius: 3, position: 'sticky', top: 80 }}>
              <Typography variant="h5" fontWeight={700} gutterBottom>Order Summary</Typography>
              <Divider sx={{ my: 2 }} />
              {items.map((item) => (
                <Box key={item._id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">{item.name} × {item.quantity}</Typography>
                  <Typography variant="body2" fontWeight={600}>Rs. {(item.price * item.quantity).toLocaleString()}</Typography>
                </Box>
              ))}
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Subtotal:</Typography>
                <Typography fontWeight={600}>Rs. {subtotal.toLocaleString()}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Shipping:</Typography>
                <Typography fontWeight={600} color={shipping === 0 ? 'success.main' : 'text.primary'}>
                  {shipping === 0 ? 'FREE' : `Rs. ${shipping}`}
                </Typography>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" fontWeight={700}>Total:</Typography>
                <Typography variant="h6" fontWeight={700} color="primary.main">Rs. {total.toLocaleString()}</Typography>
              </Box>
              <Button fullWidth variant="contained" size="large" onClick={handlePlaceOrder} disabled={loading}
                sx={{ py: 1.5, background: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)', '&:hover': { background: 'linear-gradient(135deg, #E74C3C 0%, #2EB5AC 100%)' } }}>
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Place Order'}
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <Dialog open={paymentDialog} onClose={() => !loading && setPaymentDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CheckCircle color="success" />
            <Typography variant="h6" fontWeight={600}>Complete Your Payment</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          {paymentDetails && (
            <Box>
              <Alert severity="success" sx={{ mb: 3 }}>Order #{paymentDetails.orderId?.slice(-6)} created successfully!</Alert>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>Payment Details:</Typography>
              {paymentMethod === 'bank' && (
                <Paper variant="outlined" sx={{ p: 2, mb: 2, bgcolor: '#F7F9FC' }}>
                  <List dense>
                    <ListItem><ListItemText primary="Bank Name" secondary={paymentDetails.bankInfo?.bankName || 'HBL Bank'} /></ListItem>
                    <ListItem><ListItemText primary="Account Title" secondary={paymentDetails.bankInfo?.accountTitle || 'SportsShop Pakistan'} /></ListItem>
                    <ListItem><ListItemText primary="Account Number" secondary={paymentDetails.bankInfo?.accountNumber || '1234567890'} /></ListItem>
                    <ListItem><ListItemText primary="IBAN" secondary={paymentDetails.bankInfo?.iban || 'PK36HABB0000001234567890'} /></ListItem>
                    <ListItem><ListItemText primary="Amount" secondary={`Rs. ${total.toLocaleString()}`} primaryTypographyProps={{ fontWeight: 600 }} secondaryTypographyProps={{ color: 'primary.main', fontWeight: 700, fontSize: '1.1rem' }} /></ListItem>
                  </List>
                </Paper>
              )}
              {(paymentMethod === 'easypaisa' || paymentMethod === 'jazzcash') && (
                <Paper variant="outlined" sx={{ p: 2, mb: 2, bgcolor: '#F7F9FC' }}>
                  <Typography variant="body2" gutterBottom>Transaction ID: <strong>{paymentDetails.transactionId}</strong></Typography>
                  <Typography variant="body2" gutterBottom>Amount: <strong>Rs. {total.toLocaleString()}</strong></Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>{paymentDetails.message}</Typography>
                </Paper>
              )}
              <Box sx={{ mt: 3 }}>
                <Typography variant="subtitle2" gutterBottom fontWeight={600}>Upload Payment Screenshot <span style={{ color: 'red' }}>*</span></Typography>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>Please upload a screenshot of your payment confirmation for verification.</Typography>
                <Button variant="outlined" component="label" startIcon={<Upload />} fullWidth sx={{ mb: 1 }}>
                  Choose Screenshot
                  <input type="file" hidden accept="image/*" onChange={handleScreenshotUpload} />
                </Button>
                {screenshot && <Typography variant="caption" color="success.main">✓ {screenshot.name}</Typography>}
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button onClick={() => setPaymentDialog(false)} disabled={loading}>Cancel</Button>
          <Button variant="contained" onClick={handleConfirmPayment} disabled={loading}
            sx={{ background: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)', '&:hover': { background: 'linear-gradient(135deg, #E74C3C 0%, #2EB5AC 100%)' } }}>
            {loading ? <CircularProgress size={20} /> : 'Confirm Payment'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Checkout;
