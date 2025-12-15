'use client';
import React from 'react'
import ServiceBox from './ServiceBox';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';

function ServicePageService() {

    const [services, setServices] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log("Services useEffect is running");
        const fetchservices = async () => {
            try {
                const res = await axios.post('https://a2zcart.uk/staging/service/listOfServices');
                console.log(res);
                if (res.data.Ack === 1 && res.data.Services.length > 0) {
                    setServices(res.data.Services);
                } else {
                    setError('Services data found');
                }
            } catch (err) {
                console.error('Axios error:', err);
                setError('Failed to load Services Data');
            }

        };

        fetchservices();

    }, []);


    // Fetch Service Page Description


    const [serviceDesc, setServiceDesc] = useState(null);
    const [serviceDescError, setServiceDescError] = useState(null);

    useEffect(() => {
        // if (!id) return;
        console.log("Service Desc useEffect is running");
        const fetchServiceDesc = async () => {
            try {
                const formData = new FormData();
                formData.append("field", "service_desc");

                const res = await axios.post(
                    'https://a2zcart.uk/staging/service/getContentDetails',
                    formData,
                    {
                        headers: {
                            'Content-Type': 'multipart/form-data'
                        }
                    }
                );

                console.log(res);

                if (res.data.Ack === 1 && res.data.FieldValue) {
                    setServiceDesc(res.data.FieldValue);
                    console.log(serviceDesc);
                } else {
                    setServiceDescError('Service Desc data found');
                }
            } catch (err) {
                console.error('Axios error:', err);
                setServiceDescError('Failed to load Service Desc Details');
            }

        };

        fetchServiceDesc();

    }, []);




    return (
        <>


            <div className="service-area-2 bg de-padding" style={{ padding: "5rem 0" }}>

                <div className="site-title text-center" style={{ marginTop: '2rem', marginBottom: '12rem' }}>
                    <h2 className="up-title mb-0">Our Services</h2>

                    {serviceDesc ? (
                        <p style={{marginTop: '25px', textAlign: 'justify', color:'black'}}>{serviceDesc}</p>
                    ) : (
                        <p>{serviceDescError}</p>
                    )}


                </div>
                <div className="container">
                    <div className="service-wpr-2 service-wpp-0 grid-3">
                        {services.map((service, index) => (
                            <ServiceBox
                                key={index}
                                icon={service.service_icon}
                                title={service.title}
                                description={service.short_desc}
                                id={service.id}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </>

    )
}

export default ServicePageService