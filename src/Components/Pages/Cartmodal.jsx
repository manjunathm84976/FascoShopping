import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  IconButton,
  Button,
  Checkbox,
  Divider,
  Backdrop,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import '../../Styles/cartmodal.scss';

const CartModal = ({ open, onClose }) => {
  const [cartItems, setCartItems] = useState([]);

  // Load cart items from localStorage
  useEffect(() => {
    if (open) {
      const stored = JSON.parse(localStorage.getItem('cartItems')) || [];
      setCartItems(stored);
    }
  }, [open]);

  const handleQuantityChange = (index, change) => {
    const updatedItems = [...cartItems];
    updatedItems[index].quantity = Math.max(1, updatedItems[index].quantity + change);
    setCartItems(updatedItems);
    localStorage.setItem('cartItems', JSON.stringify(updatedItems));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const amountLeft = Math.max(0, 150 - subtotal).toFixed(2);

  return (
    <>
      <Backdrop open={open} onClick={onClose} className="cart-backdrop" />

      <Box className={`cart-modal ${open ? 'open' : ''}`}>
        <div className="cart-header">
          <Typography className="cart-title" style={{fontFamily:"vokhov",fontWeight:"bold",fontSize:"20px"}}>Shopping Cart</Typography>
          <IconButton onClick={onClose}><CloseIcon /></IconButton>
        </div>

        <Typography className="shipping-text" paddingBottom={5}>
          Buy <strong>${amountLeft}</strong> More And Get <strong>Free Shipping</strong>
        </Typography>

        {/* <Divider /> */}

        <div className="cart-body">
          {cartItems.length === 0 ? (
            <Typography className="empty-text">Your cart is empty.</Typography>
          ) : (
            cartItems.map((item, i) => (
              <div key={i} className="cart-item">
                <img src={item.image} alt={item.title} className="item-image" />
                <div className="item-info">
                  <Typography className="item-title">{item.title}</Typography>
                  {/* <Typography className="item-color">Color : {item.selectedColor}</Typography> */}
                  <Typography className="item-price">${item.price.toFixed(2)}</Typography>

                  <div className="qty-controls">
                    <IconButton size="small" onClick={() => handleQuantityChange(i, -1)}>
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                    <div className="qty">{item.quantity}</div>
                    <IconButton size="small" onClick={() => handleQuantityChange(i, 1)}>
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <Divider className="divider1" />

        <div className="wrap-option">
          <Checkbox size="small" />
          <Typography>For <strong>$10.00</strong> Please Wrap The Product</Typography>
        </div>

        <Divider className="divider" />

        <div className="subtotal-row">
          <Typography className="subtotal-label">Subtotal</Typography>
          <Typography className="subtotal-value">${subtotal.toFixed(2)}</Typography>
        </div>

        <Button className="checkout-btn" fullWidth>Checkout</Button>
        <Button className="viewcart-btn" fullWidth onClick={() => {
          onClose();
          window.location.href = '/cart';
        }}>
          View Cart
        </Button>
      </Box>
    </>
  );
};

export default CartModal;
