import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Button,
  Rating,
  Chip,
  IconButton,
  Card,
  Snackbar,
  Alert,
  Divider,
} from '@mui/material';
import {
  Add,
  Remove,
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  ArrowBack,
  LocalShipping,
  Security,
  CheckCircle,
} from '@mui/icons-material';
import { addToCart } from '../slices/cartSlice';
import { toggleWishlistLocal } from '../slices/wishlistSlice';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist?.items || []);
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const isInWishlist = wishlistItems.some(item => item._id === product?._id);

  useEffect(() => {
    fetchProduct();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`${API_URL}/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    }
  };

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity,
    }));
    showSnackbar(
      `🛒 ${quantity} x ${product.name} added to cart! (Rs. ${(product.price * quantity).toLocaleString()})`,
      'success'
    );
  };

  const handleWishlistToggle = () => {
    dispatch(toggleWishlistLocal(product));
    if (isInWishlist) {
      showSnackbar('Removed from wishlist', 'info');
    } else {
      showSnackbar(`${product.name} added to wishlist! ❤️`, 'success');
    }
  };

  if (!product) {
    return <Typography sx={{ p: 4 }}>Loading...</Typography>;
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: 'calc(100vh - 64px)', py: 4 }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 3 }}>
          <IconButton onClick={() => navigate(-1)}>
            <ArrowBack />
          </IconButton>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ borderRadius: 3, overflow: 'hidden', mb: 2 }}>
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                style={{ width: '100%', height: 500, objectFit: 'cover' }}
              />
            </Paper>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {product.images.map((img, idx) => (
                <Paper
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  sx={{
                    width: 80,
                    height: 80,
                    cursor: 'pointer',
                    border: selectedImage === idx ? 2 : 0,
                    borderColor: 'primary.main',
                    borderRadius: 2,
                    overflow: 'hidden',
                  }}
                >
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Paper>
              ))}
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box>
              <Chip label={product.category} color="primary" sx={{ mb: 2 }} />
              <Typography variant="h3" fontWeight={800} gutterBottom>
                {product.name}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Rating value={product.rating || 4.5} precision={0.5} readOnly />
                <Typography color="text.secondary">
                  ({product.numReviews || 0} reviews)
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2, mb: 3 }}>
                <Typography variant="h3" fontWeight={800} color="primary">
                  Rs. {product.price.toLocaleString()}
                </Typography>
                {product.originalPrice && (
                  <>
                    <Typography
                      variant="h5"
                      sx={{ textDecoration: 'line-through' }}
                      color="text.secondary"
                    >
                      Rs. {product.originalPrice.toLocaleString()}
                    </Typography>
                    <Chip label={`${discount}% OFF`} color="error" />
                  </>
                )}
              </Box>

              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                {product.description}
              </Typography>

              <Divider sx={{ my: 3 }} />

              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Brand: <strong>{product.brand}</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Stock:{' '}
                  <Chip
                    label={product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                    color={product.stock > 0 ? 'success' : 'error'}
                    size="small"
                  />
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Typography fontWeight={600}>Quantity:</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <IconButton
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    sx={{ bgcolor: 'background.paper' }}
                  >
                    <Remove />
                  </IconButton>
                  <Typography sx={{ minWidth: 40, textAlign: 'center' }} fontWeight={600}>
                    {quantity}
                  </Typography>
                  <IconButton
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    sx={{ bgcolor: 'background.paper' }}
                  >
                    <Add />
                  </IconButton>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<ShoppingCart />}
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  sx={{ flex: 1, borderRadius: 2, py: 1.5, fontWeight: 600 }}
                >
                  Add to Cart
                </Button>
                <IconButton
                  onClick={handleWishlistToggle}
                  sx={{
                    border: 1,
                    borderColor: 'divider',
                    bgcolor: isInWishlist ? 'primary.main' : 'transparent',
                    color: isInWishlist ? 'white' : 'text.primary',
                  }}
                >
                  {isInWishlist ? <Favorite /> : <FavoriteBorder />}
                </IconButton>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <Card sx={{ textAlign: 'center', p: 2 }}>
                    <LocalShipping color="primary" sx={{ fontSize: 40, mb: 1 }} />
                    <Typography variant="body2" fontWeight={600}>
                      Free Shipping
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      On orders over Rs. 5000
                    </Typography>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Card sx={{ textAlign: 'center', p: 2 }}>
                    <Security color="primary" sx={{ fontSize: 40, mb: 1 }} />
                    <Typography variant="body2" fontWeight={600}>
                      Secure Payment
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      100% secure payment
                    </Typography>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Card sx={{ textAlign: 'center', p: 2 }}>
                    <CheckCircle color="primary" sx={{ fontSize: 40, mb: 1 }} />
                    <Typography variant="body2" fontWeight={600}>
                      Quality Guarantee
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Authentic products only
                    </Typography>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Container>

      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={4000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity}
          sx={{ 
            width: '100%',
            fontSize: '1rem',
            fontWeight: 600,
            boxShadow: 3,
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default ProductDetail;
