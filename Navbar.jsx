import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../CartContext";

// Pass isAuthenticated and setIsAuthenticated as props from your App.js state
const Navbar = ({ isAuthenticated, setIsAuthenticated }) => {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  // Calculate total number of items in the cart dynamically
  // If your cart context stores quantities, use reduce. Otherwise, use cart.length.
  const totalCartItems = cart ? cart.length : 0;

  const handleLogout = () => {
    // If you implement JWT later, clear localStorage here:
    // localStorage.removeItem("userToken");
    setIsAuthenticated(false);
    navigate("/login"); 
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.navContainer}>
        
        {/* Brand Logo */}
        <Link to="/product" style={styles.logo}>
          VIBE<span style={styles.logoDot}>.</span>
        </Link>

        {/* Navigation Links */}
        <div style={styles.navLinks}>
          <Link to="/product" style={styles.link}>Shop</Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/order" style={styles.link}>My Orders</Link>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>Login</Link>
              <Link to="/registration" style={styles.registerBtn}>Register</Link>
            </>
          )}

          {/* Cart Icon with Live Notification Badge */}
          <Link to="/cart" style={styles.cartContainer}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="22" 
              height="22" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            
            {totalCartItems > 0 && (
              <span style={styles.badge}>{totalCartItems}</span>
            )}
          </Link>

        </div>
      </div>
    </nav>
  );
};

// Modern, high-end design matching your Product Details layout
const styles = {
  navbar: {
    backgroundColor: '#fff',
    borderBottom: '1px solid #e5e5e5',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    padding: '0 20px',
    fontFamily: '"Inter", system-ui, sans-serif',
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1200px',
    margin: '0 auto',
    height: '70px',
  },
  logo: {
    fontSize: '22px',
    fontWeight: '800',
    letterSpacing: '0.05em',
    color: '#000',
    textDecoration: 'none',
  },
  logoDot: {
    color: '#32963d', // Minimalist pop of color
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '25px',
  },
  link: {
    textDecoration: 'none',
    color: '#1d1d1f',
    fontSize: '15px',
    fontWeight: '500',
    transition: 'color 0.2s',
  },
  registerBtn: {
    textDecoration: 'none',
    color: '#fff',
    backgroundColor: '#000',
    padding: '8px 18px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'background-color 0.2s',
  },
  logoutBtn: {
    background: 'none',
    border: 'none',
    color: '#86868b',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '500',
    padding: 0,
    transition: 'color 0.2s',
  },
  cartContainer: {
    position: 'relative',
    color: '#1d1d1f',
    display: 'flex',
    alignItems: 'center',
    padding: '5px',
  },
  badge: {
    position: 'absolute',
    top: '-4px',
    right: '-4px',
    backgroundColor: '#000', // Luxury aesthetic notification bubble
    color: '#fff',
    fontSize: '11px',
    fontWeight: '600',
    borderRadius: '50%',
    width: '18px',
    height: '18px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  }
};

export default Navbar;