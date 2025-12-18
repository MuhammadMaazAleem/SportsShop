import { Box, Container, Grid, Typography, Link as MuiLink, IconButton } from '@mui/material';
import { Facebook, Twitter, Instagram, YouTube } from '@mui/icons-material';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <Box sx={{ backgroundColor: '#1a1a1a', color: 'white', py: 6, mt: 8 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={3}>
            <Typography variant="h6" fontWeight={700} mb={2}>
              SPORTSSHOP
            </Typography>
            <Typography variant="body2" color="grey.400">
              Your one-stop destination for premium sports equipment and apparel.
            </Typography>
            <Box sx={{ mt: 2 }}>
              <IconButton color="inherit" size="small">
                <Facebook />
              </IconButton>
              <IconButton color="inherit" size="small">
                <Twitter />
              </IconButton>
              <IconButton color="inherit" size="small">
                <Instagram />
              </IconButton>
              <IconButton color="inherit" size="small">
                <YouTube />
              </IconButton>
            </Box>
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Shop
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <MuiLink component={Link} to="/products?category=running" color="grey.400" underline="hover">
                Running
              </MuiLink>
              <MuiLink component={Link} to="/products?category=football" color="grey.400" underline="hover">
                Football
              </MuiLink>
              <MuiLink component={Link} to="/products?category=basketball" color="grey.400" underline="hover">
                Basketball
              </MuiLink>
              <MuiLink component={Link} to="/products?category=gym-equipment" color="grey.400" underline="hover">
                Gym Equipment
              </MuiLink>
            </Box>
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              Customer Service
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <MuiLink component={Link} to="/contact" color="grey.400" underline="hover">
                Contact Us
              </MuiLink>
              <MuiLink component={Link} to="/shipping" color="grey.400" underline="hover">
                Shipping & Returns
              </MuiLink>
              <MuiLink component={Link} to="/faq" color="grey.400" underline="hover">
                FAQs
              </MuiLink>
              <MuiLink component={Link} to="/terms" color="grey.400" underline="hover">
                Terms & Conditions
              </MuiLink>
            </Box>
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography variant="h6" fontWeight={600} mb={2}>
              About Us
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <MuiLink component={Link} to="/about" color="grey.400" underline="hover">
                Our Story
              </MuiLink>
              <MuiLink component={Link} to="/privacy" color="grey.400" underline="hover">
                Privacy Policy
              </MuiLink>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', mt: 4, pt: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="grey.500">
            © {new Date().getFullYear()} SportsShop. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
