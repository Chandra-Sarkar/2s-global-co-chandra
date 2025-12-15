'use client';
import React from 'react'
import axios from 'axios'
import { useEffect, useState } from 'react'

function Solve() {


    const [problemSolving, setProblemSolving] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log("Problem Solving useEffect is running");
        const fetchProblemSolving = async () => {
            try {
                const formData = new FormData();
                formData.append("field", "problem_solving");

                const res = await axios.post(
                    'https://a2zcart.uk/staging/service/getHomeSettings',
                    formData,
                    {
                        headers: {
                            'Content-Type': 'multipart/form-data'
                        }
                    }
                );

                console.log(res);

                if (res.data.Ack === 1 && res.data.HomeSettings) {
                    setProblemSolving(res.data.HomeSettings);
                } else {
                    setError('No Problem Solving Details data found');
                }
            } catch (err) {
                console.error('Axios error:', err);
                setError('Failed to load Problem Solving Content Details');
            }

        };

        fetchProblemSolving();

    }, []);

    if (error) return <p>{error}</p>;
    if (!problemSolving) return <p>Loading...</p>;


    // Split the HTML content into 3 parts
    const content = problemSolving.problem_solving_content || '';
    const parts = content.split(/(?=<p[^>]*>)/g);
    const third = Math.ceil(parts.length / 3);

    console.log("Here I am calculating total Paragraph length---");
    console.log("My Paragraph is: ", parts)
    console.log("My Paragraph length is: ", parts.length)
    const part1 = parts.slice(0, 4).join('');
    const part2 = parts.slice(4, 6).join('');
    const part3 = parts.slice(6).join('');


    return (
        <div className="solve-area pos-rel bg-black overflow-hidden de-padding">
            <span className="solve-circle" />
            <span className="solve-rang" />
            <div className="container">
                <div className="solve-wpr grid-2">
                    <div className="solve-left">
                        <div className="solve-left-pic overflow-hidden pos-rel">
                            <img
                                src={problemSolving.problem_solving_img}
                                className="solve-main-pic"
                                alt="no image"
                            />
                        </div>
                    </div>
                    <div className="solve-right solve-text-white pl-60">

                        <div
                            style={{ color: 'white' }}
                            dangerouslySetInnerHTML={{
                                __html: problemSolving.problem_solving_content
                                    .replace(/<h1>/g, '<h1 class="heading-1">')
                                    .replace(/<h2>/g, '<h2 class="heading-1">')
                            }}


                        />
                        {/* {problemSolving.problem_solving_content} */}
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Solve