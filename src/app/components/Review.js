'use client'
import React from 'react'
import Image from 'next/image'
import Testimonials from './Testimonials'
import axios from 'axios'
import { useEffect, useState } from 'react'
import TestimonialsSlider from './TestimonialsSlider'

function Review() {

    const [testimonials, setTestimonials] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log("Testimonials useEffect is running");
        const fetchTestimonials = async () => {
            try {
                const res = await axios.post('https://a2zcart.uk/staging/service/getTestimonialList');
                console.log(res);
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

    }, []);

    const [reviewDesc, setReviewDesc] = useState([]);
    const [reviewError, setReviewError] = useState(null);

    useEffect(() => {
        console.log("review Description useEffect is running");
        const fetchReviewDesc = async () => {
            try {
                const formData = new FormData();
                formData.append("field", "testimonial_desc");

                const res = await axios.post(
                    'https://a2zcart.uk/staging/service/getHomeSettings',
                    formData,
                    {
                        headers: {
                            'Content-Type': 'multipart/form-data'
                        }
                    }
                );

                console.log(res);
                if (res.data.Ack === 1 && res.data.HomeSettings) {
                    setReviewDesc(res.data.HomeSettings);
                } else {
                    setReviewError('No review Description data found');
                }
            } catch (err) {
                console.error('Axios error:', err);
                setReviewError('Failed to load review Description data');
            }

        };

        fetchReviewDesc();

    }, []);


    return (
        <div className="review-area bg de-padding">
            <div className="container container-stage">
                <div className="review-wpr">
                    <div className="row g-5">
                        <div className="col-xl-4">
                            <div className="review-left element-center">
                                <div className="review-left-content">

                                    <div
                                        dangerouslySetInnerHTML={{ __html: reviewDesc.testimonial_desc }}
                                    />

                                    <div className="reveiw-slider-ico">
                                        <div className="swiper-button-next" />
                                        <div className="swiper-button-prev" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-8">

                            <TestimonialsSlider />
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Review