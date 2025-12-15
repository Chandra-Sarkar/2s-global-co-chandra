'use client';
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Solve() {
    const [problemSolving, setProblemSolving] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProblemSolving = async () => {
            try {
                const formData = new FormData();
                formData.append("field", "problem_solving");

                const res = await axios.post(
                    'https://a2zcart.uk/staging/service/getHomeSettings',
                    formData,
                    { headers: { 'Content-Type': 'multipart/form-data' } }
                );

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

    const content = problemSolving.problem_solving_content || '';
    const titleMatch = content.match(/<h1[^>]*>(.*?)<\/h1>/i) || content.match(/<h2[^>]*>(.*?)<\/h2>/i);
    const titleText = titleMatch ? titleMatch[1] : null;
    const cleanedContent = content.replace(/<h1[^>]*>.*?<\/h1>/i, '').replace(/<h2[^>]*>.*?<\/h2>/i, '');

    const parts = cleanedContent.split(/(?=<p[^>]*>)/g);
    const part1 = parts.slice(0, 4).join('');
    const part2 = parts.slice(4, 6).join('');
    const part3 = parts.slice(6).join('');

    return (
        <div className="solve-area">
            <style jsx>{`
        .solve-area {
          position: relative;
          background: black;
          overflow: hidden;
          padding: 60px 20px;
          color: white;
        }

        .solve-grid-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: auto auto;
          gap: 40px;
          align-items: start;
        }

        .image-wrapper {
          grid-row: 1 / 2;
          grid-column: 1 / 2;
        }

        .solve-main-pic {
          width: 85%;
          object-fit: cover;
          border-radius: 50%;
        }

        .title-text-wrapper {
          grid-row: 1 / 2;
          grid-column: 2 / 3;
          display: flex;
          flex-direction: column;
        }

        .solve-title {
          color: white;
          font-size: 36px;
          font-weight: bold;
          margin-bottom: 20px;
        }

        .text-part {
          color: white;
          font-size: 16px;
          line-height: 1.6;
        }

        .part2 {
          grid-row: 2 / 3;
          grid-column: 1 / 2;
        }

        .part3 {
          grid-row: 2 / 3;
          grid-column: 2 / 3;
        }

        .heading-1 {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 10px;
        }

        @media (max-width: 768px) {
          .solve-grid-layout {
            grid-template-columns: 1fr;
            grid-template-rows: auto;
          }

          .image-wrapper,
          .title-text-wrapper,
          .part2,
          .part3 {
            grid-column: 1 / -1;
            grid-row: auto;
          }

          .solve-main-pic {
            width: 100%;
            border-radius: 20px;
          }

          .solve-title {
            text-align: center;
            font-size: 28px;
          }
        }
      `}</style>

            <div className="container">
                <div className="solve-grid-layout">
                    {/* Top-left: Image */}
                    <div className="image-wrapper">
                        <img
                            src={problemSolving.problem_solving_img}
                            className="solve-main-pic"
                            alt="Problem Solving"
                        />
                    </div>

                    {/* Top-right: Title + Part 1 */}
                    <div className="title-text-wrapper">
                        {titleText && (
                            <h2
                                className="solve-title"
                                dangerouslySetInnerHTML={{ __html: titleText }}
                            />
                        )}
                        <div
                            className="text-part"
                            dangerouslySetInnerHTML={{ __html: part1 }}
                        />
                    </div>

                    {/* Bottom-left: Part 2 */}
                    <div
                        className="text-part part2"
                        dangerouslySetInnerHTML={{ __html: part2 }}
                    />

                    {/* Bottom-right: Part 3 */}
                    <div
                        className="text-part part3"
                        dangerouslySetInnerHTML={{
                            __html: part3
                                .replace(/<h1>/g, '<h1 class="heading-1">')
                                .replace(/<h2>/g, '<h2 class="heading-1">'),
                        }}
                    />
                </div>
            </div>
        </div>
    );
}

export default Solve;
