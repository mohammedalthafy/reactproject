import React, { useState } from "react";
import axios from "axios";

const Settings = () => {
  const [data, setdata] = useState({
    fname: "",
    Email: "",
    Password: "",
  });
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  function change(e) {
    setdata({
      ...data,
      [e.target.name]: e.target.value,
    });
  }

  function submit(e) {
    e.preventDefault();
    setIsUpdating(true);
    setMessage({ type: "", text: "" });

    // Target the secure endpoint without exposing database IDs in the client URL structure
    axios.put("http://localhost:3002/putdata", data, { withCredentials: true })
      .then((res) => {
        setMessage({ type: "success", text: "Profile details updated successfully!" });
        // Clear password field for security after successful save
        setdata(prev => ({ ...prev, Password: "" })); 
      })
      .catch((err) => {
        console.error("❌ Settings processing failed:", err);
        setMessage({ 
          type: "error", 
          text: err.response?.data?.message || "Failed to update profile. Please ensure you are logged in." 
        });
      })
      .finally(() => {
        setIsUpdating(false);
      });
  }

  const styles = {
    container: { width: "92%", maxWidth: "500px", margin: "50px auto", fontFamily: "system-ui, sans-serif" },
    card: { backgroundColor: "#ffffff", padding: "35px", borderRadius: "16px", border: "1px solid #e2e8f0", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" },
    title: { fontSize: "1.6rem", fontWeight: "800", marginBottom: "20px", color: "#0f172a" },
    formGroup: { marginBottom: "18px" },
    label: { display: "block", fontSize: "14px", fontWeight: "600", color: "#475569", marginBottom: "6px" },
    input: { width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px", boxSizing: "border-box" },
    btn: { width: "100%", backgroundColor: "#4f46e5", color: "#fff", border: "none", padding: "12px", borderRadius: "8px", fontWeight: "700", fontSize: "15px", cursor: "pointer", marginTop: "10px" },
    disabledBtn: { width: "100%", backgroundColor: "#94a3b8", color: "#fff", border: "none", padding: "12px", borderRadius: "8px", fontWeight: "700", fontSize: "15px", cursor: "not-allowed", marginTop: "10px" },
    alertSuccess: { backgroundColor: "#dcfce7", color: "#15803d", padding: "12px", borderRadius: "8px", fontSize: "14px", marginBottom: "15px", fontWeight: "500" },
    alertError: { backgroundColor: "#fee2e2", color: "#ef4444", padding: "12px", borderRadius: "8px", fontSize: "14px", marginBottom: "15px", fontWeight: "500" }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Account Settings</h2>

        {message.text && (
          <div style={message.type === "success" ? styles.alertSuccess : styles.alertError}>
            {message.text}
          </div>
        )}

        <form onSubmit={submit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Update Name</label>
            <input type="text" value={data.fname} name="fname" onChange={change} placeholder="New Full Name" style={styles.input} />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Update Email Address</label>
            <input type="email" value={data.Email} name="Email" onChange={change} placeholder="newemail@example.com" style={styles.input} />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Change Password</label>
            <input type="password" value={data.Password} name="Password" onChange={change} placeholder="••••••••" style={styles.input} />
          </div>

          <button type="submit" disabled={isUpdating} style={isUpdating ? styles.disabledBtn : styles.btn}>
            {isUpdating ? "Saving Changes..." : "Update Settings →"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Settings;