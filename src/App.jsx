import { useState, useReducer, useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import { products } from "./data/products";
import { cartReducer, initialCartState } from "./reducers/cartReducer";
import { Navbar } from "./components/Navbar";
import { ProductList } from "./components/ProductList";
import { Cart } from "./components/Cart";
import "./App.css";

export default function App() {
  // 1. useContext: Consume theme state from ThemeContext
  const { theme } = useContext(ThemeContext);

  // 2. useState: Local UI state management
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("All");
  const [isCartOpen, setIsCartOpen] = useState(false);

  // 3. useReducer: Cart state management
  const [cartItems, dispatch] = useReducer(cartReducer, initialCartState);

  // Total item count in cart
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-container" data-theme={theme}>
      {/* Top Navbar */}
      <Navbar
        searchText={searchText}
        setSearchText={setSearchText}
        setIsCartOpen={setIsCartOpen}
        cartCount={cartCount}
      />

      {/* Main Product List */}
      <ProductList
        products={products}
        searchText={searchText}
        category={category}
        setCategory={setCategory}
        dispatch={dispatch}
      />

      {/* Cart Drawer / Modal */}
      <Cart
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        cartItems={cartItems}
        dispatch={dispatch}
      />

      {/* Footer */}
      <footer className="app-footer">
        <p>React Shopping Cart — 2026</p>
      </footer>
    </div>
  );
}
