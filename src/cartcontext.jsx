import { createContext, useState, useContext } from 'react';

// 1. Create the global cloud
const CartContext = createContext();

// 2. Create a provider component that holds the state
export function CartProvider({ children }) {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <CartContext.Provider value={{ cartCount, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

// 3. Create a custom hook to use the context easily
export function useCart() {
  return useContext(CartContext);
}