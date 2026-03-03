import { motion } from 'framer-motion';
import { HiHeart, HiArrowUp } from 'react-icons/hi';
import { FaLinkedinIn, FaGithub, FaEnvelope } from 'react-icons/fa';

const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
];

const socialLinks = [
    { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
    { icon: FaGithub, href: '#', label: 'GitHub' },
    { icon: FaEnvelope, href: 'mailto:mohannivash@email.com', label: 'Email' },
];

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleNavClick = (e, href) => {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <div className="container">
                {/* Back to Top */}
                <div className="footer__top-btn-wrap">
                    <motion.button
                        className="footer__top-btn"
                        onClick={scrollToTop}
                        whileHover={{ scale: 1.1, y: -4 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label="Back to top"
                    >
                        <HiArrowUp size={22} />
                    </motion.button>
                </div>

                {/* Main Footer Content */}
                <div className="footer__grid">
                    {/* Brand Column */}
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <span className="footer__logo-icon">MN</span>
                            <span className="footer__logo-text">Mohan Nivash</span>
                        </div>
                        <p className="footer__tagline">
                            Building the digital future, one line of code at a time. Passionate about crafting scalable,
                            user-centric web and mobile applications.
                        </p>
                        <div className="footer__social">
                            {socialLinks.map((link) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    className="footer__social-link"
                                    aria-label={link.label}
                                    whileHover={{ scale: 1.15, y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <link.icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links Column */}
                    <div className="footer__nav">
                        <h4 className="footer__nav-title">Quick Links</h4>
                        <ul className="footer__nav-list">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="footer__nav-link"
                                        onClick={(e) => handleNavClick(e, link.href)}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info Column */}
                    <div className="footer__contact">
                        <h4 className="footer__nav-title">Get In Touch</h4>
                        <ul className="footer__contact-list">
                            <li className="footer__contact-item">
                                <span className="footer__contact-label">Email</span>
                                <a href="mailto:mohannivash@email.com" className="footer__contact-value">
                                    mohannivash@email.com
                                </a>
                            </li>
                            <li className="footer__contact-item">
                                <span className="footer__contact-label">Location</span>
                                <span className="footer__contact-value">Vijayamangalam, Erode District</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer__bottom">
                    <p className="footer__copyright">
                        © {new Date().getFullYear()} Mohan Nivash. Made with{' '}
                        <motion.span
                            style={{ display: 'inline-block', color: '#ef4444' }}
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            <HiHeart />
                        </motion.span>{' '}
                        All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
