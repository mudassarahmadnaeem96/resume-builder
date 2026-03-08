import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ResumeData, Region, Theme } from '../types/resume';

const initialResumeState: ResumeData = {
    id: '',
    basics: {
        name: '',
        label: '',
        email: '',
        phone: '',
        url: '',
        summary: '',
        location: {
            address: '',
            postalCode: '',
            city: '',
            countryCode: '',
            region: '',
        },
    },
    work: [],
    education: [],
    skills: [],
    languages: [],
    projects: [],
    certifications: [],
};

interface ResumeState {
    resumeData: ResumeData;
    region: Region;
    theme: Theme;
    language: string;
    activeTemplate: string;
    setResumeData: (data: Partial<ResumeData>) => void;
    updateBasics: (basics: Partial<ResumeData['basics']>) => void;
    // Generic update function for arrays (work, education, etc)
    addSectionItem: <K extends keyof Omit<ResumeData, 'id' | 'basics'>>(section: K, item: Record<string, unknown>) => void;
    updateSectionItem: <K extends keyof Omit<ResumeData, 'id' | 'basics'>>(section: K, id: string, item: Record<string, unknown>) => void;
    removeSectionItem: <K extends keyof Omit<ResumeData, 'id' | 'basics'>>(section: K, id: string) => void;
    setRegion: (region: Region) => void;
    setTheme: (theme: Theme) => void;
    setLanguage: (lang: string) => void;
    setActiveTemplate: (templateId: string) => void;
}

export const useResumeStore = create<ResumeState>()(
    persist(
        (set) => ({
            resumeData: initialResumeState,
            region: 'US',
            theme: 'light',
            language: 'en',
            activeTemplate: 'modern-professional',

            setResumeData: (data) =>
                set((state) => ({ resumeData: { ...state.resumeData, ...data } })),

            updateBasics: (basics) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        basics: { ...state.resumeData.basics, ...basics },
                    },
                })),

            addSectionItem: (section, item) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        [section]: [...(state.resumeData[section] as unknown[]), item],
                    },
                })),

            updateSectionItem: (section, id, item) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        [section]: (state.resumeData[section] as Array<{ id: string }>).map((i) =>
                            i.id === id ? { ...i, ...item } : i
                        ),
                    },
                })),

            removeSectionItem: (section, id) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        [section]: (state.resumeData[section] as Array<{ id: string }>).filter(
                            (i) => i.id !== id
                        ),
                    },
                })),

            setRegion: (region) => set({ region }),
            setTheme: (theme) => set({ theme }),
            setLanguage: (language) => set({ language }),
            setActiveTemplate: (activeTemplate) => set({ activeTemplate }),
        }),
        {
            name: 'resume-builder-storage', // saves to local storage
        }
    )
);
