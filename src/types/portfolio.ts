export interface Profile {
    name: string;
    resumeUrl: string;
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    githubUsername: string;
    tryhackme: string;
    hackthebox: string;
}

export interface ArsenalCategory {
    title: string;
    items: string[];
}

export interface Project {
    num: string;
    name: string;
    category: string;
    meta: string;
    desc: string;
    tags: string[];
    github: string;
    demo: string;
}

export interface CTFPlatform {
    platform: string;
    stat: string;
    focus: string[];
    link: string;
}

export interface Writeup {
    title: string;
    category: string;
    difficulty: string;
    date: string;
    flow: string;
    body: string;
}

export interface Certification {
    name: string;
    sub: string;
    issuer: string;
    status: 'COMPLETED' | 'IN_PROGRESS' | 'PLANNED';
    verify: string;
}

export interface ExperienceItem {
    type: 'Experience' | 'Education' | 'Achievement';
    date: string;
    role: string;
    org: string;
    desc: string;
    skills: string[];
}

export interface SiteData {
    profile: Profile;
    arsenal: ArsenalCategory[];
    projectCategories: string[];
    projects: Project[];
    ctfPlatforms: CTFPlatform[];
    writeupCategories: string[];
    writeups: Writeup[];
    certifications: Certification[];
    experienceCategories: string[];
    experience: ExperienceItem[];
}
