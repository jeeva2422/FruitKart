import React from "react";
import { Link } from "react-router-dom";

const DealBanner = () => {
  return (
    <section className="pt-[100px] pb-[100px] bg-[#f5f5f5]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="relative text-center">
            <div className="absolute top-0 left-[10%] bg-[#F28123] text-white w-[100px] h-[100px] rounded-full flex flex-col items-center justify-center font-bold text-[20px] z-10">
              <span className="block text-[24px]">30%</span>
              <span className="text-[12px] font-normal">off per kg</span>
            </div>
            <img
              src="/a.jpg"
              alt="Deal"
              className="w-full max-w-[500px] rounded-full shadow-[0_0_20px_#e4e4e4] border-[5px] border-[#f5f5f5] mx-auto"
            />
          </div>
          <div>
            <h3 className="text-[40px] font-bold mb-[15px]">
              <span className="text-[#F28123]">Deal</span> of the month
            </h3>
            <h4 className="text-[20px] font-bold mb-[15px]">
              Hikan Strawberry
            </h4>
            <p className="text-gray-500 mb-[40px] leading-[1.8]">
              Quisquam minus maiores repudiandae nobis, minima saepe id, fugit
              ullam similique! Beatae, minima quisquam molestias facere ea.
              Perspiciatis unde omnis iste natus error sit voluptatem accusant.
            </p>

            <div className="flex gap-4 mb-[40px] text-center">
              <div className="border-2 border-[#F28123] rounded-[5px] w-[80px] py-[10px]">
                <span className="block text-[30px] font-bold text-[#F28123]">
                  00
                </span>
                <span className="text-[14px]">Days</span>
              </div>
              <div className="border-2 border-[#F28123] rounded-[5px] w-[80px] py-[10px]">
                <span className="block text-[30px] font-bold text-[#F28123]">
                  00
                </span>
                <span className="text-[14px]">Hours</span>
              </div>
              <div className="border-2 border-[#F28123] rounded-[5px] w-[80px] py-[10px]">
                <span className="block text-[30px] font-bold text-[#F28123]">
                  00
                </span>
                <span className="text-[14px]">Mins</span>
              </div>
              <div className="border-2 border-[#F28123] rounded-[5px] w-[80px] py-[10px]">
                <span className="block text-[30px] font-bold text-[#F28123]">
                  00
                </span>
                <span className="text-[14px]">Secs</span>
              </div>
            </div>

            <Link
              to="/cart"
              className="inline-block bg-[#F28123] text-white px-5 py-3 rounded-[50px] font-poppins font-bold transition-all duration-300 border-2 border-[#F28123] hover:bg-[#051922] hover:text-[#F28123] hover:border-[#051922]"
            >
              <i className="fas fa-shopping-cart mr-2"></i> Add to Cart
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DealBanner;
