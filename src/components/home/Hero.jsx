import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative h-[100vh] bg-[url('/hero-bg.jpg')] bg-cover bg-center bg-fixed flex items-center justify-center z-10 before:content-[''] before:block before:absolute before:inset-0 before:bg-[#07212e] before:opacity-65 before:-z-10">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-[#F28123] font-bold text-[15px] uppercase tracking-[7px] mb-[20px] animate-fadeInUp">
            Fresh & Organic
          </p>
          <h1 className="text-white text-[64px] font-black pb-[30px] font-poppins animate-fadeInUp">
            Delicious Seasonal Fruits
          </h1>
          <div className="animate-fadeInUp">
            <Link
              to="/shop"
              className="inline-block bg-[#F28123] text-white px-5 py-3 rounded-[50px] font-poppins font-bold transition-all duration-300 border-2 border-[#F28123] hover:bg-[#051922] hover:text-[#F28123] hover:border-[#051922]"
            >
              Fruit Collection
            </Link>
            <Link
              to="/contact"
              className="inline-block border-2 border-[#F28123] text-[#F28123] px-5 py-3 rounded-[50px] font-poppins font-bold transition-all duration-300 ml-3 hover:bg-[#F28123] hover:text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
