import React from "react";
import Link from "next/link";

const StickyBuyNow = () => {

    return (
        <>
            <style>
                {`
          .sticky-buy-now {
            position: fixed;
            top: 50%;
            right: 0;
            transform: translateY(-50%);
            // background-color: #6dbb00;
            background-color: #89a75dff;
            color: white;
            // padding: 10px 20px;
            padding: 40px 20px;
            writing-mode: vertical-rl;
            text-orientation: mixed;
            font-weight: bold;
            text-align: center;
            border-top-left-radius: 8px;
            border-bottom-left-radius: 8px;
            cursor: pointer;
            box-shadow: 0 0 10px rgba(0,0,0,0.3);
            z-index: 1000;
          }

          .sticky-buy-now:hover {
            background-color: #5aa100;
            color: white;
          }
        `}
            </style>

            <Link href="/hireus" className="sticky-buy-now">
                Hire Us
            </Link>
        </>
    );
};

export default StickyBuyNow;