import React, { useState, useEffect } from 'react';
import { portfolioData } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Terminal } from './components/Terminal';
import { HallOfFame } from './components/HallOfFame';
import { WriteupModal } from './components/WriteupModal';
import { Project, ExperienceItem, Writeup } from './types/portfolio';

interface GitHubState {
    publicRepos: number | string;
    followers: number | string;
    repos: GitHubRepo[];
    loading: boolean;
    error: boolean;
}

interface GitHubRepo {
    name: string;
    description: string | null;
    stargazers_count: number;
    html_url: string;
}

export const App: React.FC = () => {
    // Intersection Observer for scroll animations (.reveal -> .reveal.in)
    useEffect(() => {
        const revealEls = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        revealEls.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    // Keyboard shortcut listener to close modals
    useEffect(() => {
        const handleGlobalEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsTerminalModalOpen(false);
                setSelectedWriteup(null);
            }
        };
        window.addEventListener('keydown', handleGlobalEsc);
        return () => window.removeEventListener('keydown', handleGlobalEsc);
    }, []);

    // Interactive States
    const [activeProjectCat, setActiveProjectCat] = useState('ALL');
    const [activeExpCat, setActiveExpCat] = useState('ALL');

    // Writeups State
    const [wuCat, setWuCat] = useState('ALL');
    const [wuQuery, setWuQuery] = useState('');
    const [selectedWriteup, setSelectedWriteup] = useState<Writeup | null>(null);

    // Floating Terminal Easter Egg Modal State
    const [isTerminalModalOpen, setIsTerminalModalOpen] = useState(false);

    // Contact Form State
    const [contactName, setContactName] = useState('');
    const [contactEmail, setContactEmail] = useState('');
    const [contactMessage, setContactMessage] = useState('');
    const [formErrors, setFormErrors] = useState({ name: false, email: false, message: false });
    const [formStatus, setFormStatus] = useState<{ text: string; type: 'ok' | 'err' | 'none' }>({ text: '', type: 'none' });

    // GitHub API integration
    const [githubState, setGithubState] = useState<GitHubState>({
        publicRepos: '--',
        followers: '--',
        repos: [],
        loading: true,
        error: false,
    });

    useEffect(() => {
        const loadGithub = async () => {
            const username = portfolioData.profile.githubUsername;
            if (!username) {
                setGithubState(prev => ({ ...prev, loading: false }));
                return;
            }

            try {
                const userRes = await fetch(`https://api.github.com/users/${username}`);
                if (!userRes.ok) throw new Error('GitHub API profile error');
                const userData = await userRes.json();

                const reposRes = await fetch(
                    `https://api.github.com/users/${username}/repos?sort=updated&per_page=3`
                );
                const reposData = reposRes.ok ? await reposRes.json() : [];

                setGithubState({
                    publicRepos: userData.public_repos ?? 0,
                    followers: userData.followers ?? 0,
                    repos: reposData.map((r: GitHubRepo) => ({
                        name: r.name,
                        description: r.description,
                        stargazers_count: r.stargazers_count,
                        html_url: r.html_url,
                    })),
                    loading: false,
                    error: false,
                });
            } catch {
                setGithubState({
                    publicRepos: '--',
                    followers: '--',
                    repos: [],
                    loading: false,
                    error: true,
                });
            }
        };

        loadGithub();
    }, []);

    // Filter project list
    const filteredProjects = portfolioData.projects.filter(
        (p) => activeProjectCat === 'ALL' || p.category === activeProjectCat
    );

    // Filter experience list
    const filteredExperience = portfolioData.experience.filter(
        (e) => activeExpCat === 'ALL' || e.type === activeExpCat
    );

    // Filter writeups list
    const filteredWriteups = portfolioData.writeups.filter((w) => {
        const matchCat = wuCat === 'ALL' || w.category === wuCat;
        const matchQuery = w.title.toLowerCase().includes(wuQuery.toLowerCase());
        return matchCat && matchQuery;
    });

    // Contact form submission handler
    const handleContactSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const errors = {
            name: !contactName.trim(),
            email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim()),
            message: !contactMessage.trim(),
        };

        setFormErrors(errors);
        if (errors.name || errors.email || errors.message) return;

        setFormStatus({ text: 'Sending...', type: 'none' });

        // Web3Forms integration — replace YOUR_ACCESS_KEY with the key from https://web3forms.com
        const WEB3FORMS_KEY = '998e41ce-a6d2-4da4-aa6e-cee4935f9ebf';

        if (WEB3FORMS_KEY) {
            try {
                const res = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify({
                        access_key: WEB3FORMS_KEY,
                        name: contactName,
                        email: contactEmail,
                        message: contactMessage,
                        subject: `Portfolio contact from ${contactName}`,
                    }),
                });
                const data = await res.json();
                if (data.success) {
                    setFormStatus({ text: "Message sent. I'll get back to you soon.", type: 'ok' });
                    setContactName('');
                    setContactEmail('');
                    setContactMessage('');
                } else {
                    throw new Error('Send failed');
                }
            } catch (err) {
                setFormStatus({
                    text: 'Could not send automatically — opening your email client instead.',
                    type: 'err',
                });
                window.location.href = `mailto:${portfolioData.profile.email}?subject=Portfolio contact from ${encodeURIComponent(
                    contactName
                )}&body=${encodeURIComponent(contactMessage + '\n\nFrom: ' + contactEmail)}`;
            }
        } else {
            setFormStatus({ text: 'Opening your email client to send this message...', type: 'ok' });
            window.location.href = `mailto:${portfolioData.profile.email}?subject=Portfolio contact from ${encodeURIComponent(
                contactName
            )}&body=${encodeURIComponent(contactMessage + '\n\nFrom: ' + contactEmail)}`;
        }
    };

    return (
        <>
            <Navbar />

            {/* ============ HERO ============ */}
            <section id="hero">
                <div className="wrap hero-grid">
                    <div>
                        <div className="hero-label mono">~/ganish/security</div>
                        <h1 className="hero-title">
                            I Break Things<br />
                            So They Can Be <span className="accent">Secured.</span>
                        </h1>
                        <div className="hero-sub">Cybersecurity • VAPT • Red Team • Bug Bounty</div>
                        <p className="hero-desc">
                            Aspiring cybersecurity professional focused on offensive security, vulnerability
                            assessment, web application security, CTFs, and continuous hands-on learning.
                        </p>
                        <div className="hero-actions">
                            <a href="#projects" className="btn btn-solid">
                                View My Work
                            </a>
                            <a
                                href={portfolioData.profile.resumeUrl}
                                className="btn"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Download Resume
                            </a>
                            <a href="#contact" className="btn">
                                Contact Me
                            </a>
                        </div>
                    </div>
                    <div className="h-[380px] w-full" id="hero-terminal">
                        <Terminal />
                    </div>
                </div>
            </section>

            {/* ============ STATUS BAR ============ */}
            <section id="status-bar">
                <div className="wrap">
                    <div className="status-grid">
                        <div className="status-card reveal">
                            <div className="status-num">01</div>
                            <div className="status-label">Focus</div>
                            <div className="status-value">Offensive Security</div>
                        </div>
                        <div className="status-card reveal">
                            <div className="status-num">02</div>
                            <div className="status-label">Learning</div>
                            <div className="status-value">VAPT / Red Team</div>
                        </div>
                        <div className="status-card reveal">
                            <div className="status-num">03</div>
                            <div className="status-label">Labs</div>
                            <div className="status-value">CTF / HTB / THM</div>
                        </div>
                        <div className="status-card reveal">
                            <div className="status-num">04</div>
                            <div className="status-label">Status</div>
                            <div className="status-value">Open to Opportunities</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ ABOUT ============ */}
            <section id="about">
                <div className="wrap">
                    <div className="eyebrow">01 / About</div>
                    <h2 className="section-title">
                        Security is learned by breaking, understanding, and rebuilding.
                    </h2>
                    <div className="about-grid">
                        <div className="reveal">
                            <p className="mb-4">
                                I'm Ganish, a final-year Computer Science and Engineering (Cyber Security) student
                                at K.S.R. Institute for Engineering and Technology, building toward an entry-level
                                cybersecurity role through hands-on internships, projects, and CTFs rather than
                                theory alone.
                            </p>
                            <p className="mb-4">
                                During a VAPT internship at Pargavan Cyyber Solutions, I performed vulnerability
                                assessment and penetration testing on web applications against the OWASP Top 10 —
                                identifying and validating issues like SQL Injection, XSS, CSRF, and IDOR with Burp
                                Suite and Nmap. A separate Cyber Security internship at Cube AI Solutions Tech Pvt
                                Ltd added practical experience in network traffic analysis and threat
                                identification.
                            </p>
                            <p>
                                Outside of internships, I build things: an AI-based vulnerability scanner, a
                                phishing-detection ML model, and a full-stack event management platform. I also
                                compete in CTFs — including a top finish in EthicSecur SofTec's CTF — and treat
                                every lab or challenge as a chance to write it up properly afterward.
                            </p>
                        </div>
                        <div className="profile-card reveal">
                            <div className="pc-title">// user profile</div>
                            <div className="pc-row">
                                <span>Name</span>
                                <b>Ganish V</b>
                            </div>
                            <div className="pc-row">
                                <span>Role</span>
                                <b>Cybersecurity Practitioner</b>
                            </div>
                            <div className="pc-row">
                                <span>Education</span>
                                <b>B.E. CSE (Cyber Security)</b>
                            </div>
                            <div className="pc-row">
                                <span>Focus</span>
                                <b>VAPT / Web App Security</b>
                            </div>
                            <div className="pc-row">
                                <span>Learning</span>
                                <b>Continuous</b>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ SECURITY ARSENAL ============ */}
            <section id="arsenal">
                <div className="wrap">
                    <div className="eyebrow">03 / Security Arsenal</div>
                    <h2 className="section-title">Tools and disciplines I train with regularly.</h2>
                    <div className="arsenal-grid" id="arsenal-grid">
                        {portfolioData.arsenal.map((cat, idx) => (
                            <div key={idx} className="arsenal-card reveal">
                                <h4>{cat.title}</h4>
                                <ul>
                                    {cat.items.map((item, itemIdx) => (
                                        <li key={itemIdx}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* ============ EXPERIENCE ============ */}
            <section id="experience">
                <div className="wrap">
                    <div className="eyebrow">02 / Experience & Education</div>
                    <h2 className="section-title">Built on projects, labs, and self-directed study.</h2>
                    <div className="filter-row" id="exp-filters">
                        {portfolioData.experienceCategories.map((cat) => (
                            <button
                                key={cat}
                                className={`filter-chip ${activeExpCat === cat ? 'active' : ''}`}
                                onClick={() => setActiveExpCat(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div id="experience-list">
                        {filteredExperience.map((e: ExperienceItem, idx) => (
                            <div key={idx} className="exp-item reveal in">
                                <div className="exp-date">{e.date}</div>
                                <div>
                                    <div className="exp-role">{e.role}</div>
                                    <div className="exp-org">{e.org}</div>
                                    <p>{e.desc}</p>
                                    <div className="exp-skills">
                                        {e.skills.map((s, sIdx) => (
                                            <span key={sIdx} className="tag">
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ PROJECTS ============ */}
            <section id="projects">
                <div className="wrap">
                    <div className="eyebrow">04 / Security Projects</div>
                    <h2 className="section-title">Tools and utilities built for reconnaissance, testing, and automation.</h2>
                    <div className="filter-row" id="project-filters">
                        {portfolioData.projectCategories.map((cat) => (
                            <button
                                key={cat}
                                className={`filter-chip ${activeProjectCat === cat ? 'active' : ''}`}
                                onClick={() => setActiveProjectCat(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className="project-list" id="project-list">
                        {filteredProjects.length === 0 ? (
                            <div className="project-card">
                                <div></div>
                                <div>
                                    <p>No projects in this category yet.</p>
                                </div>
                                <div></div>
                            </div>
                        ) : (
                            filteredProjects.map((p: Project) => (
                                <div key={p.num} className="project-card">
                                    <div className="project-num">{p.num}</div>
                                    <div>
                                        <div className="project-name">{p.name}</div>
                                        <div className="project-meta">
                                            {p.meta.split('·').map((part, pIdx) => (
                                                <React.Fragment key={pIdx}>
                                                    {pIdx > 0 && <span>·</span>}
                                                    {part.trim()}
                                                </React.Fragment>
                                            ))}
                                        </div>
                                        <p className="project-desc">{p.desc}</p>
                                        <div className="tag-row">
                                            {p.tags.map((t, tIdx) => (
                                                <span key={tIdx} className="tag">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="project-links">
                                        {p.github && (
                                            <a href={p.github} target="_blank" rel="noopener noreferrer">
                                                GITHUB →
                                            </a>
                                        )}
                                        {p.demo && (
                                            <a href={p.demo} target="_blank" rel="noopener noreferrer">
                                                VIEW PROJECT →
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* ============ CTF ============ */}
            <section id="ctf">
                <div className="wrap">
                    <div className="eyebrow">05 / CTF & Labs</div>
                    <h2 className="section-title">Hands-on practice across guided labs and CTF platforms.</h2>
                    <div className="ctf-grid" id="ctf-grid">
                        {portfolioData.ctfPlatforms.map((p, idx) => (
                            <div key={idx} className="ctf-card reveal">
                                <div className="ctf-plat">Platform</div>
                                <div className="ctf-name">{p.platform}</div>
                                <div className="ctf-stat-label">Rooms / Challenges</div>
                                <div className="ctf-stat-val">{p.stat}</div>
                                <div className="ctf-stat-label">Primary Focus</div>
                                <div className="ctf-focus">
                                    {p.focus.map((f, fIdx) => (
                                        <span key={fIdx} className="tag">
                                            {f}
                                        </span>
                                    ))}
                                </div>
                                <a
                                    className="profile-link"
                                    href={p.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    VIEW PROFILE →
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ BUG BOUNTY HALL OF FAME ============ */}
            <HallOfFame />

            {/* ============ WRITEUPS ============ */}
            <section id="writeups">
                <div className="wrap">
                    <div className="eyebrow">07 / Security Writeups</div>
                    <h2 className="section-title">Notes from labs and challenges, written the way a real report reads.</h2>
                    <div className="writeup-tools">
                        <input
                            className="search-box"
                            id="wu-search"
                            placeholder="Search writeups..."
                            aria-label="Search writeups"
                            value={wuQuery}
                            onChange={(e) => setWuQuery(e.target.value)}
                        />
                        <div className="filter-row" id="wu-filters" style={{ marginBottom: 0 }}>
                            {portfolioData.writeupCategories.map((cat) => (
                                <button
                                    key={cat}
                                    className={`filter-chip ${wuCat === cat ? 'active' : ''}`}
                                    onClick={() => setWuCat(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="writeup-grid" id="writeup-grid">
                        {filteredWriteups.length === 0 ? (
                            <p>
                                {portfolioData.writeups.length === 0
                                    ? 'No writeups published yet.'
                                    : 'No writeups match your search.'}
                            </p>
                        ) : (
                            filteredWriteups.map((w, idx) => (
                                <button
                                    type="button"
                                    key={idx}
                                    className="writeup-card"
                                    onClick={() => setSelectedWriteup(w)}
                                    aria-label={`Read ${w.title} writeup`}
                                >
                                    <span className="wu-cat">{w.category}</span>
                                    <span className="wu-title">{w.title}</span>
                                    <span className="wu-meta">
                                        Difficulty: {w.difficulty} &nbsp;·&nbsp; Date: {w.date}
                                    </span>
                                    <span className="wu-flow">{w.flow}</span>
                                    <span className="wu-read">Read Writeup →</span>
                                </button>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* ============ CERTIFICATIONS ============ */}
            <section id="certifications">
                <div className="wrap">
                    <div className="eyebrow">08 / Certifications</div>
                    <h2 className="section-title">Certifications and professional training.</h2>
                    <div className="cert-grid" id="cert-grid">
                        {portfolioData.certifications.length === 0 ? (
                            <p>No certifications listed yet.</p>
                        ) : portfolioData.certifications.map((c, idx) => (
                            <div key={idx} className="cert-card reveal">
                                {c.status !== 'COMPLETED' && (
                                    <span className="cert-planned">{c.status}</span>
                                )}
                                <div className="cert-eyebrow">Certification</div>
                                <div className="cert-name">{c.name}</div>
                                <div className="cert-sub">{c.sub}</div>
                                <div className="cert-issuer">Issuer</div>
                                <div>{c.issuer}</div>
                                {c.verify && (
                                    <a
                                        className="cert-verify"
                                        href={c.verify}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        [VERIFY]
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ GITHUB ============ */}
            <section id="github-activity">
                <div className="wrap">
                    <div className="eyebrow">09 / GitHub Activity</div>
                    <h2 className="section-title">Code, scripts, and tooling — in the open.</h2>
                    <div className="gh-panel" id="gh-panel">
                        <div className="gh-top">
                            <div className="gh-stats">
                                <div className="gh-stat">
                                    <b>{githubState.publicRepos}</b>
                                    <span>Repositories</span>
                                </div>
                                <div className="gh-stat">
                                    <b>{githubState.followers}</b>
                                    <span>Followers</span>
                                </div>
                            </div>
                            <a
                                className="btn"
                                href={portfolioData.profile.github}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View GitHub →
                            </a>
                        </div>

                        {githubState.error && (
                            <div className="gh-fallback-note">
                                    Live stats are temporarily unavailable. Please visit the GitHub profile directly.
                            </div>
                        )}

                        {!githubState.error && !githubState.loading && githubState.repos.length > 0 && (
                            <div className="gh-repos">
                                {githubState.repos.map((r, rIdx) => (
                                    <div key={rIdx} className="gh-repo">
                                        <a
                                            className="repo-name"
                                            href={r.html_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {r.name}
                                        </a>
                                        {r.description ? r.description.slice(0, 80) : 'No description'}
                                        <br />
                                        ★ {r.stargazers_count}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* ============ CONTACT ============ */}
            <section id="contact">
                <div className="wrap contact-grid">
                    <div className="reveal contact-text-col">
                        <div className="eyebrow">10 / Contact</div>
                        <h2 className="section-title" style={{ marginBottom: 24 }}>
                            Let's talk security.
                        </h2>
                        <p className="contact-intro">
                            Whether you're a recruiter looking for a cybersecurity learner, a fellow security
                            enthusiast, or someone who wants to discuss offensive security — I'm always open to
                            conversations.
                        </p>
                    </div>
                    <div className="reveal contact-links-col">
                        <ul className="contact-links" id="contact-links">
                            <li>
                                <span className="contact-icon" aria-hidden="true">@</span>
                                <div>
                                    <span>Email</span>
                                    <a href={`mailto:${portfolioData.profile.email}`}>
                                        {portfolioData.profile.email}
                                    </a>
                                </div>
                            </li>
                            <li>
                                <span className="contact-icon" aria-hidden="true">#</span>
                                <div>
                                    <span>Phone</span>
                                    <a href={`tel:${portfolioData.profile.phone}`}>
                                        {portfolioData.profile.phone}
                                    </a>
                                </div>
                            </li>
                            <li>
                                <span className="contact-icon" aria-hidden="true">in</span>
                                <div>
                                    <span>LinkedIn</span>
                                    <a href={portfolioData.profile.linkedin} target="_blank" rel="noopener noreferrer">
                                        linkedin
                                    </a>
                                </div>
                            </li>
                            <li>
                                <span className="contact-icon" aria-hidden="true">&lt;/&gt;</span>
                                <div>
                                    <span>GitHub</span>
                                    <a href={portfolioData.profile.github} target="_blank" rel="noopener noreferrer">
                                        github
                                    </a>
                                </div>
                            </li>
                            <li>
                                <span className="contact-icon" aria-hidden="true">[]</span>
                                <div>
                                    <span>TryHackMe</span>
                                    <a href={portfolioData.profile.tryhackme} target="_blank" rel="noopener noreferrer">
                                        tryhackme
                                    </a>
                                </div>
                            </li>
                            <li>
                                <span className="contact-icon" aria-hidden="true">&lt;&gt;</span>
                                <div>
                                    <span>Hack The Box</span>
                                    <a href={portfolioData.profile.hackthebox} target="_blank" rel="noopener noreferrer">
                                        hackthebox
                                    </a>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <form id="contact-form" className="reveal" onSubmit={handleContactSubmit} noValidate>
                        <div className="form-group">
                            <label htmlFor="cf-name">Name</label>
                            <input
                                id="cf-name"
                                name="name"
                                type="text"
                                value={contactName}
                                onChange={(e) => setContactName(e.target.value)}
                                required
                            />
                            <div className="form-error" style={{ display: formErrors.name ? 'block' : 'none' }}>
                                Please enter your name.
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="cf-email">Email</label>
                            <input
                                id="cf-email"
                                name="email"
                                type="email"
                                value={contactEmail}
                                onChange={(e) => setContactEmail(e.target.value)}
                                required
                            />
                            <div className="form-error" style={{ display: formErrors.email ? 'block' : 'none' }}>
                                Please enter a valid email address.
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="cf-message">Message</label>
                            <textarea
                                id="cf-message"
                                name="message"
                                value={contactMessage}
                                onChange={(e) => setContactMessage(e.target.value)}
                                required
                            ></textarea>
                            <div className="form-error" style={{ display: formErrors.message ? 'block' : 'none' }}>
                                Please enter a message.
                            </div>
                        </div>
                        <button type="submit" className="btn btn-solid cursor-pointer">
                            Send Message
                        </button>
                        {formStatus.type !== 'none' && (
                            <div className={`form-status ${formStatus.type === 'ok' ? 'ok' : 'err'}`} style={{ display: 'block' }}>
                                {formStatus.text}
                            </div>
                        )}
                    </form>
                </div>
            </section>

            {/* ============ FOOTER ============ */}
            <footer>
                <div className="wrap">
                    <div className="f-name">Ganish V</div>
                    <div className="f-tag">Cybersecurity • VAPT • Red Team • Bug Bounty</div>
                    <div className="f-quote">Built with curiosity. Secured with intent.</div>
                    <div className="f-links" id="footer-links">
                        <a
                            href={portfolioData.profile.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-secondary)' }}
                        >
                            GitHub
                        </a>
                        <a
                            href={portfolioData.profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-secondary)' }}
                        >
                            LinkedIn
                        </a>
                        <a
                            href={`mailto:${portfolioData.profile.email}`}
                            style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-secondary)' }}
                        >
                            Email
                        </a>
                    </div>
                    <div className="f-copy">© 2026 Ganish V</div>
                </div>
            </footer>

            {/* ============ FLOATING TERMINAL FAB & MODAL ============ */}
            <button
                id="term-fab"
                aria-label="Open terminal"
                title="Open terminal"
                onClick={() => setIsTerminalModalOpen(true)}
            >
                &gt;_
            </button>

            {isTerminalModalOpen && (
                <div
                    id="term-modal-overlay"
                    className="show"
                    onClick={(e) => {
                        if ((e.target as HTMLElement).id === 'term-modal-overlay') {
                            setIsTerminalModalOpen(false);
                        }
                    }}
                >
                    <div id="term-modal" className="h-[430px]">
                        <Terminal
                            title="ganish@kali:~ (Easter egg)"
                            isModal
                            onClose={() => setIsTerminalModalOpen(false)}
                        />
                    </div>
                </div>
            )}

            {/* ============ WRITEUP DETAIL MODAL ============ */}
            <WriteupModal
                writeup={selectedWriteup}
                isOpen={selectedWriteup !== null}
                onClose={() => setSelectedWriteup(null)}
            />
        </>
    );
};
