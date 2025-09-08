import React, { useState, useEffect } from 'react';
import { Box, Button, Typography, IconButton, useTheme, useMediaQuery } from '@mui/material';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import '../../../Styles/promosection.scss';

import img1 from '../../../assets/img1.png';
import img2 from '../../../assets/img2.png';
import img3 from '../../../assets/img3.png';
import ImageCarousel from '../../../Constants/pagination';

const images = [img1, img2, img3];

const PromoSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const [timer, setTimer] = useState({ days: 3, hours: 6, minutes: 5, seconds: 30 });
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  const nextIndex = (currentIndex + 1) % images.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) { minutes--; seconds = 59; }
        else if (hours > 0) { hours--; minutes = 59; seconds = 59; }
        else if (days > 0) { days--; hours = 23; minutes = 59; seconds = 59; }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box className="promo-container">
      {/* Left Side */}
      <Box className="promo-left">
        <Typography variant="h4" className="promo-title">Deals Of The Month</Typography>
        <Typography className="promo-desc">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Scelerisque duis ultrices sollicitudin aliquam sem.
        </Typography>
        <Button className="promo-button">Buy Now</Button>

        <Typography className="promo-countdown-title">Hurry, Before It’s Too Late!</Typography>
        <Box className="promo-timer">
          {['days', 'hours', 'minutes', 'seconds'].map((unit, idx) => (
            <Box key={idx} className="time-box">
              <Typography className="time-value">{String(timer[unit]).padStart(2, '0')}</Typography>
              <Typography className="time-label">
                {unit === 'days' ? 'Days' : unit.charAt(0).toUpperCase() + unit.slice(1, 2)}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Right Side - Slider */}
    {!isMobile && !isTablet && (<Box><ImageCarousel/></Box>)}
    </Box>
  );
};

export default PromoSection;
