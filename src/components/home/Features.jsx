import React from "react";

const Features = () => {
  return (
    <section className="pt-[80px] pb-[80px]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="group hover:cursor-pointer">
            <div className="inline-block text-[50px] text-[#F28123] mr-[20px] align-middle w-[70px] h-[70px] leading-[70px] border-2 border-[#F28123] rounded-full text-center transition-all duration-300 group-hover:bg-[#F28123] group-hover:text-white">
              <i className="fas fa-shipping-fast"></i>
            </div>
            <div className="inline-block align-middle">
              <h3 className="text-[20px] font-bold mb-[10px] text-[#051922]">
                Free Shipping
              </h3>
              <p className="text-gray-500 m-0 leading-[1.8]">
                When order over $75
              </p>
            </div>
          </div>
          <div className="group hover:cursor-pointer">
            <div className="inline-block text-[50px] text-[#F28123] mr-[20px] align-middle w-[70px] h-[70px] leading-[70px] border-2 border-[#F28123] rounded-full text-center transition-all duration-300 group-hover:bg-[#F28123] group-hover:text-white">
              <i className="fas fa-phone-volume"></i>
            </div>
            <div className="inline-block align-middle">
              <h3 className="text-[20px] font-bold mb-[10px] text-[#051922]">
                24/7 Support
              </h3>
              <p className="text-gray-500 m-0 leading-[1.8]">
                Get support all day
              </p>
            </div>
          </div>
          <div className="group hover:cursor-pointer">
            <div className="inline-block text-[50px] text-[#F28123] mr-[20px] align-middle w-[70px] h-[70px] leading-[70px] border-2 border-[#F28123] rounded-full text-center transition-all duration-300 group-hover:bg-[#F28123] group-hover:text-white">
              <i className="fas fa-sync"></i>
            </div>
            <div className="inline-block align-middle">
              <h3 className="text-[20px] font-bold mb-[10px] text-[#051922]">
                Refund
              </h3>
              <p className="text-gray-500 m-0 leading-[1.8]">
                Get refund within 3 days!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
