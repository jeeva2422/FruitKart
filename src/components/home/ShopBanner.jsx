import React from "react";
import { Link } from "react-router-dom";

const ShopBanner = () => {
  return (
    <section className="bg-[url('/1.jpg')] bg-cover bg-center py-[100px] relative text-white bg-fixed z-10 before:content-[''] before:block before:absolute before:inset-0 before:bg-[#07212e] before:opacity-65 before:-z-10">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-white text-[50px] font-extrabold mb-[15px]">
          December sale is on! <br /> with big{" "}
          <span className="text-[#F28123]">Discount...</span>
        </h3>
        <div className="text-[100px] font-extrabold text-[#F28123] my-[20px]">
          <span>
            Sale! <br /> Upto
          </span>
          50%{" "}
          <span className="text-[40px] block leading-none font-normal text-white">
            off
          </span>
        </div>
        <Link
          to="/shop"
          className="inline-block bg-[#F28123] text-white px-5 py-3 rounded-[50px] font-poppins font-bold transition-all duration-300 border-2 border-[#F28123] hover:bg-[#051922] hover:text-[#F28123] hover:border-[#051922]"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
};

export default ShopBanner;
