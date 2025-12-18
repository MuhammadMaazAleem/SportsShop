import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../slices/productSlice';
import { Box, Typography, Grid, Card, CardMedia, CardContent, CardActions, Button, Skeleton } from '@mui/material';

function FeaturedProducts() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const featured = items.slice(0, 4); // Show first 4 as featured

  return (
    <Box sx={{ py: 8, background: '#fff' }}>
      <Typography variant="h3" align="center" fontWeight={700} mb={4}>
        Featured Products
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Grid item xs={12} sm={6} md={3} key={i}>
                <Skeleton variant="rectangular" height={250} />
                <Skeleton width="80%" />
                <Skeleton width="60%" />
              </Grid>
            ))
          : featured.map((product) => (
              <Grid item xs={12} sm={6} md={3} key={product._id}>
                <Card sx={{ boxShadow: 3, borderRadius: 4, height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardMedia
                    component="img"
                    height="250"
                    image={product.images?.[0] || 'https://via.placeholder.com/300x250?text=Product'}
                    alt={product.name}
                    sx={{ objectFit: 'cover', borderRadius: 4 }}
                  />
                  <CardContent>
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      {product.name}
                    </Typography>
                    <Typography color="secondary" fontWeight={700}>
                      ${product.price}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ mt: 'auto' }}>
                    <Button variant="contained" color="primary" fullWidth>
                      View Details
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
      </Grid>
    </Box>
  );
}

export default FeaturedProducts;
