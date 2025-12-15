"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import Testimonials from "./Testimonials";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

export default function TestimonialsSlider() {
    const [testimonials, setTestimonials] = useState([]);
    const [error, setError] = useState(null);

    const [swiperReady, setSwiperReady] = useState(false); // wait for DOM

    useEffect(() => {
        const fetchTestimonials = async () => {
            try {
                const res = await axios.post('https://a2zcart.uk/staging/service/getTestimonialList');
                if (res.data.Ack === 1 && res.data.Testimonials.length > 0) {
                    setTestimonials(res.data.Testimonials);
                } else {
                    setError('No Testimonials data found');
                }
            } catch (err) {
                console.error('Axios error:', err);
                setError('Failed to load Testimonials data');
            }
        };

        fetchTestimonials();

        // Wait for DOM buttons to render before allowing Swiper to init
        const waitForButtons = setInterval(() => {
            const nextEl = document.querySelector('.swiper-button-next');
            const prevEl = document.querySelector('.swiper-button-prev');
            if (nextEl && prevEl) {
                clearInterval(waitForButtons);
                setSwiperReady(true);
            }
        }, 100); // check every 100ms

        return () => clearInterval(waitForButtons);
    }, []);

    return (
        <div className="bg-gray-100 py-10">
            <div className="max-w-7xl mx-auto px-4">
                {swiperReady && (
                    <Swiper
                        modules={[Autoplay, Pagination, Navigation]}
                        navigation={{
                            nextEl: '.swiper-button-prev',
                            prevEl: '.swiper-button-next',
                        }}
                        spaceBetween={30}
                        slidesPerView={1}
                        loop={true}
                        autoplay={{ delay: 3000 }}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                    >
                        {testimonials.map((item, index) => (
                            <SwiperSlide key={index}>
                                <Testimonials
                                    name={item.name}
                                    designation={item.designation}
                                    image={item.image}
                                    testimonial={item.testimonials}
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                )}
            </div>
        </div>
    );
}
