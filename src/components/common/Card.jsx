import { motion } from 'framer-motion';

const Card = ({ children, className = '', delay = 0, hover = true }) => {
    return (
        <motion.div
            className={`card ${className}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.5, delay }}
            whileHover={hover ? { y: -8, transition: { duration: 0.3 } } : {}}
        >
            {children}
        </motion.div>
    );
};

export default Card;
