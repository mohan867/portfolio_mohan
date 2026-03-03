import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', onClick, href, className = '' }) => {
    const Component = href ? motion.a : motion.button;

    return (
        <Component
            href={href}
            onClick={onClick}
            className={`btn btn--${variant} ${className}`}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
            {children}
        </Component>
    );
};

export default Button;
