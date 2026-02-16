import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { user, logout } = useAuth();
  const { cart, wishlist } = useShop();

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
          isSticky ? "bg-black shadow-lg" : "bg-transparent "
        }`}
      >
        <div className="container mx-auto px-4 bg-transparent ">
          <div className="flex items-center justify-around py-4">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img src="/logo.png" alt="Fruitkha" className="h-12" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <div className="relative group">
                <Link
                  to="/"
                  className="text-orange  font-bold hover:text-orange transition-colors py-2 font-poppins font-medium"
                >
                  Home
                </Link>
                <div className="absolute left-0 top-full pt-2 w-48 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <Link
                    to="/"
                    className="block px-4 py-2 text-gray-700 hover:bg-orange hover:text-white"
                  >
                    Static Home
                  </Link>
                  <Link
                    to="/slider-home"
                    className="block px-4 py-2 text-gray-700 hover:bg-orange hover:text-white"
                  >
                    Slider Home
                  </Link>
                </div>
              </div>

              <Link
                to="/about"
                className="text-white font-bold hover:text-orange transition-colors py-2 font-poppins font-medium"
              >
                About
              </Link>

              <div className="relative group">
                <Link
                  to="/shop"
                  className="text-white font-bold hover:text-orange transition-colors py-2 font-poppins font-medium"
                >
                  Shop
                </Link>
                <div className="absolute left-0 top-full pt-2 w-48 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <Link
                    to="/shop"
                    className="block px-4 py-2 text-gray-700 hover:bg-orange hover:text-white"
                  >
                    Shop
                  </Link>
                  <Link
                    to="/checkout"
                    className="block px-4 py-2 text-gray-700 hover:bg-orange hover:text-white"
                  >
                    Checkout
                  </Link>
                  <Link
                    to="/single-product/1"
                    className="block px-4 py-2 text-gray-700 hover:bg-orange hover:text-white"
                  >
                    Single Product
                  </Link>
                  <Link
                    to="/cart"
                    className="block px-4 py-2 text-gray-700 hover:bg-orange hover:text-white"
                  >
                    Cart
                  </Link>
                </div>
              </div>

              <div className="relative group">
                <Link
                  to="/news"
                  className="text-white font-bold hover:text-orange transition-colors py-2 font-poppins font-medium"
                >
                  News
                </Link>
                <div className="absolute left-0 top-full pt-2 w-48 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <Link
                    to="/news"
                    className="block px-4 py-2 text-gray-700 hover:bg-orange hover:text-white"
                  >
                    News
                  </Link>
                  <Link
                    to="/single-news"
                    className="block px-4 py-2 text-gray-700 hover:bg-orange hover:text-white"
                  >
                    Single News
                  </Link>
                </div>
              </div>

              <Link
                to="/contact"
                className="text-white font-bold hover:text-orange transition-colors py-2 font-poppins font-medium"
              >
                Contact
              </Link>
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-5 ml-4">
              <Link
                to="/wishlist"
                className="relative text-white font-bold hover:text-orange"
              >
                <i className="fas fa-heart text-xl"></i>
                {wishlist.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <Link
                to="/cart"
                className="relative text-white font-bold hover:text-orange "
              >
                <i className="fas fa-shopping-cart text-xl"></i>
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setIsSearchOpen(true)}
                className="text-white font-bold hover:text-orange"
              >
                <i className="fas fa-search text-xl"></i>
              </button>
              {user ? (
                <button
                  onClick={logout}
                  className="text-white font-bold hover:text-orange"
                  title="Logout"
                >
                  <i className="fas fa-sign-out-alt text-xl"></i>
                </button>
              ) : (
                <Link
                  to="/login"
                  className="text-white font-bold hover:text-orange"
                >
                  <i className="fas fa-user text-xl"></i>
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-gray-700 text-2xl"
            >
              <i
                className={`fas ${isMobileMenuOpen ? "fa-times" : "fa-bars"}`}
              ></i>
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <nav className="lg:hidden pb-4">
              <Link
                to="/"
                className="block py-2 text-gray-700 hover:text-orange"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className="block py-2 text-gray-700 hover:text-orange"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                to="/shop"
                className="block py-2 text-gray-700 hover:text-orange"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                to="/news"
                className="block py-2 text-gray-700 hover:text-orange"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                News
              </Link>
              <Link
                to="/contact"
                className="block py-2 text-gray-700 hover:text-orange"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                to="/cart"
                className="block py-2 text-gray-700 hover:text-orange"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <i className="fas fa-shopping-cart mr-2"></i>Cart
              </Link>
            </nav>
          )}
        </div>
      </header>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4">
          <div className="container mx-auto max-w-3xl">
            <button
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-8 right-8 text-white text-4xl hover:text-orange transition-colors"
            >
              <i className="fas fa-times"></i>
            </button>
            <div className="text-center">
              <h3 className="text-white text-3xl font-poppins font-bold mb-6">
                Search For:
              </h3>
              <div className="flex">
                <input
                  type="text"
                  placeholder="Keywords"
                  className="flex-1 px-6 py-4 text-lg rounded-l-md focus:outline-none"
                  autoFocus
                />
                <button className="bg-orange text-white px-8 py-4 rounded-r-md hover:bg-secondary transition-colors font-poppins font-bold">
                  Search <i className="fas fa-search ml-2"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
