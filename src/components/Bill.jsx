import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { CartContext } from './CartContext'; 

const Bill = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const { addToCart, decreaseQuantity } = useContext(CartContext);
  
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState({ fullName: '', street: '', city: '', postalCode: '', phone: '' });

  useEffect(() => {
    if (location.state?.cartCheckoutItems) {
      setCartItems(location.state.cartCheckoutItems);
      setLoading(false);
    } else if (location.state?.buyNowItem) {
      // 🌟 This seamlessly captures the item sent via navigation state from Cancelled.jsx
      setCartItems([location.state.buyNowItem]);
      setLoading(false);
    } else {
      axios.get("http://localhost:3002/order", { withCredentials: true })
        .then((res) => {
          const pending = res.data.filter(item => item.status === "active");
          setCartItems(pending);
          setLoading(false);
        })
        .catch((err) => {
          console.error("❌ Error loading checkout workflow items:", err);
          setLoading(false);
        });
    }
  }, [location.state]);

  const handleIncreaseQty = (item, targetId) => {
    // Optional: Only invoke context dispatch actions if you want the global cart state synchronized
    addToCart(item);

    setCartItems(prev => prev.map(i => {
      const currentId = i.productId || i.id || i._id;
      return currentId === targetId ? { ...i, quantity: (i.quantity || 1) + 1 } : i;
    }));
  };

  const handleDecreaseQty = (targetId) => {
    const targetItem = cartItems.find(i => (i.productId || i.id || i._id) === targetId);
    if (!targetItem || targetItem.quantity <= 1) return;

    // Optional: Only invoke context dispatch actions if you want the global cart state synchronized
    decreaseQuantity(targetId);

    setCartItems(prev => prev.map(i => {
      const currentId = i.productId || i.id || i._id;
      return currentId === targetId ? { ...i, quantity: i.quantity - 1 } : i;
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + ((item.price || 0) * (item.quantity || 1)), 0);
  const tax = subtotal * 0.08;
  const shipping = subtotal > 180 || subtotal === 0 ? 0 : 15.00;
  const total = subtotal + tax + shipping;

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    
    const customAddressProvided = address.fullName.trim() && address.street.trim();
    const shippingDetails = customAddressProvided ? {
      fullName: address.fullName,
      street: address.street,
      city: address.city || "N/A",
      postalCode: address.postalCode || "N/A",
      phone: address.phone || "N/A"
    } : null;

    navigate('/payment', {
      state: {
        cartItems,
        shippingDetails,
        pricing: { subtotal, tax, shipping, total }
      }
    });
  };

  const styles = {
    container: { width: '92%', maxWidth: '1100px', margin: '40px auto', fontFamily: 'system-ui, sans-serif' },
    gridContainer: { display: 'grid', gridTemplateColumns: '1fr 420px', gap: '35px' },
    card: { backgroundColor: '#ffffff', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' },
    summarySticky: { height: 'fit-content', position: 'sticky', top: '100px' },
    heading: { fontSize: '1.4rem', fontWeight: '700', color: '#0f172a', marginBottom: '8px', paddingBottom: '12px' },
    subLabel: { fontSize: '0.85rem', color: '#64748b', marginTop: '-10px', marginBottom: '24px', display: 'block' },
    inputGroup: { marginBottom: '18px', display: 'flex', flexDirection: 'column', gap: '6px' },
    input: { padding: '12px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' },
    itemRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #f1f5f9' },
    calcRow: { display: 'flex', justifyContent: 'space-between', margin: '12px 0', fontSize: '14px', color: '#475569' },
    totalRow: { display: 'flex', justifyContent: 'space-between', marginTop: '16px', paddingTop: '16px', borderTop: '2px dashed #cbd5e1', fontSize: '1.25rem', fontWeight: '800' },
    actionBtn: { width: '100%', backgroundColor: '#000000', color: '#fff', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: '700', cursor: 'pointer', marginTop: '20px' },
    qtyContainer: { display: 'flex', alignItems: 'center', backgroundColor: '#f1f5f9', borderRadius: '20px', padding: '2px 6px', width: 'fit-content', marginTop: '8px' },
    qtyBtn: { border: 'none', background: 'transparent', width: '24px', height: '24px', cursor: 'pointer', fontSize: '16px', fontWeight: '700', color: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    qtyDisplay: { padding: '0 8px', fontSize: '13px', fontWeight: '700', minWidth: '16px', textAlign: 'center', color: '#334155' }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading checkout parameters...</div>;

  return (
    <div style={styles.container}>
      <form onSubmit={handleProceedToPayment} style={styles.gridContainer}>
        
        {/* LEFT COMPONENT COLUMN: Delivery Address Profiling */}
        <div style={styles.card}>
          <h2 style={styles.heading}>Shipping Destination</h2>
          <span style={styles.subLabel}>💡 Leave fields blank to use your default account registration profile address.</span>
          
          <div style={styles.inputGroup}>
            <label style={{ fontSize: '13px', fontWeight: '600' }}>Recipient Full Name</label>
            <input type="text" name="fullName" value={address.fullName} onChange={handleInputChange} style={styles.input} placeholder="e.g. John Doe" />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={{ fontSize: '13px', fontWeight: '600' }}>Delivery Street Address</label>
            <input type="text" name="street" value={address.street} onChange={handleInputChange} style={styles.input} placeholder="e.g. 123 Main St, Apt 4B" />
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={styles.inputGroup}>
              <label style={{ fontSize: '13px', fontWeight: '600' }}>City</label>
              <input type="text" name="city" value={address.city} onChange={handleInputChange} style={styles.input} placeholder="e.g. New York" />
            </div>
            <div style={styles.inputGroup}>
              <label style={{ fontSize: '13px', fontWeight: '600' }}>Postal Code / ZIP</label>
              <input type="text" name="postalCode" value={address.postalCode} onChange={handleInputChange} style={styles.input} placeholder="e.g. 10001" />
            </div>
          </div>
          
          <div style={styles.inputGroup}>
            <label style={{ fontSize: '13px', fontWeight: '600' }}>Contact Mobile Number</label>
            <input type="tel" name="phone" value={address.phone} onChange={handleInputChange} style={styles.input} placeholder="e.g. +1234567890" />
          </div>
        </div>

        {/* RIGHT COMPONENT COLUMN: Dynamic Item Summary & Live Totals */}
        <div style={{ ...styles.card, ...styles.summarySticky }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#0f172a', marginBottom: '24px', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px' }}>Order Summary</h2>
          <div>
            {cartItems.map((item, index) => {
              const currentId = item.productId || item.id || item._id;
              
              return (
                <div key={currentId || index} style={styles.itemRow}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    {item.img && <img src={item.img} alt={item.name} style={{ width: '40px', height: '40px', objectFit: 'contain' }} />}
                    <div>
                      <p style={{ margin: 0, fontWeight: '600', fontSize: '14px' }}>{item.name}</p>
                      
                      <div style={styles.qtyContainer}>
                        <button 
                          type="button" 
                          style={styles.qtyBtn} 
                          onClick={() => handleDecreaseQty(currentId)}
                          disabled={(item.quantity || 1) <= 1}
                        >
                          −
                        </button>
                        <span style={styles.qtyDisplay}>{item.quantity || 1}</span>
                        <button 
                          type="button" 
                          style={styles.qtyBtn} 
                          onClick={() => handleIncreaseQty(item, currentId)}
                        >
                          +
                        </button>
                      </div>

                    </div>
                  </div>
                  <span style={{ fontWeight: '600', fontSize: '14px' }}>
                    ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: '24px' }}>
            <div style={styles.calcRow}><span>Cart Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div style={styles.calcRow}><span>Estimated Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
            <div style={styles.calcRow}><span>Shipping Premium</span><span style={{ color: shipping === 0 ? '#16a34a' : '#475569' }}>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span></div>
            <div style={styles.totalRow}><span>Grand Total Due</span><span style={{ color: '#4f46e5' }}>${total.toFixed(2)}</span></div>
          </div>
          
          <button type="submit" style={styles.actionBtn}>Proceed to Payment →</button>
        </div>
        
      </form>
    </div>
  );
};

export default Bill;