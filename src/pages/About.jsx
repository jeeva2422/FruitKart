import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const teamMembers = [
    { id: 1, name: "John Doe", role: "Farmer", image: "/team-1.jpg" },
    { id: 2, name: "Jane Smith", role: "Specialist", image: "/team-2.jpg" },
    { id: 3, name: "Mike Johnson", role: "Manager", image: "/team-3.jpg" },
  ];

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section className="bg-[#3f535c] py-20 bg-cover bg-center h-96">
        <div className="container mx-auto pt-40 px-4 text-center">
          <h1 className="text-5xl font-poppins font-bold text-white mb-4">
            About Us
          </h1>
          <p className="text-gray-300">
            <Link to="/" className="text-orange ">
              Home
            </Link>{" "}
            / About
          </p>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="text-5xl text-orange mb-4">
                <i className="fas fa-shipping-fast"></i>
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-2">
                Free Shipping
              </h3>
              <p className="text-gray-600">When order over $75</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="text-5xl text-orange mb-4">
                <i className="fas fa-money-bill-alt"></i>
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-2">
                Best Price
              </h3>
              <p className="text-gray-600">Competitive pricing</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="text-5xl text-orange mb-4">
                <i className="fas fa-phone-volume"></i>
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-2">
                24/7 Support
              </h3>
              <p className="text-gray-600">Get support all day</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="text-5xl text-orange mb-4">
                <i className="fas fa-sync"></i>
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-2">Refund</h3>
              <p className="text-gray-600">Get refund within 3 days!</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/abt.jpg"
                alt="About"
                className="w-full rounded-lg shadow-xl"
              />
            </div>
            <div>
              <p className="text-orange font-poppins font-bold mb-2">
                Since Year 1999
              </p>
              <h2 className="text-4xl font-bold mb-4">
                We are <span className="text-orange">Fruitkha</span>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Etiam vulputate ut augue vel sodales. In sollicitudin neque et
                massa porttitor vestibulum ac vel nisi. Vestibulum placerat eget
                dolor sit amet posuere. In ut dolor aliquet, aliquet sapien sed,
                interdum velit. Nam eu molestie lorem.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Sapiente facilis illo repellat veritatis minus, et labore minima
                mollitia qui ducimus.
              </p>
              <Link to="/contact" className="boxed-btn">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="section-title text-center mb-12">
            <h3>
              <span className="orange-text">Our</span> Team
            </h3>
            <p>Meet the people who make everything possible</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="text-center bg-white rounded-lg shadow-lg overflow-hidden hover:-translate-y-2 transition-transform"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-2xl font-bold text-secondary mb-2">
                    {member.name}
                  </h4>
                  <p className="text-orange mb-4">{member.role}</p>
                  <div className="flex justify-center space-x-3">
                    <a
                      href="#"
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-orange hover:text-white transition-colors"
                    >
                      <i className="fab fa-facebook-f"></i>
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-orange hover:text-white transition-colors"
                    >
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-orange hover:text-white transition-colors"
                    >
                      <i className="fab fa-instagram"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="section-title text-center mb-12">
            <h3>
              <span className="orange-text">Client</span> Testimonials
            </h3>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <img
                src="/avatar1.png"
                alt="Client"
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h3 className="text-2xl font-bold text-secondary mb-2">
                Saira Hakim{" "}
                <span className="text-gray-500 text-lg">Local shop owner</span>
              </h3>
              <p className="text-gray-600 italic mb-4">
                "Sed ut perspiciatis unde omnis iste natus error veritatis et
                quasi architecto beatae vitae dict eaque ipsa quae ab illo
                inventore. Excellent service and quality products!"
              </p>
              <div className="text-orange text-3xl">
                <i className="fas fa-quote-right"></i>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
