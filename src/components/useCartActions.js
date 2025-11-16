import { useContext } from "react";
import { CartActionsContext } from "./CartContext";

export const useCartActions = () => {
  return useContext(CartActionsContext);
};
