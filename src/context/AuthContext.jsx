// src/context/AuthContext.jsx
import { createContext, useState } from "react";

// Kreiramo kontekst
export const AuthContext = createContext(null);

// Provider komponenta
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  // Login funkcija koja proverava username i password preko JSON servera
  const login = async (username, password) => {
    try {
      const res = await fetch("http://localhost:5001/users");
      const users = await res.json();

      const foundUser = users.find(
        (u) => u.username === username && u.password === password
      );

      if (foundUser) {
        setUser(foundUser);
        return { success: true };
      } else {
        return { success: false, message: "Neispravan username ili password" };
      }
    } catch (error) {
      console.error("Greška prilikom logovanja:", error);
      return { success: false, message: "Server error" };
    }
  };

  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const addToCart = (product) => setCart((prev) => [...prev, product]);
  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((item) => item.id !== id));

  return (
    <AuthContext.Provider
      value={{ user, login, logout, cart, addToCart, removeFromCart }}
    >
      {children}
    </AuthContext.Provider>
  );
};