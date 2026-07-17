import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, FileText } from 'lucide-react';
import './components.css';

const Hero = () => {
  return (
    <section className="hero-section container">
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge">Cybersecurity & AI Engineer</span>
        </motion.div>
        
        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Hi, I'm <span className="gradient-text">Muaaz Bin Salman</span>.
        </motion.h1>
        
        <motion.p 
          className="hero-subtitle text-muted"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          I build secure full-stack applications, train AI models, and engineer robust backend systems. 
          Currently a Cybersecurity student at GIKI, transforming complex problems into elegant solutions.
        </motion.p>
        
        <motion.div 
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="/resume.pdf" download="Muaaz_Bin_Salman_Resume.pdf" className="btn-secondary">
            <FileText size={18} /> Resume
          </a>
        </motion.div>
      </div>

      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <a href="#about">
          <ChevronDown size={32} className="animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
