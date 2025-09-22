import { createContext, useState } from "react";

// Kreiramo kontekst
export const AuthContext = createContext(null);

// Provider komponenta
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  const login = (userData) => setUser(userData);
  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const addToCart = (product) => setCart(prev => [...prev, product]);
  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));

  return (
    <AuthContext.Provider value={{ user, login, logout, cart, addToCart, removeFromCart }}>
      {children}
    </AuthContext.Provider>
  );
};