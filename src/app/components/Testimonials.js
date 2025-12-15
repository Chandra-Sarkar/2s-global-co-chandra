import React from 'react';

function Testimonials({ name, designation, image, testimonial }) {
    return (
        <div className="review-single bg-white p-6 rounded-lg shadow h-full flex flex-col justify-between"
            style={{ maxHeight: "350px", minHeight: "350px" }}
        >
            {/* Quote icon */}
            <div className="qoute-icon mb-4">
                <img src="/assets/img/shape/quote-icon.png" alt="quote icon" />
            </div>

            {/* Testimonial Text */}
            <p className="review-text text-gray-700 italic mb-6" style={{ maxHeight: '145px', overflow: 'hidden' }}>
                {testimonial}
            </p>

            {/* Bottom section */}
            <div className="review-bottom mt-auto flex items-center justify-between">
                <div className="review-bio text-left">
                    <h4 className="heading-4 font-bold text-black">{name}</h4>
                    <span className="text-sm text-gray-500">{designation}</span>
                </div>
                <div className="review-bio-pic w-12 h-12 rounded-full overflow-hidden">
                    {/* <img src={image} alt={name} width={48} height={48} /> */}
                </div>
            </div>
        </div>
    );
}

export default Testimonials;
