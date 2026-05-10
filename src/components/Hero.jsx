import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Discover Amazing Products</h1>
        <p>Shop the latest electronics, fashion, and home essentials</p>
        <Link to="/products" className="hero-btn">Shop Now</Link>
      </div>
    </section>
  );
};

export default Hero;