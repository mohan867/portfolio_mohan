import { motion } from 'framer-motion';
import SectionTitle from '../common/SectionTitle';
import Card from '../common/Card';
import { HiDocumentText, HiExternalLink } from 'react-icons/hi';

const Research = () => {
    return (
        <section id="research" className="research section">
            <div className="container">
                <SectionTitle
                    subtitle="Research"
                    title="Publications"
                    description="Contributing to the academic community through research"
                />

                <div className="research__grid">
                    <Card className="research__card" delay={0.1}>
                        <div className="research__card-icon">
                            <HiDocumentText size={36} />
                        </div>
                        <div className="research__card-content">
                            <h3 className="research__card-title">
                                Classifying Dance Forms Using Image Processing Techniques
                            </h3>
                            <div className="research__card-meta">
                                <span className="research__card-badge research__card-badge--published">Published</span>
                                <span className="research__card-publisher">IEEE Conference</span>
                            </div>
                            <p className="research__card-description">
                                A research paper exploring machine learning and image processing techniques to classify
                                various traditional dance forms. The study employs advanced computer vision algorithms
                                to analyze body postures, movements, and patterns unique to each dance form.
                            </p>
                            <motion.a
                                href="#"
                                className="research__card-link"
                                whileHover={{ x: 5 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                <HiExternalLink size={18} />
                                View Publication
                            </motion.a>
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    );
};

export default Research;
