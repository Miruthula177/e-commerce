import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, CreditCard, Truck } from 'lucide-react';
import axios from 'axios';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');

  const placeOrderHandler = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
      };

      await axios.post('http://localhost:5000/api/orders', {
        orderItems: cartItems,
        shippingAddress: { address, city, postalCode, country },
        paymentMethod,
        totalPrice: cartTotal,
      }, config);

      clearCart();
      navigate('/success');
    } catch (error) {
      alert('Order placement failed. Please try again.');
    }
  };

  return (
    <div className="checkout-page container">
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={placeOrderHandler}>
          <div className="checkout-section">
            <h3><Truck size={20}/> Shipping Address</h3>
            <div className="form-group">
              <label>Address</label>
              <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Postal Code</label>
                <input type="text" required value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
              </div>
            </div>
            <div className="form-group">
              <label>Country</label>
              <input type="text" required value={country} onChange={(e) => setCountry(e.target.value)} />
            </div>
          </div>

          <div className="checkout-section">
            <h3><CreditCard size={20}/> Payment Method</h3>
            <div className="payment-options">
              <label className={paymentMethod === 'Credit Card' ? 'active' : ''}>
                <input type="radio" name="payment" value="Credit Card" checked={paymentMethod === 'Credit Card'} onChange={(e) => setPaymentMethod(e.target.value)} />
                Credit Card
              </label>
              <label className={paymentMethod === 'PayPal' ? 'active' : ''}>
                <input type="radio" name="payment" value="PayPal" checked={paymentMethod === 'PayPal'} onChange={(e) => setPaymentMethod(e.target.value)} />
                PayPal
              </label>
            </div>
          </div>

          <button type="submit" className="btn btn-primary place-order-btn">
            Place Order (${cartTotal.toFixed(2)})
          </button>
        </form>

        <aside className="checkout-summary">
          <h3>Order Review</h3>
          <div className="summary-items">
            {cartItems.map(item => (
              <div key={item.product} className="summary-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <p>{item.name}</p>
                  <span>{item.qty} x ${item.price}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span>Total to pay:</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </aside>
      </div>

      <style jsx>{`
        .checkout-page { padding: 4rem 1.5rem; }
        .checkout-layout { display: grid; grid-template-columns: 1fr 380px; gap: 4rem; }
        
        .checkout-section {
          background: var(--surface-color);
          padding: 2rem;
          border-radius: 12px;
          border: 1px solid var(--border-color);
          margin-bottom: 2rem;
        }
        .checkout-section h3 { display: flex; align-items: center; gap: 0.8rem; margin-bottom: 2rem; color: var(--primary-color); }
        
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .form-group { margin-bottom: 1.2rem; }
        .form-group label { display: block; margin-bottom: 0.5rem; font-size: 0.85rem; color: var(--text-muted); }
        .form-group input {
          width: 100%;
          padding: 0.8rem;
          background: var(--bg-color);
          border: 1px solid var(--border-color);
          color: white;
          border-radius: 6px;
        }

        .payment-options { display: flex; gap: 1rem; }
        .payment-options label {
          flex: 1;
          padding: 1rem;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: var(--transition);
        }
        .payment-options label.active { border-color: var(--primary-color); background: rgba(212, 175, 55, 0.05); }

        .place-order-btn { width: 100%; padding: 1.2rem; font-size: 1.1rem; }

        .checkout-summary { background: var(--surface-color); padding: 2rem; border-radius: 12px; border: 1px solid var(--border-color); height: fit-content; }
        .summary-items { margin: 2rem 0; max-height: 400px; overflow-y: auto; }
        .summary-item { display: flex; gap: 1rem; margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color); }
        .summary-item img { width: 60px; height: 60px; object-fit: cover; border-radius: 4px; }
        .summary-item p { font-size: 0.9rem; margin-bottom: 0.2rem; }
        .summary-item span { color: var(--text-muted); font-size: 0.8rem; }
        
        .summary-total { display: flex; justify-content: space-between; font-weight: 700; font-size: 1.2rem; }

        @media (max-width: 900px) { .checkout-layout { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
};

export default Checkout;
