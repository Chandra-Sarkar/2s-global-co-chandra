"use client";

import { useState, useEffect } from "react";
import axios from "axios";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import styles from "./HomeCarousel.module.css";

export default function HomeCarousel() {
  const [technologyImg, setTechnologyImg] = useState([]);

  useEffect(() => {
    const fetchTechnologyImg = async () => {
      try {
        const res = await axios.post(
          "https://a2zcart.uk/staging/service/getCarouselLogos"
        );
        if (res.data.Ack === 1 && res.data.CarouselLogos) {
          setTechnologyImg(res.data.CarouselLogos);
        }
      } catch (err) {
        console.error("Error fetching carousel logos:", err);
      }
    };

    fetchTechnologyImg();
  }, []);

  return (
    <div className={styles.carouselContainer}>

      <div className="row" style={{ marginBottom: '0px' }}>
        <div className="col-lg-8 offset-lg-2">
          <div className="site-title text-center" style={{ marginBottom: '3rem' }}>
            <p className="hero-sub-title">Technologies we use</p>
            <div className="site-title-shape text-center mb-4">
              <img src="/assets/img/shape/site-title-shape.png" alt="no image" />
            </div>
            {/* <h2 className="up-title mb-0">We have skilled people</h2> */}
          </div>
        </div>
      </div>
      <Swiper
        modules={[Autoplay]}
        slidesPerView={10}
        spaceBetween={4} // 👈 Small gap between each image
        autoplay={{ delay: 1500, disableOnInteraction: false }}
        loop
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 10 },
          640: { slidesPerView: 3, spaceBetween: 10 },
          1024: { slidesPerView: 6, spaceBetween: 10 },
        }}
        className={styles.swiper}
      >
        {technologyImg.map((item) => (
          <SwiperSlide key={item.id} className={styles.swiperSlide}>
            <div className={styles.slideInner}>
              <img
                src={item.logo_image}
                alt={`Logo ${item.id}`}
                className={styles.slideImage}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  );
}
