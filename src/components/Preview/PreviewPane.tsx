import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import styles from './PreviewPane.module.css';

export const PreviewPane: React.FC = () => {
    const { resumeData, region } = useResumeStore();
    const { basics, work, education, skills, languages, certifications, projects } = resumeData;

    // Determine standard paper size based on region
    const getPaperSizeStyle = () => {
        if (region === 'US') {
            return { width: '8.5in', minHeight: '11in' };
        }
        return { width: '210mm', minHeight: '297mm' }; // A4
    };

    return (
        <div className={styles.previewContainer}>
            <div
                className={styles.resumePaper}
                style={getPaperSizeStyle()}
                id="resume-preview-document"
            >
                {/* Header Section */}
                <header className={styles.header}>
                    <h1 className={styles.name}>{basics.name || 'Your Name'}</h1>
                    {basics.label && <h2 className={styles.title}>{basics.label}</h2>}

                    <div className={styles.contactInfo}>
                        {basics.email && <span>{basics.email}</span>}
                        {basics.phone && <span>{basics.phone}</span>}
                        {basics.url && <span>{basics.url}</span>}
                        {basics.location.city && <span>{basics.location.city}, {basics.location.region}</span>}
                    </div>
                </header>

                {/* Professional Summary */}
                {basics.summary && (
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Professional Summary</h3>
                        <p className={styles.summaryText}>{basics.summary}</p>
                    </section>
                )}

                {/* Work Experience */}
                {work.length > 0 && (
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Experience</h3>
                        {work.map((item) => (
                            <div key={item.id} className={styles.itemBlock}>
                                <div className={styles.itemHeader}>
                                    <div className={styles.itemTitleGroup}>
                                        <strong className={styles.itemCompany}>{item.company}</strong>
                                        {item.position && <span className={styles.itemPosition}> | {item.position}</span>}
                                    </div>
                                    <div className={styles.itemDates}>
                                        {item.startDate} {item.isCurrentRole ? '- Present' : item.endDate ? `- ${item.endDate}` : ''}
                                    </div>
                                </div>
                                {item.summary && <p className={styles.itemDescription}>{item.summary}</p>}
                            </div>
                        ))}
                    </section>
                )}

                {/* Education */}
                {education.length > 0 && (
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Education</h3>
                        {education.map((item) => (
                            <div key={item.id} className={styles.itemBlock}>
                                <div className={styles.itemHeader}>
                                    <div className={styles.itemTitleGroup}>
                                        <strong className={styles.itemCompany}>{item.institution}</strong>
                                        {(item.studyType || item.area) && (
                                            <span className={styles.itemPosition}> | {item.studyType} in {item.area}</span>
                                        )}
                                    </div>
                                    <div className={styles.itemDates}>
                                        {item.score && <span>{item.scoreType ? `${item.scoreType}: ` : ''}{item.score} | </span>}
                                        {item.startDate} {item.endDate ? `- ${item.endDate}` : ''}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </section>
                )}

                {/* Skills */}
                {skills.length > 0 && (
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Skills</h3>
                        <div className={styles.skillsList}>
                            {skills.map((item) => (
                                <div key={item.id} className={styles.skillGroup}>
                                    {item.name && <strong className={styles.skillName}>{item.name}: </strong>}
                                    <span className={styles.skillKeywords}>{item.keywords?.join(', ')}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Languages */}
                {languages.length > 0 && (
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Languages</h3>
                        <div className={styles.skillsList}>
                            {languages.map((item) => (
                                <div key={item.id} className={styles.skillGroup}>
                                    <strong className={styles.skillName}>{item.language}: </strong>
                                    <span className={styles.skillKeywords}>{item.fluency}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Certifications */}
                {certifications.length > 0 && (
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Certifications</h3>
                        {certifications.map((item) => (
                            <div key={item.id} className={styles.itemBlock}>
                                <div className={styles.itemHeader}>
                                    <div className={styles.itemTitleGroup}>
                                        <strong className={styles.itemCompany}>{item.name}</strong>
                                        {item.issuer && <span className={styles.itemPosition}> | {item.issuer}</span>}
                                    </div>
                                    <div className={styles.itemDates}>
                                        {item.date}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </section>
                )}

                {/* Projects */}
                {projects.length > 0 && (
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Projects</h3>
                        {projects.map((item) => (
                            <div key={item.id} className={styles.itemBlock}>
                                <div className={styles.itemHeader}>
                                    <div className={styles.itemTitleGroup}>
                                        <strong className={styles.itemCompany}>{item.name}</strong>
                                    </div>
                                    <div className={styles.itemDates}>
                                        {item.url && <a href={item.url} target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>{item.url}</a>}
                                    </div>
                                </div>
                                {item.description && <p className={styles.itemDescription}>{item.description}</p>}
                            </div>
                        ))}
                    </section>
                )}

            </div>
        </div>
    );
};
