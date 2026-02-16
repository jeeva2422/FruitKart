import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const SingleNews = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section
        className="bg-[#3f535c] py-20 bg-cover bg-center h-96"
     
      >
        <div className="container mx-auto px-4 text-center pt-40">
          <h1 className="text-5xl font-poppins font-bold text-white mb-4">
            Article Details
          </h1>
          <p className="text-gray-300">
            <Link to="/" className="text-orange text-1xl">
              Home
            </Link>{" "}
            /{" "}
            <Link to="/news" className="text-orange text-1xl">
              News
            </Link>{" "}
            / Article
          </p>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <article className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src="/latest-news/news-bg-1.jpg"
                alt="Article"
                className="w-full h-96 object-cover"
              />
              <div className="p-8">
                <p className="text-sm text-gray-500 mb-4">
                  <i className="fas fa-calendar mr-2"></i>Dec 4, 2022 / By Admin
                </p>
                <h2 className="text-4xl font-bold text-secondary mb-6">
                  You will vainly look for fruit on it in autumn
                </h2>
                <div className="prose max-w-none text-gray-600 leading-relaxed space-y-4">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Sapiente facilis illo repellat veritatis minus, et labore
                    minima mollitia qui ducimus. Voluptatibus esse nisi
                    explicabo nobis aperiam debitis maiores, provident
                    dignissimos.
                  </p>
                  <p>
                    Etiam vulputate ut augue vel sodales. In sollicitudin neque
                    et massa porttitor vestibulum ac vel nisi. Vestibulum
                    placerat eget dolor sit amet posuere. In ut dolor aliquet,
                    aliquet sapien sed, interdum velit.
                  </p>
                  <p>
                    Nam eu molestie lorem. Pellentesque habitant morbi tristique
                    senectus et netus et malesuada fames ac turpis egestas.
                    Aenean dictum aliquam felis, a venenatis tortor ornare sit
                    amet.
                  </p>
                  <blockquote className="border-l-4 border-orange pl-6 italic text-lg">
                    "The fruit of the Spirit is love, joy, peace, patience,
                    kindness, goodness, faithfulness, gentleness, and
                    self-control."
                  </blockquote>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Sapiente facilis illo repellat veritatis minus, et labore
                    minima mollitia qui ducimus.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SingleNews;
