'use client';
import React from 'react'
import TeamCard from './TeamCard';
import { useState, useEffect } from 'react';
import axios from 'axios';


function TeamPeople() {

    const TeamPara = {
        padding: '0px 130px 65px 130px',
        textAlign: 'justify',
        color: 'black',
        fontSize: '17px',
    };


    const [teamData, setTeamData] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log("Team People useEffect is running");
        const fetchTeam = async () => {
            try {
                const res = await axios.post('https://a2zcart.uk/staging/service/teamList');
                console.log(res);
                if (res.data.Ack === 1 && res.data.Team.length > 0) {
                    setTeamData(res.data.Team);
                } else {
                    setError('No Team data found');
                }
            } catch (err) {
                console.error('Axios error:', err);
                setError('Failed to load Team People Data');
            }

        };

        fetchTeam();

    }, []);


    // Get Team Description from API

    const [teamDescription, setTeamDescription] = useState(null);
    const [teamDescriptionError, setTeamDescriptionError] = useState(null);

    useEffect(() => {
        console.log("Team Description useEffect is running");
        const fetchTeamDescription = async () => {
            try {
                const res = await axios.post('https://a2zcart.uk/staging/service/getTeamDescription');
                console.log(res);
                if (res.data.Ack === 1 && res.data.TeamDescription) {
                    setTeamDescription(res.data.TeamDescription);
                } else {
                    setTeamDescriptionError('No Team Description data found');
                }
            } catch (err) {
                console.error('Axios error:', err);
                setError('Failed to load Team Description Data');
            }

        };

        fetchTeamDescription();

    }, []);



    return (
        <>
            <div className="row bg" style={{ marginBottom: '0px' }}>
                <div className="col-lg-8 offset-lg-2">
                    <div className="site-title text-center" style={{ marginBottom: '3rem', marginTop: '51px' }}>
                        <p className="hero-sub-title">Our Experts</p>
                        <div className="site-title-shape text-center mb-4">
                            <img src="/assets/img/shape/site-title-shape.png" alt="no image" />
                        </div>
                        {/* <h2 className="up-title mb-0">We have skilled people</h2> */}
                    </div>
                </div>
            </div>

            {/* {teamDescription && teamDescription[0] && (
                <p
                    style={TeamPara}
                >
                    {teamDescription[0].description}
                </p>
            )} */}


            {teamDescription && teamDescription[0] && (
                <p className="team-para bg">
                    {teamDescription[0].description}
                </p>
            )}



            <h2 className="up-title mb-0 bg" style={{ textAlign: 'center', paddingBottom: '50px' }}>Our Key Personnel</h2>

            {/* {teamDescription && teamDescription[0] && (
                <div dangerouslySetInnerHTML={{ __html: footerData[0].footer_desc }} />
            )} */}

            {/* <div className="team-area de-padding"> */}
            <div className="team-area bg" style={{ paddingBottom: '40px' }}>
                <div className="container">
                    <div className="team-wpr grid-4">

                        {teamData.map((member, index) => (
                            <TeamCard
                                key={index}
                                image={member.image}
                                role={member.designation}
                                name={member.name}
                                facebook={member.facebook_link}
                                linkedin={member.linkedin_link}

                            />
                        ))}

                    </div>
                </div>
            </div>
        </>

    )
}

export default TeamPeople