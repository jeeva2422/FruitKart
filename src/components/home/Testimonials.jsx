import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Saira Hakim",
      role: "Local shop owner",
      avatar: "/avaters/avatar1.png",
      text: "Sed ut perspiciatis unde omnis iste natus error veritatis et quasi architecto beatae vitae dict eaque ipsa quae ab illo inventore Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium",
    },
    {
      name: "David Niph",
      role: "Local shop owner",
      avatar: "/avaters/avatar2.png",
      text: "Sed ut perspiciatis unde omnis iste natus error veritatis et quasi architecto beatae vitae dict eaque ipsa quae ab illo inventore Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium",
    },
    {
      name: "Jacob Sikim",
      role: "Local shop owner",
      avatar: "/avaters/avatar3.png",
      text: "Sed ut perspiciatis unde omnis iste natus error veritatis et quasi architecto beatae vitae dict eaque ipsa quae ab illo inventore Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium",
    },
  ];

  return (
    <section className="mt-[150px] mb-[150px]">
      <div className="container mx-auto px-4">
        <Swiper
          pagination={{ clickable: true }}
          modules={[Pagination, Autoplay]}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          className="mySwiper pb-12"
          spaceBetween={30}
          slidesPerView={1}
        >
          {testimonials.map((testi, idx) => (
            <SwiperSlide key={idx}>
              <div className="text-center single-testimonial-slider">
                <div className="mb-[20px]">
                  <img
                    src={testi.avatar}
                    alt={testi.name}
                    className="w-[100px] h-[100px] rounded-full mx-auto"
                  />
                </div>
                <div className="mb-[20px]">
                  <h3 className="text-[20px] font-bold">
                    {testi.name}{" "}
                    <span className="block font-normal text-[0.7rem] text-gray-500 uppercase mt-[5px]">
                      {testi.role}
                    </span>
                  </h3>
                  <div className="text-gray-500 italic leading-[1.8] mt-[20px] relative">
                    "{testi.text}"
                    <div className="text-[20px] text-[#F28123] mt-[20px] opacity-30">
                      <i className="fas fa-quote-right"></i>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
