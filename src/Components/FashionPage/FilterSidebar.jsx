import React from 'react';

const FilterSidebar = () => {
  return (
    <div className="filter-sidebar">
      <h3>Filters</h3>

      <div className="filter-section">
        <h4>Size</h4>
        <div className="filter-buttons">
          {['S', 'M', 'L', 'XL'].map(size => (
            <button key={size}>{size}</button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Colors</h4>
        <div className="filter-colors">
          {['#f44336', '#ff9800', '#ffeb3b', '#4caf50', '#00bcd4', '#3f51b5', '#9c27b0', '#e91e63'].map(color => (
            <span key={color} style={{ backgroundColor: color }}></span>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Prices</h4>
        <ul style={{color:"#8A8A8A",font:"10px"}}>
          {['$0-$50', '$50-$100', '$100-$150', '$150-$200', '$300-$400'].map(p => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>

      <div className="filter-section">
        <h4>Brands</h4>
        <ul style={{color:"#8A8A8A"}}>
          {['Minimog', 'Retrolie Brook', 'Learts', 'Vagabond', 'Abby'].map(b => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>

      <div className="filter-section">
        <h4>Collections</h4>
        <ul style={{color:"#8A8A8A"}}>
          {['All products', 'Best sellers', 'New arrivals', 'Accessories'].map(c => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>

      <div className="filter-section">
        <h4>Tags</h4>
        <div className="filter-tags">
          {['Fashion', 'Hats', 'Sandal', 'Belt', 'Bags', 'Snacker', 'Denim', 'Sunglasses', 'Minimog'].map(t => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
