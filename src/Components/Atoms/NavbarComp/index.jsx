import React, { useEffect, useState } from 'react';
import {
  Box,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  useMediaQuery,
} from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

import '../../../Styles/navbar.scss';

const NavbarComp = () => {
  const location = useLocation();
  const path = location.pathname;
  const isMobile = useMediaQuery('(max-width: 768px)');

  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const updateCounts = () => {
    const wishlistItems = JSON.parse(localStorage.getItem('wishlistItems')) || [];
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    setWishlistCount(wishlistItems.length);
    setCartCount(cartItems.reduce((acc, item) => acc + item.quantity, 0));
  };

  useEffect(() => {
    updateCounts();
    window.addEventListener('storage', updateCounts);
    return () => window.removeEventListener('storage', updateCounts);
  }, []);

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const menuLinks = [
    { text: 'Home', path: '/' },
    { text: 'Shop', path: '/shop' },
    { text: 'Product', path: '/product' },
    { text: 'Contact' },
  ];

  const iconLinks = [
    { text: 'Search', icon: <SearchIcon />, path: '/search' },
    { text: 'Account', icon: <PersonOutlineIcon />, path: '/account' },
    {
      text: 'Wishlist',
      icon: (

          <StarBorderIcon />

      ),
      path: '/wishlist',
    },
    {
      text: 'Cart',
      icon: (

          <ShoppingCartOutlinedIcon />
       
      ),
      path: '/cart',
    },
  ];

  // Show Sign In / Sign Up only on allowed pages
  const showAuthButtons = path === '/home';

  return (
    <Box className="navbar">
      <Toolbar className="navbar-toolbar">
  {/* Left Logo */}
  <Box className="navbar-logo">
    <Link to="/">FASCO</Link>
  </Box>

  {/* Center Links (Desktop) */}
  {!isMobile && (
    <Box className="navbar-links">
      {menuLinks.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          className={path === link.path ? 'active-link' : ''}
        >
          {link.text}
        </Link>
      ))}
    </Box>
  )}

  {/* Right Side Buttons */}
  <Box className="navbar-buttons">
    {isMobile ? (
      <IconButton onClick={toggleDrawer(true)} className="nav-icon">
        <MenuIcon />
      </IconButton>
    ) : (
      <>
        <IconButton className="nav-icon">
          <SearchIcon />
        </IconButton>
        <IconButton className="nav-icon">
          <PersonOutlineIcon />
        </IconButton>
        <IconButton component={Link} to="/wishlist" className="nav-icon">
         
            <StarBorderIcon />
        
        </IconButton>
        <IconButton component={Link} to="/cart" className="nav-icon">
        
            <ShoppingCartOutlinedIcon />
 
        </IconButton>
        {showAuthButtons && (
          <>
            <Link to="/login" className="signin-btn">Sign In</Link>
            <Link to="/signup" className="signup-btn">Sign Up</Link>
          </>
        )}
      </>
    )}
  </Box>
</Toolbar>

      {/* Mobile Drawer */}
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
          <List>
            {menuLinks.map((link) => (
              <ListItem button key={link.path} component={Link} to={link.path}>
                <ListItemText primary={link.text} />
              </ListItem>
            ))}
          </List>
          <Divider />
          <List>
            {iconLinks.map((item, index) => (
              <ListItem button key={index} component={Link} to={item.path}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
            {showAuthButtons && (
              <>
                <ListItem button component={Link} to="/login">
                  <ListItemText primary="Sign In" />
                </ListItem>
                <ListItem button component={Link} to="/signup">
                  <ListItemText primary="Sign Up" />
                </ListItem>
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
};

export default NavbarComp;
