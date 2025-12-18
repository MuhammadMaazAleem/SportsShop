import { AppBar, Toolbar, Typography, Button, IconButton, Badge, Box, InputBase, Container, Menu, MenuItem, Avatar, Divider } from '@mui/material';
import { ShoppingCart, Search, Person, Menu as MenuIcon, Favorite, AccountCircle, Dashboard, Logout, Login } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import { logout } from '../slices/userSlice';

function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.user);
  const { items } = useSelector((state) => state.cart);
  const [searchQuery, setSearchQuery] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);

  const cartItemsCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
    }
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    handleMenuClose();
    navigate('/');
  };

  return (
    <AppBar 
      position="sticky" 
      elevation={0}
      sx={{ 
        background: 'linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ py: 1 }}>
          <Typography
            variant="h5"
            component={Link}
            to="/"
            sx={{ 
              flexGrow: 0,
              mr: 4,
              textDecoration: 'none', 
              color: 'white', 
              fontWeight: 800,
              background: 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '1px',
            }}
          >
            SPORTSSHOP
          </Typography>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, flexGrow: 1 }}>
            <Button 
              color="inherit" 
              component={Link} 
              to="/"
              sx={{ '&:hover': { color: '#FF4081' } }}
            >
              Home
            </Button>
            <Button 
              color="inherit" 
              component={Link} 
              to="/products"
              sx={{ '&:hover': { color: '#FF4081' } }}
            >
              Products
            </Button>
            <Button 
              color="inherit" 
              component={Link} 
              to="/about"
              sx={{ '&:hover': { color: '#FF4081' } }}
            >
              About
            </Button>
            <Button 
              color="inherit" 
              component={Link} 
              to="/contact"
              sx={{ '&:hover': { color: '#FF4081' } }}
            >
              Contact
            </Button>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              component="form"
              onSubmit={handleSearch}
              sx={{
                display: { xs: 'none', md: 'flex' },
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderRadius: 3,
                px: 2,
                py: 0.5,
                alignItems: 'center',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.15)',
                },
                '&:focus-within': {
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  boxShadow: '0 0 0 2px rgba(255,64,129,0.3)',
                },
              }}
            >
              <Search sx={{ color: 'rgba(255,255,255,0.7)', mr: 1 }} />
              <InputBase
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ color: 'white', width: 200 }}
              />
            </Box>

            {userInfo ? (
              <>
                <IconButton 
                  color="inherit" 
                  component={Link} 
                  to="/wishlist"
                  sx={{ '&:hover': { color: '#FF4081' } }}
                >
                  <Badge badgeContent={0} color="error">
                    <Favorite />
                  </Badge>
                </IconButton>

                <IconButton
                  onClick={handleMenuOpen}
                  sx={{ '&:hover': { color: '#FF4081' } }}
                >
                  <Avatar 
                    sx={{ 
                      width: 32, 
                      height: 32, 
                      bgcolor: 'primary.main',
                      fontSize: '0.9rem',
                    }}
                  >
                    {userInfo.name?.charAt(0).toUpperCase() || 'U'}
                  </Avatar>
                </IconButton>

                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  PaperProps={{
                    sx: {
                      mt: 1,
                      borderRadius: 2,
                      minWidth: 200,
                    },
                  }}
                >
                  <Box sx={{ px: 2, py: 1 }}>
                    <Typography variant="subtitle2" fontWeight={600}>
                      {userInfo.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {userInfo.email}
                    </Typography>
                  </Box>
                  <Divider />
                  <MenuItem onClick={() => { navigate('/dashboard'); handleMenuClose(); }}>
                    <Dashboard sx={{ mr: 1, fontSize: 20 }} />
                    Dashboard
                  </MenuItem>
                  {userInfo.role === 'admin' && (
                    <MenuItem onClick={() => { navigate('/admin'); handleMenuClose(); }}>
                      <AccountCircle sx={{ mr: 1, fontSize: 20 }} />
                      Admin Panel
                    </MenuItem>
                  )}
                  <Divider />
                  <MenuItem onClick={handleLogout}>
                    <Logout sx={{ mr: 1, fontSize: 20 }} />
                    Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Button 
                color="inherit" 
                component={Link} 
                to="/login"
                startIcon={<Login />}
                sx={{ 
                  '&:hover': { 
                    color: '#FF4081',
                    transform: 'scale(1.05)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Login
              </Button>
            )}

            <IconButton 
              color="inherit" 
              component={Link} 
              to="/cart"
              sx={{ '&:hover': { color: '#00E5FF' } }}
            >
              <Badge badgeContent={cartItemsCount} color="error">
                <ShoppingCart />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
