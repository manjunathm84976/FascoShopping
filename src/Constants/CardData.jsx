import React from 'react';
import { Box, Grid } from '@mui/material';
import ProductCard from '../Components/Atoms/CardComp';

import im1 from '../assets/im1.png';
import im2 from '../assets/im2.png';
import im3 from '../assets/im3.png';
import im4 from '../assets/im4.png';
import im5 from '../assets/im5.png';
import im6 from '../assets/im6.png';
import ButtonComp from '../Components/Atoms/ButtonComp';

const products = [
  { image: im1, title: 'Shiny Dress', brand: 'Al Karam', price: '95.50', status: 'Almost Sold Out' },
  { image: im2, title: 'Long Dress', brand: 'Al Karam', price: '95.50', status: 'Almost Sold Out' },
  { image: im3, title: 'Full Sweater', brand: 'Al Karam', price: '95.50', status: 'Almost Sold Out' },
  { image: im4, title: 'White Dress', brand: 'Al Karam', price: '95.50', status: 'Almost Sold Out' },
  { image: im5, title: 'Colorful Dress', brand: 'Al Karam', price: '95.50', status: 'Almost Sold Out' },
  { image: im6, title: 'White Shirt', brand: 'Al Karam', price: '95.50', status: 'Almost Sold Out' },
];

const ProductList = () => {
  return (
    <Box className="product-list-container">
      <Grid container spacing={10} justifyContent={"center"} pt={4} pb={2} >
        {products.map((product, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <ProductCard {...product} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductList;
 