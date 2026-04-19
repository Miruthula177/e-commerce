import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      className="product-card"
      whileHover={{ y: -10 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Link to={`/product/${product._id}`} className="card-image-link">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
          <div className="category-tag">{product.category}</div>
        </div>
      </Link>
      
      <div className="product-info">
        <Link to={`/product/${product._id}`}>
          <h3>{product.name}</h3>
        </Link>
        
        <div className="rating">
          <Star size={14} fill="var(--primary-color)" stroke="none" />
          <span>{product.rating}</span>
          <span className="reviews">({product.numReviews})</span>
        </div>

        <div className="price-row">
          <span className="price">${product.price}</span>
          <button 
            className="add-to-cart-btn"
            onClick={() => addToCart(product)}
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
