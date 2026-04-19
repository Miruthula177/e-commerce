import { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Filter, X } from 'lucide-react';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchTerm = queryParams.get('search') || '';
  const catParam = queryParams.get('cat') || 'All';

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    setCategory(catParam);
  }, [catParam]);

  useEffect(() => {
    let result = products;

    // Search Filter
    if (searchTerm) {
      result = result.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    // Category Filter
    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }

    // Sort
    if (sortBy === 'price-low') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    setFilteredProducts(result);
  }, [products, category, searchTerm, sortBy]);

  const categories = ['All', 'Electronics', 'Men', 'Women', 'Shoes'];

  return (
    <div className="shop-page container">
      <div className="shop-header">
        <h1>{searchTerm ? `Results for "${searchTerm}"` : 'Shop All Products'}</h1>
        <div className="shop-controls">
          <div className="sort-box">
            <span>Sort by:</span>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      <div className="shop-layout">
        <aside className="filters">
          <h3><Filter size={18}/> Categories</h3>
          <ul>
            {categories.map(cat => (
              <li 
                key={cat} 
                className={category === cat ? 'active' : ''}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </li>
            ))}
          </ul>
        </aside>

        <main className="product-results">
          {loading ? (
            <div className="loader">Loading products...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="no-results">
              <X size={48} color="var(--text-muted)" />
              <p>No products found matching your criteria.</p>
              <button className="btn btn-outline" onClick={() => {setCategory('All'); window.history.replaceState({}, '', '/shop')}}>Clear All</button>
            </div>
          ) : (
            <div className="grid grid-cols-3">
              {filteredProducts.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>

      <style jsx>{`
        .shop-page { padding: 4rem 1.5rem; }
        .shop-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1.5rem;
        }
        .shop-header h1 { font-size: 2rem; }
        .shop-controls select {
          background: var(--surface-color);
          color: white;
          border: 1px solid var(--border-color);
          padding: 0.5rem 1rem;
          border-radius: 6px;
          margin-left: 0.5rem;
          outline: none;
        }

        .shop-layout {
          display: grid;
          grid-template-columns: 250px 1fr;
          gap: 3rem;
        }

        .filters h3 {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
        }
        .filters ul li {
          padding: 0.8rem 1rem;
          border-radius: 8px;
          cursor: pointer;
          transition: var(--transition);
          margin-bottom: 0.2rem;
          color: var(--text-muted);
        }
        .filters ul li:hover {
          background: var(--surface-hover);
          color: var(--text-main);
        }
        .filters ul li.active {
          background: var(--primary-color);
          color: black;
          font-weight: 600;
        }

        .no-results {
          text-align: center;
          padding: 6rem 0;
          background: var(--surface-color);
          border-radius: 20px;
          border: 1px dashed var(--border-color);
        }
        .no-results p { margin: 1rem 0 2rem; color: var(--text-muted); }

        @media (max-width: 900px) {
          .shop-layout { grid-template-columns: 1fr; }
          .filters { display: none; } /* Could make it a horizontal scroll or modal */
        }
      `}</style>
    </div>
  );
};

export default Shop;
