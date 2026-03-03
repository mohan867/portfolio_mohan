import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ onComplete }) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 600);
        }, 2000);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="loader"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="loader__content">
                        <motion.div
                            className="loader__logo-ring"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        >
                            <div className="loader__ring-segment"></div>
                            <div className="loader__ring-segment"></div>
                            <div className="loader__ring-segment"></div>
                        </motion.div>
                        <motion.div
                            className="loader__logo"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.6, type: 'spring' }}
                        >
                            <span className="loader__logo-text">MN</span>
                        </motion.div>
                        <motion.p
                            className="loader__name"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                        >
                            Mohan Nivash
                        </motion.p>
                        <motion.div
                            className="loader__bar-container"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                        >
                            <motion.div
                                className="loader__bar"
                                initial={{ width: '0%' }}
                                animate={{ width: '100%' }}
                                transition={{ delay: 0.8, duration: 1.2, ease: 'easeInOut' }}
                            />
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Loader;
