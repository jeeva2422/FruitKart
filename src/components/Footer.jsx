import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      {/* Footer */}
      <footer className="bg-[#051922] py-[100px] text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About Widget */}
            <div>
              <h2 className="text-[24px] font-bold text-white mb-[25px] relative pb-[15px] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-[20px] after:h-[2px] after:bg-[#F28123]">
                About us
              </h2>
              <p className="text-gray-400 leading-relaxed">
                Ut enim ad minim veniam perspiciatis unde omnis iste natus error
                sit voluptatem accusantium doloremque laudantium, totam rem
                aperiam, eaque ipsa quae.
              </p>
            </div>

            {/* Get in Touch */}
            <div>
              <h2 className="text-[24px] font-bold text-white mb-[25px] relative pb-[15px] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-[20px] after:h-[2px] after:bg-[#F28123]">
                Get in Touch
              </h2>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start">
                  <i className="fas fa-map-marker-alt mt-1 mr-3 text-[#F28123]"></i>
                  <span>34/8, East Hukupara, Gifirtok, Sadan.</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-envelope mr-3 text-[#F28123]"></i>
                  <span>support@fruitkha.com</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-phone mr-3 text-[#F28123]"></i>
                  <span>+00 111 222 3333</span>
                </li>
              </ul>
            </div>

            {/* Pages */}
            <div>
              <h2 className="text-[24px] font-bold text-white mb-[25px] relative pb-[15px] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-[20px] after:h-[2px] after:bg-[#F28123]">
                Pages
              </h2>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/"
                    className="text-gray-400 hover:text-[#F28123] transition-colors duration-300"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="text-gray-400 hover:text-[#F28123] transition-colors duration-300"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop"
                    className="text-gray-400 hover:text-[#F28123] transition-colors duration-300"
                  >
                    Shop
                  </Link>
                </li>
                <li>
                  <Link
                    to="/news"
                    className="text-gray-400 hover:text-[#F28123] transition-colors duration-300"
                  >
                    News
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-gray-400 hover:text-[#F28123] transition-colors duration-300"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Subscribe */}
            <div>
              <h2 className="text-[24px] font-bold text-white mb-[25px] relative pb-[15px] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-[20px] after:h-[2px] after:bg-[#F28123]">
                Subscribe
              </h2>
              <p className="text-gray-400 mb-4">
                Subscribe to our mailing list to get the latest updates.
              </p>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Email"
                  className="flex-1 px-4 py-3 rounded-l-md focus:outline-none text-gray-700"
                />
                <button
                  type="submit"
                  className="bg-[#F28123] text-white px-4 py-3 rounded-r-md hover:bg-white hover:text-[#F28123] transition-colors duration-300"
                >
                  <i className="fas fa-paper-plane"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      </footer>

      {/* Copyright */}
      <div className="bg-[#051922] border-t border-[#233a46] py-[20px] text-white text-[14px]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-center md:text-left mb-4 md:mb-0">
              Copyrights &copy; 2024 -{" "}
              <a
                href="https://imransdesign.com/"
                className="text-[#F28123] hover:text-white transition-colors duration-300"
              >
                Jeeva
              </a>
              , All Rights Reserved.
              <br />
              <a
                href="https://themewagon.com/"
                className="text-[#F28123] hover:text-white transition-colors duration-300"
              ></a>
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-white hover:bg-[#F28123] transition-colors duration-300"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-white hover:bg-[#F28123] transition-colors duration-300"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-white hover:bg-[#F28123] transition-colors duration-300"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-white hover:bg-[#F28123] transition-colors duration-300"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-white hover:bg-[#F28123] transition-colors duration-300"
              >
                <i className="fab fa-dribbble"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
