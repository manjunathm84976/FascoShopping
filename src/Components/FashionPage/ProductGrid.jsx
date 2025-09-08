import React, { useState } from 'react';
import ProductCard from '../../Constants/ProductCard';
import CardImg1 from '../../assets/CardImg1.png'
import CardImg2 from '../../assets/CardImg2.png'
import CardImg3 from '../../assets/CardImg3.png'
import CardImg4 from '../../assets/CardImg4.png'
import CardImg5 from '../../assets/CardImg5.png'
import CardImg6 from '../../assets/CardImg6.png'
import CardImg7 from '../../assets/CardImg7.png'
import CardImg8 from '../../assets/CardImg8.png'
import CardImg9 from '../../assets/CardImg9.png'


const products = [
  {
    title: 'Rounded Red Hat',
    price: 8,
    colors: ['#000', '#FFD700'],
    image: CardImg1,
  },
  {
    title: 'Linen-blend Shirt',
    price: 17,
    colors: ['#D3D3D3', '#FFB6C1'],
       image: CardImg2,
    
  },
  {
    title: 'Long-sleeve Coat',
    price: 106,
    colors: ['#000', '#8BC34A'],
      image: CardImg3,
  },
  {
    title: 'Boxy Denim Hat',
    price: 25,
    colors: ['#003366', '#4682B4'],
       image: CardImg4,
  },
  {
    title: 'Linen Plain Top',
    price: 25,
    colors: ['#90EE90', '#D3D3D3'],
    image: CardImg5,
  },
  {
    title: 'Oversized T-shirt',
    price: 11,
    colors: ['#DDA0DD', '#FF69B4'],
      image: CardImg6,
  },
  {
    title: 'Polarized Sunglasses',
    price: 18,
    colors: ['#000'],
     image: CardImg7,
  },
  {
    title: 'RockStar Jacket',
    price: 22,
    colors: ['#FFC0CB'],
    image: CardImg8,
  },
  {
    title: 'Dotted Black',
    price: 20,
    colors: ['#696969'],
    image: CardImg9,
  },
  {
 title: 'Dotted Black',
    price: 20,
    colors: ['#696969'],
    image: CardImg9,
  },
  {
    title: 'RockStar Jacket',
    price: 22,
    colors: ['#FFC0CB'],
    image: CardImg8,
    
  },
  {
     title: 'Polarized Sunglasses',
    price: 18,
    colors: ['#000'],
     image: CardImg7,
  },
  {
     title: 'Oversized T-shirt',
    price: 11,
    colors: ['#DDA0DD', '#FF69B4'],
      image: CardImg6,
  },
  {
    title: 'Linen Plain Top',
    price: 25,
    colors: ['#90EE90', '#D3D3D3'],
    image: CardImg5,
  },
  {
    title: 'Boxy Denim Hat',
    price: 25,
    colors: ['#003366', '#4682B4'],
       image: CardImg4,
  },
  {
    title: 'Long-sleeve Coat',
    price: 106,
    colors: ['#000', '#8BC34A'],
      image: CardImg3,
  },
  {
       title: 'Linen-blend Shirt',
    price: 17,
    colors: ['#D3D3D3', '#FFB6C1'],
       image: CardImg2,
  },
  {
  title: 'Rounded Red Hat',
    price: 8,
    colors: ['#000', '#FFD700'],
    image: CardImg1,
  },
];

const ProductGrid = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

  const totalPages = Math.ceil(products.length / productsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="product-grid-wrapper">
      <div className="product-grid">
        {currentProducts.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>

      <div className="pagination">
        <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            className={currentPage === i + 1 ? 'active' : ''}
            onClick={() => handlePageChange(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductGrid;
