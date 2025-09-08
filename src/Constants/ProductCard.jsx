// import React from 'react';

// const ProductCard = ({ product }) => {
//   return (
//     <div className="product-card">
//       <img src={product.image} alt={product.title} />
//       <h4>{product.title}</h4>
//       <p className="price">${product.price.toFixed(2)}</p>
//       <div className="color-options">
//         {product.colors.map((color, idx) => (
//           <span key={idx} style={{ backgroundColor: color }}></span>
//         ))}
//       </div>
//       {product.soldOut && <div className="sold-out">SOLD OUT</div>}
//     </div>
//   );
// };

// export default ProductCard;


import React from 'react';
import { useNavigate } from 'react-router-dom';
// import './ProductCard.css'; // if you have styling here

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate('/product', { state: { product } });
  };

  return (
    <div className="product-card" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      <img src={product.image} alt={product.title} />
      <h4>{product.title}</h4>
      <p className="price">${product.price.toFixed(2)}</p>
      <div className="color-options">
        {product.colors.map((color, idx) => (
          <span key={idx} style={{ backgroundColor: color }}></span>
        ))}
      </div>
      {product.soldOut && <div className="sold-out">SOLD OUT</div>}
    </div>
  );
};

export default ProductCard;
