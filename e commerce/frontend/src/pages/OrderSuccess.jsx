import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const OrderSuccess = () => {
  return (
    <div className="success-page container">
      <motion.div 
        className="success-content"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 12 }}
      >
        <CheckCircle size={80} color="var(--success-color)" />
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for shopping with GoldenShop. Your order is being processed and will be delivered within 24-48 hours.</p>
        <div className="success-btns">
          <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
          <Link to="/" className="btn btn-outline">Back to Home</Link>
        </div>
      </motion.div>

      <style jsx>{`
        .success-page {
          min-height: 70vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
        .success-content {
          max-width: 600px;
          background: var(--surface-color);
          padding: 4rem;
          border-radius: 20px;
          border: 1px solid var(--border-color);
        }
        .success-content h1 { margin: 2rem 0 1rem; font-size: 2.5rem; }
        .success-content p { color: var(--text-muted); margin-bottom: 3rem; line-height: 1.6; }
        .success-btns { display: flex; gap: 1rem; justify-content: center; }
      `}</style>
    </div>
  );
};

export default OrderSuccess;
