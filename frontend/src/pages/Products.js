import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchProducts } from '../slices/productSlice';
import { addToCart } from '../slices/cartSlice';
import { toggleWishlistLocal } from '../slices/wishlistSlice';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  CardActions,
  Box,
  Skeleton,
  Chip,
  IconButton,
  Rating,
  Snackbar,
  Alert,
} from '@mui/material';
import { ShoppingCart, Favorite, FavoriteBorder } from '@mui/icons-material';
import { keyframes } from '@mui/system';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

function Products() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, loading, error } = useSelector((state) => state.products);
  const wishlist = useSelector((state) => state.wishlist?.items || []);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item._id === productId);
  };

  const handleWishlistToggle = (product) => {
    dispatch(toggleWishlistLocal(product));
    if (isInWishlist(product._id)) {
      showSnackbar('Removed from wishlist', 'info');
    } else {
      showSnackbar(`${product.name} added to wishlist! ❤️`, 'success');
    }
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images?.[0],
      quantity: 1,
    }));
    showSnackbar(
      `🛒 ${product.name} added to cart! (Rs. ${product.price})`,
      'success'
    );
  };

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (error) {
    return (
      <Container sx={{ py: 4 }}>
        <Typography color="error">Error loading products: {error}</Typography>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 4 }}>
      <Container>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography 
            variant="h3" 
            fontWeight={800} 
            sx={{ 
              mb: 2,
              background: 'linear-gradient(135deg, #FF4081 0%, #00E5FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Explore Our Collection
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Premium sports gear for every athlete
          </Typography>
        </Box>

      <Grid container spacing={3}>
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                <Skeleton variant="rectangular" height={250} />
                <Skeleton width="80%" />
                <Skeleton width="60%" />
              </Grid>
            ))
          : items.map((product, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
                <Card 
                  sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    position: 'relative',
                    animation: `${fadeIn} 0.6s ease-out ${index * 0.1}s both`,
                  }}
                >
                  <Box sx={{ position: 'relative' }}>
                    <CardMedia
                      component="img"
                      height="250"
                      image={product.images?.[0] || 'https://via.placeholder.com/300x250?text=Product'}
                      alt={product.name}
                      sx={{ 
                        objectFit: 'cover',
                        cursor: 'pointer',
                      }}
                      onClick={() => navigate(`/product/${product._id}`)}
                    />
                    <IconButton
                      onClick={() => handleWishlistToggle(product)}
                      sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        bgcolor: 'white',
                        color: isInWishlist(product._id) ? 'error.main' : 'inherit',
                        '&:hover': { bgcolor: 'white', color: 'error.main' },
                      }}
                    >
                      {isInWishlist(product._id) ? <Favorite /> : <FavoriteBorder />}
                    </IconButton>
                    {product.discountPrice && (
                      <Chip
                        label={`-${Math.round(((product.price - product.discountPrice) / product.price) * 100)}%`}
                        color="error"
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 8,
                          left: 8,
                          fontWeight: 700,
                        }}
                      />
                    )}
                  </Box>
                  <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                    <Typography variant="h6" gutterBottom noWrap fontWeight={600}>
                      {product.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block" mb={1}>
                      {product.brand}
                    </Typography>
                    <Rating value={product.rating || 0} precision={0.5} size="small" readOnly sx={{ mb: 1 }} />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {product.discountPrice ? (
                        <>
                          <Typography variant="h5" color="primary.main" fontWeight={700}>
                            Rs. {product.discountPrice}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ textDecoration: 'line-through', color: 'text.secondary' }}
                          >
                            Rs. {product.price}
                          </Typography>
                        </>
                      ) : (
                        <Typography variant="h5" fontWeight={700} color="primary.main">
                          Rs. {product.price}
                        </Typography>
                      )}
                    </Box>
                  </CardContent>
                  <CardActions sx={{ p: 2, pt: 0, gap: 1, flexDirection: 'column' }}>
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => navigate(`/product/${product._id}`)}
                      sx={{ 
                        py: 1,
                        fontWeight: 600,
                        borderWidth: 2,
                        '&:hover': { borderWidth: 2 },
                      }}
                    >
                      View Details
                    </Button>
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<ShoppingCart />}
                      onClick={() => handleAddToCart(product)}
                      sx={{ 
                        py: 1.2,
                        fontWeight: 600,
                        background: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)',
                        '&:hover': { 
                          transform: 'translateY(-2px)',
                          boxShadow: 4,
                          background: 'linear-gradient(135deg, #FF4081 0%, #00E5FF 100%)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      Add to Cart
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}

        {!loading && items.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h5" color="text.secondary">
              No products found
            </Typography>
          </Box>
        )}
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

export default Products;
