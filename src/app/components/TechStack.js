'use client'
import React from "react";
import { useState } from 'react';
import Link from "next/link";

const TechStacks = () => {

    


    const [isHovered, setIsHovered] = useState(false);

    const baseStyle = {
        backgroundColor: isHovered ? 'var(--clr-def-2)' : 'var(--clr-def)',
        color: isHovered ? 'var(--clr-white)' : 'var(--clr-white)',
        // backgroundColor: '#c40000',
        // color: 'white',
        fontSize: '13px',
        fontWeight: 'bold',
        padding: '10px 24px',
        borderRadius: '6px',
        textAlign: 'center',
        textDecoration: 'none',
        display: 'inline-block',
        alignSelf: 'flex-start'
    };


    return (
        <>
            <style>
                {`
          .section {
            padding: 60px 20px;
            max-width: 1200px;
            margin: auto;
            text-align: center;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }

          .section h2 {
            font-size: 32px;
            font-weight: 800;
            margin-bottom: 10px;
          }

          .section h2 span {
            color: #00B3DB;
          }

          .section p {
            font-size: 16px;
            color: #777;
            max-width: 700px;
            margin: 0 auto 40px;
            text-align: justify;
          }

          .underline {
            width: 60px;
            height: 4px;
            background: #00B3DB;
            margin: 10px auto 30px;
            border-radius: 2px;
          }

          .tech-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 40px;
            text-align: left;
          }

          .tech-card {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            min-height: 200px;
          }

          .tech-card img {
            width: 32px;
            // height: 32px;
            min-height: 60px;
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
            min-height: 180px;
          }

          .contact-btn {
            margin-top: auto;
            padding: 10px 20px;
            background-color: #00B3DB;
            color: #fff;
            border: none;
            border-radius: 5px;
            font-size: 14px;
            cursor: pointer;
            transition: background-color 0.3s ease;
            text-decoration: none;
            display: inline-block;
          }
        `}
            </style>

            <section className="section">
                <h2>OUR PREFERRED TECH STACKS<span>.</span></h2>
                <div className="underline"></div>
                <p>
                    Excelling by harnessing state-of-the-art tools and battle-tested methods to proactively meet user needs.
                </p>

                <div className="tech-grid">
                    <div className="tech-card">
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
                            alt="HTML5"
                            style={{ width: "60px", height: "60px" }}
                        />
                        <h3>HTML5 Development</h3>
                        <p>
                            We create responsive, accessible, and cross-browser compatible websites using HTML5 standards. Our team ensures semantic, well-structured code that enhances performance and user experience across all devices.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
                            alt="CSS3"
                            style={{ width: "60px", height: "60px" }}
                        />
                        <h3>CSS3 Development</h3>
                        <p>
                            Our team crafts visually appealing, responsive, and performance-optimized interfaces using modern CSS3 techniques including Flexbox, Grid, animations, and media queries to enhance user experience across devices.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
                            alt="JavaScript"
                            style={{ width: "60px", height: "60px" }}
                        />
                        <h3>JavaScript Development</h3>
                        <p>
                            We build dynamic, high-performance web applications using JavaScript to deliver interactive user experiences and responsive interfaces across browsers and devices.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" alt="Kotlin" />
                        <h3>Kotlin for Android App Development</h3>
                        <p>
                            Our in-house Android maestros employ Kotlin, the official language, crafting native apps that are not just robust and efficient but perfectly tailored to our exacting standards.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React Native" />
                        <h3>React Native App Development</h3>
                        <p>
                            Harnessing leading-edge approaches, our proficient React Native developers utilize JavaScript and React to engineer top-notch mobile applications.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" alt="Flutter" />
                        <h3>Flutter App Development</h3>
                        <p>
                            Drawing upon the power of Flutter, championed by Google and supported by a thriving developer community, our Flutter apps have raised standards several times.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" alt="PHP" />
                        <h3>PHP Web Development</h3>
                        <p>
                            Leveraging the power of PHP, our web developers build dynamic, scalable, and secure server-side applications. With deep expertise in frameworks like Laravel and CodeIgniter, we deliver robust backend solutions tailored to your business needs.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
                            alt="Next.js"
                        />
                        <h3>Next.js Web Development</h3>
                        <p>
                            Utilizing the full power of Next.js, our developers build lightning-fast, SEO-optimized, and scalable web applications. With support for server-side rendering, API routes, and dynamic routing, we craft modern web experiences that perform exceptionally across all devices.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg"
                            alt="Express.js"
                        />
                        <h3>Express.js Backend Development</h3>
                        <p>
                            Our backend experts leverage Express.js to build fast, lightweight, and scalable server-side applications. With its minimalistic architecture and seamless integration with Node.js, Express powers high-performance APIs and backend services for modern web and mobile platforms.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
                            alt="Node.js"
                        />
                        <h3>Node.js Backend Development</h3>
                        <p>
                            Our developers utilize Node.js to build fast, scalable, and real-time backend applications. With its event-driven, non-blocking architecture and vast ecosystem, Node.js is ideal for powering APIs, microservices, and high-concurrency platforms.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
                            alt="MongoDB"
                        />
                        <h3>MongoDB Database Development</h3>
                        <p>
                            Our team leverages MongoDB to design flexible, high-performance NoSQL databases for modern applications. With its document-based structure and scalability, MongoDB is ideal for handling dynamic, unstructured data in real-time web and mobile platforms.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
                            alt="MySQL"
                        />
                        <h3>SQL Database Development</h3>
                        <p>
                            We specialize in building robust, relational database solutions using SQL technologies like MySQL and PostgreSQL. Our team ensures data integrity, optimized queries, and scalable structures for secure and efficient data management.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
                            alt="Java"
                        />
                        <h3>Java Application Development</h3>
                        <p>
                            We deliver powerful and secure Java-based applications tailored for enterprise needs, cross-platform compatibility, and performance. From web systems to backend services, our Java developers build scalable and maintainable solutions.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img
                            src="https://cdn.worldvectorlogo.com/logos/salesforce-2.svg"
                            alt="Salesforce"
                            style={{ width: "60px", height: "60px" }}
                        />
                        <h3>Salesforce Development</h3>
                        <p>
                            We specialize in custom Salesforce development, CRM implementation, and automation solutions tailored to streamline business operations, improve customer engagement, and boost organizational productivity.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img
                            src="https://cdn.worldvectorlogo.com/logos/shopify.svg"
                            alt="Shopify"
                            style={{ width: "60px", height: "60px" }}
                        />
                        <h3>Shopify Development</h3>
                        <p>
                            Our Shopify developers craft visually stunning, high-performing eCommerce stores tailored to your brand. We specialize in theme customization, app integration, and scalable online solutions that drive sales and enhance customer experience.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                    <div className="tech-card">
                        <img
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg"
                            alt="WordPress"
                            style={{ width: "60px", height: "60px" }}
                        />
                        <h3>WordPress Development</h3>
                        <p>
                            Our expert WordPress developers build secure, fast, and SEO-friendly websites using custom themes and plugins. Whether it’s a blog, business site, or eCommerce store, we deliver scalable and user-centric WordPress solutions.
                        </p>
                        {/* <a href="#contact" className="contact-btn">Contact Us</a> */}
                        <Link
                            href=""
                            className="btn"
                            style={baseStyle}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}>
                            Contact Us
                        </Link>
                    </div>

                </div>
            </section>
        </>
    );
};

export default TechStacks;