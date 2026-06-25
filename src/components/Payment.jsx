import React, { useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('cod'); // Default selector setup
  const [isProcessing, setIsProcessing] = useState(false);

  // Destructure route context packages safely
  const { cartItems = [], shippingDetails = null, pricing = {} } = location.state || {};

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return alert("Your order target collection is empty.");
    
    setIsProcessing(true);

    try {
      const pipelinePromises = cartItems.map(item => {
        return axios.post("http://localhost:3002/cart", {
          _id: item.productId || item._id || item.id,
          name: item.name,
          price: Number(item.price || 0),
          quantity: Number(item.quantity || 1),
          img: item.img || "",
          shippingDetails: shippingDetails,
          paymentMethod: paymentMethod // 🌟 Added paymentMethod to match your modified backend configuration
        }, { withCredentials: true });
      });

      await Promise.all(pipelinePromises);

      // Secure database confirmation complete -> Transfer layout focus directly onto Invoice Engine
      navigate('/order-success', {
        state: { cartItems, shippingDetails, pricing, paymentMethod }
      });
    } catch (err) {
      console.error("❌ Payment pipeline registration collapsed:", err);
      alert("Something went wrong processing your order.");
    } finally {
      setIsProcessing(false);
    }
  };

  const styles = {
    container: { width: '92%', maxWidth: '600px', margin: '50px auto', fontFamily: 'system-ui, sans-serif' },
    card: { backgroundColor: '#ffffff', padding: '35px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' },
    title: { fontSize: '1.6rem', fontWeight: '700', marginBottom: '20px', color: '#0f172a' },
    option: { display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', borderRadius: '10px', border: '2px solid #cbd5e1', marginBottom: '16px', cursor: 'pointer' },
    activeOption: { display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', borderRadius: '10px', border: '2px solid #4f46e5', backgroundColor: '#f5f3ff', marginBottom: '16px', cursor: 'pointer' },
    btn: { width: '100%', backgroundColor: '#4f46e5', color: '#fff', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: '700', fontSize: '16px', cursor: 'pointer', marginTop: '15px' },
    priceRow: { display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '18px', padding: '15px 0', borderTop: '1px solid #e2e8f0', marginBottom: '15px' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Select Payment Method</h2>
        
        <div style={pricing.total ? styles.priceRow : { display: 'none' }}>
          <span>Amount Due:</span>
          <span style={{ color: '#4f46e5' }}>${pricing.total?.toFixed(2)}</span>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div 
            style={paymentMethod === 'cod' ? styles.activeOption : styles.option}
            onClick={() => setPaymentMethod('cod')}
          >
            <input type="radio" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
            <div>
              <strong style={{ display: 'block', fontSize: '15px' }}>💵 Cash on Delivery (COD)</strong>
              <span style={{ fontSize: '13px', color: '#64748b' }}>Pay in cash upon arrival.</span>
            </div>
          </div>

          <div 
            style={paymentMethod === 'card' ? styles.activeOption : styles.option}
            onClick={() => setPaymentMethod('card')}
          >
            <input type="radio" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
            <div>
              <strong style={{ display: 'block', fontSize: '15px' }}>💳 Pay Now (Credit / Debit Card)</strong>
              <span style={{ fontSize: '13px', color: '#64748b' }}>Process express secure online transactions instantly.</span>
            </div>
          </div>

          <button type="submit" disabled={isProcessing} style={styles.btn}>
            {isProcessing ? "Processing Order..." : paymentMethod === 'cod' ? "Confirm Order (COD) →" : "Authorize Payment & Place Order →"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Payment;