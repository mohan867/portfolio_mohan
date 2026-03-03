import { motion } from 'framer-motion';
import Button from '../common/Button';
import { HiCode, HiDatabase, HiDeviceMobile, HiColorSwatch } from 'react-icons/hi';

const floatingIcons = [
    { Icon: HiCode, x: '10%', y: '20%', delay: 0 },
    { Icon: HiDatabase, x: '85%', y: '15%', delay: 0.5 },
    { Icon: HiDeviceMobile, x: '75%', y: '70%', delay: 1 },
    { Icon: HiColorSwatch, x: '15%', y: '75%', delay: 1.5 },
];

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero__bg">
                <div className="hero__gradient-orb hero__gradient-orb--1"></div>
                <div className="hero__gradient-orb hero__gradient-orb--2"></div>
                <div className="hero__gradient-orb hero__gradient-orb--3"></div>
                <div className="hero__grid-pattern"></div>
            </div>

            {floatingIcons.map(({ Icon, x, y, delay }, i) => (
                <motion.div
                    key={i}
                    className="hero__floating-icon"
                    style={{ left: x, top: y }}
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay,
                        ease: 'easeInOut',
                    }}
                >
                    <Icon size={32} />
                </motion.div>
            ))}

            <div className="hero__container">
                <motion.div
                    className="hero__content"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <motion.span
                        className="hero__greeting"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                    >
                        👋 Welcome to my portfolio
                    </motion.span>

                    <motion.h1
                        className="hero__title"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                    >
                        Hi, I'm{' '}
                        <span className="hero__title-highlight">Mohan Nivash</span>
                    </motion.h1>

                    <motion.p
                        className="hero__subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                    >
                        Full Stack Web Developer | UI/UX Designer | Database Designer
                    </motion.p>

                    <motion.p
                        className="hero__description"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.5 }}
                    >
                        Building scalable web and mobile applications with modern technologies.
                    </motion.p>

                    <motion.div
                        className="hero__buttons"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.5 }}
                    >
                        <Button href="#projects" variant="primary">
                            View Projects
                        </Button>
                        <Button href="#contact" variant="outline">
                            Contact Me
                        </Button>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero__visual"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.8, type: 'spring' }}
                >
                    <div className="hero__avatar-ring">
                        <div className="hero__avatar-ring-inner">
                            <div className="hero__avatar-initials">MN</div>
                        </div>
                    </div>
                    <div className="hero__status-badge">
                        <span className="hero__status-dot"></span>
                        Available for work
                    </div>
                </motion.div>
            </div>

            <motion.div
                className="hero__scroll-indicator"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="hero__scroll-mouse">
                    <div className="hero__scroll-wheel"></div>
                </div>
                <span>Scroll Down</span>
            </motion.div>
        </section>
    );
};

export default Hero;
