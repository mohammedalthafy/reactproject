import { useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast"; // 🌟 Import toast
import styles from "../styles/Forms.module.css";

function Forms({ setAuth }) {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    fname: "",
    Email: "",
    Password: "",
    confirmPassword: "",
    state: "",
    city: "",
    Address: ""
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  }

  function validateForm() {
    const tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!values.fname.trim()) tempErrors.fname = "Name is required";

    if (!values.Email.trim()) {
      tempErrors.Email = "Email is required";
    } else if (!emailRegex.test(values.Email)) {
      tempErrors.Email = "Please enter a valid email address";
    }

    if (!values.Password) {
      tempErrors.Password = "Password is required";
    } else if (values.Password.length < 6) {
      tempErrors.Password = "Password must be at least 6 characters";
    }

    if (!values.confirmPassword) {
      tempErrors.confirmPassword = "Confirm password is required";
    } else if (values.Password !== values.confirmPassword) {
      tempErrors.confirmPassword = "Passwords do not match";
    }

    if (!values.state.trim()) tempErrors.state = "State is required";
    if (!values.city.trim()) tempErrors.city = "City is required";
    if (!values.Address.trim()) tempErrors.Address = "Address is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const isValid = validateForm();

    if (!isValid) {
      toast.error("Please fill in all required fields correctly."); // 🌟 Validation error toast
      return;
    }

    try {
      const response = await axios.post("http://localhost:3002/postdata", values);
      console.log("Registration Success!", response.data);
      
      toast.success("Registration successful! Please login."); // 🌟 Success toast
      navigate('/Login');
    } catch (err) {
      console.error("Error submitting form:", err);
      
      if (err.response && err.response.status === 400) {
        const backendMsg = err.response.data || "Email already exists";
        setErrors((prev) => ({ ...prev, Email: backendMsg }));
        toast.error(backendMsg); // 🌟 Duplicate payload error toast
      } else {
        toast.error("Server connection issue. Please try again later."); // 🌟 Error fallback toast
      }
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.formCard}>
        <form onSubmit={handleSubmit} noValidate>
          <h1 className={styles.title}>Registration</h1>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Name</label>
            <input 
              type="text" 
              name="fname" 
              className={`${styles.inputField} ${errors.fname ? styles.inputError : ''}`} 
              onChange={handleChange} 
              value={values.fname} 
            />
            {errors.fname && <span className={styles.errorText}>{errors.fname}</span>}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Email</label>
            <input 
              type="email" 
              name="Email" 
              className={`${styles.inputField} ${errors.Email ? styles.inputError : ''}`} 
              onChange={handleChange} 
              value={values.Email} 
            />
            {errors.Email && <span className={styles.errorText}>{errors.Email}</span>}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Password</label>
            <input 
              type="password" 
              name="Password" 
              className={`${styles.inputField} ${errors.Password ? styles.inputError : ''}`} 
              onChange={handleChange} 
              value={values.Password} 
            />
            {errors.Password && <span className={styles.errorText}>{errors.Password}</span>}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Confirm Password</label>
            <input 
              type="password" 
              name="confirmPassword" 
              className={`${styles.inputField} ${errors.confirmPassword ? styles.inputError : ''}`} 
              onChange={handleChange} 
              value={values.confirmPassword} 
            />
            {errors.confirmPassword && <span className={styles.errorText}>{errors.confirmPassword}</span>}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>State</label>
            <input 
              type="text" 
              name="state" 
              className={`${styles.inputField} ${errors.state ? styles.inputError : ''}`} 
              onChange={handleChange} 
              value={values.state} 
            />
            {errors.state && <span className={styles.errorText}>{errors.state}</span>}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>City</label>
            <input 
              type="text" 
              name="city" 
              className={`${styles.inputField} ${errors.city ? styles.inputError : ''}`} 
              onChange={handleChange} 
              value={values.city} 
            />
            {errors.city && <span className={styles.errorText}>{errors.city}</span>}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Address</label>
            <textarea 
              name="Address" 
              className={`${styles.inputField} ${errors.Address ? styles.inputError : ''}`} 
              onChange={handleChange} 
              value={values.Address} 
            />
            {errors.Address && <span className={styles.errorText}>{errors.Address}</span>}
          </div>

          <button type="submit" className={styles.submitBtn}>Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Forms;