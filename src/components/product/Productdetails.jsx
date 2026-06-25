import { useParams, Link, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { CartContext } from "../CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState(null); 
  const [toast, setToast] = useState({ show: false, message: "" });
  const [addModal, setAddModal] = useState(false);
  const [authModal, setAuthModal] = useState(false);

  const [zoomStyle, setZoomStyle] = useState({ transformOrigin: "center center", transform: "scale(1)" });

  useEffect(() => {
    axios.get(`http://localhost:3002/registration/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const triggerToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 3000);
  };

  const handleBagActionClick = () => {
    const isUserAuthenticated = localStorage.getItem('isUserAuthenticated') === 'true';
    if (!isUserAuthenticated) {
      setAuthModal(true);
    } else {
      setAddModal(true);
    }
  };

  const handleConfirmAdd = () => {
    addToCart({ ...product, quantity });
    setAddModal(false);
    triggerToast(`${quantity}x ${product.name} successfully added to your bag!`);
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%`, transform: "scale(1.5)" });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ transformOrigin: "center center", transform: "scale(1)" });
  };

  if (loading) {
    return (
      <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'system-ui' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '60px' }}>
          <div style={{ height: '450px', backgroundColor: '#eaeaea', borderRadius: '16px', animation: 'pulse 1.5s infinite alternate' }} />
          <div>
            <div style={{ height: '32px', backgroundColor: '#eaeaea', width: '60%', marginBottom: '20px', borderRadius: '4px' }} />
            <div style={{ height: '24px', backgroundColor: '#eaeaea', width: '30%', marginBottom: '40px', borderRadius: '4px' }} />
            <div style={{ height: '150px', backgroundColor: '#eaeaea', marginBottom: '20px', borderRadius: '8px' }} />
          </div>
        </div>
        <style>{`@keyframes pulse { 0% { opacity: 0.6; } 100% { opacity: 1; } }`}</style>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'system-ui' }}>
        <h2 style={{ fontWeight: '400', color: '#111' }}>Product Not Found!</h2>
        <Link to="/product" style={{ color: '#000', textDecoration: 'underline' }}>Return to Shop</Link>
      </div>
    );
  }

  const { name, img, category, price } = product;

  const specs = product.specifications || {
    "Brand": "Premium Choice",
    "Model Number": `PC-${id.substring(0, 5).toUpperCase()}`,
    "Color": "Classic Edition",
    "Material": "High-Grade Composite",
    "Warranty": "1 Year Warranty",
    "Shipping Weight": "1.2 lbs"
  };

  const localStyles = {
    modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000, backdropFilter: 'blur(4px)' },
    modalContent: { backgroundColor: '#fff', padding: '35px 30px', borderRadius: '16px', width: '90%', maxWidth: '420px', boxShadow: '0 10px 30px rgba(0,0,0,0.15)', textAlign: 'center' },
    modalActions: { display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '24px' },
    confirmBtn: { backgroundColor: '#000', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '30px', fontWeight: '600', cursor: 'pointer', flex: 1 },
    loginRedirectBtn: { backgroundColor: '#0056b3', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '30px', fontWeight: '600', cursor: 'pointer', flex: 1 },
    secondaryBtn: { backgroundColor: '#f5f5f7', color: '#1d1d1f', border: 'none', padding: '12px 24px', borderRadius: '30px', fontWeight: '600', cursor: 'pointer', flex: 1 },
    toast: { position: 'fixed', bottom: '30px', right: '30px', backgroundColor: '#1d1d1f', color: '#fff', padding: '16px 28px', borderRadius: '12px', zIndex: 3000, boxShadow: '0 8px 24px rgba(0,0,0,0.15)', fontSize: '14px', fontWeight: '500' },
    qtyContainer: { display: 'flex', alignItems: 'center', backgroundColor: '#f5f5f7', borderRadius: '30px', width: 'fit-content', padding: '4px', marginBottom: '25px' },
    qtyBtn: { border: 'none', background: 'transparent', width: '36px', height: '36px', fontSize: '18px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#1d1d1f', fontWeight: '500' },
    accordionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 0', borderBottom: '1px solid #e5e5e5', cursor: 'pointer', fontWeight: '500', fontSize: '15px' }
  };

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', fontFamily: '"Inter", system-ui, sans-serif', color: '#1d1d1f' }}>
      
      {toast.show && <div style={localStyles.toast}>✓ {toast.message}</div>}

      {/* COMPONENT POPUP: Add to Bag Login Request */}
      {authModal && (
        <div style={localStyles.modalOverlay}>
          <div style={localStyles.modalContent}>
            <div style={{ fontSize: '42px', marginBottom: '14px' }}>🔒</div>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '22px', fontWeight: '600', color: '#000' }}>Login Required</h3>
            <p style={{ color: '#6e6e73', fontSize: '15px', lineHeight: '1.5', margin: '0 0 10px 0' }}>
              Please sign in to your account to add items and manage orders in your profile.
            </p>
            <div style={localStyles.modalActions}>
              <button style={localStyles.secondaryBtn} onClick={() => setAuthModal(false)}>Cancel</button>
              <button 
                style={localStyles.loginRedirectBtn} 
                onClick={() => { 
                  setAuthModal(false); 
                  navigate('/Login', { state: { from: window.location.pathname } }); 
                }}
              >
                Log In Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COMPONENT POPUP: Confirm Selection */}
      {addModal && (
        <div style={localStyles.modalOverlay}>
          <div style={localStyles.modalContent}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '20px', fontWeight: '600' }}>Confirm Add</h3>
            <p style={{ color: '#6e6e73', fontSize: '15px', lineHeight: '1.5', margin: 0 }}>
              Would you like to place <strong>{quantity}x {name}</strong> into your checkout profile?
            </p>
            <div style={localStyles.modalActions}>
              <button style={localStyles.secondaryBtn} onClick={() => setAddModal(false)}>Cancel</button>
              <button style={localStyles.confirmBtn} onClick={handleConfirmAdd}>Confirm</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ marginBottom: '30px', fontSize: '14px', letterSpacing: '-0.01em' }}>
        <Link to="/product" style={{ textDecoration: 'none', color: '#6e6e73' }}>Products</Link>
        <span style={{ color: '#ced4da', margin: '0 10px' }}>/</span>
        <span style={{ color: '#1d1d1f', fontWeight: '500', textTransform: 'capitalize' }}>{category}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '60px', alignItems: 'start' }}>
        <div style={{ backgroundColor: '#f8f9fa', borderRadius: '16px', padding: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'sticky', top: '40px', overflow: 'hidden' }}>
          <img 
            src={img} 
            alt={name} 
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ width: '100%', objectFit: 'contain', maxHeight: '480px', mixBlendMode: 'multiply', cursor: 'zoom-in', transition: 'transform 0.1s ease-out', ...zoomStyle }} 
          />
        </div>

        <div style={{ padding: '10px 0' }}>
          <span style={{ textTransform: 'uppercase', fontSize: '12px', fontWeight: '700', letterSpacing: '0.1em', color: '#86868b', display: 'block', marginBottom: '8px' }}>{category}</span>
          <h1 style={{ fontSize: '36px', fontWeight: '600', letterSpacing: '-0.02em', margin: '0 0 15px 0', lineHeight: '1.15', color: '#000' }}>{name}</h1>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: '15px', marginBottom: '25px' }}>
            <span style={{ fontSize: '32px', fontWeight: '500', color: '#000' }}>${price}</span>
            <span style={{ fontSize: '14px', color: '#32963d', backgroundColor: '#eaf6ec', padding: '4px 10px', borderRadius: '20px', fontWeight: '500' }}>In Stock & Ready</span>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #e5e5e5', margin: '25px 0' }} />

          <h3 style={{ fontSize: '14px', fontWeight: '600', margin: '0 0 10px 0', color: '#1d1d1f' }}>Select Quantity</h3>
          <div style={localStyles.qtyContainer}>
            <button style={localStyles.qtyBtn} onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
            <span style={{ padding: '0 12px', minWidth: '24px', textAlign: 'center', fontWeight: '600', fontSize: '15px' }}>{quantity}</span>
            <button style={localStyles.qtyBtn} onClick={() => setQuantity(q => q + 1)}>+</button>
          </div>

          <div style={{ marginBottom: '35px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', margin: '0 0 12px 0' }}>Overview</h3>
            <p style={{ fontSize: '15px', lineHeight: '1.6', color: '#48484a', margin: '0' }}>
              Beautifully built with attention to every structural detail. This piece combines a minimalist aesthetic structure with daily durability.
            </p>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', margin: '0 0 15px 0' }}>Specifications</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {Object.entries(specs).map(([key, value]) => (
                <div key={key} style={{ backgroundColor: '#f5f5f7', padding: '12px 16px', borderRadius: '8px' }}>
                  <span style={{ display: 'block', fontSize: '11px', color: '#86868b', fontWeight: '600', textTransform: 'uppercase', marginBottom: '2px' }}>{key}</span>
                  <span style={{ fontSize: '14px', color: '#1d1d1f', fontWeight: '500' }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button 
              onClick={handleBagActionClick} 
              style={{ width: '100%', padding: '16px', borderRadius: '30px', backgroundColor: '#000', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '16px', color: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            >
              Add to Bag — ${(price * quantity).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;