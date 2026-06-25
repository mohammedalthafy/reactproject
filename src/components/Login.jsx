import React, { useState } from 'react';
import axios from 'axios';
import styles from '../styles/Login.module.css';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-hot-toast'; // 🌟 Import toast

const Login = ({ setAuth }) => {
  const [formData, setFormData] = useState({
    fname: '',
    Email: '',
    Password: '', 
    RememberMe: false
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || '/home';

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.fname.trim()) {
      tempErrors.fname = 'Username is required.';
    }

    if (!formData.Email.trim()) {
      tempErrors.Email = 'Email address is required.';
    } else if (!emailRegex.test(formData.Email)) {
      tempErrors.Email = 'Please enter a valid email address.';
    }

    if (!formData.Password) {
      tempErrors.Password = 'Password is required.';
    } else if (formData.Password.length < 6) {
      tempErrors.Password = 'Password must be at least 6 characters long.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error("Please clear application field validation issues."); // 🌟 Validation error toast
      return; 
    }
    
    axios.post("http://localhost:3002/postdatas", formData)
      .then(res => {
        console.log('Response:', res.data);
        if (res.data.message === "success") {
          toast.success("Welcome back! Logged in successfully."); // 🌟 Success toast
          
          localStorage.setItem('isUserAuthenticated', 'true');
          setAuth(true);
          
          navigate(redirectTo, { replace: true });
        }
      })
      .catch(err => {
        console.error('Error:', err);
        // 🌟 Rejection / Fail error toast
        toast.error(err.response?.data || "Login failed. Check your credentials.");
      });
  };

  return (
    <div className={styles.container}>
      <div className={styles.formCard}>
        <form onSubmit={handleSubmit} noValidate>
          <h2 className={styles.title}>Login</h2>

          {/* Username Field */}
          <div className={styles.inputGroup}>
            <label className={styles.label}>Username</label>
            <input 
              type="text" 
              className={`${styles.inputField} ${errors.fname ? styles.inputError : ''}`} 
              name="fname" 
              placeholder="Enter username"
              value={formData.fname} 
              onChange={handleChange}
            />
            {errors.fname && <span style={{ color: 'red', fontSize: '13px', marginTop: '4px', display: 'block' }}>{errors.fname}</span>}
          </div>

          {/* Email Field */}
          <div className={styles.inputGroup}>
            <label className={styles.label}>Email address</label>
            <input 
              type="email" 
              name="Email" 
              className={`${styles.inputField} ${errors.Email ? styles.inputError : ''}`} 
              placeholder="name@example.com"
              value={formData.Email} 
              onChange={handleChange}
            />
            {errors.Email && <span style={{ color: 'red', fontSize: '13px', marginTop: '4px', display: 'block' }}>{errors.Email}</span>}
          </div>

          {/* Password Field */}
          <div className={styles.inputGroup}>
            <label className={styles.label}>Password</label>
            <input 
              type="password" 
              className={`${styles.inputField} ${errors.Password ? styles.inputError : ''}`} 
              name="Password" 
              value={formData.Password} 
              onChange={handleChange}
            />
            {errors.Password && <span style={{ color: 'red', fontSize: '13px', marginTop: '4px', display: 'block' }}>{errors.Password}</span>}
          </div>

          {/* Checkbox Container */}
          <div className={styles.checkboxGroup}>
            <input 
              type="checkbox" 
              className={styles.checkboxInput} 
              id="RememberMe"
              name="RememberMe" 
              checked={formData.RememberMe} 
              onChange={handleChange}
            />
            <label className={styles.checkboxLabel} htmlFor="RememberMe">
              Remember Me
            </label>
          </div>

          <button type="submit" className={styles.submitBtn}>Submit</button>
        </form>
        
        <div>
          <button 
            style={{
              backgroundColor: "#4f46e5",
              color: "white",
              border: "none",
              padding: "14px",
              marginTop: "13px",
              borderRadius: "45px",
              cursor: "pointer"
            }} 
            onClick={() => {
              navigate('/Register');
            }}
          >
            Don't have an Account?
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;