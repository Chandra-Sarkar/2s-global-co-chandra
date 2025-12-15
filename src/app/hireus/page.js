'use client'
import React from 'react'
import { useState, useEffect } from 'react';
import axios from 'axios';
import ContactHeader from '../components/ContactHeader';
import Breadcrumb from '../components/Breadcrumb';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';
import TechGrid from '../components/TechStack2';

function Page() {

    const id = 14;

    const [hireUsBanner, setHireUsBanner] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchHireUsBanner = async () => {
            try {
                const formData = new FormData();
                formData.append("page_id", id);

                const res = await axios.post(
                    'https://a2zcart.uk/staging/service/getPageBannerDetails',
                    formData,
                    {
                        headers: {
                            'Content-Type': 'multipart/form-data'
                        }
                    }
                );

                if (res.data.Ack === 1 && res.data.PageBannerDetails) {
                    setHireUsBanner(res.data.PageBannerDetails);
                    console.log(hireUsBanner);
                } else {
                    setError('Hire Us Banner data not found');
                }
            } catch (err) {
                console.error('Axios error:', err);
                setError('Failed to load Hire Us Details');
            }

        };

        fetchHireUsBanner();

    }, []);

    return (
        <>
            <ContactHeader colorCode="#000" />
            
            {hireUsBanner && (
                <Breadcrumb
                    title={hireUsBanner.banner_title}
                    homeText="Home"
                    currentPage={hireUsBanner.banner_title}
                    img={hireUsBanner.banner_image}
                />
            )}

            <TechGrid />
            <Footer />
            <ScrollTop />

        </>
    )
}

export default Page