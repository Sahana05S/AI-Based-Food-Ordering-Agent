import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const { setIsAIChatOpen } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleAskAI = () => {
    if (user) {
      setIsAIChatOpen(true);
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="container-xxl py-5 bg-dark hero-header mb-5">
      <div className="container my-5 py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="display-3 text-white animated slideInLeft">
              Order Food with <span className="text-primary">AI</span>,<br/>Not Clicks
            </h1>
            <p className="text-white animated slideInLeft mb-4 pb-2">
              Tell us what you want — spicy, budget-friendly, or your favorites. Our AI agent will handle the rest.
            </p>
            <button 
              onClick={handleAskAI} 
              className="btn btn-primary py-sm-3 px-sm-5 me-3 animated slideInLeft"
            >
              Ask AI
            </button>
          </div>
          <div className="col-lg-6 text-center text-lg-end overflow-hidden">
            <img className="img-fluid hero-img" src="/restoran-1.0.0/img/hero.png" alt="Delicious Food Spinning" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
