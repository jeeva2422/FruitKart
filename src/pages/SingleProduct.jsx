import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { products } from "../data/products.js";

const SingleProduct = () => {
  const { id } = useParams();
  const { addToCart } = useShop();

  // Find product by ID
  const product = products.find((p) => p.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen pt-40 text-center">
        <h2 className="text-3xl font-bold text-secondary mb-4">
          Product Not Found
        </h2>
        <Link to="/shop" className="bg-orange text-white px-6 py-2 rounded">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section className="bg-[#3f535c] py-20 bg-cover bg-center h-96">
        <div className="container mx-auto px-4 text-center pt-40">
          <h1 className="text-5xl font-poppins font-bold text-white mb-4">
            Product Details
          </h1>
          <p className="text-gray-300">
            <Link to="/" className="text-orange">
              Home
            </Link>{" "}
            /{" "}
            <Link to="/shop" className="text-orange">
              Shop
            </Link>{" "}
            / Product
          </p>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <img
                src={product.image}
                alt={product.name}
                className="w-full rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-secondary mb-4">
                {product.name}
              </h2>
              <p className="text-orange text-3xl font-bold mb-4">
                ${product.price} / kg
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dicta
                sint dignissimos, rem commodi cum voluptatem quae, reprehenderit
                repellendus ea tempora ipsum quisquam, accusantium blanditiis
                excepturi aut aspernatur dolorem sequi est.
              </p>
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center border rounded">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 border-x">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="bg-orange text-white px-8 py-3 rounded hover:bg-secondary transition-colors font-bold"
                >
                  <i className="fas fa-shopping-cart mr-2"></i> Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SingleProduct;
