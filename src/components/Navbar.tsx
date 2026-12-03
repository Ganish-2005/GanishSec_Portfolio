import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';

export const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [activeTab, setActiveTab] = useState('hero');
    const [drawerOpen, setDrawerOpen] = useState(false);

    // Monitor scroll for header background adjustment
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 12);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Monitor scroll for current active section highlighting
    useEffect(() => {
        const sections = [
            'hero',
            'about',
            'arsenal',
            'experience',
            'projects',
            'ctf',
            'hall-of-fame',
            'writeups',
            'certifications',
            'contact',
        ];

        const handleActiveNav = () => {
            let currentSection = 'hero';
            for (const sectionId of sections) {
                const el = document.getElementById(sectionId);
                if (el && el.getBoundingClientRect().top < 140) {
                    currentSection = sectionId;
                }
            }
            setActiveTab(currentSection);
        };

        window.addEventListener('scroll', handleActiveNav);
        handleActiveNav(); // run once initially
        return () => window.removeEventListener('scroll', handleActiveNav);
    }, []);

    const navLinks = [
        { label: 'Home', href: '#hero', id: 'hero' },
        { label: 'About', href: '#about', id: 'about' },
        { label: 'Experience', href: '#experience', id: 'experience' },
        { label: 'Skills', href: '#arsenal', id: 'arsenal' },
        { label: 'Projects', href: '#projects', id: 'projects' },
        { label: 'CTFs', href: '#ctf', id: 'ctf' },
        { label: 'Hall of Fame', href: '#hall-of-fame', id: 'hall-of-fame' },
        { label: 'Writeups', href: '#writeups', id: 'writeups' },
        { label: 'Certifications', href: '#certifications', id: 'certifications' },
        { label: 'Contact', href: '#contact', id: 'contact' },
    ];

    return (
        <>
            <header id="site-nav" className={scrolled ? 'scrolled' : ''}>
                <div className="nav-inner">
                    <a href="#hero" className="logo">
                        <span className="logo-mark">{"{}"}</span>
                        Ganishsec
                    </a>
                    <nav id="primary-nav" aria-label="Primary">
                        <ul>
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className={activeTab === link.id ? 'active' : ''}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="nav-right">
                        <span className="status-pill">
                            <span className="status-dot"></span>OPEN TO OPPORTUNITIES
                        </span>
                        <a
                            className="btn btn-solid"
                            href={portfolioData.profile.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Download Resume
                        </a>
                        <button
                            className="hamburger"
                            onClick={() => setDrawerOpen(!drawerOpen)}
                            aria-label="Open menu"
                            aria-expanded={drawerOpen}
                        >
                            <span></span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Drawer Overlay */}
            <div
                id="drawer-overlay"
                className={drawerOpen ? 'show' : ''}
                onClick={() => setDrawerOpen(false)}
            ></div>

            {/* Mobile Drawer */}
            <nav id="mobile-drawer" className={drawerOpen ? 'open' : ''} aria-label="Mobile">
                <span className="status-pill">
                    <span className="status-dot"></span>OPEN TO OPPORTUNITIES
                </span>
                {navLinks.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setDrawerOpen(false)}
                    >
                        {link.label}
                    </a>
                ))}
                <a
                    className="btn btn-solid"
                    href={portfolioData.profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textAlign: 'center' }}
                    onClick={() => setDrawerOpen(false)}
                >
                    Download Resume
                </a>
            </nav>
        </>
    );
};
