// src/types/resume.ts
export interface ResumeData {
    id: string;
    basics: Basics;
    work: WorkExperience[];
    education: Education[];
    skills: Skill[];
    languages: Language[];
    projects: Project[];
    certifications: Certification[];
}

export interface Basics {
    name: string;
    label: string; // Job Title
    email: string;
    phone: string;
    url: string; // LinkedIn/Website
    summary: string;
    location: {
        address: string;
        postalCode: string;
        city: string;
        countryCode: string; // Important for Regional templates
        region: string;
    };
}

export interface WorkExperience {
    id: string;
    company: string;
    position: string;
    url: string;
    startDate: string; // "YYYY-MM"
    endDate: string; // "YYYY-MM" or "Present"
    isCurrentRole?: boolean; // New field for "Current" role
    summary: string;
    highlights: string[];
}

export interface Education {
    id: string;
    institution: string;
    url: string;
    area: string; // e.g., "Computer Science"
    studyType: string; // e.g., "Bachelor"
    startDate: string;
    endDate: string;
    score: string; // GPA or Grade
    scoreType?: string; // e.g., "CGPA", "Percentage", "Grade", "Division"
    courses: string[];
}

export interface Skill {
    id: string;
    name: string;
    level: string; // e.g., "Beginner", "Intermediate", "Expert"
    keywords: string[];
}

export interface Language {
    id: string;
    language: string;
    fluency: string; // e.g., "Native", "Fluent", "Beginner"
}

export interface Project {
    id: string;
    name: string;
    description: string;
    highlights: string[];
    url: string;
}

export interface Certification {
    id: string;
    name: string;
    date: string;
    issuer: string;
    url: string;
}

export type Region = 'US' | 'Europe' | 'Asia' | 'Middle East';
export type Theme = 'light' | 'dark';

