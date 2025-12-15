'use client';
import React from 'react'
import axios from 'axios'
import { useEffect, useState } from 'react'
import Link from 'next/link';

function NumberTalks({ className = '' }) {

    const [numberTalks, setNumberTalks] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log("Number Talks useEffect is running");
        const fetchNumberTalks = async () => {
            try {
                const formData = new FormData();
                formData.append("field", "number_talks");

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
                    setNumberTalks(res.data.HomeSettings);
                } else {
                    setError('No NumberTalks Details data found');
                }
            } catch (err) {
                console.error('Axios error:', err);
                setError('Failed to load NumberTalks Content Details');
            }

        };

        fetchNumberTalks();

    }, []);

    if (error) return <p>{error}</p>;
    if (!numberTalks) return <p>Loading...</p>;


    return (
        <div className={`counter-area ${className}`}>
            <div className="container">
                <div className="counter-wpr" style={{ marginTop: '80px' }}>
                    <div className="row">
                        <div className="col-xl-6">
                            <div className="counter-counter element-center" style={{alignItems: 'unset'}}>
                                <img src="/assets/img/logo/agile_method.png" alt="no image" style={{  objectFit: 'contain' }} />
                            </div>
                        </div>
                        <div className="col-xl-6">
                            <div className="counter-title">

                                <div
                                    dangerouslySetInnerHTML={{ __html: numberTalks.number_talks }}
                                />
                                {/* <Link
                                    href="/service"
                                    className="btn-1 btn-circle btn-md btn-black"
                                    style={{marginTop: '20px'}}
                                >
                                    Read More
                                </Link> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default NumberTalks