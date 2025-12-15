'use client'
import { useState, useEffect } from 'react';
import React from 'react'
import Image from 'next/image';
import Link from 'next/link';
import axios from 'axios';
import TestingDummy from './TestingDummy';

function Footer() {

    const [footerData, setFooterData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log("Footer Data useEffect is running");
        const fetchFooterData = async () => {
            try {
                const res = await axios.post('https://a2zcart.uk/staging/service/listOfFooterSettings');
                console.log(res);
                if (res.data.Ack === 1 && res.data.FooterSettings) {
                    setFooterData(res.data.FooterSettings);
                } else {
                    setError('No Footer Data found');
                }
            } catch (err) {
                console.error('Axios error:', err);
                setError('Failed to Footer Data Details');
            }

        };

        fetchFooterData();

    }, []);



    return (
        <footer className="footer pos-rel overflow-hidden">
            <img src="/assets/img/bg/bg-map.png" className="bg-map" alt="no image" />
            <div className="footer-up de-padding" style={{ padding: "2rem 0" }}>
                <div className="container">
                    <div className="row g-5">
                        <div className="col-xl-4 col-lg-6 col-md-6">
                            <div className="footer-widget about-us">
                                <div className="col-xl-5 col-lg-6 col-md-6">
                                    <div className="footer-widget footer-link">
                                        <h4 className="footer-widget-title" style={{ paddingBottom: "1rem" }}>
                                            IT Services
                                            <span className="footer-title-line" />
                                        </h4>
                                        <ul className="footer-list" style={{ gap: "unset" }}>
                                            <li>
                                                <Link href="/faq">
                                                    <i className="ti-angle-right" />
                                                    FAQ
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="/blog">
                                                    <i className="ti-angle-right" />
                                                    Blog
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="/casestudies">
                                                    <i className="ti-angle-right" />
                                                    Case Studies
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="/contact">
                                                    <i className="ti-angle-right" />
                                                    Contact
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="/privacypolicy">
                                                    <i className="ti-angle-right" />
                                                    Privacy Policy
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="/termscondition">
                                                    <i className="ti-angle-right" />
                                                    Terms & Conditions
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                {footerData?.[0] && (
                                    <ul className="footer-social" style={{ marginTop: '30px' }}>
                                        {footerData[0].fb_link && (
                                            <li>
                                                <Link href={footerData[0].fb_link} target="_blank">
                                                    <i className="fab fa-facebook-f" />
                                                </Link>
                                            </li>
                                        )}
                                        {footerData[0].insta_link && (
                                            <li>
                                                <Link href={footerData[0].insta_link} target="_blank">
                                                    <i className="fab fa-linkedin" />
                                                </Link>
                                            </li>
                                        )}

                                    </ul>
                                )}
                            </div>
                        </div>

                        <div className="col-xl-4 col-lg-6 col-md-6">
                            <div className="footer-widget footer-subs">
                                <h4 className="footer-widget-title">
                                    Locations
                                    <span className="footer-title-line" />
                                </h4>
                                <ul className="footer-list" style={{ gap: "unset" }}>
                                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                                        <img
                                            src="/country/united-states.png"
                                            alt="
USA Flag"
                                            style={{ width: '24px', height: 'auto', marginTop:'7px' }}
                                        />
                                        <div  >
                                            {/* <h5 style={{ color: 'white' }}>
                                                USA</h5> */}
                                            <p style={{ width: '100%' }}>971 US Highway 202N STE NBranchburg NJ 08876, <strong>USA</strong></p>
                                        </div>
                                    </li>
                                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                                        <img
                                            src="/country/united-kingdom.png"
                                            alt="UK Flag"
                                            style={{ width: '24px', height: 'auto', marginTop:'7px' }}
                                        />
                                        <div >
                                            {/* <h5 style={{ color: 'white' }}>UK</h5> */}
                                            <p style={{ width: '100%' }}>27, Old Gloucester Street, LondonWC1N 3AX, <strong>United Kingdom</strong> </p>
                                        </div>
                                    </li>
                                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                                        <img
                                            src="/country/flag-india.png"
                                            alt="India Flag"
                                            style={{ width: '24px', height: 'auto', marginTop:'7px' }}
                                        />
                                        <div style={{ width: '100%' }}>
                                            {/* <h5 style={{ color: 'white' }}>India</h5> */}
                                            <p>108, Webel IT Park (Phase-II),DH Block, Action Area 1D, New Town,Kolkata-700160, <strong>India</strong> </p>
                                        </div>
                                    </li>
                                </ul>

                            </div>
                        </div>
                        <div className="col-xl-4 col-lg-6 col-md-6">
                            <div className="footer-widget footer-subs">
                                <h4 className="footer-widget-title">
                                    Locations
                                    <span className="footer-title-line" />
                                </h4>
                                <ul className="footer-list" style={{ gap: "unset" }}>
                                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                                        <img
                                            src="/country/united-arab-emirates.png"
                                            alt="
UAE Flag"
                                            style={{ width: '24px', height: 'auto', marginTop:'7px' }}
                                        />
                                        <div  >
                                            {/* <h5 style={{ color: 'white' }}>
                                                UAE</h5> */}
                                            <p style={{ width: '100%' }}>Business Centre, Sharjah Publishing City Free Zone, Sharjah, <strong>UAE</strong></p>
                                        </div>
                                    </li>
                                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                                        <img
                                            src="/country/hong-kong.png"
                                            alt="USA Flag"
                                            style={{ width: '24px', height: 'auto', marginTop:'7px' }}
                                        />
                                        <div>
                                            {/* <h5 style={{ color: 'white' }}>Hong Kong</h5> */}
                                            <p style={{ width: '100%' }}>RM 1504, 15/F Kwong Fat Comm Building582-588 Canton Road Yau Ma Tei KLN, <strong>Hong Kong</strong> </p>
                                        </div>
                                    </li>
                                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                                        <img
                                            src="/country/flag-bangladesh.png"
                                            alt="USA Flag"
                                            style={{ width: '24px', height: 'auto', marginTop:'7px' }}
                                        />
                                        <div style={{ width: '100%' }}>
                                            {/* <h5 style={{ color: 'white' }}>Bangladesh</h5> */}
                                            <p>111, Noya Paltan, 6th Floor,Paltan, Dhaka-1000, <strong>Bangladesh</strong> </p>
                                        </div>
                                    </li>
                                </ul>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <div className="copyright">
                <div className="container">
                    <div className="copyright-element text-center" style={{ padding: "1rem 0" }}>
                        <p className="mb-0">
                            Copyright 2025 2S Global Technologies Limited . All Rights Reserved By 2S Global Technologies Limited
                        </p>
                    </div>
                </div>
            </div>
        </footer>

    )
}

export default Footer