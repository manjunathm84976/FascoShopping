import React from 'react';
import FilterSidebar from '../FashionPage/FilterSidebar';
import ProductGrid from '../FashionPage/ProductGrid';
import '../../Styles/fashion.scss';

const FashionPage = () => {
  return (
    <div className="fashion-container">
      <div className="fashion-header">
        <h1>Fashion</h1>
        <p>Home &gt; Fashion</p>
      </div>
      <div className="fashion-content">
        <FilterSidebar />
        <ProductGrid />
      </div>
    </div>
  );
};

export default FashionPage;
