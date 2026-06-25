import axios from "axios";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../CartContext";

const Productcard = ({ id, img, name, price }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [showPopup, setShowPopup] = useState(false); 
  
  const { addToCart } = useContext(CartContext);

  // 1. Standard Add to Cart Flow
  const handleAddToCart = (e) => {
    e.preventDefault(); 
    addToCart({ id, name, img, price });
    
    setShowPopup(true);
    setTimeout(() => {
      setShowPopup(false);
    }, 3500);
  };

  // 2. Direct Express Checkout Flow (Buy Now) -> Now safely redirects to Billing page first
  const handleBuyNow = (e) => {
    e.preventDefault(); // Prevents clicking through to the Details page redirect layout
    
    const isUserAuthenticated = localStorage.getItem('isUserAuthenticated') === 'true';
    
    if (!isUserAuthenticated) {
      // If not logged in, pass target route to redirect after successful authorization intercept
      navigate('/Login', { state: { from: '/bill' } });
      return;
    }

    // 💡 FIX: Instead of hitting the server API directly, construct item and push it straight into route state!
    const singleBuyNowItem = {
      _id: id,
      id: id,
      name: name,
      price: price,
      img: img,
      quantity: 1, // Defaulting single purchase selection 
    };

    // Navigate to billing screen right away without saving to DB yet
    navigate('/checkout', { state: { buyNowItem: singleBuyNowItem } });
  };

  return (
    <>
      {/* --- FIXED POPUP MODAL/TOAST --- */}
      {showPopup && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          backgroundColor: '#ffffff',
          boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.15)',
          borderRadius: '12px',
          padding: '16px 24px',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          borderLeft: '5px solid #22c55e', 
          animation: 'slideIn 0.3s ease-out'
        }}>
          <style>{`
            @keyframes slideIn {
              from { transform: translateX(100%); opacity: 0; }
              to { transform: translateX(0); opacity: 1; }
            }
          `}</style>

          <span style={{ fontSize: '1.25rem', color: '#22c55e' }}>🛒</span>
          
          <div>
            <h4 style={{ margin: '0 0 4px 0', fontSize: '1rem', color: '#111827', fontWeight: '600' }}>
              Added to Cart!
            </h4>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#6b7280' }}>
              {name} has been added successfully.
            </p>
          </div>

          <button 
            onClick={() => setShowPopup(false)}
            style={{ background: 'none', border: 'none', fontSize: '1.2rem', color: '#9ca3af', cursor: 'pointer', marginLeft: '10px', padding: '0 4px' }}
          >
            ×
          </button>
        </div>
      )}

      {/* --- PRODUCT CARD --- */}
      <div 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ 
          border: '1px solid #ddd', 
          padding: '20px',             
          borderRadius: '12px',            
          width: '260px',                  
          backgroundColor: "white", 
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: '390px', 
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
          boxShadow: isHovered ? '0 12px 20px rgba(0, 0, 0, 0.15)' : '0 4px 6px rgba(0,0,0,0.05)', 
        }}
      >
        {/* CLICKABLE UPPER AREA (IMAGE + TEXT) */}
        <Link to={`/product/${id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
          {/* Image Container */}
          <div style={{ 
            width: '100%', 
            height: '200px',               
            borderRadius: '8px',
            backgroundColor: '#f9f9f9', 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '15px',
            overflow: 'hidden'
          }}>
            <img 
              src={img} 
              alt={name} 
              style={{ 
                width: '99%',              
                height: '100%', 
                objectFit: 'contain', 
                objectPosition: 'center',
                transition: 'transform 0.3s ease',
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                cursor: 'pointer'
              }} 
            />
          </div>

          {/* Text Title */}
          <h3 style={{ 
            fontSize: '1.2rem',            
            margin: '10px 0', 
            fontWeight: '600',
            color: isHovered ? '#4f46e5' : '#333', 
            transition: 'color 0.2s ease',
            lineHeight: '1.3'
          }}>
            {name}
          </h3>
          
          <p style={{ margin: '0 0 15px 0', fontWeight: '700', fontSize: '1.1rem', color: '#111' }}>
            ${price}
          </p>
        </Link>

        {/* DOUBLE BUTTON UTILITY ROW CONTAINER */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
          
          {/* BUY NOW EXPRESS BUTTON */}
          <button
            onClick={handleBuyNow}
            style={{
              width: '100%',
              color: 'white',
              fontWeight: '700',
              backgroundColor: '#4f46e5', 
              borderRadius: "45px",
              border: "none",
              fontSize: '0.9rem',
              padding: '10px 0',
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(79, 70, 229, 0.2)',
              transition: 'background-color 0.2s'
            }}
          >
            ⚡ Buy Now
          </button>

          {/* ADD TO CART STANDARD BUTTON */}
          <button   
            style={{ 
              display: 'block', 
              width: '100%',
              color: '#475569', 
              fontWeight: '600',
              backgroundColor: '#f1f5f9',
              borderRadius: "45px",
              border: "1px solid #cbd5e1", 
              fontSize: '0.9rem',
              padding: '8px 0',
              cursor: 'pointer',
              transition: 'background-color 0.2s'
            }} 
            onClick={handleAddToCart}
          >
            Add to Bag
          </button>
        </div>
      </div>      
    </>
  );
};

export default Productcard;