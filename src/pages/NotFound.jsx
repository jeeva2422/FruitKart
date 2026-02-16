import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Breadcrumb Section */}
      <div
        className="breadcrumb-section h-[450px] bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: "url('/breadcrumb-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-secondary opacity-40"></div>
        <div className="container mx-auto px-4 text-center z-10 relative">
          <p className="text-orange font-bold text-lg uppercase tracking-widest mb-2">
            Fresh and Organic
          </p>
          <h1 className="text-5xl md:text-6xl font-poppins font-bold text-white mb-4">
            404 - Not Found
          </h1>
        </div>
      </div>

      {/* Error Content */}
      <div className="py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <i className="far fa-sad-cry text-8xl text-gray-300 mb-8"></i>
            <h1 className="text-5xl font-poppins font-bold text-secondary mb-4">
              Oops! Not Found.
            </h1>
            <p className="text-lg text-gray-500 mb-8 leading-relaxed">
              The page you requested for is not found. It might have been
              removed, had its name changed, or is temporarily unavailable.
            </p>
            <Link
              to="/"
              className="inline-block bg-orange text-white font-bold py-3 px-8 rounded-full hover:bg-secondary transition-colors duration-300"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
