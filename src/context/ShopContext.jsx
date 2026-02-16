import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

import { useAuth } from "./AuthContext";

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const { user } = useAuth();

  // Helper to get storage key
  const getStorageKey = (type) => {
    return user ? `${type}_${user.email}` : `${type}_guest`;
  };

  // Initialize cart from localStorage
  const [cart, setCart] = useState(() => {
    const key = user ? `cart_${user.email}` : `cart_guest`;
    const savedCart = localStorage.getItem(key);
    // If no user initially (or strictly relying on effect), safer to return [] until effect runs?
    // Actually, user might be available immediately if AuthProvider initializes synchronously.
    // AuthProvider initializes from localStorage synchronously. So user is available.
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Initialize wishlist from localStorage
  const [wishlist, setWishlist] = useState(() => {
    const key = user ? `wishlist_${user.email}` : `wishlist_guest`;
    const savedWishlist = localStorage.getItem(key);
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // Load data when user changes
  useEffect(() => {
    const cartKey = getStorageKey("cart");
    const wishlistKey = getStorageKey("wishlist");

    const savedCart = localStorage.getItem(cartKey);
    setCart(savedCart ? JSON.parse(savedCart) : []);

    const savedWishlist = localStorage.getItem(wishlistKey);
    setWishlist(savedWishlist ? JSON.parse(savedWishlist) : []);
  }, [user]);

  // Save to localStorage whenever cart changes
  useEffect(() => {
    const key = getStorageKey("cart");
    localStorage.setItem(key, JSON.stringify(cart));
  }, [cart, user]); // Include user to ensure key is correct, but load effect handles switching.

  // Save to localStorage whenever wishlist changes
  useEffect(() => {
    const key = getStorageKey("wishlist");
    localStorage.setItem(key, JSON.stringify(wishlist));
  }, [wishlist, user]);

  // Add item to cart
  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      } else {
        return [...prevCart, { ...product, quantity: quantity }];
      }
    });
    toast.success(`${product.name} added to cart!`);
  };

  // Remove item from cart
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    toast.error("Item removed from cart");
  };

  // Update item quantity
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: quantity } : item,
      ),
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Add item to wishlist
  const addToWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      toast.error(`${product.name} is already in your wishlist!`);
      return;
    }
    setWishlist((prevWishlist) => [...prevWishlist, product]);
    toast.success(`${product.name} added to wishlist!`);
  };

  // Remove item from wishlist
  const removeFromWishlist = (id) => {
    setWishlist((prevWishlist) =>
      prevWishlist.filter((item) => item.id !== id),
    );
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  return useContext(ShopContext);
};
