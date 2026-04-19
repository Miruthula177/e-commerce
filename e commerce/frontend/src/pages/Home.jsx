import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data.slice(0, 8));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Elevate Your Style With <span>GoldenShop</span></h1>
            <p>Discover our curated collection of premium electronics, fashion, and lifestyle essentials.</p>
            <div className="hero-btns">
              <Link to="/shop" className="btn btn-primary">Shop Now <ArrowRight size={18}/></Link>
              <Link to="/shop?cat=Electronics" className="btn btn-outline">Electronics</Link>
            </div>
          </motion.div>
          
          <motion.div 
            className="hero-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800" alt="Fashion Hero" />
            <div className="floating-card">
              <Zap color="var(--primary-color)" />
              <div>
                <h4>Fast Delivery</h4>
                <p>Within 24 hours</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="features container">
        <div className="feature">
          <Truck size={32} color="var(--primary-color)" />
          <h3>Free Shipping</h3>
          <p>On orders over $500</p>
        </div>
        <div className="feature">
          <Shield size={32} color="var(--primary-color)" />
          <h3>Secure Payment</h3>
          <p>100% secure checkout</p>
        </div>
        <div className="feature">
          <Zap size={32} color="var(--primary-color)" />
          <h3>Premium Quality</h3>
          <p>Handpicked products</p>
        </div>
      </section>

      {/* Categories */}
      <section className="categories container">
        <div className="section-header">
          <h2>Shop by Category</h2>
          <Link to="/shop" className="view-all">View All <ArrowRight size={16}/></Link>
        </div>
        <div className="category-grid">
          {['Electronics', 'Men', 'Women', 'Shoes'].map(cat => (
            <Link to={`/shop?cat=${cat}`} key={cat} className="category-item">
              <h3>{cat}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products container">
        <div className="section-header">
          <h2>Featured Products</h2>
        </div>
        
        {loading ? (
          <div className="loader">Loading...</div>
        ) : (
          <div className="grid grid-cols-4">
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
