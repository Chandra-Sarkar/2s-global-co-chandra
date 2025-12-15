'use client';
import React, { useState } from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

function MyCarousel({ images }) {
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    if (!images || images.length === 0) {
        return <p>No images to display.</p>;
    }

    const responsive = {
        superLargeDesktop: {
            breakpoint: { max: 4000, min: 1280 },
            items: 5,
        },
        desktop: {
            breakpoint: { max: 1280, min: 1024 },
            items: 3,
        },
        tablet: {
            breakpoint: { max: 1024, min: 640 },
            items: 2,
        },
        mobile: {
            breakpoint: { max: 640, min: 0 },
            items: 1,
        },
    };

    const slides = images.map((url) => ({ src: url }));

    return (
        <>
            <div className="site-title text-center" style={{ marginTop: '2rem', marginBottom: '7rem' }}>
                <h2 className="up-title mb-0">Image Gallery</h2>
            </div>
            <div style={{ marginBottom: '100px' }}>
                <Carousel
                    responsive={responsive}
                    infinite={true}
                    autoPlay={true}
                    autoPlaySpeed={3000}
                    keyBoardControl={true}
                    showDots={true}
                    removeArrowOnDeviceType={['tablet', 'mobile']}
                    itemClass="carousel-item-padding-40-px"
                >
                    {images.map((url, idx) => (
                        <div key={idx} onClick={() => { setIndex(idx); setOpen(true); }} style={{
                            padding: '0 8px', // 8px gap on left/right
                            boxSizing: 'border-box',
                        }}>
                            {/* <img
                                src={url}
                                alt={`Slide ${idx + 1}`}
                                style={{ width: '100%', height: 'auto', objectFit: 'cover', cursor: 'pointer' }}
                            /> */}

                            {/* <img
                                src={url}
                                alt={`Slide ${idx + 1}`}
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    objectFit: 'cover',
                                    cursor: 'pointer',
                                    border: '4px solid #ccc', 
                                    borderRadius: '8px' 
                                }}
                            /> */}

                            <img
                                src={url}
                                alt={`Slide ${idx + 1}`}
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    objectFit: 'cover',
                                    cursor: 'pointer',
                                    border: '4px solid #111d30', 
                                    borderRadius: '8px' 
                                }}
                            />


                        </div>
                    ))}
                </Carousel>
            </div>
            <Lightbox
                open={open}
                close={() => setOpen(false)}
                slides={slides}
                index={index}
                on={{
                    view: ({ index }) => setIndex(index),
                }}
            />
        </>
    );
}

export default MyCarousel;