import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { FileText, User, Briefcase, GraduationCap, Code, Globe, Award, Heart, Download, Sun, Moon } from 'lucide-react';
import html2pdf from 'html2pdf.js';
import styles from './Sidebar.module.css';

interface SidebarItem {
    id: string;
    label: string;
    icon: React.ReactNode;
}

const SECTIONS: SidebarItem[] = [
    { id: 'basics', label: 'Personal Info', icon: <User size={20} /> },
    { id: 'summary', label: 'Summary', icon: <FileText size={20} /> },
    { id: 'work', label: 'Experience', icon: <Briefcase size={20} /> },
    { id: 'education', label: 'Education', icon: <GraduationCap size={20} /> },
    { id: 'skills', label: 'Skills', icon: <Code size={20} /> },
    { id: 'languages', label: 'Languages', icon: <Globe size={20} /> },
    { id: 'certifications', label: 'Certifications', icon: <Award size={20} /> },
    { id: 'projects', label: 'Projects', icon: <Heart size={20} /> },
];

export const Sidebar: React.FC = () => {
    const { theme, setTheme, region, setRegion, resumeData } = useResumeStore();

    const handleExportPDF = () => {
        const element = document.getElementById('resume-preview-document');
        if (!element) return;

        // Configuration for html2pdf
        const opt = {
            margin: 0,
            filename: `${resumeData.basics.name ? resumeData.basics.name.replace(/\s+/g, '_') : 'resume'}.pdf`,
            image: { type: 'jpeg' as const, quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, logging: false },
            jsPDF: { unit: 'in', format: region === 'US' ? 'letter' : 'a4', orientation: 'portrait' as const }
        };

        // Temporarily remove shadow for clean export
        const originalBoxShadow = element.style.boxShadow;
        const originalTransform = element.style.transform;

        element.style.boxShadow = 'none';
        element.style.transform = 'none';

        html2pdf().set(opt).from(element).save().then(() => {
            // Restore styles
            element.style.boxShadow = originalBoxShadow;
            element.style.transform = originalTransform;
        });
    };

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
        if (theme === 'light') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    return (
        <aside className={styles.sidebar}>
            <div className={styles.header}>
                <h2>Resume Builder</h2>
            </div>

            <div className={styles.controls}>
                <div className={styles.controlGroup}>
                    <label>Region</label>
                    <select
                        value={region}
                        onChange={(e) => setRegion(e.target.value as any)}
                        className={styles.select}
                    >
                        <option value="US">US & Canada</option>
                        <option value="Europe">Europe</option>
                        <option value="Asia">Asia</option>
                        <option value="Middle East">Middle East</option>
                    </select>
                </div>

                <button onClick={toggleTheme} className={styles.themeToggle} title="Toggle Dark Mode">
                    {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
            </div>

            <nav className={styles.nav}>
                <h3>Sections</h3>
                <ul className={styles.navList}>
                    {SECTIONS.map((section) => (
                        <li key={section.id} className={styles.navItem}>
                            <a href={`#${section.id}`} className={styles.navLink}>
                                {section.icon}
                                <span>{section.label}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className={styles.footer}>
                <button className={styles.actionBtn} onClick={handleExportPDF}>
                    <Download size={20} />
                    Download PDF
                </button>
            </div>
        </aside>
    );
};
