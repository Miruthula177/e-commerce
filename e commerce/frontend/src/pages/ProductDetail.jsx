import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  if (loading) return <div className="loader">Loading...</div>;
  if (!product) return <div className="error">Product not found</div>;

  return (
    <div className="product-detail container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Back
      </button>

      <div className="detail-grid">
        <motion.div 
          className="detail-image"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <img src={product.image} alt={product.name} />
        </motion.div>

        <motion.div 
          className="detail-info"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <span className="detail-cat">{product.category}</span>
          <h1>{product.name}</h1>
          
          <div className="detail-rating">
            <Star size={18} fill="var(--primary-color)" stroke="none" />
            <span>{product.rating}</span>
            <span className="reviews">({product.numReviews} Verified Reviews)</span>
          </div>

          <div className="detail-price">${product.price}</div>
          
          <p className="description">{product.description}</p>

          <div className="purchase-actions">
            <div className="qty-selector">
              <span>Quantity:</span>
              <select value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                {[...Array(product.stock).keys()].map(x => (
                  <option key={x + 1} value={x + 1}>{x + 1}</option>
                ))}
              </select>
            </div>
            
            <button 
              className="btn btn-primary buy-btn"
              onClick={handleAddToCart}
            >
              <ShoppingCart size={20} /> Add to Cart
            </button>
          </div>

          <div className="trust-badges">
            <div className="badge">
              <Truck size={24} />
              <span>Fast Shipping</span>
            </div>
            <div className="badge">
              <ShieldCheck size={24} />
              <span>1 Year Warranty</span>
            </div>
            <div className="badge">
              <RefreshCcw size={24} />
              <span>30 Day Returns</span>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .product-detail { padding: 4rem 1.5rem; }
        .back-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: transparent;
          color: var(--text-muted);
          margin-bottom: 2rem;
        }
        .back-btn:hover { color: var(--primary-color); }

        .detail-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
        }
        .detail-image img {
          width: 100%;
          border-radius: 20px;
          border: 1px solid var(--border-color);
        }

        .detail-cat {
          color: var(--primary-color);
          text-transform: uppercase;
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 1px;
        }
        .detail-info h1 { font-size: 3rem; margin: 0.5rem 0 1rem; }
        
        .detail-rating {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }
        .reviews { color: var(--text-muted); font-size: 0.9rem; }

        .detail-price {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--primary-color);
          margin-bottom: 2rem;
        }
        .description {
          color: var(--text-muted);
          font-size: 1.1rem;
          margin-bottom: 3rem;
          line-height: 1.8;
        }

        .purchase-actions {
          display: flex;
          align-items: center;
          gap: 2rem;
          margin-bottom: 4rem;
          padding: 2rem 0;
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
        }
        .qty-selector { display: flex; align-items: center; gap: 1rem; }
        .qty-selector select {
          background: var(--surface-color);
          color: white;
          border: 1px solid var(--border-color);
          padding: 0.5rem 1rem;
          border-radius: 6px;
        }
        .buy-btn { flex: 1; padding: 1rem; font-size: 1.1rem; }

        .trust-badges {
          display: flex;
          justify-content: space-between;
          background: var(--surface-color);
          padding: 1.5rem;
          border-radius: 12px;
        }
        .badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-muted);
          font-size: 0.8rem;
        }

        @media (max-width: 900px) {
          .detail-grid { grid-template-columns: 1fr; }
          .detail-info h1 { font-size: 2rem; }
        }
      `}</style>
    </div>
  );
};

export default ProductDetail;
