import { SiteData } from '../types/portfolio';

export const portfolioData: SiteData = {
    profile: {
        name: "Ganish V",
        resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
        email: "ganishv2@gmail.com",
        phone: "+91-9360374848",
        linkedin: "https://www.linkedin.com/in/ganish",
        github: "https://github.com/Ganish-2005",
        githubUsername: "Ganish-2005",
        tryhackme: "https://tryhackme.com/p/GANISHV",
        hackthebox: "https://profile.hackthebox.com/profile/01a084d4-d2b6-70c4-99a2-9854edaa3b1b?utm_medium=copy_url"
    },

    arsenal: [
        { title: "Offensive Security", items: ["Web Application Security", "VAPT", "OWASP Top 10 Testing", "SQL Injection", "XSS", "CSRF", "IDOR", "Network Traffic Analysis"] },
        { title: "Tools", items: ["Burp Suite", "Nmap", "Wireshark"] },
        { title: "Programming & Web", items: ["Java", "Python", "JavaScript", "HTML", "CSS", "Spring Boot"] },
        { title: "Standards & Platforms", items: ["OWASP Top 10", "ISO 27001", "Git", "GitHub", "MySQL"] }
    ],

    projectCategories: ["ALL", "WEB", "NETWORK", "AUTOMATION", "FORENSICS", "CTF", "RESEARCH"],
    projects: [
        {
            num: "01", name: "AI-Vulnerability Scanner", category: "RESEARCH",
            meta: "Security Tool · JavaScript",
            desc: "An AI-based vulnerability scanner that analyzes system behavior to detect potential security risks by identifying anomalous patterns.",
            tags: ["HTML", "CSS", "JavaScript"],
            github: "https://github.com/Ganish-2005/Ai-Vuln_web", demo: ""
        },
        {
            num: "02", name: "AI-Phishing Detection", category: "RESEARCH",
            meta: "ML Security Tool · Python",
            desc: "A machine learning model that detects phishing URLs and emails, classifying malicious inputs using feature extraction and pattern analysis.",
            tags: ["Python", "Scikit-learn", "Streamlit"],
            github: "https://github.com/Ganish-2005/phishing_detection", demo: ""
        },
        {
            num: "03", name: "Educational Event Management System", category: "WEB",
            meta: "Full-Stack Platform · React / Spring Boot",
            desc: "A centralized platform for event creation, registration, and management, improving event coordination through real-time tracking and user-friendly workflows.",
            tags: ["HTML", "CSS", "React", "Java", "Spring Boot", "MySQL"],
            github: "https://github.com/Ganish-2005/Educational_Event_Management_System", demo: ""
        }
    ],

    ctfPlatforms: [
        { platform: "TryHackMe", stat: "31+ Rooms", focus: ["Web Security", "Privilege Escalation"], link: "https://tryhackme.com/p/GANISHV" },
        { platform: "Hack The Box", stat: "0 Machines", focus: ["Networking", "Enumeration"], link: "https://profile.hackthebox.com/profile/01a084d4-d2b6-70c4-99a2-9854edaa3b1b?utm_medium=copy_url" },
        { platform: "Cylab Academy", stat: "51+ Modules", focus: ["Security Labs"], link: "https://learn.cylabacademy.org/users/Spar7an" },
        { platform: "PortSwigger Web Security Academy", stat: "13 Labs", focus: ["Web Security"], link: "https://portswigger.net/web-security" }
    ],

    writeupCategories: ["ALL", "Web Security", "CTF", "Bug Bounty", "VAPT"],
    writeups: [],

    certifications: [],

    experienceCategories: ["ALL", "Experience", "Education", "Achievement"],
    experience: [
        {
            type: "Experience",
            date: "Jul 2024", role: "VAPT Internship", org: "Pargavan Cyyber Solutions",
            desc: "Performed vulnerability assessment and penetration testing on web applications following OWASP Top 10 guidelines. Identified and validated vulnerabilities such as SQL Injection, XSS, CSRF, and IDOR using manual and automated techniques, using Nmap and Burp Suite for reconnaissance, testing, and reporting.",
            skills: ["OWASP Top 10", "SQL Injection", "XSS", "CSRF", "IDOR", "Burp Suite", "Nmap"]
        },
        {
            type: "Experience",
            date: "Oct 2024 — Jan 2025", role: "Cyber Security Internship", org: "Cube AI Solutions Tech Pvt Ltd",
            desc: "Gained practical experience in network traffic analysis, threat identification, and core cybersecurity concepts. Conducted network scanning and basic vulnerability assessments using Nmap and Wireshark, and assisted in documenting findings for remediation.",
            skills: ["Network Traffic Analysis", "Nmap", "Wireshark", "Threat Identification"]
        },
        {
            type: "Education",
            date: "2022 — 2026", role: "B.E. Computer Science & Engineering (Cyber Security)", org: "K.S.R. Institute for Engineering and Technology",
            desc: "Undergraduate degree focused on cybersecurity. Current CGPA: 8.48.",
            skills: ["Cybersecurity Fundamentals"]
        },
        {
            type: "Achievement",
            date: "Apr 2025", role: "Top Position — CTF", org: "EthicSecur SofTec Pvt Ltd",
            desc: "Secured the top position in a Capture The Flag competition conducted by EthicSecur SofTec Pvt Ltd.",
            skills: ["CTF"]
        },
        {
            type: "Achievement",
            date: "2025", role: "CTF Coordinator", org: "SPRINGFEST 2K25",
            desc: "Coordinated a Capture The Flag (CTF) event during SPRINGFEST 2K25.",
            skills: ["Event Coordination", "CTF"]
        },
        {
            type: "Achievement",
            date: "—", role: "2nd Prize — Code Hunters", org: "Paavai Engineering College",
            desc: "Secured 2nd Prize in the Code Hunters competition at Paavai Engineering College.",
            skills: ["CTF"]
        }
    ]
};
