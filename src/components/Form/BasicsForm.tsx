import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import styles from './FormSection.module.css';

export const BasicsForm: React.FC = () => {
    const { resumeData, updateBasics } = useResumeStore();
    const { basics } = resumeData;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        updateBasics({ [name]: value });
    };

    const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        updateBasics({
            location: { ...basics.location, [name]: value },
        });
    };

    return (
        <section className={styles.section} id="basics">
            <div className={styles.header}>
                <h2>Personal Information</h2>
                <span className={styles.tooltip}>Make sure your email is professional and phone is reachable.</span>
            </div>

            <div className={styles.grid}>
                <div className={styles.inputGroup}>
                    <label htmlFor="name">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={basics.name}
                        onChange={handleChange}
                        placeholder="e.g. Jane Doe"
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="label">Job Title</label>
                    <input
                        type="text"
                        id="label"
                        name="label"
                        value={basics.label}
                        onChange={handleChange}
                        placeholder="e.g. Senior Software Engineer"
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={basics.email}
                        onChange={handleChange}
                        placeholder="e.g. jane.doe@example.com"
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="phone">Phone Number</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={basics.phone}
                        onChange={handleChange}
                        placeholder="e.g. +1 (555) 123-4567"
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="url">Website / LinkedIn</label>
                    <input
                        type="url"
                        id="url"
                        name="url"
                        value={basics.url}
                        onChange={handleChange}
                        placeholder="e.g. linkedin.com/in/janedoe"
                    />
                </div>
            </div>

            <div className={styles.locationGrid}>
                <div className={styles.inputGroup}>
                    <label htmlFor="city">City</label>
                    <input
                        type="text"
                        id="city"
                        name="city"
                        value={basics.location.city}
                        onChange={handleLocationChange}
                        placeholder="e.g. San Francisco"
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor="region">State / Region</label>
                    <input
                        type="text"
                        id="region"
                        name="region"
                        value={basics.location.region}
                        onChange={handleLocationChange}
                        placeholder="e.g. CA"
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor="countryCode">Country</label>
                    <input
                        type="text"
                        id="countryCode"
                        name="countryCode"
                        value={basics.location.countryCode}
                        onChange={handleLocationChange}
                        placeholder="e.g. US"
                    />
                </div>
            </div>
        </section>
    );
};
