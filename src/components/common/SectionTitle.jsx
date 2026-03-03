import { motion } from 'framer-motion';

const SectionTitle = ({ subtitle, title, description }) => {
    return (
        <motion.div
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
        >
            {subtitle && <span className="section-title__subtitle">{subtitle}</span>}
            <h2 className="section-title__heading">{title}</h2>
            {description && <p className="section-title__description">{description}</p>}
            <div className="section-title__line">
                <div className="section-title__line-inner"></div>
            </div>
        </motion.div>
    );
};

export default SectionTitle;
