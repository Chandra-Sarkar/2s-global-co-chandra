"use client";

import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";

function ContactHeader({ colorCode }) {
    const navItems = [
        { href: "/", label: "Home" },
        { href: "/aboutus", label: "About Us" },
        { href: "/service", label: "Services" },
        { href: "/team", label: "Team" },
        { href: "/products", label: "Products" },
        { href: "/associatecompanies", label: "Subsidiaries & Associates" },
        { href: "/casestudies", label: "Case Studies" },
        { href: "/contact", label: "Contact" }
    ];

    return (
        <>
            <Navbar
                expand="lg"
                bg="light"
                className="shadow-sm"
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    zIndex: 9999,
                    backgroundColor: "#ffffff",
                    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.08)",
                }}
            >
                <Container>
                    <Navbar.Brand as="div">
                        <Link href="/" className="d-inline-block">
                            <div style={{ width: "270px", height: "60px", position: "relative" }}>
                                <Image
                                    src="/assets/img/logo/2S_inc.png"
                                    alt="logo"
                                    priority
                                    fill
                                    style={{ objectFit: "contain" }}
                                />
                            </div>


                            {/* <img src="/assets/img/logo/2S_inc.png" width="270" height="40" alt="logo" /> */}

                        </Link>
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="main-navbar" />
                    <Navbar.Collapse id="main-navbar">
                        <Nav className="ms-auto">
                            {navItems.map(({ href, label }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    className="nav-link"
                                    style={{ color: colorCode }}
                                >
                                    {label}
                                </Link>
                            ))}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            {/* Add top spacing so content isn't hidden behind fixed navbar */}
            <div style={{ height: "80px" }}></div>
        </>
    );
}

export default ContactHeader;
