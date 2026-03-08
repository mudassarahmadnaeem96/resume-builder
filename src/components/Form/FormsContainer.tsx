import React from 'react';
import { BasicsForm } from './BasicsForm';
import { ArraySection } from './ArraySection';
import styles from './FormSection.module.css';

export const FormsContainer: React.FC = () => {
    return (
        <div className={styles.container}>
            <BasicsForm />

            {/* Array Sections using the generic ArraySection component */}
            <ArraySection
                title="Work Experience"
                sectionId="work"
                tooltip="Focus on quantifiable achievements, not just responsibilities."
                defaultNewItem={{ company: '', position: '', startDate: '', endDate: '', summary: '', highlights: [] }}
                renderFields={(item, _index, handleChange) => {
                    const typedItem = item as any;
                    return (
                        <>
                            <div className={styles.inputGroup}>
                                <label>Company / Organization</label>
                                <input
                                    type="text"
                                    value={typedItem.company || ''}
                                    onChange={(e) => handleChange(typedItem.id, 'company', e.target.value)}
                                    placeholder="eg. Acme Corp"
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Job Title</label>
                                <input
                                    type="text"
                                    value={typedItem.position || ''}
                                    onChange={(e) => handleChange(typedItem.id, 'position', e.target.value)}
                                    placeholder="eg. Software Engineer"
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Start Date</label>
                                <input
                                    type="month"
                                    value={typedItem.startDate || ''}
                                    onChange={(e) => handleChange(typedItem.id, 'startDate', e.target.value)}
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>End Date</label>
                                <input
                                    type="month"
                                    value={typedItem.endDate || ''}
                                    onChange={(e) => handleChange(typedItem.id, 'endDate', e.target.value)}
                                    disabled={typedItem.isCurrentRole}
                                />
                            </div>
                            <div className={styles.inputGroup} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                                <input
                                    type="checkbox"
                                    id={`current-${typedItem.id}`}
                                    checked={!!typedItem.isCurrentRole}
                                    onChange={(e) => {
                                        handleChange(typedItem.id, 'isCurrentRole', e.target.checked);
                                        if (e.target.checked) handleChange(typedItem.id, 'endDate', '');
                                    }}
                                />
                                <label htmlFor={`current-${typedItem.id}`} style={{ margin: 0 }}>Currently Working Here</label>
                            </div>
                            <div className={`${styles.inputGroup} ${styles.fullWidth}`} style={{ gridColumn: '1 / -1' }}>
                                <label>Summary & Highlights</label>
                                <textarea
                                    value={typedItem.summary || ''}
                                    onChange={(e) => handleChange(typedItem.id, 'summary', e.target.value)}
                                    placeholder="Brief summary of your role. Use bullet points for accomplishments."
                                />
                            </div>
                        </>
                    )
                }}
            />

            <ArraySection
                title="Education"
                sectionId="education"
                tooltip="Include GPA only if it's 3.5+ (US) or First Class (UK, India)."
                defaultNewItem={{ institution: '', area: '', studyType: '', startDate: '', endDate: '', score: '' }}
                renderFields={(item, _index, handleChange) => {
                    const typedItem = item as any;
                    return (
                        <>
                            <div className={styles.inputGroup}>
                                <label>Institution / University</label>
                                <input
                                    type="text"
                                    value={typedItem.institution || ''}
                                    onChange={(e) => handleChange(typedItem.id, 'institution', e.target.value)}
                                    placeholder="eg. Stanford University"
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Degree / Study Type</label>
                                <input
                                    type="text"
                                    value={typedItem.studyType || ''}
                                    onChange={(e) => handleChange(typedItem.id, 'studyType', e.target.value)}
                                    placeholder="eg. Bachelor of Science"
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Field of Study (Area)</label>
                                <input
                                    type="text"
                                    value={typedItem.area || ''}
                                    onChange={(e) => handleChange(typedItem.id, 'area', e.target.value)}
                                    placeholder="eg. Computer Science"
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Result Type</label>
                                <select
                                    value={typedItem.scoreType || ''}
                                    onChange={(e) => handleChange(typedItem.id, 'scoreType', e.target.value)}
                                    style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
                                >
                                    <option value="">Select Type</option>
                                    <option value="CGPA">CGPA</option>
                                    <option value="Percentage">Percentage</option>
                                    <option value="Grade">Grade</option>
                                    <option value="Division">Division</option>
                                </select>
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Score / Value (Optional)</label>
                                <input
                                    type="text"
                                    value={typedItem.score || ''}
                                    onChange={(e) => handleChange(typedItem.id, 'score', e.target.value)}
                                    placeholder={typedItem.scoreType === 'Percentage' ? 'eg. 87%' : 'eg. 3.8/4.0'}
                                />
                            </div>
                        </>
                    )
                }}
            />

            <ArraySection
                title="Skills"
                sectionId="skills"
                tooltip="List hard skills primarily. ATS systems look for exact keyword matches."
                defaultNewItem={{ name: '', level: '', keywords: [] }}
                renderFields={(item, _index, handleChange) => {
                    const typedItem = item as any;
                    return (
                        <>
                            <div className={styles.inputGroup}>
                                <label>Skill Group Name</label>
                                <input
                                    type="text"
                                    value={typedItem.name || ''}
                                    onChange={(e) => handleChange(typedItem.id, 'name', e.target.value)}
                                    placeholder="eg. Programming Languages"
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Level (Optional)</label>
                                <input
                                    type="text"
                                    value={typedItem.level || ''}
                                    onChange={(e) => handleChange(typedItem.id, 'level', e.target.value)}
                                    placeholder="eg. Expert"
                                />
                            </div>
                            <div className={`${styles.inputGroup} ${styles.fullWidth}`} style={{ gridColumn: '1 / -1' }}>
                                <label>Keywords (Comma separated)</label>
                                <textarea
                                    value={typedItem.keywords?.join(', ') || ''}
                                    onChange={(e) => handleChange(typedItem.id, 'keywords', e.target.value.split(',').map((k: string) => k.trim()))}
                                    placeholder="JavaScript, TypeScript, React, Node.js"
                                    style={{ minHeight: '60px' }}
                                />
                            </div>
                        </>
                    )
                }}
            />

            <ArraySection
                title="Languages"
                sectionId="languages"
                tooltip="List languages you can speak or write."
                defaultNewItem={{ language: '', fluency: '' }}
                renderFields={(item, _index, handleChange) => {
                    const typedItem = item as any;
                    return (
                        <>
                            <div className={styles.inputGroup}>
                                <label>Language</label>
                                <input type="text" value={typedItem.language || ''} onChange={(e) => handleChange(typedItem.id, 'language', e.target.value)} placeholder="eg. English" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Fluency</label>
                                <input type="text" value={typedItem.fluency || ''} onChange={(e) => handleChange(typedItem.id, 'fluency', e.target.value)} placeholder="eg. Native, Fluent, Beginner" />
                            </div>
                        </>
                    )
                }}
            />

            <ArraySection
                title="Certifications"
                sectionId="certifications"
                tooltip="Include relevant certifications."
                defaultNewItem={{ name: '', date: '', issuer: '', url: '' }}
                renderFields={(item, _index, handleChange) => {
                    const typedItem = item as any;
                    return (
                        <>
                            <div className={styles.inputGroup}>
                                <label>Certification Name</label>
                                <input type="text" value={typedItem.name || ''} onChange={(e) => handleChange(typedItem.id, 'name', e.target.value)} placeholder="eg. AWS Certified Solutions Architect" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Issuer</label>
                                <input type="text" value={typedItem.issuer || ''} onChange={(e) => handleChange(typedItem.id, 'issuer', e.target.value)} placeholder="eg. Amazon Web Services" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Date</label>
                                <input type="month" value={typedItem.date || ''} onChange={(e) => handleChange(typedItem.id, 'date', e.target.value)} />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>URL (Optional)</label>
                                <input type="url" value={typedItem.url || ''} onChange={(e) => handleChange(typedItem.id, 'url', e.target.value)} placeholder="Link to certificate" />
                            </div>
                        </>
                    )
                }}
            />

            <ArraySection
                title="Projects"
                sectionId="projects"
                tooltip="Highlight significant projects or portfolio."
                defaultNewItem={{ name: '', description: '', url: '', highlights: [] }}
                renderFields={(item, _index, handleChange) => {
                    const typedItem = item as any;
                    return (
                        <>
                            <div className={styles.inputGroup}>
                                <label>Project Name</label>
                                <input type="text" value={typedItem.name || ''} onChange={(e) => handleChange(typedItem.id, 'name', e.target.value)} placeholder="eg. E-commerce Platform" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Project URL (Optional)</label>
                                <input type="url" value={typedItem.url || ''} onChange={(e) => handleChange(typedItem.id, 'url', e.target.value)} placeholder="Link to project" />
                            </div>
                            <div className={`${styles.inputGroup} ${styles.fullWidth}`} style={{ gridColumn: '1 / -1' }}>
                                <label>Description</label>
                                <textarea value={typedItem.description || ''} onChange={(e) => handleChange(typedItem.id, 'description', e.target.value)} placeholder="Brief description of the project." />
                            </div>
                        </>
                    )
                }}
            />
        </div>
    );
};
