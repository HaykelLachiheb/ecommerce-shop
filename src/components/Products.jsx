import { useState } from 'react';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import { useCart } from '../context/CartContext';

const Products = () => {
  const [filter, setFilter] = useState('All');
  const { addToCart } = useCart();

  const categories = ['All', ...new Set(products.map(p => p.category))];
  const filteredProducts = filter === 'All'
    ? products
    : products.filter(p => p.category === filter);

  return (
    <section className="products-section">
      <h2>Our Products</h2>
      <div className="filters">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default Products;