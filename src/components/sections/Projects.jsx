import { motion } from 'framer-motion';
import SectionTitle from '../common/SectionTitle';
import Card from '../common/Card';
import Button from '../common/Button';
import { HiExternalLink, HiCheckCircle } from 'react-icons/hi';

const projects = [
    {
        title: 'Mobile Application for Alumni Database',
        tech: ['Android Studio', 'Java', 'Firebase'],
        description:
            'A comprehensive mobile application designed to manage and maintain an alumni database with real-time synchronization and secure authentication.',
        features: [
            'Alumni data storage & retrieval',
            'Secure authentication system',
            'Real-time database updates',
        ],
        gradient: 'linear-gradient(135deg, #2563eb, #7c3aed)',
        icon: '🎓',
    },
    {
        title: 'Dairy Delights – Mobile Application',
        tech: ['Android Studio', 'Java', 'Firebase'],
        description:
            'A feature-rich mobile application for dairy product management with real-time inventory tracking and seamless order processing capabilities.',
        features: [
            'Product listing & catalog',
            'Inventory management system',
            'Order management & tracking',
        ],
        gradient: 'linear-gradient(135deg, #059669, #2563eb)',
        icon: '🥛',
    },
    {
        title: 'Dairy Delights – E-Commerce Website',
        tech: ['React.js', 'Web Technologies', 'Firebase'],
        description:
            'A full-featured e-commerce web platform with complete order lifecycle management, admin dashboard, and secure checkout integration.',
        features: [
            'Product catalog & search',
            'Add to cart & secure checkout',
            'Order tracking system',
            'Admin dashboard',
        ],
        gradient: 'linear-gradient(135deg, #7c3aed, #ea580c)',
        icon: '🛒',
    },
];

const Projects = () => {
    return (
        <section id="projects" className="projects section">
            <div className="container">
                <SectionTitle
                    subtitle="My Work"
                    title="Featured Projects"
                    description="A showcase of projects that demonstrate my skills and expertise"
                />

                <div className="projects__grid">
                    {projects.map((project, index) => (
                        <Card key={project.title} delay={index * 0.15} className="projects__card">
                            <div className="projects__card-header" style={{ background: project.gradient }}>
                                <span className="projects__card-emoji">{project.icon}</span>
                                <div className="projects__card-badge">Featured</div>
                            </div>
                            <div className="projects__card-body">
                                <h3 className="projects__card-title">{project.title}</h3>
                                <p className="projects__card-description">{project.description}</p>

                                <div className="projects__card-tech">
                                    {project.tech.map((t) => (
                                        <span key={t} className="projects__card-tech-badge">{t}</span>
                                    ))}
                                </div>

                                <div className="projects__card-features">
                                    {project.features.map((feature) => (
                                        <div key={feature} className="projects__card-feature">
                                            <HiCheckCircle className="projects__card-feature-icon" />
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <Button variant="primary" className="projects__card-btn">
                                    <HiExternalLink size={18} />
                                    View Details
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
