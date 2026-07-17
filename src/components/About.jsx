import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Briefcase } from 'lucide-react';
import './components.css';

const About = () => {
  return (
    <section id="about" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="heading-2">About <span className="gradient-text">Me</span></h2>
        
        <div className="about-grid">
          <div className="about-text glass-panel">
            <p>
              I am a Cybersecurity student at Ghulam Ishaq Khan Institute (GIKI) with professional experience in backend engineering, AI model training, and QA evaluation. 
            </p>
            <p>
              My expertise spans building and securing full-stack web applications using Node.js and C++, applying machine learning to forensic analysis, and testing AI agents in production environments. 
            </p>
            <p>
              With a strong foundation in network security, secure software design, and LLM evaluation, I am eager to bring practical engineering and security skills to high-impact teams.
            </p>
            
            <div className="about-details">
              <div className="detail-item">
                <MapPin size={20} className="text-primary" />
                <span>Lahore, Pakistan</span>
              </div>
              <div className="detail-item">
                <Mail size={20} className="text-primary" />
                <span>muaazbinsalman1@gmail.com</span>
              </div>
              <div className="detail-item">
                <Briefcase size={20} className="text-primary" />
                <span>Backend Engineer & AI Specialist</span>
              </div>
            </div>
          </div>
          
          <div className="about-image-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div className="glass-panel" style={{ padding: '0', background: 'transparent', border: 'none', boxShadow: 'none' }}>
              <img src="/profile-transparent.png" alt="Muaaz Bin Salman" style={{ width: '100%', maxWidth: '350px', height: 'auto', objectFit: 'contain', filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.5))' }} />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
