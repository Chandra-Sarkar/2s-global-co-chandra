'use client';
import React from 'react';
import Link from 'next/link';

const TeamCard = ({ image, role, name, facebook, linkedin, twitter, youtube }) => {
  return (
    <div className="team-box">
      <div className="team-pic">
        <img src={image} alt="no image" className="team-main-pic" />
        <img src="/assets/img/shape/team-shape-btm.png" className="team-shape-btm" alt="no image" />
        <i className="fal fa-plus pls"></i>
        <ul className="team-social">
          {facebook && (
            <li>
              <Link href={facebook}>
                <i className="fab fa-facebook-f"></i>
              </Link>
            </li>
          )}
          {linkedin && (
            <li>
              <Link href={linkedin}>
                <i className="fab fa-linkedin"></i>
              </Link>
            </li>
          )}
        </ul>
      </div>
      <div className="team-desc">
        <span>{role}</span>
        <h4 className="heading-4">{name}</h4>
      </div>
    </div>
  );
};

export default TeamCard;
