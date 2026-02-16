import React from "react";
import { Link } from "react-router-dom";

const AboutSection = () => {
  return (
    <section className="mb-[150px]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[50px] items-center">
          <div className="relative">
            <a
              href="https://www.youtube.com/watch?v=DBLlFWYcIGQ"
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#F28123] w-[80px] h-[80px] rounded-full flex items-center justify-center text-white text-[30px] shadow-[0_0_20px_#F28123] animate-pulse z-10 hover:bg-[#051922] transition-colors duration-300"
            >
              <i className="fas fa-play ml-[5px]"></i>
            </a>
            <img
              src="/abt.jpg"
              alt="About"
              className=" rounded-[5px] shadow-[0_0_20px_#e4e4e4]"
            />
          </div>
          <div>
            <p className="text-[#F28123] font-bold text-[15px] uppercase tracking-[7px] mb-[10px]">
              Since Year 1999
            </p>
            <h2 className="text-[40px] font-bold mb-[15px]">
              We are <span className="text-[#F28123]">Fruitkha</span>
            </h2>
            <p className="text-gray-500 mb-[15px] leading-[1.8]">
              Etiam vulputate ut augue vel sodales. In sollicitudin neque et
              massa porttitor vestibulum ac vel nisi. Vestibulum placerat eget
              dolor sit amet posuere.
            </p>
            <p className="text-gray-500 mb-[30px] leading-[1.8]">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente
              facilis illo repellat veritatis minus, et labore minima mollitia
              qui ducimus.
            </p>
            <Link
              to="/about"
              className="inline-block bg-[#F28123] text-white px-5 py-3 rounded-[50px] font-poppins font-bold transition-all duration-300 border-2 border-[#F28123] hover:bg-[#051922] hover:text-[#F28123] hover:border-[#051922]"
            >
              Know More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
