import { useContext, useState } from "react";
import { CartContext } from "./CartContext"; 
import { Link, useNavigate } from "react-router-dom";

const Addcart = () => {
  const { cart, removeFromCart, addToCart, decreaseQuantity } = useContext(CartContext);
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "120px 20px", fontFamily: '"Inter", system-ui, sans-serif' }}>
        <div style={{ fontSize: "50px", marginBottom: "20px" }}>🛒</div>
        <h2 style={{ fontWeight: "600", color: "#1d1d1f", fontSize: "24px" }}>Your bag is empty.</h2>
        <p style={{ color: "#86868b", marginBottom: "30px" }}>Items you add will show up right here.</p>
        <Link to="/Product" style={{ color: "#fff", backgroundColor: "#000", textDecoration: "none", padding: "12px 30px", borderRadius: "30px", fontSize: "14px", fontWeight: "600" }}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  const handleCheckout = () => {
    setIsCheckingOut(true);
    const standardizedCart = cart.map(item => ({
      productId: item.id || item._id,
      name: item.name || "Premium Product",
      price: Number(item.price || 0),
      quantity: Number(item.quantity || 1),
      img: item.img || ""
    }));

    // Transfer collection array straight into layout parameters of billing path route
    navigate("/checkout", { state: { cartCheckoutItems: standardizedCart } });
  };

  return (
    <div style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto", fontFamily: '"Inter", system-ui, sans-serif', color: "#1d1d1f" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "600", marginBottom: "40px" }}>Review Your Bag</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "50px", alignItems: "start" }}>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {cart.map((item) => {
            const currentId = item.id || item._id;
            return (
              <div key={currentId} style={{ display: "flex", alignItems: "center", gap: "30px", borderBottom: "1px solid #e5e5e5", paddingBottom: "32px" }}>
                <div style={{ backgroundColor: "#f5f5f7", borderRadius: "16px", padding: "16px", display: "flex", justifyContent: "center", alignItems: "center", width: "140px", height: "140px", flexShrink: 0 }}>
                  <img src={item.img} alt={item.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: "18px", fontWeight: "600", margin: "0 0 8px 0" }}>{item.name}</h3>
                  <p style={{ margin: "0 0 20px 0", color: "#6e6e73" }}>${item.price} each</p>
                  <div style={{ display: "flex", alignItems: "center", backgroundColor: "#f5f5f7", borderRadius: "25px", width: "fit-content", padding: "6px 8px" }}>
                    <button onClick={() => decreaseQuantity(currentId)} style={{ border: "none", background: "transparent", width: "40px", height: "40px", cursor: "pointer", fontSize: "22px" }}>−</button>
                    <span style={{ padding: "0 16px", fontWeight: "600" }}>{item.quantity}</span>
                    <button onClick={() => addToCart(item)} style={{ border: "none", background: "transparent", width: "40px", height: "40px", cursor: "pointer", fontSize: "22px" }}>+</button>
                  </div>
                </div>
                <div style={{ textAlign: "right", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "140px" }}>
                  <p style={{ fontWeight: "600", fontSize: "18px", margin: 0 }}>${(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(currentId)} style={{ background: "none", border: "none", color: "#b71c1c", textDecoration: "underline", cursor: "pointer" }}>Remove</button>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ backgroundColor: "#f5f5f7", borderRadius: "16px", padding: "30px", position: "sticky", top: "40px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: "600", margin: "0 0 24px 0" }}>Order Summary</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#6e6e73" }}>
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#6e6e73" }}>
              <span>Shipping</span>
              <span style={{ color: "#32963d", fontWeight: "500" }}>Complimentary</span>
            </div>
          </div>
          <hr style={{ border: "none", borderTop: "1px solid #e5e5e5", margin: "20px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "30px" }}>
            <span style={{ fontSize: "18px", fontWeight: "600" }}>Total Due</span>
            <span style={{ fontSize: "26px", fontWeight: "600" }}>${totalPrice.toFixed(2)}</span>
          </div>
          <button onClick={handleCheckout} disabled={isCheckingOut} style={{ width: "100%", backgroundColor: "#000", color: "white", padding: "16px", border: "none", borderRadius: "30px", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>
            Proceed to Checkout
          </button>
        </div>

      </div>
    </div>
  );
};

export default Addcart;