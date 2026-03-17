import { Modal } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import { FaTrophy, FaHistory, FaCartPlus, FaFire } from 'react-icons/fa';

const RecommendationModal = ({ show, handleClose, title = "AI Recommendations", recommendations = [] }) => {
  const { addToCart } = useCart();

  const handleAdd = (item) => {
    addToCart(item);
    handleClose(); // optionally close, depending on preference
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton className="border-bottom-0 pb-0">
        <Modal.Title className="text-primary fw-bold">
          <FaTrophy className="me-2 mb-1" />
          {title}
        </Modal.Title>
      </Modal.Header>
      
      <Modal.Body className="pt-2">
        <p className="text-muted mb-4">Here are some personalized suggestions based on your history and current mood.</p>
        
        {recommendations.length === 0 ? (
          <p className="text-center text-muted">No recommendations found. Try asking for something else!</p>
        ) : (
          <div className="row g-4">
            {recommendations.map(item => (
              <div className="col-md-4" key={item.id}>
                <div className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden">
                  <div className="position-relative">
                    <img src={item.image} alt={item.name} className="card-img-top" style={{height: '150px', objectFit: 'cover'}} />
                    <span className={`position-absolute top-0 start-0 m-2 badge ${item.type === 'history' ? 'bg-info' : 'bg-warning text-dark'}`}>
                      {item.type === 'history' ? <FaHistory className="me-1"/> : <FaFire className="me-1"/>}
                      {item.type === 'history' ? 'Past Favorite' : 'Smart Match'}
                    </span>
                  </div>
                  
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h6 className="card-title fw-bold m-0 text-dark" style={{fontSize: '0.9rem'}}>{item.name}</h6>
                      <span className="text-primary fw-bold">₹{item.price}</span>
                    </div>
                    
                    <div className="mb-2">
                      {item.tags?.slice(0, 3).map(tag => (
                        <span key={tag} className="badge bg-light text-secondary me-1 border">{tag}</span>
                      ))}
                    </div>

                    <p className="small text-muted flex-grow-1" style={{fontSize: '0.8rem'}}>
                      <em><strong className="text-dark">Why:</strong> {item.reason || 'Requested by you'}</em>
                    </p>
                    
                    <button 
                      className="btn btn-sm btn-outline-primary w-100 mt-2"
                      onClick={() => handleAdd(item)}
                    >
                      <FaCartPlus className="me-1"/> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default RecommendationModal;
