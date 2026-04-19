import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, cartTotal } = useCart();
  const navigate = useNavigate();

  const checkoutHandler = () => {
    navigate('/login?redirect=checkout');
  };

  return (
    <div className="cart-page container">
      <h1>Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <ShoppingBag size={64} color="var(--text-muted)" />
          <p>Your cart is empty.</p>
          <Link to="/shop" className="btn btn-primary">Go Shopping</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.product} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <Link to={`/product/${item.product}`}><h3>{item.name}</h3></Link>
                  <p className="item-cat">{item.category}</p>
                </div>
                <div className="item-price">${item.price}</div>
                <div className="item-qty">
                  <button onClick={() => updateQty(item.product, item.qty - 1)} disabled={item.qty <= 1}>
                    <Minus size={16}/>
                  </button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.product, item.qty + 1)}>
                    <Plus size={16}/>
                  </button>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.product)}>
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className="free">FREE</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <button className="btn btn-primary checkout-btn" onClick={checkoutHandler}>
              Proceed to Checkout <ArrowRight size={20}/>
            </button>
            <Link to="/shop" className="continue-link">Continue Shopping</Link>
          </aside>
        </div>
      )}

      <style jsx>{`
        .cart-page { padding: 4rem 1.5rem; }
        .cart-page h1 { margin-bottom: 3rem; }

        .empty-cart {
          text-align: center;
          padding: 6rem 0;
          background: var(--surface-color);
          border-radius: 20px;
        }
        .empty-cart p { margin: 1.5rem 0 2rem; color: var(--text-muted); font-size: 1.2rem; }

        .cart-layout {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: 3rem;
        }

        .cart-items {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .cart-item {
          display: grid;
          grid-template-columns: 100px 1fr 100px 120px 50px;
          align-items: center;
          gap: 2rem;
          background: var(--surface-color);
          padding: 1.5rem;
          border-radius: 12px;
          border: 1px solid var(--border-color);
        }
        .cart-item img {
          width: 100%;
          height: 100px;
          object-fit: cover;
          border-radius: 8px;
        }
        .item-details h3 { font-size: 1.1rem; margin-bottom: 0.3rem; }
        .item-cat { font-size: 0.8rem; color: var(--primary-color); text-transform: uppercase; }
        .item-price { font-weight: 700; font-size: 1.1rem; }
        
        .item-qty {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: var(--bg-color);
          padding: 0.5rem;
          border-radius: 6px;
          justify-content: center;
        }
        .item-qty button { background: transparent; color: var(--text-muted); }
        .item-qty button:disabled { opacity: 0.3; cursor: not-allowed; }

        .remove-btn { background: transparent; color: var(--text-muted); }
        .remove-btn:hover { color: var(--error-color); }

        .cart-summary {
          background: var(--surface-color);
          padding: 2rem;
          border-radius: 12px;
          border: 1px solid var(--border-color);
          height: fit-content;
        }
        .cart-summary h3 { margin-bottom: 2rem; }
        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1.2rem;
          color: var(--text-muted);
        }
        .summary-row.total {
          border-top: 1px solid var(--border-color);
          padding-top: 1.2rem;
          margin-top: 1.2rem;
          font-weight: 700;
          color: var(--text-main);
          font-size: 1.25rem;
        }
        .free { color: var(--success-color); font-weight: 600; }
        .checkout-btn { width: 100%; margin-top: 2rem; padding: 1rem; }
        .continue-link {
          display: block;
          text-align: center;
          margin-top: 1.5rem;
          font-size: 0.9rem;
          color: var(--text-muted);
        }
        .continue-link:hover { color: var(--primary-color); }

        @media (max-width: 1024px) {
          .cart-layout { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .cart-item {
            grid-template-columns: 80px 1fr 80px;
          }
          .item-qty, .remove-btn { grid-column: span 3; }
        }
      `}</style>
    </div>
  );
};

export default Cart;
