'use client';
import React from 'react'
import { useParams } from 'next/navigation'
import ContactHeader from '../../components/ContactHeader'
import Footer from '../../components/Footer'
import ScrollTop from '../../components/ScrollTop'

function Page() {

    const params = useParams();
    const id = params.id;

    return (
        <>
            <ContactHeader />
            {/* <iframe
                src="https://a2zcart.uk/form_submit/?ref=7" 
                width="100vw"
                height="100vh"
                style={{ border: 'none' }}
                title="Another Page"
            /> */}

            <iframe
                src={`https://a2zcart.uk/form_submit/?ref=${id}`}
                style={{
                    border: 'none',
                    width: '100vw',
                    height: '100vh',
                    display: 'block',
                    margin: 0,
                    padding: 0,
                }}
                title="Another Page"
            />

            <Footer />
            <ScrollTop />
        </>

    )
}

export default Page