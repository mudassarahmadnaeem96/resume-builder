import React from 'react';
import { Sidebar } from '../Sidebar/Sidebar';
import { FormsContainer } from '../Form/FormsContainer';
import { PreviewPane } from '../Preview/PreviewPane';
import styles from '../../App.module.css';
import { useResumeStore } from '../../store/useResumeStore';

export const Builder: React.FC = () => {
    const { theme } = useResumeStore();

    React.useEffect(() => {
        // Initial theme setup on mount
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    return (
        <div className={`${styles.appContainer} print-app-container`}>
            <div className="no-print">
                <Sidebar />
            </div>

            <main className={`${styles.mainContent} print-main-content`}>
                <div className={`${styles.editorPane} no-print`}>
                    <header className={styles.paneHeader}>
                        <h1>Edit Resume</h1>
                        <p>Fill out the sections below to build your ATS-friendly resume.</p>
                    </header>

                    <div className={styles.formsContainer}>
                        <FormsContainer />
                    </div>
                </div>

                <div className={`${styles.previewPane} print-preview-pane`}>
                    <header className={`${styles.paneHeader} no-print`}>
                        <h1>Live Preview</h1>
                        <p>Real-time view of your resume.</p>
                    </header>

                    <div className={styles.previewContainer}>
                        <PreviewPane />
                    </div>
                </div>
            </main>
        </div>
    );
};
