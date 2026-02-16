import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Initialize state from localStorage so the user stays logged in after refresh
  const [user, setUser] = useState(() => {
    // localStorage.getItem(key): Retrieves data by key
    const savedUser = localStorage.getItem("user");
    // If data exists, parse it from JSON string back to object, otherwise return null
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (userData) => {
    setUser(userData);
    // localStorage.setItem(key, value): Saves data as a string
    // JSON.stringify(userData): Converts object to string for storage
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    // localStorage.removeItem(key): Deletes data for the key
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
