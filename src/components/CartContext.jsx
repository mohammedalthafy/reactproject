import { createContext, useReducer, useEffect } from "react";

export const CartContext = createContext();

// 1. Check if there's an existing cart in localStorage, otherwise use empty array
const initialState = {
  cart: JSON.parse(localStorage.getItem("shopping-cart")) || [],
};

const getItemId = (item) => item?.id || item?._id;

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const incomingId = action.payload.id || action.payload._id;
      const existingItemIndex = state.cart.findIndex(
        (item) => getItemId(item) === incomingId
      );

      if (existingItemIndex > -1) {
        const newCart = state.cart.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
        return { ...state, cart: newCart };
      } else {
        return {
          ...state,
          cart: [...state.cart, { ...action.payload, quantity: 1 }],
        };
      }
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => getItemId(item) !== action.payload),
      };

    case "DECREASE_QUANTITY":
      return {
        ...state,
        cart: state.cart.map((item) =>
          getItemId(item) === action.payload && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        ),
      };

    case "CLEAR_CART":
      return {
        ...state,
        cart: [],
      };

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // 2. Automatically save the cart to localStorage EVERY TIME it changes
  useEffect(() => {
    localStorage.setItem("shopping-cart", JSON.stringify(state.cart));
  }, [state.cart]);

  const addToCart = (product) => dispatch({ type: "ADD_TO_CART", payload: product });
  const removeFromCart = (productId) => dispatch({ type: "REMOVE_FROM_CART", payload: productId });
  const decreaseQuantity = (productId) => dispatch({ type: "DECREASE_QUANTITY", payload: productId });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  return (
    <CartContext.Provider value={{ cart: state.cart, addToCart, removeFromCart, decreaseQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};