import React, { useState } from 'react';
import '../../Styles/testimonials.scss';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';

const ImageCarousel = ({ images }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const next = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const getClass = (index) => {
    if (index === activeIndex) return 'center';
    if (index === (activeIndex + 1) % images.length) return 'right';
    if (index === (activeIndex - 1 + images.length) % images.length) return 'left';
    return 'hidden';
  };

  return (
    <div className="carousel-container">
      <div className="carousel-track">
        {images.map((img, index) => (
          <div className={`carousel-image ${getClass(index)}`} key={index}>
            <img src={img} alt={`slide-${index}`} />
          </div>
        ))}
      </div>
      <div className="carousel-controls">
        <button onClick={prev}><ChevronLeft /></button>
        <button onClick={next}><ChevronRight /></button>
      </div>
    </div>
  );
};

export default ImageCarousel;
