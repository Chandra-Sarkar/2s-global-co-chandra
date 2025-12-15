'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/autoplay';

const logos = [
  '/logos/logo1.png',
  '/logos/logo2.png',
  '/logos/logo3.png',
  '/logos/logo4.png',
  '/logos/logo5.png'
];

const LogoCarousel = () => {
  return (
    <div className="w-full py-10 bg-white">
      <Swiper
        modules={[Autoplay, FreeMode]}
        slidesPerView={5}
        spaceBetween={50}
        loop={true}
        freeMode={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false
        }}
        className="w-full px-10"
      >
        {logos.map((logo, index) => (
          <SwiperSlide key={index} className="flex justify-center">
            <img
              src={logo}
              alt={`Logo ${index + 1}`}
              className="h-16 w-auto grayscale hover:grayscale-0 transition duration-300 ease-in-out"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default LogoCarousel;
