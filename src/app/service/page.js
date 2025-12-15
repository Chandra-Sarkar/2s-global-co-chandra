'use client'
import { useState, useEffect } from 'react';
import React from 'react'
import ContactHeader from '../components/ContactHeader';
import Breadcrumb from '../components/Breadcrumb';
import ActualService from '../components/ActualService';
import NumberTalks from '../components/NumberTalks';
import Solve from '../components/Solve';
import PlanPricing from '../components/PlanPricing';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';
import axios from 'axios';
import ServicePageService from '../components/ServicePageService';
import TestSolve from "../components/TestSolve";

function Page() {

  const id = 1;
  // const { id } = params;
  console.log(id);

  const [serviceDetails, setServiceDetails] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // if (!id) return;
    console.log("Service Details useEffect is running");
    const fetchServiceDetails = async () => {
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

        console.log(res);

        if (res.data.Ack === 1 && res.data.PageBannerDetails) {
          setServiceDetails(res.data.PageBannerDetails);
          console.log(serviceDetails);
        } else {
          setError('Service Details data found');
        }
      } catch (err) {
        console.error('Axios error:', err);
        setError('Failed to load Service Details');
      }

    };

    fetchServiceDetails();

  }, []);

  return (
    <>
      {/* <ContactHeader /> */}
      <ContactHeader colorCode="#000" />

      {serviceDetails && (
        <Breadcrumb
          title={serviceDetails.banner_title}
          homeText="Home"
          currentPage={serviceDetails.banner_title}
          img={serviceDetails.banner_image}
        />
      )}

      {/* <div className="site-title text-center" style={{marginTop: '6rem'}}>
        <h2 className="up-title mb-0">Our Services</h2>
      </div> */}

      <ServicePageService />
      <TestSolve />
      <NumberTalks className="de-padding" />
      <Footer />
      <ScrollTop />
    </>
  )
}

export default Page