import axios from "axios";
import { useEffect, useState } from "react";

const Myorder = () => {
  const [data, setdata] = useState([]);
  const [toast, setToast] = useState({ show: false, message: "" });
  const [cancelModal, setCancelModal] = useState({ show: false, orderId: null });

  // Fetch items from backend using withCredentials cookie mapping
  useEffect(() => {
    axios.get("http://localhost:3002/order", { withCredentials: true })
      .then((res) => {
        setdata(res.data);
      })
      .catch((err) => {
        console.error("❌ Failed to query /order:", err);
      });
  }, []);

  const triggerToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 3000);
  };

  const confirmCancelOrder = () => {
    const orderId = cancelModal.orderId;
    axios.patch(`http://localhost:3002/order/${orderId}`, { status: "cancelled" }, { withCredentials: true })
      .then(() => {
        setdata(prev => prev.filter(item => item._id !== orderId));
        setCancelModal({ show: false, orderId: null }); 
        triggerToast("Order Cancelled Successfully");
      })
      .catch((err) => {
        console.error(err);
        setCancelModal({ show: false, orderId: null });
        triggerToast("Could not modify item record.");
      });
  };

  const activeOrders = data.filter(order => order.status !== "cancelled");

  const styles = {
    container: { width: '92%', maxWidth: '800px', margin: '40px auto', fontFamily: 'system-ui, sans-serif' },
    pageTitle: { fontSize: '1.8rem', fontWeight: '700', color: '#0f172a', marginBottom: '20px', borderBottom: '2px solid #007bff', paddingBottom: '10px' },
    orderCard: { backgroundColor: '#ffffff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', padding: '24px', marginBottom: '20px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '16px' },
    orderHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px' },
    orderId: { fontSize: '0.95rem', color: '#475569', margin: 0 },
    statusBadge: { backgroundColor: '#e0f2fe', color: '#0369a1', padding: '6px 14px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' },
    productItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f8fafc', padding: '14px 18px', borderRadius: '8px', border: '1px solid #e2e8f0', gap: '16px' },
    productDetailsGroup: { display: 'flex', alignItems: 'center', gap: '16px' },
    productImg: { width: '64px', height: '64px', objectFit: 'cover', borderRadius: '6px', backgroundColor: '#cbd5e1', border: '1px solid #e2e8f0' },
    productMainInfo: { display: 'flex', flexDirection: 'column', gap: '4px' },
    productName: { fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', margin: 0 },
    productQty: { fontSize: '0.85rem', color: '#64748b', margin: 0 },
    productPrice: { fontSize: '1rem', fontWeight: '700', color: '#0f172a', margin: 0 },
    shippingAddress: { backgroundColor: '#f0fdf4', padding: '14px 18px', borderRadius: '8px', fontSize: '0.9rem', color: '#166534', borderLeft: '4px solid #16a34a', display: 'flex', flexDirection: 'column', gap: '4px' },
    orderFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px', paddingTop: '15px', borderTop: '1px solid #f1f5f9' },
    totalAmount: { fontSize: '1.1rem', fontWeight: '700', color: '#0f172a', margin: 0 },
    cancelBtn: { backgroundColor: '#fff', color: '#dc2626', border: '1px solid #dc2626', padding: '10px 20px', fontWeight: '600', fontSize: '0.85rem', borderRadius: '6px', cursor: 'pointer' },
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

      {/* CANCEL MODAL */}
      {cancelModal.show && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3 style={{ margin: '0 0 10px 0', fontWeight: '700' }}>Cancel Order?</h3>
            <p style={{ color: '#475569', fontSize: '0.95rem' }}>Are you sure you want to cancel this order?</p>
            <div style={styles.modalActions}>
              <button style={styles.secondaryBtn} onClick={() => setCancelModal({ show: false, orderId: null })}>Keep Order</button>
              <button style={styles.confirmBtn} onClick={confirmCancelOrder}>Yes, Cancel</button>
            </div>
          </div>
        </div>
      )}

      <h1 style={styles.pageTitle}>My Orders</h1>

      {activeOrders.length === 0 ? (
        <div style={styles.emptyState}>
          <h3 style={{ margin: 0 }}>No active order documents found</h3>
        </div>
      ) : (
        activeOrders.map((order) => (
          <div key={order._id} style={styles.orderCard}>
            <div style={styles.orderHeader}>
              <p style={styles.orderId}>
                <strong>Order ID:</strong> #{order._id ? order._id.slice(-8).toUpperCase() : "UNKNOWN"}
              </p>
              <span style={styles.statusBadge}>{order.status || "processing"}</span>
            </div>

            <div style={styles.productItem}>
              <div style={styles.productDetailsGroup}>
                <img 
                  src={order.img || order.image || fallbackImage} 
                  alt={order.name || "Product"} 
                  style={styles.productImg} 
                />
                <div style={styles.productMainInfo}>
                  <p style={styles.productName}>{order.name || "E-Commerce Premium Asset Item"}</p>
                  <p style={styles.productQty}>Qty: {order.quantity || 1}</p>
                </div>
              </div>
              <p style={styles.productPrice}>${order.price || 0}</p>
            </div>

            {/* 💡 Display Address details dynamically passed from the Bill page data block */}
            <div style={styles.shippingAddress}>
              <span style={{ fontWeight: '700', fontSize: '0.95rem', marginBottom: '2px' }}>📍 Shipping Destination:</span>
              {order.shippingDetails ? (
                <div style={{ fontSize: '0.85rem', lineHeight: '1.4', color: '#1e4620' }}>
                  <strong>Name:</strong> {order.shippingDetails.fullName}<br />
                  <strong>Address:</strong> {order.shippingDetails.street}, {order.shippingDetails.city} - {order.shippingDetails.postalCode}<br />
                  <strong>Contact:</strong> {order.shippingDetails.phone}
                </div>
              ) : (
                <span style={{ fontSize: '0.85rem', italic: 'true' }}>Registered account default fallback channel target.</span>
              )}
            </div>

            <div style={styles.orderFooter}>
              <p style={styles.totalAmount}>
                Total: <span style={{ color: '#16a34a' }}>${((order.price || 0) * (order.quantity || 1)).toFixed(2)}</span>
              </p>
              <button style={styles.cancelBtn} onClick={() => setCancelModal({ show: true, orderId: order._id })}>
                Cancel Order
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Myorder;