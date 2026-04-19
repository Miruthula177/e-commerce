const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <h3 className="logo">GOLDEN<span>SHOP</span></h3>
          <p>The ultimate destination for premium lifestyle and electronics. Experience luxury at your fingertips.</p>
        </div>
        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            <li><a href="/shop?cat=Men">Men</a></li>
            <li><a href="/shop?cat=Women">Women</a></li>
            <li><a href="/shop?cat=Electronics">Electronics</a></li>
            <li><a href="/shop?cat=Shoes">Shoes</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Newsletter</h4>
          <p>Subscribe to get updates on new arrivals.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Your email" />
            <button className="btn btn-primary">Join</button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 GOLDENSHOP. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
