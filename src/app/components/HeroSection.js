'use client';
import React from 'react'
import Image from 'next/image';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';
function HeroSection({ colorCode }) {


    // Button Style Start

    const [isHovered, setIsHovered] = useState(false);

    const baseStyle = {
        backgroundColor: isHovered ? 'var(--clr-def-2)' : 'var(--clr-def)',
        color: isHovered ? 'var(--clr-white)' : 'var(--clr-white)',
    };



    // Button style End



    const [bannerData, setBannerData] = useState(null);

    useEffect(() => {
        console.log("Hero Section useEffect is running");
        const fetchBanner = async () => {
            try {
                const res = await axios.post('https://a2zcart.uk/staging/service/listImagesForSlider');
                console.log(res);
                if (res.data.Ack === 1 && res.data.banners.length > 0) {
                    setBannerData(res.data.banners[0]);
                } else {
                    setError('No banner data found');
                }
            } catch (err) {
                console.error('Axios error:', err);
                setError('Failed to load banner');
            }

        };

        fetchBanner();

    }, []);

    return (
        <>
            {/* <div
                className="hero-area pos-rel hero-overlay-2 hero-bg"
                style={{ backgroundImage: `url(${bannerData?.banner_image})`, }}
            > */}
            <div
                className="hero-area pos-rel hero-bg"
                style={{ backgroundImage: `url(${bannerData?.banner_image})`, }}
            >
                <img
                    src="/assets/img/shape/wavy-1.png"
                    alt="no image"
                    className="hero-shape-3"
                />
                <div className="hero-single">
                    <div className="container">
                        <div className="row g-5">
                            <div className="col-xl-6">
                                <div className="hero-content">
                                    <div className="hero-content-desc" >
                                        {/* <span className="hero-sub-title mb-20">
                                            Professional it solution ~
                                        </span> */}
                                        <h2 className="hero-title" style={{ color: colorCode, fontSize:"4.2rem" }}>{bannerData?.image || 'Best IT Solution Company'}</h2>
                                        {bannerData && bannerData.description && (
                                            // <p className="mb-40" style={{ color: colorCode }} dangerouslySetInnerHTML={{ __html: bannerData.description }}></p>
                                            <p style={{  fontSize:"1.063" }} className="mb-40" dangerouslySetInnerHTML={{ __html: bannerData.description }}></p>
                                        )}
                                        <div className="hero-btn">
                                            {/* <Link href="/contact" className="btn-4 btn-md btn-circle" style={baseStyle}
                                                onMouseEnter={() => setIsHovered(true)}
                                                onMouseLeave={() => setIsHovered(false)}>
                                                Contact Us
                                            </Link> */}

                                            <Link href="/contact" className="btn-4 btn-md btn-circle">
                                                Contact Us
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-6">
                                <div className="left-hdr-pic"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default HeroSection