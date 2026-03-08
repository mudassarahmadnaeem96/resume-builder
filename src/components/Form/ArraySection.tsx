import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import styles from './FormSection.module.css';
import { v4 as uuidv4 } from 'uuid';
import { Trash2, Plus, GripVertical } from 'lucide-react';

export const ArraySection: React.FC<{
    title: string;
    sectionId: 'work' | 'education' | 'skills' | 'projects' | 'certifications' | 'languages';
    tooltip: string;
    renderFields: (item: Record<string, unknown>, index: number, handleChange: (id: string, field: string, value: unknown) => void) => React.ReactNode;
    defaultNewItem: Record<string, unknown>;
}> = ({ title, sectionId, tooltip, renderFields, defaultNewItem }) => {
    const { resumeData, addSectionItem, removeSectionItem, updateSectionItem } = useResumeStore();
    const items = (resumeData[sectionId] as unknown) as Record<string, unknown>[];

    const handleAdd = () => {
        addSectionItem(sectionId, { ...defaultNewItem, id: uuidv4() });
    };

    const handleRemove = (id: string) => {
        removeSectionItem(sectionId, id);
    };

    const handleChange = (id: string, field: string, value: unknown) => {
        updateSectionItem(sectionId, id, { [field]: value });
    };

    return (
        <section className={styles.section} id={sectionId}>
            <div className={styles.header}>
                <h2>{title}</h2>
                <span className={styles.tooltip}>{tooltip}</span>
            </div>

            <div className={styles.listContainer}>
                {items.map((item, index) => (
                    <div key={item.id as string} className={styles.listItem}>
                        <div className={styles.listItemHeader}>
                            <div className={styles.dragHandle}>
                                <GripVertical size={18} />
                                <span style={{ marginLeft: '8px', fontWeight: 600 }}>Item {index + 1}</span>
                            </div>
                            <button
                                onClick={() => handleRemove(item.id as string)}
                                className={styles.removeBtn}
                                title="Remove Item"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>

                        <div className={styles.grid}>
                            {renderFields(item, index, handleChange)}
                        </div>
                    </div>
                ))}
            </div>

            <button className={styles.addBtn} onClick={handleAdd}>
                <Plus size={18} /> Add {title.slice(0, -1)}
            </button>
        </section>
    );
};
