import React from 'react';
import { Link } from 'react-router-dom';
import { useResumeStore } from '../../store/useResumeStore';
import { FileText, ArrowRight, CheckCircle2, Moon, Sun } from 'lucide-react';
import styles from './Home.module.css';

export const Home: React.FC = () => {
    const { theme, setTheme } = useResumeStore();

    React.useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    return (
        <div className={styles.homeContainer}>
            <header className={styles.header}>
                <div className={styles.logo}>
                    <FileText size={28} className={styles.logoIcon} />
                    <span>ResumeBuilder</span>
                </div>
                <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Toggle theme">
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>
            </header>

            <main className={styles.main}>
                <div className={styles.heroSection}>
                    <h1 className={styles.title}>
                        Professional <span className={styles.highlight}>ATS-Friendly</span><br />
                        Resume Builder
                    </h1>
                    <p className={styles.description}>
                        Create a resume that passes Applicant Tracking Systems and lands you interviews. 
                        Live preview, secure local storage, and high-quality PDF/Word exports.
                    </p>
                    <div className={styles.ctaGroup}>
                        <Link to="/builder" className={styles.primaryBtn}>
                            Create Resume Now <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className={styles.features}>
                        <div className={styles.featureItem}>
                            <CheckCircle2 className={styles.checkIcon} />
                            <span>Real-time Live Preview</span>
                        </div>
                        <div className={styles.featureItem}>
                            <CheckCircle2 className={styles.checkIcon} />
                            <span>ATS-Optimized Templates</span>
                        </div>
                        <div className={styles.featureItem}>
                            <CheckCircle2 className={styles.checkIcon} />
                            <span>PDF & Word Export</span>
                        </div>
                    </div>
                </div>

                <div className={styles.previewImageContainer}>
                    <div className={styles.mockupWindow}>
                        <div className={styles.mockupHeader}>
                            <span className={styles.dot}></span>
                            <span className={styles.dot}></span>
                            <span className={styles.dot}></span>
                        </div>
                        <div className={styles.mockupBody}>
                            <div className={styles.skeleton}>
                                <div className={styles.skelHeader}></div>
                                <div className={styles.skelLine}></div>
                                <div className={styles.skelLine}></div>
                                <div className={styles.skelLine}></div>
                                <div className={styles.skelSection}></div>
                                <div className={styles.skelLine}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
