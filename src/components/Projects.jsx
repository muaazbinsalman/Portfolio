import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ExternalLink, Shield, Database, Lock, Code, FileLock2 } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import './components.css';

// Simple Hover Card Component
function TiltCard({ children }) {
  return (
    <motion.div
      className="project-card glass-card"
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div>
        {children}
      </div>
    </motion.div>
  );
}

const Projects = () => {
  const projects = [
    {
      title: 'SecurePass: AI Password Manager',
      tech: ['Node.js', 'PostgreSQL', 'Pgcrypto'],
      icon: <Lock size={24} />,
      description: 'Engineered a production-grade credential vault featuring context-aware AI password generation, Blowfish encryption at rest via pgcrypto, and automated backend validation enforcing security policies end to end.',
      github: 'https://github.com/muaazbinsalman/SecurePass'
    },
    {
      title: 'Encryptor',
      tech: ['Cryptography', 'Security', 'Python'],
      icon: <FileLock2 size={24} />,
      description: 'A robust encryption tool designed for secure data protection, leveraging modern cryptographic standards to ensure data integrity and confidentiality.',
      github: 'https://github.com/muaazbinsalman/Encryptor'
    },
    {
      title: 'Integrated Transport System',
      tech: ['C++', 'HTML/CSS/JS', 'Apache', 'CGI'],
      icon: <Code size={24} />,
      description: 'Developed a complete transport booking solution with a C++ CGI backend handling dynamic fare logic and a Fetch API frontend delivering real-time booking confirmations on a single page without reloads.',
      github: 'https://github.com/muaazbinsalman/IntegratedTransportManagementSystem'
    },
    {
      title: 'CampusTrade: Secure Marketplace',
      tech: ['Node.js', 'React', 'PostgreSQL', 'Prisma', 'JWT'],
      icon: <Shield size={24} />,
      description: 'Built a full-stack peer-to-peer marketplace with .edu-only registration, JWT authentication, and bcrypt password hashing (saltRounds=12) to enforce strong identity security. Hardened the platform against the OWASP Top 10.',
      github: 'https://github.com/daudsyed88/CampusTrade'
    },
    {
      title: 'VERITAS: AI Alibi Verification',
      tech: ['Python', 'Scikit-learn', 'SHAP'],
      icon: <Database size={24} />,
      description: 'Engineered a forensic ML classification pipeline that achieved a 95% F1-score on alibi inconsistency detection. Generated synthetic edge-case training data through prompt engineering to cut false positives by 40%.',
      github: 'https://github.com/aayanrashid995/Veritas'
    }
  ];

  return (
    <section id="projects" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="heading-2">Featured <span className="gradient-text">Projects</span></h2>
        
        <div className="projects-grid" style={{ perspective: "1000px" }}>
          {projects.map((project, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <TiltCard>
                <div className="project-header">
                  <div className="project-icon">{project.icon}</div>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                      <Github size={20} />
                    </a>
                  </div>
                </div>
                <h3 className="heading-3">{project.title}</h3>
                <p className="project-desc text-muted">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="badge">{tech}</span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
