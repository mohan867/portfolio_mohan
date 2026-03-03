import { motion } from 'framer-motion';
import SectionTitle from '../common/SectionTitle';
import Card from '../common/Card';
import { HiCode, HiColorSwatch, HiDatabase, HiDeviceMobile } from 'react-icons/hi';

const expertiseCards = [
    {
        icon: HiCode,
        title: 'Full Stack Development',
        description: 'Building end-to-end web applications using React, Node.js, and modern frameworks with scalable architectures.',
        color: '#2563eb',
    },
    {
        icon: HiColorSwatch,
        title: 'UI/UX Design',
        description: 'Crafting intuitive, beautiful interfaces with a focus on user experience, accessibility, and modern design patterns.',
        color: '#7c3aed',
    },
    {
        icon: HiDatabase,
        title: 'Database Architecture',
        description: 'Designing efficient database schemas using MongoDB, PostgreSQL, and Firebase for optimal performance and data integrity.',
        color: '#059669',
    },
    {
        icon: HiDeviceMobile,
        title: 'Mobile App Development',
        description: 'Creating responsive mobile applications with native and cross-platform technologies for Android OS.',
        color: '#ea580c',
    },
    {
        icon: HiDeviceMobile,
        title: 'Web Development',
        description: 'Creating responsive Web applications with native and cross-platform technologies for Android OS.',
        color: '#ea580c',
    },
];

const About = () => {
    return (
        <section id="about" className="about section">
            <div className="container">
                <SectionTitle
                    subtitle="About Me"
                    title="Who I Am"
                    description="A passionate developer committed to creating impactful digital solutions"
                />

                <motion.div
                    className="about__summary"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p>
                        I am a dedicated and results-driven Full Stack Web Developer with a strong foundation in
                        modern web technologies and a keen eye for design. With hands-on experience in building
                        scalable web applications and mobile solutions, I specialize in creating seamless user
                        experiences that bridge the gap between functionality and aesthetics.
                    </p>
                    <p>
                        My expertise spans across the entire development lifecycle — from conceptualizing intuitive
                        UI/UX designs and architecting robust database systems to deploying production-ready
                        applications. I am passionate about staying at the forefront of technology and continuously
                        expanding my skill set to deliver innovative solutions.
                    </p>
                </motion.div>

                <div className="about__cards">
                    {expertiseCards.map((card, index) => (
                        <Card key={card.title} delay={index * 0.1} className="about__card">
                            <div className="about__card-icon" style={{ '--card-color': card.color }}>
                                <card.icon size={28} />
                            </div>
                            <h3 className="about__card-title">{card.title}</h3>
                            <p className="about__card-description">{card.description}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
