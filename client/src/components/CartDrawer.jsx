import { useCart } from '../context/CartContext';
import { FaTimes, FaTrash, FaMinus, FaPlus } from 'react-icons/fa';

const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQty, cartTotal, clearCart } = useCart();

  return (
    <>
      <div 
        className={`cart-overlay ${isCartOpen ? 'show' : ''}`} 
        onClick={() => setIsCartOpen(false)}
      ></div>
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''} bg-white d-flex flex-column h-100`}>
        <div className="p-3 border-bottom d-flex justify-content-between align-items-center bg-dark text-white">
          <h5 className="m-0 text-white">Your Order</h5>
          <button 
            className="btn btn-sm btn-outline-light rounded-circle" 
            onClick={() => setIsCartOpen(false)}
          >
            <FaTimes />
          </button>
        </div>

        <div className="flex-grow-1 overflow-auto p-3">
          {cartItems.length === 0 ? (
            <div className="text-center text-muted mt-5 pt-5">
              <h5>Your cart is empty</h5>
              <p>Add some delicious meals!</p>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="d-flex align-items-center mb-3 pb-3 border-bottom">
                <img src={item.image} alt={item.name} className="cart-item-img me-3" />
                <div className="flex-grow-1">
                  <h6 className="mb-0 text-dark">{item.name}</h6>
                  <small className="text-muted">₹{item.price}</small>
                  
                  <div className="d-flex align-items-center mt-2">
                    <button className="btn btn-sm btn-outline-secondary py-0 px-2" onClick={() => updateQty(item.id, -1)}><FaMinus size={10} /></button>
                    <span className="mx-2 fw-bold">{item.qty}</span>
                    <button className="btn btn-sm btn-outline-secondary py-0 px-2" onClick={() => updateQty(item.id, 1)}><FaPlus size={10} /></button>
                  </div>
                </div>
                <div className="text-end ms-2">
                  <div className="fw-bold mb-2">₹{item.price * item.qty}</div>
                  <button className="btn btn-sm text-danger p-0" onClick={() => removeFromCart(item.id)}>
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-3 border-top bg-light mt-auto">
            <div className="d-flex justify-content-between mb-3 text-dark">
              <h5>Total:</h5>
              <h5 className="text-primary fw-bold">₹{cartTotal}</h5>
            </div>
            <button className="btn btn-primary w-100 py-2 mb-2">Checkout</button>
            <button className="btn btn-outline-danger w-100 py-2" onClick={clearCart}>Clear Cart</button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
