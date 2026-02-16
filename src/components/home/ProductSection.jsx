import React from "react";
import { Link } from "react-router-dom";
import { useShop } from "../../context/ShopContext";
import { products } from "../../data/products.js";

const ProductSection = () => {
  const { addToCart } = useShop();

  // Show only first 3 products
  const featuredProducts = products.slice(0, 3);

  return (
    <section className="mt-[150px] mb-[150px]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-[80px]">
          <h3 className="text-[40px] font-bold mb-[15px] relative pb-[15px] after:content-[''] after:absolute after:left-1/2 after:bottom-0 after:w-[50px] after:h-[2px] after:bg-[#F28123] after:-ml-[25px]">
            <span className="text-[#F28123]">Our</span> Products
          </h3>
          <p className="text-[15px] text-gray-500 w-[50%] mx-auto mb-[0]">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid,
            fuga quas itaque eveniet beatae optio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px]">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="mb-[30px] rounded-[5px] bg-white shadow-[0_0_20px_#e4e4e4] pb-[35px] text-center transition-all duration-300"
            >
              <div className="mb-[20px]">
                <Link to={`/single-product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-[250px] object-contain rounded-t-[5px]"
                  />
                </Link>
              </div>
              <h3 className="text-[20px] font-bold mb-[10px]">
                {product.name}
              </h3>
              <p className="font-poppins text-[30px] font-bold text-[#051922] mb-[15px]">
                <span className="block text-[70%] font-normal opacity-70 mb-[-5px]">
                  Per Kg
                </span>{" "}
                {product.price}$
              </p>
              <button
                onClick={() => addToCart(product)}
                className="inline-block bg-[#F28123] text-white px-5 py-3 rounded-[50px] font-poppins font-bold transition-all duration-300 border-2 border-[#F28123] hover:bg-[#051922] hover:text-[#F28123] hover:border-[#051922]"
              >
                <i className="fas fa-shopping-cart mr-2"></i> Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
