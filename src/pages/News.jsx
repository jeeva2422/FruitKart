import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const News = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const newsArticles = [
    {
      id: 1,
      title: "You will vainly look for fruit on it in autumn",
      date: "Dec 4, 2022",
      author: "Admin",
      image: "/latest-news/news-bg-1.jpg",
    },
    {
      id: 2,
      title: "A man's worth has its season, like tomato",
      date: "Dec 5, 2022",
      author: "Admin",
      image: "/latest-news/news-bg-2.jpg",
    },
    {
      id: 3,
      title: "Good thoughts bear good fresh juicy fruit",
      date: "Dec 6, 2022",
      author: "Admin",
      image: "/latest-news/news-bg-3.jpg",
    },
    {
      id: 4,
      title: "Fall in love with the fresh orange",
      date: "Dec 7, 2022",
      author: "Admin",
      image: "/latest-news/news-bg-4.jpg",
    },
    {
      id: 5,
      title: "Why vegetable is important for healthy life",
      date: "Dec 8, 2022",
      author: "Admin",
      image: "/latest-news/news-bg-5.jpg",
    },
    {
      id: 6,
      title: "Exploring the wonderful world of tropical fruits",
      date: "Dec 9, 2022",
      author: "Admin",
      image: "/latest-news/news-bg-6.jpg",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section
        className="bg-[#3f535c] py-20 bg-cover bg-center h-96"
        
      >
        <div className="container mx-auto px-4 text-center pt-40">
          <h1 className="text-5xl font-poppins font-bold text-white mb-4">
            News & Articles
          </h1>
          <p className="text-gray-300">
            <Link to="/" className="text-orange text-1xl">
              Home
            </Link>{" "}
            / News
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsArticles.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:-translate-y-2 transition-transform"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <p className="text-sm text-gray-500 mb-2">
                    <i className="fas fa-calendar mr-2"></i>
                    {article.date} / By {article.author}
                  </p>
                  <h3 className="text-xl font-bold text-secondary mb-4 hover:text-orange transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Voluptatibus esse nisi explicabo nobis...
                  </p>
                  <Link
                    to="/single-news"
                    className="text-orange font-bold hover:text-secondary"
                  >
                    Read More <i className="fas fa-arrow-right ml-2"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;
