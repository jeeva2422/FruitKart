import React from "react";
import { Link } from "react-router-dom";

const LatestNews = () => {
  const news = [
    {
      id: 1,
      title: "You will vainly look for fruit on it in autumn.",
      image: "news-bg-1",
      date: "27 December, 2019",
      excerpt:
        "Vivamus lacus enim, pulvinar vel nulla sed, scelerisque rhoncus nisi. Praesent vitae mattis nunc, egestas viverra eros.",
    },
    {
      id: 2,
      title: "A man's worth has its season, like tomato.",
      image: "news-bg-2",
      date: "27 December, 2019",
      excerpt:
        "Vivamus lacus enim, pulvinar vel nulla sed, scelerisque rhoncus nisi. Praesent vitae mattis nunc, egestas viverra eros.",
    },
    {
      id: 3,
      title: "Good thoughts bear good fresh juicy fruit.",
      image: "news-bg-3",
      date: "27 December, 2019",
      excerpt:
        "Vivamus lacus enim, pulvinar vel nulla sed, scelerisque rhoncus nisi. Praesent vitae mattis nunc, egestas viverra eros.",
    },
  ];

  return (
    <section className="pt-[150px] pb-[150px]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-[80px]">
          <h3 className="text-[40px] font-bold mb-[15px] relative pb-[15px] after:content-[''] after:absolute after:left-1/2 after:bottom-0 after:w-[50px] after:h-[2px] after:bg-[#F28123] after:-ml-[25px]">
            <span className="text-[#F28123]">Our</span> News
          </h3>
          <p className="text-[15px] text-gray-500 w-[50%] mx-auto mb-[0]">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid,
            fuga quas itaque eveniet beatae optio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px]">
          {news.map((item) => (
            <div
              key={item.id}
              className="mb-[30px] shadow-[0_0_20px_#e4e4e4] rounded-[5px] overflow-hidden transition-all duration-300 hover:-translate-y-[10px]"
            >
              <Link to={`/single-news/${item.id}`}>
                <div
                  className="h-[200px] bg-cover bg-center rounded-t-[5px]"
                  style={{
                    backgroundImage: `url(/latest-news/${item.image}.jpg)`,
                  }}
                ></div>
              </Link>
              <div className="p-[25px] rounded-b-[5px]">
                <h3 className="text-[20px] font-bold mb-[10px] leading-[1.5]">
                  <Link
                    to={`/single-news/${item.id}`}
                    className="text-[#051922] hover:text-[#F28123] transition-colors duration-300"
                  >
                    {item.title}
                  </Link>
                </h3>
                <p className="mb-[10px] text-[13px] text-gray-400">
                  <span className="mr-[15px]">
                    <i className="fas fa-user-circle"></i> Admin
                  </span>
                  <span className="date">
                    <i className="fas fa-calendar"></i> {item.date}
                  </span>
                </p>
                <p className="text-gray-500 leading-[1.8]">{item.excerpt}</p>
                <Link
                  to={`/single-news/${item.id}`}
                  className="inline-block font-bold text-[#051922] mt-[10px] hover:text-[#F28123] transition-colors duration-300"
                >
                  read more <i className="fas fa-angle-right"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-[80px]">
          <Link
            to="/news"
            className="inline-block bg-[#F28123] text-white px-5 py-3 rounded-[50px] font-poppins font-bold transition-all duration-300 border-2 border-[#F28123] hover:bg-[#051922] hover:text-[#F28123] hover:border-[#051922]"
          >
            More News
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
