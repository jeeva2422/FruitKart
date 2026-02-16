import React, { useEffect } from "react";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import ProductSection from "../components/home/ProductSection";
import DealBanner from "../components/home/DealBanner";
import Testimonials from "../components/home/Testimonials";
import AboutSection from "../components/home/AboutSection";
import ShopBanner from "../components/home/ShopBanner";
import LatestNews from "../components/home/LatestNews";
import LogoCarousel from "../components/home/LogoCarousel";

const SliderHome = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <Hero />
      <Features />
      <ProductSection />
      <DealBanner />
      <Testimonials />
      <AboutSection />
      <ShopBanner />
      <LatestNews />
      <LogoCarousel />
    </div>
  );
};

export default SliderHome;
