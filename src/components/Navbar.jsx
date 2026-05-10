import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { cart, setIsCartOpen } = useCart();
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">ShopHub</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
        </div>
        <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{itemCount}</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;