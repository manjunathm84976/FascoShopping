// Existing imports...
import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Button, IconButton, Grid, Divider, Rating,
  Snackbar, useMediaQuery, useTheme
} from '@mui/material';
import {
  Add, Remove, Share, CompareArrows, HelpOutline
} from '@mui/icons-material';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import StarIcon from '@mui/icons-material/Star';
import { useLocation } from 'react-router-dom';

import '../../Styles/productPage.scss';
import Payment from '../../assets/Payment.png';
import NavbarComp from '../Atoms/NavbarComp';
import separator from '../../assets/separator.png';
import peaky from '../../assets/peaky.png';
import ButtonComp from '../Atoms/ButtonComp';
import features from '../../assets/features.png';
import PromoSection from '../Molecules/PromoComp';
import subscribe from '../../assets/subscribe.png';
import Footer from '../Atoms/footer';
import CartModal from '../Pages/CartModal'; // <-- import

const ProductPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const { state } = useLocation();
  const product = state?.product;

  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [timeLeft, setTimeLeft] = useState(3600);
  const [mainImage, setMainImage] = useState(product?.image);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState('');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const wishlistItems = JSON.parse(localStorage.getItem('wishlistItems')) || [];
    const exists = wishlistItems.some(
      (p) => p.id === product.id && p.selectedSize === selectedSize && p.selectedColor === selectedColor
    );
    setIsWishlisted(exists);
  }, [product.id, selectedSize, selectedColor]);

  const formatTime = () => {
    const h = String(Math.floor(timeLeft / 3600)).padStart(2, '0');
    const m = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, '0');
    const s = String(timeLeft % 60).padStart(2, '0');
    return `${h} : ${m} : ${s}`;
  };

  const handleAddToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem('cartItems')) || [];

    const item = {
      ...product,
      selectedSize,
      selectedColor,
      quantity,
    };

    const existingIndex = existingCart.findIndex(
      (p) => p.id === product.id && p.selectedSize === selectedSize && p.selectedColor === selectedColor
    );

    if (existingIndex !== -1) {
      existingCart[existingIndex].quantity += quantity;
    } else {
      existingCart.push(item);
    }

    localStorage.setItem('cartItems', JSON.stringify(existingCart));
    setCartItems(existingCart);
    setCartModalOpen(true);
  };

  const handleToggleWishlist = () => {
    let wishlistItems = JSON.parse(localStorage.getItem('wishlistItems')) || [];

    const item = {
      ...product,
      selectedSize,
      selectedColor,
      quantity,
    };

    const index = wishlistItems.findIndex(
      (p) => p.id === product.id && p.selectedSize === selectedSize && p.selectedColor === selectedColor
    );

    if (index !== -1) {
      wishlistItems.splice(index, 1);
      setIsWishlisted(false);
      setSnackbarMsg('Removed from Wishlist');
    } else {
      wishlistItems.push(item);
      setIsWishlisted(true);
      setSnackbarMsg('Added to Wishlist');
    }

    localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
    setSnackbarOpen(true);
  };

  if (!product) return <Typography variant="h6">Product not found</Typography>;

  return (
    <Box>
      <NavbarComp />

      <Box className="product-detail">
        <Grid container justifyContent={'center'} spacing={8}>
          <Grid item xs={12} md={6}>
            <Box className="image-gallery">
              <Box className="thumbnails">
                {[...Array(5)].map((_, i) => (
                  <img
                    key={i}
                    src={product.image}
                    alt="thumbnail"
                    onClick={() => setMainImage(product.image)}
                  />
                ))}
              </Box>
              <Box className="main-image">
                <img src={mainImage} alt="main product" />
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="body2" color="text.secondary">FASCO</Typography>
            <Typography variant="h5" fontWeight="bold">{product.title}</Typography>

            <Box display="flex" alignItems="center" gap={1} mt={1}>
              <Rating value={4} readOnly size="small" />
              <Typography variant="body2">(3)</Typography>
              <IconButton onClick={handleToggleWishlist}>
                {isWishlisted ? <StarIcon color="warning" /> : <StarBorderIcon />}
              </IconButton>
            </Box>

            <Box mt={2} display="flex" alignItems="center" gap={2}>
              <Typography variant="h6" color="danger">${product.price.toFixed(2)}</Typography>
              <Typography variant="body2" sx={{ textDecoration: 'line-through' }}>$59.00</Typography>
              <Typography variant="body2" color="error">SAVE 33%</Typography>
            </Box>

            <Typography variant="body2" mt={1} color="text.secondary">
              24 people are viewing this right now
            </Typography>

            <Box className="sale-timer">
              Hurry up! Sale ends in:<strong>{formatTime()}</strong>
            </Box>

            <Typography variant="body2" color="danger" mt={1}>
              Only 9 item(s) left in stock!
            </Typography>

            <Box mt={3}>
              <Typography variant="subtitle2">Size: {selectedSize}</Typography>
              <Box display="flex" gap={1} mt={1}>
                {['M', 'L', 'XL', 'XXL'].map(size => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? 'contained' : 'outlined'}
                    size="small"
                    color='danger'
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </Button>
                ))}
              </Box>
            </Box>

            <Box mt={3}>
              <Typography variant="subtitle2">Color: </Typography>
              <Box display="flex" gap={1} mt={1}>
                {product.colors?.map((color, i) => (
                  <Box
                    key={i}
                    onClick={() => setSelectedColor(color)}
                    sx={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      backgroundColor: color,
                      border: selectedColor === color ? '2px solid black' : '1px solid #ccc',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </Box>
            </Box>

            <Box mt={3}>
              <Typography variant="subtitle2">Quantity</Typography>
              <Box display="flex" alignItems="center" gap={2} mt={1}>
                <IconButton onClick={() => setQuantity(prev => Math.max(1, prev - 1))}><Remove /></IconButton>
                <Typography>{quantity}</Typography>
                <IconButton onClick={() => setQuantity(prev => prev + 1)}><Add /></IconButton>
                <Button
                  variant="outlined"
                  color="danger"
                  fullWidth
                  sx={{ paddingY: 1.5 }}
                  onClick={handleAddToCart}
                >
                  Add to Cart
                </Button>
              </Box>
            </Box>

            <Box display="flex" gap={2} mt={2}>
              <Button startIcon={<CompareArrows />} variant="text" color='danger'>Compare</Button>
              <Button startIcon={<HelpOutline />} variant="text" color='danger'>Ask a question</Button>
              <Button startIcon={<Share />} variant="text" color='danger'>Share</Button>
            </Box>

            <Divider sx={{ marginY: 2 }} />

            <Typography variant="body2">
              <strong>Estimated Delivery:</strong> Jul 30 - Aug 03
            </Typography>
            <Typography variant="body2" mt={1}>
              <strong>Free Shipping & Returns:</strong> On all orders over $75
            </Typography>

            <Box mt={2}>
              <img src={Payment} alt="payment methods" width="100%" style={{ maxWidth: 350 }} />
            </Box>
          </Grid>
        </Grid>
      </Box>

      {!isMobile && !isTablet && (
        <Box sx={{ height: "500px", background: "#DADADA", position: "relative" }}>
          <Box><img src={separator} style={{ height: "500px", position: "absolute", left: "762px" }} /></Box>
          <Box><img src={peaky} style={{ position: "absolute", height: "500px", left: "0" }} /></Box>
          <Box padding={4}>
            <Typography className='name1'>Women Collection</Typography>
            <Typography className='name2'>Peaky Blinders</Typography>
            <Typography className='name3'>DESCRIPTION</Typography>
            <Typography className='name4'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />
              Scelerisque duis ultrices sollicitudin aliquam sem. Scelerisque <br />
              duis ultrices sollicitudin. Lorem ipsum dolor sit amet, consectetur <br />
              adipiscing elit. Scelerisque duis.
            </Typography>
            <Box display={'flex'}>
              <Typography className='size'>Size:</Typography>
              <Typography className='msize'>M</Typography>
            </Box>
            <Typography className='money'>$100.00</Typography>
            <ButtonComp className="buybtn" btnText="Buy Now" type="submit" />
          </Box>
        </Box>
      )}

      {!isMobile && !isTablet && (<Box><img src={features} style={{ width: "100%" }} /></Box>)}
      <Box><PromoSection /></Box>
      {!isMobile && !isTablet && (<Box><img src={subscribe} width={1000} style={{ marginLeft: "220px", paddingBottom: "20px" }} /></Box>)}
      <hr />
      <Footer />

      {/* Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        message={snackbarMsg}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />

      {/* Mini Cart Modal */}
      <CartModal
        open={cartModalOpen}
        onClose={() => setCartModalOpen(false)}
        cartItems={cartItems}
      />
    </Box>
  );
};

export default ProductPage;
