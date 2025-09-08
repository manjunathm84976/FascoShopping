import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Grid, IconButton, Checkbox, Button, Divider,useMediaQuery
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Add, Remove } from '@mui/icons-material';
import '../../Styles/cart.scss';
import { useNavigate } from 'react-router-dom';
import NavbarComp from '../Atoms/NavbarComp';
import subscribe from '../../assets/subscribe.png';
import Footer from '../Atoms/footer';


const CartPage = () => {
  const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
      const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const [cartItems, setCartItems] = useState([]);
  const [giftWrap, setGiftWrap] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    setCartItems(storedItems);
  }, []);

  const updateQuantity = (index, delta) => {
    const updated = [...cartItems];
    updated[index].quantity = Math.max(1, updated[index].quantity + delta);
    setCartItems(updated);
    localStorage.setItem('cartItems', JSON.stringify(updated));
  };
  const removeItem = (index) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
    localStorage.setItem('cartItems', JSON.stringify(updated));
  };
  

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) + (giftWrap ? 10 : 0);

  return (
    <Box>
       <NavbarComp />
    <Box className="cart-wrapper">
      <Typography className="cart-heading">Shopping Cart</Typography>
      <Typography className="cart-breadcrumb">Home &gt; Your Shopping Cart</Typography>

      <Box className="cart-table-header">
        <Typography className="column product">Product</Typography>
        <Typography className="column price">Price</Typography>
        <Typography className="column quantity">Quantity</Typography>
        <Typography className="column total">Total</Typography>
      </Box>
      <Divider />

      {cartItems.map((item, index) => (
        <Box className="cart-row" key={index}>
          {/* Product Column */}
          <Box className="product-column">
            <img src={item.image} alt={item.title} />
            <Box>
              <Typography className="product-name">{item.title}</Typography>
              {/* <Typography className="product-color">Color : {item.selectedColor}</Typography> */}
              <Typography className="remove-link" onClick={() => removeItem(index)}>Remove</Typography>
            </Box>
          </Box>

          {/* Price Column */}
          <Typography className="column price">${item.price.toFixed(2)}</Typography>

          {/* Quantity Column */}
          <Box className="column quantity quantity-box">
            <IconButton onClick={() => updateQuantity(index, -1)}><Remove fontSize="small" /></IconButton>
            <Typography className="quantity-count">{item.quantity.toString().padStart(2, '0')}</Typography>
            <IconButton onClick={() => updateQuantity(index, 1)}><Add fontSize="small" /></IconButton>
          </Box>

          {/* Total Column */}
          <Typography className="column total">${(item.price * item.quantity).toFixed(2)}</Typography>
        </Box>
      ))}

      <Divider sx={{ my: 3 }} />

      {/* Wrap Option */}
      <Box className="wrap-option">
        <Checkbox checked={giftWrap} onChange={() => setGiftWrap(!giftWrap)} />
        <Typography>For <strong>$10.00</strong> Please Wrap The Product</Typography>
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Subtotal Section */}
      <Box className="subtotal-section">
        <Typography>Subtotal</Typography>
        <Typography><strong>${subtotal.toFixed(2)}</strong></Typography>
      </Box>

      {/* Buttons */}
      <Button fullWidth variant="contained" className="checkout-btn">Checkout</Button>
      <Typography className="view-cart" onClick={() => navigate('/cart')}>View Cart</Typography>
    </Box>
    {!isMobile && !isTablet && (<Box><img src={subscribe} width={1000} style={{ marginLeft: "220px", paddingBottom: "20px" }} /></Box>)}
      <hr />
      <Footer />
    </Box>
    
  );
};

export default CartPage;
