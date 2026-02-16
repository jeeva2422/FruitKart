import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section className="bg-[#3f535c] py-20 bg-cover bg-center h-96">
        <div className="container mx-auto px-4 text-center pt-40">
          <h1 className="text-5xl font-poppins font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-gray-300">
            <Link to="/" className="text-orange text-1xl">
              Home
            </Link>{" "}
            / Contact
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6 bg-white rounded-lg shadow-lg">
              <div className="text-5xl text-orange mb-4">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">Address</h3>
              <p className="text-gray-600">
                34/8, East Hukupara, Gifirtok, Sadan.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-lg">
              <div className="text-5xl text-orange mb-4">
                <i className="fas fa-phone"></i>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">Phone</h3>
              <p className="text-gray-600">+1 (123) 456-7890</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-lg">
              <div className="text-5xl text-orange mb-4">
                <i className="fas fa-envelope"></i>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">Email</h3>
              <p className="text-gray-600">support@fruitkha.com</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-secondary mb-6 text-center">
              Get In Touch
            </h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="px-4 py-3 border rounded focus:outline-none focus:border-orange"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="px-4 py-3 border rounded focus:outline-none focus:border-orange"
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full px-4 py-3 border rounded focus:outline-none focus:border-orange"
              />
              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full px-4 py-3 border rounded focus:outline-none focus:border-orange"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-orange text-white px-6 py-3 rounded hover:bg-secondary transition-colors font-bold"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
