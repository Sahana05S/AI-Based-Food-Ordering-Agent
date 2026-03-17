import { useState, useEffect } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { FaLeaf, FaPepperHot, FaStar, FaCartPlus } from 'react-icons/fa';

const Menu = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/menu`);
        setItems(response.data.data);
      } catch (error) {
        console.error('Failed to fetch menu:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const categories = ['All', ...new Set(items.map(item => item.category))];
  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div></div>;

  return (
    <div className="container py-5" id="menu">
      <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
        <h5 className="section-title ff-secondary text-center text-primary fw-normal">Food Menu</h5>
        <h1 className="mb-5">Most Popular Items</h1>
      </div>

      <div className="row justify-content-center mb-5 pb-3">
        <div className="col-12 text-center">
          <ul className="nav nav-pills d-inline-flex justify-content-center border-bottom mb-5">
            {categories.map((category, index) => (
              <li className="nav-item" key={index}>
                <button 
                  className={`d-flex align-items-center text-start mx-3 ms-0 pb-3 bg-transparent border-0 fs-5 fw-bold ${activeCategory === category ? 'text-primary border-bottom border-primary border-2' : 'text-dark'}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="row g-4">
        {filteredItems.map(item => (
          <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s" key={item.id}>
            <div className="card menu-card bg-white h-100">
              <img src={item.image} className="card-img-top" alt={item.name} />
              
              <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h5 className="card-title fw-bold m-0 text-dark">{item.name}</h5>
                  <h5 className="text-primary fw-bold m-0">₹{item.price}</h5>
                </div>
                
                <div className="mb-3">
                  {item.veg && <span className="tag-badge border border-success text-success"><FaLeaf className="me-1"/>Veg</span>}
                  {!item.veg && <span className="tag-badge border border-danger text-danger">Non-Veg</span>}
                  {item.spicy && <span className="tag-badge border border-warning text-warning"><FaPepperHot className="me-1"/>Spicy</span>}
                  {item.popular && <span className="tag-badge bg-primary text-white"><FaStar className="me-1"/>Popular</span>}
                </div>
                
                <p className="card-text text-muted small flex-grow-1">{item.description}</p>
                
                <button 
                  className="btn btn-primary w-100 mt-2"
                  onClick={() => addToCart(item)}
                >
                  <FaCartPlus className="me-2"/> Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
