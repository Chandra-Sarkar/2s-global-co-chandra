import React from 'react'
import styles from './SwipeSlide.module.css';
import Image from 'next/image';

function SwipeSlide({ data }) {
    return (
        <div className={styles.container}>
            {data.map((item, index) => {
                const isEven = index % 2 === 0;

                return (
                    <div className={styles.section} key={item.id} style={{marginTop: '65px'}}>
                        {isEven ? (
                            <>
                                {/* Left Text */}
                                <div className={styles.leftColumn} style={{textAlign: 'justify', fontSize: '17px'}}>
                                    <div className={styles.content}>
                                        <h2 className={styles.title}>{item.title}</h2>
                                        {/* <p className={styles.description}>{item.description}</p> */}
                                        <p className={styles.description} dangerouslySetInnerHTML={{ __html: item.description }}></p>
                                    </div>
                                </div>

                                {/* Center Line */}
                                <div className={styles.centerLine}>
                                    <div className={styles.dot}></div>
                                    <div className={styles.dot}></div>
                                    <div className={styles.dot}></div>
                                </div>

                                {/* Right Image */}
                                <div className={styles.rightColumn}>
                                    <div className={styles.logoBox}>
                                        <Image
                                            src={item.image}
                                            alt="Logo"
                                            width={180}
                                            height={120}
                                            style={{ objectFit: 'contain' }}
                                            unoptimized
                                        />
                                        <p className={styles.slogan}>{item.slogan}</p>
                                        <p className={styles.locations}>{item.locations}</p>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                {/* Left Image */}
                                <div className={styles.leftColumn}>
                                    <div className={styles.logoBox}>
                                        <Image
                                            src={item.image}
                                            alt="Logo"
                                            width={180}
                                            height={120}
                                            style={{ objectFit: 'contain' }}
                                            unoptimized
                                        />
                                        <p className={styles.slogan}>{item.slogan}</p>
                                        <p className={styles.locations}>{item.locations}</p>
                                    </div>
                                </div>

                                {/* Center Line */}
                                <div className={styles.centerLine}>
                                    <div className={styles.dot}></div>
                                    <div className={styles.dot}></div>
                                    <div className={styles.dot}></div>
                                </div>

                                {/* Right Text */}
                                <div className={styles.rightColumn} style={{textAlign: 'justify',fontSize: '17px'}}>
                                    <div className={styles.content}>
                                        <h2 className={styles.title}>{item.title}</h2>
                                        {/* <p className={styles.description}>{item.description}</p> */}
                                        <p className={styles.description} dangerouslySetInnerHTML={{ __html: item.description }}></p>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                );
            })}
        </div>
    )
}

export default SwipeSlide