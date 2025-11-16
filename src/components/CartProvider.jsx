import { useState } from "react";
import { CartContext, CartActionsContext } from "./CartContext";

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({});

  const addItem = (id, qty = 1) => {
    setCartItems(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + qty
    }));
  };

  const removeItem = (id) => {
    setCartItems(prev => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const clearCart = () => setCartItems({});

  return (
    <CartContext.Provider value={{ cartItems }}>
      <CartActionsContext.Provider value={{ addItem, removeItem, clearCart }}>
        {children}
      </CartActionsContext.Provider>
    </CartContext.Provider>
  );
};

export default CartProvider;