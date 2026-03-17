import { useState, useRef } from 'react';
import { Modal, Spinner } from 'react-bootstrap';
import { FaMicrophone, FaRegClock, FaFire } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import RecommendationModal from './RecommendationModal';

const AIChatModal = () => {
  const { isAIChatOpen, setIsAIChatOpen, addToCart } = useCart();
  const { token } = useAuth();
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState('Tell us what you want to eat...');
  
  const [showRecModal, setShowRecModal] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [recTitle, setRecTitle] = useState('AI Recommendations');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Your browser doesn't support speech recognition.");
      return;
    }
    
    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setAiResponse('Listening...');
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      setAiResponse(`I heard: "${transcript}". Feel free to Ask AI!`);
    };

    recognition.onerror = (event) => {
      console.error(event.error);
      setAiResponse('Failed to hear. Try again or type.');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleAskAI = async () => {
    if (!query.trim()) return;

    setIsLoading(true);
    setAiResponse('Thinking...');
    try {
      // 1. Get Intent
      const intentRes = await fetch(`${API_URL}/api/ai/intent`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ query })
      });
      const intentData = await intentRes.json();

      if (intentData.intent === 'recommend') {
        const recRes = await fetch(`${API_URL}/api/recommend/intent`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
          },
          body: JSON.stringify(intentData.filters)
        });
        const recData = await recRes.json();

        if (recData.length === 0) {
          setAiResponse("I couldn't find items exactly matching that. Want me to just recommend some popular ones?");
        } else {
          // Format why recommended
          const matchingKeys = Object.keys(intentData.filters || {}).join(', ');
          const formattedRecs = recData.map(r => ({
            ...r,
            reason: matchingKeys ? `Matches your request for: ${matchingKeys}` : "Great choice based on your request!",
            type: "intent"
          }));
          
          setRecommendations(formattedRecs);
          setRecTitle('AI Suggested Items');
          setAiResponse(`Here are some options based on what you asked for!`);
          setShowRecModal(true);
        }

      } else if (intentData.intent === 'order') {
        const actRes = await fetch(`${API_URL}/api/action`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
          },
          body: JSON.stringify(intentData)
        });
        const actions = await actRes.json();
        
        let successCount = 0;
        let notFoundItems = [];

        actions.forEach(actionObj => {
          if (actionObj.action === 'add_item' && actionObj.resolvedItemData) {
            // we simulate adding item multiple times or adding its qty... Our context addToCart takes an item
            for (let i = 0; i < actionObj.quantity; i++) {
               addToCart(actionObj.resolvedItemData);
            }
            successCount += actionObj.quantity;
          } else if (actionObj.action === 'item_not_found') {
            notFoundItems.push(actionObj.item);
          }
        });

        let replyMsg = `I've added your items to the cart!`;
        if (notFoundItems.length > 0) {
          replyMsg = `I couldn't find these items: ${notFoundItems.join(', ')}. Would you like similar options?`;
        }
        setAiResponse(replyMsg);
      }
    } catch (error) {
      console.error(error);
      setAiResponse('Oops, something went wrong connecting to my brain.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchHistoryRecommendations = async () => {
    setIsLoading(true);
    setAiResponse('Fetching your personalized recommendations...');
    try {
      const res = await fetch(`${API_URL}/api/recommend/history`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      
      const formattedRecs = data.map(r => ({
        ...r,
        reason: "Recommended based on your past orders and preferences",
        type: "history"
      }));

      setRecommendations(formattedRecs);
      setRecTitle('Recommendations For You');
      setShowRecModal(true);
      setAiResponse('Here are your personalized recommendations!');
    } catch (error) {
       console.error(error);
       setAiResponse('Failed to fetch recommendations.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setIsAIChatOpen(false);
  };

  return (
    <>
      <Modal show={isAIChatOpen} onHide={handleClose} size="lg" centered backdropClassName="custom-backdrop">
        <Modal.Body className="p-0 border-0 bg-transparent rounded shadow-lg overflow-hidden position-relative">
          <button 
            type="button" 
            className="btn-close btn-close-white position-absolute top-0 end-0 m-3 z-3" 
            aria-label="Close" 
            onClick={handleClose}
            style={{ filter: 'invert(1) grayscale(100%) brightness(200%)' }}
          ></button>
          
          <div className="p-5" style={{ background: 'rgba(15, 23, 43, 0.95)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <div className="text-center mb-4">
              <h3 className="text-white">Ask <span className="text-primary">AI</span></h3>
              <p className={`text-white-50 ${isLoading ? 'animate-pulse' : ''}`}>{aiResponse}</p>
            </div>
            
            <div className="ai-search-box bg-transparent border-0 p-0 shadow-none">
              <div className="ai-input-group mb-4">
                <input 
                  type="text" 
                  className="ai-input" 
                  placeholder="E.g., 'Order 2 masala dosas' or 'Something spicy under ₹250'"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
                  disabled={isLoading}
                  autoFocus
                />
                <button 
                  className={`mic-btn ${isListening ? 'listening' : ''}`} 
                  onClick={startListening}
                  title="Speak your order"
                  disabled={isLoading}
                >
                  <FaMicrophone />
                </button>
              </div>
              
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <button 
                  className="btn btn-primary py-sm-3 px-sm-5 rounded-pill me-3 animated slideInLeft d-flex align-items-center"
                  onClick={handleAskAI}
                  disabled={isLoading}
                >
                  {isLoading ? <Spinner animation="border" size="sm" className="me-2" /> : null}
                  Ask AI
                </button>
                <button 
                  className="btn btn-secondary-custom px-sm-4 py-sm-3 rounded-pill animated slideInRight border-primary"
                  onClick={fetchHistoryRecommendations}
                  disabled={isLoading}
                >
                  Recommendations For You
                </button>
              </div>
              
            </div>
          </div>
        </Modal.Body>
      </Modal>

      <RecommendationModal 
        show={showRecModal} 
        handleClose={() => setShowRecModal(false)} 
        title={recTitle}
        recommendations={recommendations}
      />
    </>
  );
};

export default AIChatModal;
