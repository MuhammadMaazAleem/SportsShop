import { Box, Typography, Grid, Card, CardActionArea, CardMedia, CardContent } from '@mui/material';

const categories = [
  {
    name: 'Running',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Football',
    image: 'https://images.unsplash.com/photo-1505843273132-b4b2b4b2b4b2?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Basketball',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Gym Equipment',
    image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Cycling',
    image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80',
  },
];

function CategoryCards() {
  return (
    <Box sx={{ py: 8, background: '#f5f5f5' }}>
      <Typography variant="h3" align="center" fontWeight={700} mb={4}>
        Shop by Category
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        {categories.map((cat) => (
          <Grid item xs={12} sm={6} md={2.4} key={cat.name}>
            <Card sx={{ borderRadius: 4, boxShadow: 2 }}>
              <CardActionArea>
                <CardMedia
                  component="img"
                  height="140"
                  image={cat.image}
                  alt={cat.name}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent>
                  <Typography variant="h6" align="center" fontWeight={600}>
                    {cat.name}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default CategoryCards;
