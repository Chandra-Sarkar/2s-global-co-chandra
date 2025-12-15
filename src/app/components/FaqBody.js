'use client';
import React from 'react'
import FaqDetails from './FaqDetails';
import { useState, useEffect } from 'react';
import axios from 'axios';

function FaqBody() {

    const [faqData, setFaqData] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log("Faq Data useEffect is running");
        const fetchFaq = async () => {
            try {
                const res = await axios.post('https://a2zcart.uk/staging/service/listOfFAQ');
                console.log(res);
                if (res.data.Ack === 1 && res.data.FAQ.length > 0) {
                    setFaqData(res.data.FAQ);
                } else {
                    setError('No Faq data found');
                }
            } catch (err) {
                console.error('Axios error:', err);
                setError('Failed to load Faq Data');
            }

        };

        fetchFaq();

    }, []);

    return (
        <div className="faq-area pos-rel de-padding">
            <div className="container">
                <div className="faq-wpr">
                    <div className="row">
                        <div className="col-xl-6 offset-xl-3">
                            <div className="course-accordion">
                                <div className="accordion" id="accordionExample">
                                    {faqData.map((item, index) => (
                                        <FaqDetails key={index} item={item} index={index} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default FaqBody