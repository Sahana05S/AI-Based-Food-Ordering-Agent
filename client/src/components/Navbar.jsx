import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FaUtensils, FaShoppingCart, FaUserCircle, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const { cartCount, toggleCart, setIsAIChatOpen } = useCart();
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom sticky-top">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <FaUtensils className="text-primary fs-2 me-2" />
          <h1 className="text-primary m-0">Oasis</h1>
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarCollapse">
          <div className="navbar-nav ms-auto py-0 pe-4">
            {user && (
               <>
                 <Link to="/" className="nav-item nav-link active">Home</Link>
                 <a href="#menu" className="nav-item nav-link">Menu</a>
                 <button 
                  className="nav-item nav-link bg-transparent border-0" 
                  onClick={() => setIsAIChatOpen(true)}
                 >
                   Ask AI
                 </button>
               </>
            )}
          </div>

          {user ? (
            <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
               <span className="text-white d-flex align-items-center">
                 <FaUserCircle className="me-2 text-primary fs-5"/> 
                 Hi, {user.name}
               </span>
               <button 
                className="btn btn-primary py-2 px-4 d-flex align-items-center position-relative"
                onClick={toggleCart}
               >
                 <FaShoppingCart className="me-2" /> Cart
                 {cartCount > 0 && (
                   <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                     {cartCount}
                   </span>
                 )}
               </button>
               <button className="btn btn-outline-primary py-2 px-3" onClick={logout} title="Logout">
                 <FaSignOutAlt />
               </button>
            </div>
          ) : (
            <div className="d-flex mt-3 mt-lg-0">
               <Link to="/login" className="btn btn-primary py-2 px-4">Login</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
