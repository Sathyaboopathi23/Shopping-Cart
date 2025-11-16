import React from "react";
import { useCart } from "./useCart";
import { useCartActions } from "./useCartActions";

const CheckoutPage = () => {
  const { cartItems } = useCart();
  const { removeItem, clearCart } = useCartActions();

  return (
    <div>
      <h2>Checkout</h2>

      {Object.keys(cartItems).length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {Object.entries(cartItems).map(([id, quantity]) => (
            <div key={id} style={{ marginBottom: "10px" }}>
              <strong>Product ID:</strong> {id}  
              <br />
              <strong>Quantity:</strong> {quantity}
              <br />
              <button onClick={() => removeItem(id)}>Remove</button>
            </div>
          ))}

          <button onClick={clearCart}>Clear Cart</button>
        </>
      )}
    </div>
  );
};

export default CheckoutPage;
