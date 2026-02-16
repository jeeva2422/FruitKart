import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

const Wishlist = () => {
  const { wishlist, removeFromWishlist, addToCart } = useShop();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section className="bg-[#3f535c] py-20 bg-cover bg-center h-96">
        <div className="container mx-auto px-4 text-center pt-40">
          <h1 className="text-5xl font-poppins font-bold text-white mb-4">
            My Wishlist
          </h1>
          <p className="text-gray-300">
            <Link to="/" className="text-orange">
              Home
            </Link>{" "}
            / Wishlist
          </p>
        </div>
      </section>

      {/* Wishlist Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {wishlist.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {wishlist.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:-translate-y-2 transition-transform"
                  >
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-64 object-cover"
                      />
                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-colors shadow-lg"
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                    <div className="p-6 text-center">
                      <h3 className="text-2xl font-bold text-secondary mb-2">
                        {item.name}
                      </h3>
                      <p className="text-orange text-xl mb-4">
                        ${item.price} / kg
                      </p>
                      <div className="flex gap-2">
                        <Link
                          to={`/single-product/${item.id}`}
                          className="flex-1 bg-orange text-white px-4 py-2 rounded hover:bg-secondary transition-colors font-bold text-center"
                        >
                          View Details
                        </Link>
                        <button
                          onClick={() => addToCart(item)}
                          className="flex-1 bg-secondary text-white px-4 py-2 rounded hover:bg-orange transition-colors font-bold text-center"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <Link
                  to="/shop"
                  className="inline-block bg-orange text-white px-8 py-3 rounded hover:bg-secondary transition-colors font-bold"
                >
                  Continue Shopping
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <i className="fas fa-heart text-gray-300 text-9xl mb-6"></i>
              <h2 className="text-3xl font-bold text-secondary mb-4">
                Your Wishlist is Empty
              </h2>
              <p className="text-gray-600 mb-6">
                Save your favorite items to your wishlist!
              </p>
              <Link
                to="/shop"
                className="inline-block bg-orange text-white px-8 py-3 rounded hover:bg-secondary transition-colors font-bold"
              >
                Browse Products
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Wishlist;
