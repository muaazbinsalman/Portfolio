import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import './components.css';

const Contact = () => {
  return (
    <footer id="contact" className="section container contact-section">
      <motion.div
        className="contact-container glass-panel"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="heading-2 text-center">Let's <span className="gradient-text">Connect</span></h2>
        <p className="contact-subtitle text-muted text-center">
          Always open to discussing new projects, creative ideas or opportunities to be part of your visions.
        </p>

        <div className="contact-links">
          <a href="mailto:muaazbinsalman1@gmail.com" className="contact-item glass-card">
            <div className="contact-icon"><Mail size={24} /></div>
            <span>Email Me</span>
          </a>
          <a href="https://linkedin.com/in/muaazbinsalman" target="_blank" rel="noreferrer" className="contact-item glass-card">
            <div className="contact-icon"><Linkedin size={24} /></div>
            <span>LinkedIn</span>
          </a>
          <a href="https://github.com/muaazbinsalman" target="_blank" rel="noreferrer" className="contact-item glass-card">
            <div className="contact-icon"><Github size={24} /></div>
            <span>GitHub</span>
          </a>
          <a href="tel:+923250150104" className="contact-item glass-card">
            <div className="contact-icon"><Phone size={24} /></div>
            <span>Call Me</span>
          </a>
        </div>
      </motion.div>
      
      <div className="footer-bottom text-muted">
        <p>© {new Date().getFullYear()} Muaaz Bin Salman. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Contact;
