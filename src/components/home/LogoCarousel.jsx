import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";

const companyLogos = [
  "/company-logos/1.png",
  "/company-logos/2.png",
  "/company-logos/3.png",
  "/company-logos/4.png",
  "/company-logos/5.png",
];

const LogoCarousel = () => {
  return (
    <section className="bg-[#f5f5f5] pt-[100px] pb-[100px]">
      <div className="container mx-auto px-4">
        <Swiper
          spaceBetween={50}
          slidesPerView={5}
          loop={true}
          autoplay={{
            delay: 1000,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper"
        >
          {[...companyLogos, ...companyLogos].map((logo, index) => (
            <SwiperSlide key={index} className="text-center group">
              <img
                src={logo}
                alt={`Company ${index + 1}`}
                className="max-h-[80px] mx-auto opacity-70 group-hover:opacity-100 transition-opacity duration-300"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default LogoCarousel;
