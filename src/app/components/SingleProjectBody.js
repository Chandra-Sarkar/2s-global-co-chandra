import React, { useState } from 'react';
import styles from './CaseStudyDesc.module.css';
import Link from 'next/link';

function SingleProjectBody({ title, image, description, pdf, link }) {
    const [isHovered, setIsHovered] = useState(false);

    const baseStyle = {
        backgroundColor: isHovered ? 'var(--clr-def-2)' : 'var(--clr-def)',
        color: 'var(--clr-white)',
        fontWeight: 'bold',
        padding: '2rem 5.4rem',
        borderRadius: '6px',
        textAlign: 'center',
        textDecoration: 'none',
        width: '225px',
        display: 'inline-block'
    };

    return (
        <div className={styles.projectBodyWrapper}>
            <div className={styles.projectCard}>
                <img src={image} alt={title} className={styles.projectImage} />
                <div className={styles.projectContent}>
                    <h2 className={styles.projectTitle} style={{ marginTop: '50px' }}>{title}</h2>

                    {/* {link && (
                        <Link
                            href={link}
                            className={styles.ghostButtonLargeNarrow}
                            style={{ marginTop: '40px' }}
                        >
                            View
                        </Link>

                    )} */}

                    {link && (
                        <p style={{ marginTop: '40px', fontSize: '16px' }}>
                            <Link href={link} style={{ color: '#0070f3', textDecoration: 'underline' }}>
                                Click here
                            </Link>
                        </p>
                    )}



                </div>

                <div className={styles.fullWidthContent}>
                    <p
                        className={styles.projectDescription}
                        style={{ fontSize: '17px', lineHeight: '1.8' }}
                        dangerouslySetInnerHTML={{ __html: description }}
                    />
                    {pdf && (
                        <Link
                            href={pdf}
                            download
                            className={`${styles.btn1} ${styles.btnMd}`}
                            style={baseStyle}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                        >
                            Download
                        </Link>
                    )}
                </div>
            </div>
        </div>

    );
}

export default SingleProjectBody;
