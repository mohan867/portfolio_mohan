import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../common/SectionTitle';
import Button from '../common/Button';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';

const contactInfo = [
    {
        icon: HiMail,
        label: 'Email',
        value: 'mohannivash04@email.com',
        href: 'mailto:mohannivash04@email.com',
    },
    {
        icon: HiPhone,
        label: 'Phone',
        value: '+91 7550344381',
        href: 'tel:+917550344381',
    },
    {
        icon: HiLocationMarker,
        label: 'Location',
        value: 'Vijayamangalam, Erode District',
        href: "https://maps.app.goo.gl/sqix9xzZR5nrDYc76",
    },
];

const socialLinks = [
    { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
    { icon: FaGithub, href: '#', label: 'GitHub' },
];

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 3000);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="contact section">
            <div className="container">
                <SectionTitle
                    subtitle="Get In Touch"
                    title="Contact Me"
                    description="Let's connect and discuss how we can work together"
                />

                <div className="contact__grid">
                    <motion.div
                        className="contact__info"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="contact__info-title">Let's talk about your project</h3>
                        <p className="contact__info-description">
                            I'm always open to discussing new projects, creative ideas, or opportunities to be
                            part of your visions. Feel free to reach out through any of the channels below.
                        </p>

                        <div className="contact__info-items">
                            {contactInfo.map((item) => (
                                <motion.div
                                    key={item.label}
                                    className="contact__info-item"
                                    whileHover={{ x: 5 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    <div className="contact__info-icon">
                                        <item.icon size={22} />
                                    </div>
                                    <div>
                                        <span className="contact__info-label">{item.label}</span>
                                        {item.href ? (
                                            <a href={item.href} className="contact__info-value">{item.value}</a>
                                        ) : (
                                            <span className="contact__info-value">{item.value}</span>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="contact__social">
                            <span className="contact__social-label">Follow me on</span>
                            <div className="contact__social-links">
                                {socialLinks.map((link) => (
                                    <motion.a
                                        key={link.label}
                                        href={link.href}
                                        className="contact__social-link"
                                        aria-label={link.label}
                                        whileHover={{ scale: 1.1, y: -3 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <link.icon size={20} />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.form
                        className="contact__form"
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="contact__form-group">
                            <label htmlFor="name" className="contact__form-label">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="contact__form-input"
                                placeholder="Your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="contact__form-group">
                            <label htmlFor="email" className="contact__form-label">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="contact__form-input"
                                placeholder="your@email.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="contact__form-group">
                            <label htmlFor="message" className="contact__form-label">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                className="contact__form-input contact__form-textarea"
                                placeholder="Tell me about your project..."
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {isSubmitted ? (
                            <motion.div
                                className="contact__form-success"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                            >
                                ✅ Message sent successfully!
                            </motion.div>
                        ) : (
                            <Button type="submit" variant="primary" className="contact__form-submit">
                                Send Message
                            </Button>
                        )}
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
