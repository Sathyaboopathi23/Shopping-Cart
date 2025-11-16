import React from "react";
import { useCartActions } from "./useCartActions";

const ProductCard = ({ id, name }) => {
  const { addItem } = useCartActions();

  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", margin: "10px" }}>
      <h3>{name}</h3>
      <button onClick={() => addItem(id, 1)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
