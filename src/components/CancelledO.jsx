import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom"; 
import { CartContext } from "./CartContext"; 

const Cancelled = () => {
  const navigate = useNavigate(); 
  const [data, setdata] = useState([]);
  const [toast, setToast] = useState({ show: false, message: "" });
  const [clearModal, setClearModal] = useState(false);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    axios.get("http://localhost:3002/order", { withCredentials: true })
      .then((res) => {
        setdata(res.data);
      })
      .catch((err) => {
        console.error("❌ Failed to query cancelled history:", err);
      });
  }, []);

  const triggerToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 3000);
  };

  const confirmClearHistory = () => {
    axios.delete("http://localhost:3002/order", { data: { status: "cancelled" }, withCredentials: true })
      .then(() => {
        setdata(prev => prev.filter(order => order.status !== "cancelled")); 
        setClearModal(false); 
        triggerToast("Cancelled orders cleared!");
      })
      .catch((err) => console.error(err));
  };

  const handleReorder = (order) => {
    const reorderPayload = {
      _id: order.productId || order._id, 
      name: order.name,
      price: order.price,
      quantity: order.quantity || 1,
      img: order.img || order.image, 
    };

    // 🌟 FIXED: Navigating to '/checkout' instead of '/bill' to match App.jsx perfectly!
    navigate('/checkout', { 
      state: { buyNowItem: reorderPayload } 
    });
  };

  const cancelledOrders = data.filter(order => order.status === "cancelled");

  const styles = {
    container: { width: '92%', maxWidth: '800px', margin: '40px auto', fontFamily: 'system-ui, sans-serif' },
    pageTitle: { fontSize: '1.8rem', fontWeight: '700', color: '#0f172a', marginBottom: '20px', borderBottom: '2px solid #007bff', paddingBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    clearBtn: { backgroundColor: '#fff', color: '#dc2626', border: '1px solid #fee2e2', padding: '8px 16px', fontWeight: '600', fontSize: '0.85rem', borderRadius: '6px', cursor: 'pointer' },
    orderCard: { backgroundColor: '#ffffff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', padding: '24px', marginBottom: '20px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '16px' },
    orderHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px' },
    orderId: { fontSize: '0.95rem', color: '#475569', margin: 0 },
    cancelledBadge: { backgroundColor: '#fee2e2', color: '#b91c1c', padding: '6px 14px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' },
    productItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f8fafc', padding: '14px 18px', borderRadius: '8px', border: '1px solid #e2e8f0', gap: '16px' },
    productDetailsGroup: { display: 'flex', alignItems: 'center', gap: '16px' },
    productImg: { width: '64px', height: '64px', objectFit: 'cover', borderRadius: '6px', backgroundColor: '#cbd5e1', border: '1px solid #e2e8f0' },
    productMainInfo: { display: 'flex', flexDirection: 'column', gap: '4px' },
    productName: { fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', margin: 0 },
    productQty: { fontSize: '0.85rem', color: '#64748b', margin: 0 },
    productPrice: { fontSize: '1rem', fontWeight: '700', color: '#0f172a', margin: 0 },
    orderFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px', paddingTop: '15px', borderTop: '1px dashed #cbd5e1' },
    totalAmount: { fontSize: '1.1rem', fontWeight: '700', color: '#0f172a', margin: 0 },
    reorderBtn: { backgroundColor: '#007bff', color: '#fff', border: 'none', padding: '10px 20px', fontWeight: '600', fontSize: '0.85rem', borderRadius: '6px', cursor: 'pointer' },
    emptyState: { textAlign: 'center', padding: '40px 20px', color: '#64748b', backgroundColor: '#ffffff', borderRadius: '12px', border: '1px dashed #cbd5e1' },
    modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000, backdropFilter: 'blur(4px)' },
    modalContent: { backgroundColor: '#fff', padding: '28px', borderRadius: '16px', width: '90%', maxWidth: '400px', textAlign: 'center' },
    modalActions: { display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '24px' },
    confirmBtn: { backgroundColor: '#dc2626', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: '600', flex: 1 },
    secondaryBtn: { backgroundColor: '#f1f5f9', color: '#334155', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: '600', flex: 1 },
    toast: { position: 'fixed', top: '20px', right: '20px', backgroundColor: '#0f172a', color: '#fff', padding: '14px 28px', borderRadius: '8px', zIndex: 3000, fontWeight: '600' }
  };

  const fallbackImage = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&auto=format&fit=crop&q=60";

  return (
    <div style={styles.container}>
      {toast.show && <div style={styles.toast}>✓ {toast.message}</div>}

      {/* CLEAR MODAL */}
      {clearModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3 style={{ margin: '0 0 10px 0', color: '#dc2626', fontWeight: '700' }}>Clear Logs?</h3>
            <p style={{ color: '#475569' }}>Permanently remove logs?</p>
            <div style={styles.modalActions}>
              <button style={styles.secondaryBtn} onClick={() => setClearModal(false)}>Go Back</button>
              <button style={styles.confirmBtn} onClick={confirmClearHistory}>Yes, Clear</button>
            </div>
          </div>
        </div>
      )}

      <h1 style={styles.pageTitle}>
        Cancelled History Log
        {cancelledOrders.length > 0 && (
          <button style={styles.clearBtn} onClick={() => setClearModal(true)}>Clear History</button>
        )}
      </h1>

      {cancelledOrders.length === 0 ? (
        <div style={styles.emptyState}><p style={{ margin: 0 }}>No cancelled logs found.</p></div>
      ) : (
        cancelledOrders.map((order) => (
          <div key={order._id} style={{ ...styles.orderCard, opacity: 0.85, backgroundColor: '#f8fafc' }}>
            <div style={styles.orderHeader}>
              <p style={styles.orderId}><strong>Order ID:</strong> #{order._id ? order._id.slice(-8).toUpperCase() : "UNKNOWN"}</p>
              <span style={styles.cancelledBadge}>Cancelled</span>
            </div>
            
            <div style={styles.productItem}>
              <div style={styles.productDetailsGroup}>
                <img 
                  src={order.img || order.image || fallbackImage} 
                  alt={order.name || "Product"} 
                  style={{...styles.productImg, filter: 'grayscale(60%)'}} 
                />
                <div style={styles.productMainInfo}>
                  <p style={{ ...styles.productName, textDecoration: 'line-through', color: '#64748b' }}>
                    {order.name || "E-Commerce Premium Asset Item"}
                  </p>
                  <p style={styles.productQty}>Qty: {order.quantity || 1}</p>
                </div>
              </div>
              <p style={styles.productPrice}>${order.price || 0}</p>
            </div>

            <div style={styles.orderFooter}>
              <p style={styles.totalAmount}>
                Total: <span style={{ color: '#64748b' }}>${((order.price || 0) * (order.quantity || 1)).toFixed(2)}</span>
              </p>
              <button style={styles.reorderBtn} onClick={() => handleReorder(order)}>
                Reorder Item
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Cancelled;