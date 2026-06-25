import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ success: null, message: "" });

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatus({ success: null, message: "" });

    // Keeps alignment with your existing backend architecture (Subject + Message fields)
    const payload = {
      subject: e.target.subject.value,
      message: e.target.message.value
    };

    try {
      const response = await axios.post("http://localhost:3002/api/contact", payload, {
        withCredentials: true 
      });
      
      setStatus({ 
        success: true, 
        message: "Thank you! Your message has been safely delivered to our team." 
      });
      e.target.reset(); 
    } catch (error) {
      console.error("❌ Frontend contact form error pipeline:", error);
      setStatus({ 
        success: false, 
        message: error.response?.data?.message || "Please ensure you are logged into your account to send a message." 
      });
    } finally {
      setIsSending(false);
    }
  };

  const styles = {
    pageWrapper: {
      width: '100%',
      minHeight: '100vh',
      backgroundColor: '#f9f9f9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      boxSizing: 'border-box',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    mainContainer: { 
      width: '100%', 
      maxWidth: '1100px', 
      display: 'flex',
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: '50px',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    leftColumn: {
      flex: '1 1 450px',
      color: '#1e293b'
    },
    mainTitle: {
      fontFamily: 'Georgia, Cambria, "Times New Roman", Times, serif',
      fontSize: '3.2rem',
      fontWeight: '400',
      lineHeight: '1.15',
      margin: '0 0 24px 0',
      color: '#0f172a'
    },
    accentText: {
      color: '#a0a3a0',
      fontStyle: 'italic',
      fontWeight: '300'
    },
    mainSubtitle: {
      fontSize: '17px',
      color: '#475569',
      lineHeight: '1.6',
      marginBottom: '40px'
    },
    featureList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      marginBottom: '40px'
    },
    featureItem: {
      display: 'flex',
      gap: '14px',
      alignItems: 'start'
    },
    checkIcon: {
      backgroundColor: '#78c26a',
      color: '#ffffff',
      borderRadius: '50%',
      width: '20px',
      height: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      fontWeight: 'bold',
      flexShrink: 0,
      marginTop: '2px'
    },
    featureTitle: {
      fontWeight: '700',
      fontSize: '16px',
      color: '#1e293b',
      margin: '0 0 4px 0'
    },
    featureDesc: {
      fontSize: '14px',
      color: '#64748b',
      margin: 0,
      lineHeight: '1.5'
    },
    footerLink: {
      fontSize: '15px',
      color: '#475569'
    },
    anchor: {
      color: '#2d6a4f',
      textDecoration: 'underline',
      cursor: 'pointer',
      fontWeight: '500'
    },
    rightColumn: {
      flex: '1 1 500px',
      maxWidth: '560px'
    },
    card: { 
      backgroundColor: '#ffffff', 
      padding: '45px', 
      borderRadius: '32px', 
      border: '1px solid #eef2f6', 
      boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.05)' 
    },
    cardTitle: {
      fontFamily: 'Georgia, Cambria, "Times New Roman", Times, serif',
      fontSize: '1.85rem',
      fontWeight: '400',
      color: '#1e293b',
      margin: '0 0 30px 0'
    },
    formRow: {
      display: 'flex',
      gap: '20px',
      marginBottom: '20px',
      flexWrap: 'wrap'
    },
    formGroup: { 
      flex: '1 1 200px',
      display: 'flex',
      flexDirection: 'column'
    },
    formGroupFull: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      marginBottom: '25px'
    },
    label: { 
      fontSize: '14px', 
      fontWeight: '500', 
      color: '#475569', 
      marginBottom: '8px'
    },
    input: { 
      width: '100%', 
      padding: '13px 16px', 
      borderRadius: '12px', 
      border: '1px solid #e2e8f0', 
      fontSize: '15px', 
      color: '#334155',
      fontFamily: 'inherit', 
      boxSizing: 'border-box',
      outline: 'none',
      transition: 'all 0.2s ease',
      backgroundColor: '#ffffff'
    },
    textarea: { 
      width: '100%', 
      padding: '14px 16px', 
      borderRadius: '12px', 
      border: '1px solid #e2e8f0', 
      fontSize: '15px', 
      color: '#334155',
      fontFamily: 'inherit', 
      minHeight: '130px', 
      resize: 'vertical', 
      boxSizing: 'border-box',
      outline: 'none',
      transition: 'all 0.2s ease',
      backgroundColor: '#ffffff'
    },
    btn: { 
      width: '100%', 
      background: 'linear-gradient(180deg, #78c26a 0%, #4f9e42 100%)', 
      color: '#ffffff', 
      border: 'none', 
      padding: '15px', 
      borderRadius: '25px', 
      fontWeight: '600', 
      fontSize: '16px', 
      cursor: 'pointer', 
      transition: 'transform 0.1s ease, opacity 0.2s ease',
      boxShadow: '0 4px 12px rgba(80, 160, 65, 0.2)'
    },
    disabledBtn: { 
      width: '100%', 
      backgroundColor: '#cbd5e1', 
      color: '#94a3b8', 
      border: 'none', 
      padding: '15px', 
      borderRadius: '25px', 
      fontWeight: '600', 
      fontSize: '16px', 
      cursor: 'not-allowed' 
    },
    alertSuccess: { 
      backgroundColor: '#f0fdf4', 
      color: '#166534', 
      border: '1px solid #bbf7d0',
      padding: '14px 18px', 
      borderRadius: '12px', 
      fontSize: '14px', 
      fontWeight: '500', 
      marginBottom: '24px' 
    },
    alertError: { 
      backgroundColor: '#fef2f2', 
      color: '#991b1b', 
      border: '1px solid #fecaca',
      padding: '14px 18px', 
      borderRadius: '12px', 
      fontSize: '14px', 
      fontWeight: '500', 
      marginBottom: '24px' 
    }
  };

  const handleFocus = (e) => {
    e.target.style.borderColor = '#78c26a';
    e.target.style.boxShadow = '0 0 0 4px rgba(120, 194, 106, 0.15)';
  };

  const handleBlur = (e) => {
    e.target.style.borderColor = '#e2e8f0';
    e.target.style.boxShadow = 'none';
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.mainContainer}>
        
        {/* Left Column Section */}
        <div style={styles.leftColumn}>
          <h1 style={styles.mainTitle}>
            Talk to an<br />
            <span style={styles.accentText}>Expert</span> Today
          </h1>
          <p style={styles.mainSubtitle}>Get in touch with our team for any questions about wealth.</p>
          
          <div style={styles.featureList}>
            <div style={styles.featureItem}>
              <div style={styles.checkIcon}>✓</div>
              <div>
                <h4 style={styles.featureTitle}>Personalized Guidance from Experts</h4>
                <p style={styles.featureDesc}>Get direct access to estate planning professionals.</p>
              </div>
            </div>
            
            <div style={styles.featureItem}>
              <div style={styles.checkIcon}>✓</div>
              <div>
                <h4 style={styles.featureTitle}>Secure & Confidential Communication</h4>
                <p style={styles.featureDesc}>Your questions and data are protected with bank-grade security.</p>
              </div>
            </div>
            
            <div style={styles.featureItem}>
              <div style={styles.checkIcon}>✓</div>
              <div>
                <h4 style={styles.featureTitle}>Fast & Friendly Support</h4>
                <p style={styles.featureDesc}>Our team is ready to assist you—expect quick responses.</p>
              </div>
            </div>
          </div>

          <div style={styles.footerLink}>
            Looking for customer support? <span style={styles.anchor}>Click here</span>
          </div>
        </div>

        {/* Right Column (Form Card Component) */}
        <div style={styles.rightColumn}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Please enter your information</h3>

            {status.message && (
              <div style={status.success ? styles.alertSuccess : styles.alertError}>
                {status.message}
              </div>
            )}

            <form onSubmit={handleFormSubmit}>
              <div style={styles.formRow}>
                {/* Note: The 'subject' value input matches your API payload logic */}
                <div style={styles.formGroup}>
                  <label style={styles.label}>Subject</label>
                  <input 
                    type="text" 
                    name="subject" 
                    required 
                    style={styles.input} 
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    placeholder="Inquiry regarding..." 
                  />
                </div>
                
                {/* Visual Placeholder field to completely replicate your reference reference theme */}
                <div style={styles.formGroup}>
                  <label style={styles.label}>Company (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="Enter company" 
                    style={styles.input}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>
              </div>

              <div style={styles.formGroupFull}>
                <label style={styles.label}>Message</label>
                <textarea 
                  name="message" 
                  required 
                  style={styles.textarea} 
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  placeholder="Enter your message here..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSending} 
                style={isSending ? styles.disabledBtn : styles.btn}
                onMouseDown={(e) => !isSending && (e.currentTarget.style.transform = 'scale(0.98)')}
                onMouseUp={(e) => !isSending && (e.currentTarget.style.transform = 'scale(1)')}
              >
                {isSending ? "Sending Message..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;