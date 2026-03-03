import { motion } from 'framer-motion';
import SectionTitle from '../common/SectionTitle';
import { HiAcademicCap } from 'react-icons/hi';

const educationData = [
    {
        degree: 'Master of Computer Applications (MCA)',
        year: '2024 – 2026',
        institution: 'Kongu Engineering College',
        description: 'Pursuing advanced studies in computer science, specializing in software development and database management.',
        status: 'current',
    },
    {
        degree: 'B.Sc Computer Science',
        year: '2021 – 2024',
        institution: 'Kongu Engineering College',
        description: 'Graduated with a strong foundation in programming, data structures, algorithms, and web technologies.',
        status: 'completed',
    },
    {
        degree: 'Higher Secondary (HSC)',
        year: '2020 – 2021',
        institution: 'The Richmond Public School',
        description: 'Completed higher secondary education with a focus on science and mathematics.',
        status: 'completed',
    },
    {
        degree: 'SSLC',
        year: '2018 – 2019',
        institution: 'The Richmond Public School',
        description: 'Completed secondary education with excellent academic performance.',
        status: 'completed',
    },
];

const Education = () => {
    return (
        <section id="education" className="education section">
            <div className="container">
                <SectionTitle
                    subtitle="Education"
                    title="Academic Journey"
                    description="My educational background and academic achievements"
                />

                <div className="education__timeline">
                    <div className="education__timeline-line"></div>
                    {educationData.map((item, index) => (
                        <motion.div
                            key={item.degree}
                            className={`education__item ${index % 2 === 0 ? 'education__item--left' : 'education__item--right'}`}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <div className="education__item-dot">
                                <HiAcademicCap size={18} />
                            </div>
                            <div className="education__item-card">
                                {item.status === 'current' && (
                                    <span className="education__item-badge">Currently Pursuing</span>
                                )}
                                <span className="education__item-year">{item.year}</span>
                                <h3 className="education__item-degree">{item.degree}</h3>
                                <p className="education__item-institution">{item.institution}</p>
                                <p className="education__item-description">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
