import React, { useEffect, useState } from 'react';
import { Box, Typography, Grid, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import '../../Styles/wishlist.scss';

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('wishlistItems')) || [];
    setWishlist(stored);
  }, []);

  const handleRemove = (id, size, color) => {
    const updated = wishlist.filter(
      item => !(item.id === id && item.selectedSize === size && item.selectedColor === color)
    );
    localStorage.setItem('wishlistItems', JSON.stringify(updated));
    setWishlist(updated);
  };

  return (
    <Box className="wishlist-container">
      <Typography variant="h4" mb={3}>Your Wishlist</Typography>
      {wishlist.length === 0 ? (
        <Typography>Your wishlist is empty.</Typography>
      ) : (
        <Grid container spacing={3}>
          {wishlist.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Box className="wishlist-card">
                <img src={item.image} alt={item.title} className="wishlist-image" />
                <Typography fontWeight="bold">{item.title}</Typography>
                <Typography>Price: ${item.price.toFixed(2)}</Typography>
                <Typography>Size: {item.selectedSize}</Typography>
                {/* <Typography>Color: {item.selectedColor}</Typography> */}
                <Box mt={1}>
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => handleRemove(item.id, item.selectedSize, item.selectedColor)}
                  >
                    Remove
                  </Button>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default WishlistPage;
