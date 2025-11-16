import React from "react";
import { useCart } from "./useCart";

const CartIcon = () => {
  const { totalItemCount } = useCart();

  return (
    <div style={{ position: "relative", cursor: "pointer" }}>
      
      {totalItemCount > 0 && (
        <span style={{
          position: "absolute",
          top: -8,
          right: -10,
          background: "red",
          color: "white",
          borderRadius: "50%",
          padding: "3px 7px",
          fontSize: "12px"
        }}>
          {totalItemCount}
        </span>
      )}
    </div>
  );
};

export default CartIcon;
