import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, ShieldCheck, Database, Award } from 'lucide-react';
import './components.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: <Code2 size={24} className="text-primary" />,
      skills: ['C++', 'C', 'Python', 'JavaScript (Node.js)', 'SQL', 'HTML5/CSS3']
    },
    {
      title: 'Frameworks & Tools',
      icon: <Server size={24} className="text-secondary" />,
      skills: ['React', 'PostgreSQL', 'Prisma ORM', 'Apache', 'VS Code', 'Kali Linux', 'Github']
    },
    {
      title: 'AI & Security',
      icon: <ShieldCheck size={24} className="text-primary" />,
      skills: ['LLM Evaluation', 'Prompt Engineering', 'RLHF', 'Scikit-learn', 'SHAP', 'OWASP ZAP', 'Wireshark', 'IriusRisk']
    }
  ];

  const certifications = [
    'Google Cybersecurity Professional Certificate',
    'Wireshark Packet Analysis',
    'Tools of the Trade: Linux and SQL',
    'Connect and Protect: Networks and Network Security',
    'Automating Cybersecurity with Python',
    'Assets, Threats, and Vulnerabilities'
  ];

  return (
    <section id="skills" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="heading-2">Technical <span className="gradient-text">Skills</span></h2>
        
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.div 
              key={index} 
              className="skill-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="skill-header">
                {category.icon}
                <h3 className="heading-3">{category.title}</h3>
              </div>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="badge">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="certifications glass-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="cert-header">
            <Award size={24} className="text-secondary" />
            <h3 className="heading-3">Certifications</h3>
          </div>
          <ul className="cert-list">
            {certifications.map((cert, index) => (
              <li key={index} className="cert-item">
                <span className="cert-bullet"></span>
                {cert}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
