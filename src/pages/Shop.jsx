import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { products } from "../data/products.js";

const Shop = () => {
  const { addToCart, addToWishlist } = useShop();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section className="bg-[#3f535c] py-20 bg-cover bg-center h-96">
        <div className="container mx-auto px-4 text-center pt-40">
          <h1 className="text-5xl font-poppins font-bold text-white mb-4">
            Shop
          </h1>
          <p className="text-gray-300">
            <Link to="/" className="text-orange text-1xl">
              Home
            </Link>{" "}
            / Shop
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:-translate-y-2 transition-transform"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-secondary mb-2">
                    {product.name}
                  </h3>
                  <p className="text-orange text-xl mb-4">
                    ${product.price} / kg
                  </p>
                  <div className="flex flex-col gap-2">
                    <Link
                      to={`/single-product/${product.id}`}
                      className="block w-full bg-orange text-white px-6 py-2 rounded hover:bg-secondary transition-colors font-bold"
                    >
                      View Details
                    </Link>
                    <div className="flex gap-2">
                      <button
                        onClick={() => addToCart(product)}
                        className="flex-1 bg-secondary text-white px-4 py-2 rounded hover:bg-orange transition-colors font-bold"
                      >
                        <i className="fas fa-shopping-cart mr-2"></i> Add to
                        Cart
                      </button>
                      <button
                        onClick={() => addToWishlist(product)}
                        className="w-12 bg-gray-200 text-secondary px-4 py-2 rounded hover:bg-red-500 hover:text-white transition-colors font-bold flex items-center justify-center"
                        title="Add to Wishlist"
                      >
                        <i className="fas fa-heart"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shop;
