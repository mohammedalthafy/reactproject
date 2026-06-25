import React, { useRef, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

const OrderSuccess = () => {
  const location = useLocation();
  const invoiceRef = useRef(null); // 🎯 Hook anchor reference point for the canvas snapshot target
  const [isGenerating, setIsGenerating] = useState(false);

  const { cartItems = [], shippingDetails = null, pricing = {}, paymentMethod = 'cod' } = location.state || {};

  const handleDownloadPDF = async () => {
    const targetElement = invoiceRef.current;
    if (!targetElement) return;

    setIsGenerating(true);
    try {
      // 📸 Snap a clean programmatic canvas capture of the receipt container element
      const canvas = await html2canvas(targetElement, {
        scale: 2, // Enhances text definition density scaling for pristine text crispness
        useCORS: true, // Safeguards dynamic asset/image loading operations over network domains
        backgroundColor: '#ffffff' // Force clean white canvas backdrop matching printable defaults
      });

      const imgData = canvas.toDataURL('image/png');
      
      // 📄 Configure standard portrait dimension parameters based on standard A4 paper format
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const a4Width = 210; // A4 layout width standard dimension marker in millimeters
      const a4Height = 297; // A4 layout height standard dimension marker in millimeters
      const calculatedImgHeight = (canvas.height * a4Width) / canvas.width;
      
      let remainingHeight = calculatedImgHeight;
      let verticalOffsetPosition = 0;

      // Render structural layout layers (accounts for standard documents or multi-page loops)
      pdf.addImage(imgData, 'PNG', 0, verticalOffsetPosition, a4Width, calculatedImgHeight);
      remainingHeight -= a4Height;

      while (remainingHeight >= 0) {
        verticalOffsetPosition = remainingHeight - calculatedImgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, verticalOffsetPosition, a4Width, calculatedImgHeight);
        remainingHeight -= a4Height;
      }

      // 💾 Command browser client wrapper to trigger downstream native filesystem storage
      pdf.save(`Receipt_Invoice_${new Date().getTime()}.pdf`);
    } catch (error) {
      console.error("❌ Failed to compile print instance target context via jsPDF:", error);
      alert("An unexpected error interrupted your download configuration compilation pipeline.");
    } finally {
      setIsGenerating(false);
    }
  };

  const styles = {
    container: { width: '92%', maxWidth: '700px', margin: '40px auto', fontFamily: 'system-ui, sans-serif' },
    card: { backgroundColor: '#ffffff', padding: '40px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' },
    successHeader: { textAlign: 'center', marginBottom: '30px' },
    badge: { display: 'inline-block', backgroundColor: '#dcfce7', color: '#15803d', padding: '8px 16px', borderRadius: '30px', fontWeight: '700', marginBottom: '15px' },
    invoiceTable: { width: '100%', borderCollapse: 'collapse', margin: '20px 0' },
    th: { textAlign: 'left', padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#475569', fontSize: '14px' },
    td: { padding: '12px', borderBottom: '1px solid #f1f5f9', fontSize: '14px' },
    calcRow: { display: 'flex', justifyContent: 'space-between', margin: '10px 0', fontSize: '14px' },
    grandTotal: { display: 'flex', justifyContent: 'space-between', fontWeight: '800', fontSize: '18px', paddingTop: '15px', borderTop: '2px dashed #cbd5e1', marginTop: '15px' },
    btnGroup: { display: 'flex', gap: '15px', marginTop: '35px' },
    printBtn: { flex: 1, backgroundColor: '#4f46e5', color: '#fff', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' },
    generatingBtn: { flex: 1, backgroundColor: '#94a3b8', color: '#fff', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: '700', cursor: 'not-allowed' },
    homeLink: { flex: 1, display: 'block', textAlign: 'center', backgroundColor: '#f1f5f9', color: '#0f172a', textDecoration: 'none', padding: '14px', borderRadius: '10px', fontWeight: '700' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        
        {/* Header Message Block (Cleanly excluded from downloaded PDF context boundaries) */}
        <div style={styles.successHeader}>
          <span style={styles.badge}>✓ Order Confirmed Successfully</span>
          <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: '800' }}>Thank you for your purchase!</h1>
          <p style={{ color: '#64748b', marginTop: '8px' }}>Your invoice document has been generated below.</p>
        </div>

        {/* 🎯 TARGET DOM COMPONENT EMBED CONTEXT CONTAINER (This area is rendered into the final PDF document) */}
        <div ref={invoiceRef} style={{ padding: '24px', border: '1px solid #cbd5e1', borderRadius: '12px', backgroundColor: '#ffffff' }}>
          <h2 style={{ fontSize: '1.4rem', borderBottom: '2px solid #4f46e5', paddingBottom: '12px', marginTop: 0, color: '#0f172a' }}>
            Official Receipt Statement
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', margin: '20px 0', fontSize: '14px' }}>
            <div>
              <strong>📄 Invoice Details:</strong>
              <p style={{ margin: '6px 0', color: '#475569' }}>Date: {new Date().toLocaleDateString()}</p>
              <p style={{ margin: '6px 0', color: '#475569' }}>Payment Status: {paymentMethod === 'cod' ? 'COD (Pending)' : 'Authorized Online'}</p>
            </div>
            <div>
              <strong>📍 Delivery Address:</strong>
              {shippingDetails ? (
                <p style={{ margin: '6px 0', color: '#475569', lineHeight: '1.4' }}>
                  <strong>{shippingDetails.fullName}</strong><br />
                  {shippingDetails.street}, {shippingDetails.city}<br />
                  {shippingDetails.postalCode} <br />
                  Phone: {shippingDetails.phone}
                </p>
              ) : (
                <p style={{ margin: '6px 0', color: '#475569', fontStyle: 'italic' }}>Default Profile Registration Address Fallback</p>
              )}
            </div>
          </div>

          <table style={styles.invoiceTable}>
            <thead>
              <tr>
                <th style={styles.th}>Product Description</th>
                <th style={{ ...styles.th, textAlign: 'center' }}>Qty</th>
                <th style={{ ...styles.th, textAlign: 'right' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item, idx) => (
                <tr key={item._id || idx}>
                  <td style={styles.td}>{item.name}</td>
                  <td style={{ ...styles.td, textAlign: 'center' }}>{item.quantity || 1}</td>
                  <td style={{ ...styles.td, textAlign: 'right' }}>${((item.price || 0) * (item.quantity || 1)).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ maxWidth: '300px', marginLeft: 'auto', marginTop: '25px' }}>
            <div style={styles.calcRow}><span>Subtotal:</span><span>${pricing.subtotal?.toFixed(2)}</span></div>
            <div style={styles.calcRow}><span>Tax (8%):</span><span>${pricing.tax?.toFixed(2)}</span></div>
            <div style={styles.calcRow}><span>Shipping:</span><span>{pricing.shipping === 0 ? "FREE" : `$${pricing.shipping?.toFixed(2)}`}</span></div>
            <div style={styles.grandTotal}><span style={{ color: '#4f46e5' }}>Total Paid:</span><span style={{ color: '#4f46e5' }}>${pricing.total?.toFixed(2)}</span></div>
          </div>
        </div>

        {/* Operational Flow Button Control Grid (Cleanly excluded from downloaded PDF context boundaries) */}
        <div style={styles.btnGroup}>
          <button 
            onClick={handleDownloadPDF} 
            disabled={isGenerating} 
            style={isGenerating ? styles.generatingBtn : styles.printBtn}
          >
            {isGenerating ? "Compiling PDF..." : "📥 Download Bill PDF"}
          </button>
          <Link to="/Product" style={styles.homeLink}>Continue Shopping</Link>
        </div>

      </div>
    </div>
  );
};

export default OrderSuccess;