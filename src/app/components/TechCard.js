"use client";
import Link from "next/link";
import { useState } from "react";

const TechCard = ({ icon, title, description, link = "" }) => {
  const [isHovered, setIsHovered] = useState(false);

  const baseStyle = {
    backgroundColor: isHovered ? "#008bb3" : "#00B3DB",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "bold",
    padding: "10px 20px",
    borderRadius: "5px",
    textAlign: "center",
    textDecoration: "none",
    display: "inline-block",
    alignSelf: "flex-start",
    transition: "background-color 0.3s ease",
    marginTop: "auto",
  };

  return (
    <>
      <style jsx>{`
        .tech-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          background: #f9f9f9;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          min-height: 300px;
          transition: transform 0.3s ease;
        }

        .tech-card:hover {
          transform: translateY(-5px);
        }

        .tech-card img {
          width: 60px;
          height: 60px;
          margin-bottom: 15px;
        }

        .tech-card h3 {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 10px;
          min-height: 45px;
        }

        .tech-card p {
          font-size: 14px;
          color: #444;
          line-height: 1.6;
          min-height: 120px;
        }
      `}</style>

      <div className="tech-card">
        <img src={icon} alt={title} />
        <h3>{title}</h3>
        <p>{description}</p>
        <Link
          href={link}
          className="btn"
          style={baseStyle}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          View Details
        </Link>
      </div>
    </>
  );
};

export default TechCard;
