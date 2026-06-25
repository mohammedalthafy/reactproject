import React, { useState, useContext } from 'react'; // 🌟 Import useContext
import { Routes, Route, NavLink, Navigate, useNavigate, useLocation } from "react-router-dom";
import axios from 'axios';
import { Toaster } from 'react-hot-toast'; 
import { CartContext } from './components/CartContext.jsx'; // 🌟 Import your global CartContext
import Home from './components/Home';
import Login from './components/Login';
import Forms from './components/Forms';
import Products from './components/product/Products';
import ProductDetails from './components/product/Productdetails';
import About from './components/About';
import Addcart from './components/Addcart';
import Dashboard from './components/Dashboard';
import Dashboardcon from './components/Dashboardcon';
import Settings from './components/settings';
import Myorder from './components/Myorde';
import CancelledOrders from './components/CancelledO'; 
import Billing from './components/Bill'; 
import Payment from './components/Payment'; 
import OrderSuccess from './components/OrderSuccess'; 
import Contact from './components/Contact';
import './App.css';

axios.defaults.withCredentials = true;

const ProtectedRoute = ({ isAuthenticated, children }) => {
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/Login" state={{ from: location.pathname }} replace />;
  }
  return children;
};

function App() {
  const navigate = useNavigate();
  
  // 🌟 Extract cart data from your global context framework
  const { cart } = useContext(CartContext);

  // 🌟 Calculate total aggregate units inside the cart array
  const totalCartItems = cart.reduce((total, item) => total + (item.quantity || 1), 0);
  
  const [logedin, islogedin] = useState(() => {
    return localStorage.getItem('isUserAuthenticated') === 'true';
  });

  const [navAuthModal, setNavAuthModal] = useState(false);
  const [redirectTarget, setRedirectTarget] = useState('/dashboard');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navLinkStyle = ({ isActive }) => ({
    fontWeight: '700',
    fontSize: '16px',
    textDecoration: 'none',
    color: isActive ? '#4f46e5' : '#475569',
    position: 'relative',
    padding: '10px 14px',
    borderRadius: '8px',
    backgroundColor: isActive ? '#f0fdf4' : 'transparent', 
    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    borderBottom: isActive ? '2px solid #4f46e5' : '2px solid transparent',
  });

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:3002/logout");
      localStorage.removeItem('isUserAuthenticated');
      islogedin(false);
      navigate('/Login');
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const handleProtectedNavClick = (e, targetPath) => {
    if (!logedin) {
      e.preventDefault(); 
      setRedirectTarget(targetPath); 
      setNavAuthModal(true); 
      setDropdownOpen(false);
      return false;
    }
    return true;
  };

  const dropdownStyles = {
    wrapper: { position: 'relative', display: 'inline-block' },
    triggerButton: {
      background: 'none',
      border: 'none',
      fontWeight: '700',
      fontSize: '16px',
      color: '#475569',
      padding: '10px 14px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      borderRadius: '8px',
      transition: 'all 0.2s'
    },
    menu: {
      position: 'absolute',
      top: '120%',
      right: '0',
      backgroundColor: '#ffffff',
      minWidth: '200px',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      borderRadius: '14px',
      padding: '10px',
      border: '1px solid #e2e8f0',
      display: dropdownOpen ? 'flex' : 'none',
      flexDirection: 'column',
      gap: '6px',
      zIndex: 1000,
    },
    item: {
      padding: '12px 16px',
      fontSize: '14px',
      fontWeight: '600',
      color: '#475569',
      textDecoration: 'none',
      borderRadius: '10px',
      transition: 'all 0.2s',
    }
  };

  const localModalStyles = {
    overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15, 23, 42, 0.3)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, backdropFilter: 'blur(8px)' },
    content: { backgroundColor: '#fff', padding: '40px', borderRadius: '20px', width: '90%', maxWidth: '400px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)', textAlign: 'center', fontFamily: 'system-ui' },
    actions: { display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '28px' },
    primaryBtn: { backgroundColor: '#4f46e5', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '10px', fontWeight: '600', cursor: 'pointer', flex: 1, boxShadow: '0 4px 12px rgba(79, 70, 229, 0.2)' },
    secondaryBtn: { backgroundColor: '#f1f5f9', color: '#475569', border: 'none', padding: '12px 24px', borderRadius: '10px', fontWeight: '600', cursor: 'pointer', flex: 1 }
  };

  return (
    <div style={{ backgroundColor: "#f8fafc", minHeight: "100vh", fontFamily: "system-ui" }}>
      
      <style>{`
        .custom-nav-item:hover {
          color: #4f46e5 !important;
          background-color: #f1f5f9;
        }
        .custom-dropdown-item:hover {
          background-color: #f8fafc !important;
          color: #4f46e5 !important;
          transform: translateX(4px);
        }
        .nav-btn-login:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(79, 70, 229, 0.3) !important;
        }
        .nav-btn-logout:hover {
          transform: translateY(-2px);
          background-color: #fff5f5 !important;
          box-shadow: 0 6px 16px rgba(239, 68, 68, 0.15) !important;
        }
        /* 🌟 Pulse notification keyframes for addition indicators */
        @keyframes popIn {
          0% { transform: scale(0.6); }
          80% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
        .cart-badge-anim {
          animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
      `}</style>

      <Toaster position="top-right" reverseOrder={false} />

      {navAuthModal && (
        <div style={localModalStyles.overlay}>
          <div style={localModalStyles.content}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔒</div>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '24px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px' }}>Login to Continue</h3>
            <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.6', margin: '0' }}>
              You need to be signed into your account to view this private workspace.
            </p>
            <div style={localModalStyles.actions}>
              <button style={localModalStyles.secondaryBtn} onClick={() => setNavAuthModal(false)}>Cancel</button>
              <button 
                style={localModalStyles.primaryBtn} 
                onClick={() => { 
                  setNavAuthModal(false); 
                  navigate('/Login', { state: { from: redirectTarget } }); 
                }}
              >
                Log In Now
              </button>
            </div>
          </div>
        </div>
      )}

      <nav 
        className="navbar navbar-expand-lg px-5 sticky-top z-3" 
        style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.85)', 
          backdropFilter: 'blur(16px)', 
          borderBottom: '1px solid #e2e8f0',
          paddingTop: '20px',    
          paddingBottom: '20px', 
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.03)' 
        }}
      >
        <div className="container-fluid">
          <NavLink 
            className="navbar-brand" 
            to="/" 
            style={{ 
              fontWeight: '900', 
              fontSize: '24px', 
              letterSpacing: '-1px', 
              textDecoration: 'none',
              background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            MY APP
          </NavLink>
          
          <div className="navbar-nav ms-auto gap-3 align-items-center">
            <NavLink to="/home" className="custom-nav-item" style={navLinkStyle} end>Home</NavLink>
            <NavLink to="/Product" className="custom-nav-item" style={navLinkStyle}>Product</NavLink>
            <NavLink to="/About" className="custom-nav-item" style={navLinkStyle}>About</NavLink>
            <NavLink to="/Contact" className="custom-nav-item" style={navLinkStyle}>Contact</NavLink>
            
            <NavLink to="/dashboard" className="custom-nav-item" style={navLinkStyle} onClick={(e) => handleProtectedNavClick(e, '/dashboard')}>Dashboard</NavLink>
            
            {/* 🌟 HIGHLIGHTED CART LINK WITH REAL-TIME UNIT COUNT BADGE */}
            <NavLink 
              to='/Cart' 
              className="custom-nav-item"
              style={(props) => ({
                ...navLinkStyle(props),
                backgroundColor: props.isActive ? '#e0e7ff' : '#f8fafc',
                border: '1px solid #e2e8f0',
                padding: '10px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              })} 
              onClick={(e) => handleProtectedNavClick(e, '/Cart')}
            >
              <span>Bag 🛒</span>
              {totalCartItems > 0 && (
                <span 
                  className="cart-badge-anim"
                  style={{
                    backgroundColor: '#4f46e5',
                    color: '#ffffff',
                    fontSize: '12px',
                    fontWeight: '800',
                    borderRadius: '50%',
                    width: '22px',
                    height: '22px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(79, 70, 229, 0.4)',
                    textDecoration: 'none'
                  }}
                >
                  {totalCartItems}
                </span>
              )}
            </NavLink>
            
            {/* Orders Dropdown */}
            <div 
              style={dropdownStyles.wrapper}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button 
                className="custom-nav-item"
                style={{...dropdownStyles.triggerButton, backgroundColor: dropdownOpen ? '#f1f5f9' : 'transparent'}}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                Orders ▾
              </button>
              
              <div style={dropdownStyles.menu}>
                <NavLink 
                  to="/orders" 
                  style={dropdownStyles.item}
                  className={({ isActive }) => isActive ? "bg-light text-primary custom-dropdown-item" : "custom-dropdown-item"}
                  onClick={(e) => {
                    const allowed = handleProtectedNavClick(e, '/orders');
                    if (allowed) setDropdownOpen(false);
                  }}
                >
                  📄 Active Orders
                </NavLink>
                <NavLink 
                  to="/orders/cancelled" 
                  style={dropdownStyles.item}
                  className={({ isActive }) => isActive ? "bg-light text-danger custom-dropdown-item" : "custom-dropdown-item"}
                  onClick={(e) => {
                    const allowed = handleProtectedNavClick(e, '/orders/cancelled');
                    if (allowed) setDropdownOpen(false);
                  }}
                >
                  ❌ Cancelled History
                </NavLink>
              </div>
            </div>
            
            {/* Authentication Buttons */}
            {logedin ? (
              <button 
                className="btn ms-3 nav-btn-logout" 
                onClick={handleLogout}
                style={{
                  backgroundColor: '#fff5f5',
                  color: '#ef4444',
                  fontWeight: '700',
                  borderRadius: '10px',
                  padding: '10px 20px',
                  border: '1px solid #fecaca',
                  fontSize: '15px',
                  transition: 'all 0.2s ease'
                }}
              >
                Logout
              </button>
            ) : (
              <NavLink 
                to="/Login" 
                className="btn ms-3 nav-btn-login" 
                style={{ 
                  textDecoration: 'none',
                  background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
                  color: '#ffffff',
                  fontWeight: '700',
                  borderRadius: '10px',
                  padding: '10px 24px',
                  fontSize: '15px',
                  border: 'none',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 14px rgba(79, 70, 229, 0.2)'
                }}
              >
                Login
              </NavLink>
            )}
          </div>
        </div>
      </nav>
  
      <div className="container pt-5">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/home' element={<Home />} />
          <Route path='/Register' element={<Forms setAuth={islogedin} />} />
          <Route path='/Login' element={<Login setAuth={islogedin} />} />
          <Route path="/Product" element={<Products />} />
          <Route path='/Product/:id' element={<ProductDetails />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />

          <Route path='/dashboard' element={<ProtectedRoute isAuthenticated={logedin}><Dashboard /></ProtectedRoute>}>
            <Route index element={<Dashboardcon />} />
            <Route path='settings' element={<Settings />} />
          </Route>
          
          <Route path="/Cart" element={<ProtectedRoute isAuthenticated={logedin}><Addcart /></ProtectedRoute>} />
          <Route path="/checkout" element={<ProtectedRoute isAuthenticated={logedin}><Billing /></ProtectedRoute>} />
          <Route path="/payment" element={<ProtectedRoute isAuthenticated={logedin}><Payment /></ProtectedRoute>} />
          <Route path="/order-success" element={<ProtectedRoute isAuthenticated={logedin}><OrderSuccess /></ProtectedRoute>} />
          <Route path='/orders' element={<ProtectedRoute isAuthenticated={logedin}><Myorder /></ProtectedRoute>} />
          <Route path='/orders/cancelled' element={<ProtectedRoute isAuthenticated={logedin}><CancelledOrders /></ProtectedRoute>} />
          
          <Route path="*" element={<h2>404 Page Not Found</h2>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;