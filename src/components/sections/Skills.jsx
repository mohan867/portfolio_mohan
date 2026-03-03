import { motion } from 'framer-motion';
import SectionTitle from '../common/SectionTitle';
import {
    HiCode, HiServer, HiCloud, HiCog
} from 'react-icons/hi';

const skillCategories = [
    {
        title: 'Frontend',
        icon: HiCode,
        color: '#2563eb',
        skills: [
            { name: 'Android Studio', level: 90 },
            { name: 'React.js', level: 90 },
            { name: 'TypeScript', level: 80 },
            { name: 'Next.js', level: 75 },
            { name: 'Tailwind CSS', level: 95 },
            { name: 'HTML', level: 95 },
            { name: 'CSS', level: 93 },
            { name: 'JavaScript', level: 90 },
        ],
    },
    {
        title: 'Backend',
        icon: HiServer,
        color: '#7c3aed',
        skills: [
            { name: 'Node.js', level: 85 },
            { name: 'Express.js', level: 82 },
            { name: 'Python', level: 78 },
        ],
    },
    {
        title: 'Database & Cloud',
        icon: HiCloud,
        color: '#059669',
        skills: [
            { name: 'MongoDB', level: 85 },
            { name: 'PostgreSQL', level: 78 },
            { name: 'Firebase', level: 88 },
            { name: 'Docker', level: 65 },
            { name: 'Git', level: 90 },
        ],
    },
    {
        title: 'Tools',
        icon: HiCog,
        color: '#ea580c',
        skills: [
            { name: 'Android Studio', level: 95 },
            { name: 'VS Code', level: 95 },
            { name: 'Figma', level: 80 },
            { name: 'Postman', level: 85 },
            { name: 'Jest', level: 72 },
            { name: 'Agile', level: 80 },
        ],
    },
];

const Skills = () => {
    return (
        <section id="skills" className="skills section">
            <div className="container">
                <SectionTitle
                    subtitle="My Skills"
                    title="Technologies I Work With"
                    description="A comprehensive toolkit for building modern digital experiences"
                />

                <div className="skills__grid">
                    {skillCategories.map((category, catIndex) => (
                        <motion.div
                            key={category.title}
                            className="skills__category"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-30px' }}
                            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                        >
                            <div className="skills__category-header" style={{ '--skill-color': category.color }}>
                                <div className="skills__category-icon">
                                    <category.icon size={24} />
                                </div>
                                <h3 className="skills__category-title">{category.title}</h3>
                            </div>

                            <div className="skills__list">
                                {category.skills.map((skill, skillIndex) => (
                                    <motion.div
                                        key={skill.name}
                                        className="skills__item"
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: catIndex * 0.1 + skillIndex * 0.05 }}
                                    >
                                        <div className="skills__item-info">
                                            <span className="skills__item-name">{skill.name}</span>
                                            <span className="skills__item-level">{skill.level}%</span>
                                        </div>
                                        <div className="skills__bar">
                                            <motion.div
                                                className="skills__bar-fill"
                                                style={{ '--skill-color': category.color }}
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: catIndex * 0.1 + skillIndex * 0.1, ease: 'easeOut' }}
                                            />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
