import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, LogOut, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/shop?search=${keyword}`);
    } else {
      navigate('/shop');
    }
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="logo">
          GOLDEN<span>SHOP</span>
        </Link>

        <form className="search-bar" onSubmit={handleSearch}>
          <input 
            type="text" 
            placeholder="Search for products..." 
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button type="submit"><Search size={20}/></button>
        </form>

        <div className="nav-actions">
          <Link to="/shop" className="nav-link">Shop</Link>
          
          <div className="user-nav">
            {user ? (
              <div className="user-dropdown">
                <span className="welcome-msg">Hi, {user.name.split(' ')[0]} 👋</span>
                <button onClick={logout} className="logout-btn"><LogOut size={18}/></button>
              </div>
            ) : (
              <Link to="/login" className="nav-icon-link">
                <User size={24} />
              </Link>
            )}
          </div>

          <Link to="/cart" className="nav-icon-link cart-link">
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
