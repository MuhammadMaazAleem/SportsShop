import { Container, Grid, Typography, Box, Paper, Avatar, Card, CardContent } from '@mui/material';
import { Store, LocalShipping, Security, Support } from '@mui/icons-material';

function About() {
  const features = [
    {
      icon: <Store sx={{ fontSize: 48 }} />,
      title: 'Quality Products',
      description: 'We offer only authentic and high-quality products from trusted brands.',
      color: '#FF4081',
    },
    {
      icon: <LocalShipping sx={{ fontSize: 48 }} />,
      title: 'Fast Delivery',
      description: 'Quick and reliable delivery across Pakistan within 2-5 business days.',
      color: '#00E5FF',
    },
    {
      icon: <Security sx={{ fontSize: 48 }} />,
      title: 'Secure Payments',
      description: 'Multiple secure payment options including EasyPaisa, JazzCash, and cards.',
      color: '#34C759',
    },
    {
      icon: <Support sx={{ fontSize: 48 }} />,
      title: '24/7 Support',
      description: 'Our customer support team is always here to help you with any questions.',
      color: '#FF9500',
    },
  ];

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: 'calc(100vh - 64px)', py: 6 }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h2"
            fontWeight={800}
            gutterBottom
            sx={{
              background: 'linear-gradient(135deg, #FF4081 0%, #00E5FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            About Us
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
            Your trusted online shopping destination in Pakistan
          </Typography>
        </Box>

        <Paper
          sx={{
            p: 6,
            mb: 6,
            borderRadius: 4,
            background: 'linear-gradient(135deg, #FF408110 0%, #00E5FF10 100%)',
          }}
        >
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Our Story
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Founded with a vision to revolutionize online shopping in Pakistan, we have grown to become
            one of the most trusted e-commerce platforms in the country. Our commitment to quality,
            customer satisfaction, and innovation drives everything we do.
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            We believe in making online shopping accessible, secure, and enjoyable for everyone. With a
            wide range of products, multiple payment options including local methods like EasyPaisa and
            JazzCash, and fast delivery, we're here to serve you better.
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Our team works tirelessly to ensure you get the best products at competitive prices, backed
            by excellent customer service. Thank you for choosing us as your shopping partner!
          </Typography>
        </Paper>

        <Typography variant="h3" fontWeight={800} textAlign="center" gutterBottom sx={{ mb: 4 }}>
          Why Choose Us
        </Typography>

        <Grid container spacing={4} sx={{ mb: 6 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  p: 3,
                  borderRadius: 3,
                  transition: 'transform 0.3s',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                  },
                }}
              >
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    mx: 'auto',
                    mb: 2,
                    bgcolor: `${feature.color}20`,
                    color: feature.color,
                  }}
                >
                  {feature.icon}
                </Avatar>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Paper sx={{ p: 6, borderRadius: 4, textAlign: 'center' }}>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Our Mission
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
            To provide a seamless, secure, and delightful shopping experience that connects
            customers with quality products and trusted sellers across Pakistan.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

export default About;
