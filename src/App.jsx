import CartIcon from "./components/CartIcon";
import CartProvider from "./components/CartProvider";
import CheckoutPage from "./components/CheckoutPage";
import ProductCard from "./components/ProductCard";


function App() {
  return (
    <CartProvider>
      <div style={{ padding: "20px" }}>
        <CartIcon />
        <h1>Products</h1>
        <ProductCard id={1} name="Product A" />
      <ProductCard id={2} name="Product B"/>
      <hr />
      
      <CheckoutPage />
      </div>
      
    </CartProvider>
  );
}

export default App;