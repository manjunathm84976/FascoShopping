import React from 'react';
import { Box, Typography } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import '../../../Styles/productcard.scss';

const ProductCard = ({ image, title, brand, price, status }) => {
  return (
    <Box className="product-card">
      <img src={image} alt={title} className="product-img" />
      <Box className="product-details">
        <Box className="product-title-rating">
          <Typography className="product-title">{title}</Typography>
          <Box className="rating">
            {Array(5).fill().map((_, i) => (
              <StarIcon key={i} className="star-icon" />
            ))}
          </Box>
        </Box>
        <Typography className="brand">{brand}</Typography>
        <Typography className="reviews">(4.1k) Customer Reviews</Typography>
        <Box className="price-status">
          <Typography className="price">${price}</Typography>
          <Typography className="status">{status}</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default ProductCard;
