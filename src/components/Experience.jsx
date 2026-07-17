import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase, Award } from 'lucide-react';
import './components.css';

const Experience = () => {
  const workExperience = [
    {
      role: 'Backend Engineer & AI Specialist',
      company: 'Swift Solutions',
      location: 'Remote',
      date: 'February 2026 – Present',
      points: [
        'LLM Tech QA (Turing CUA): Designed structured test plans for computer-use AI agents, covering real-world task execution and output correctness.',
        'LLM AI Trainer (Turing CUA): Evaluated LLM-generated code for correctness and security. Applied RLHF feedback loops to improve model accuracy on automated OS tasks.',
        'LLM AI Annotator (Turing CUA): Authored prompt engineering frameworks and model evaluation criteria, standardizing team workflows.',
        'Business Developer: Built AI-assisted lead generation pipelines using Gemini and Claude to identify high-growth markets and close contracts, boosting project acquisition by 15%.'
      ]
    }
  ];

  const leadership = [
    {
      role: 'Head of IT & Networking',
      company: 'NETRONiX GIKI',
      location: 'GIKI, Swabi',
      date: 'January 2024 – June 2025',
      points: [
        'Planned and ran two national-level tech events, HNC (Hack N’ Connect) and UGX (Uber Games X), drawing 300+ participants.',
        'Led campus system monitoring protocols that sustained 99.9% network uptime across the academic year.'
      ]
    },
    {
      role: 'Head of Media & Technical',
      company: 'MediaClub GIKI',
      location: 'GIKI, Swabi',
      date: 'September 2023 – Present',
      points: [
        'Directed end-to-end technical production for All Pakistan MediaFest with 500+ attendees and 20+ competing teams.',
        'Trained 15+ junior members in Adobe Creative Suite and established brand standards.'
      ]
    },
    {
      role: 'Head Delegate',
      company: 'Harvard National Model United Nations',
      location: 'Massachusetts, US',
      date: 'February 2025',
      points: [
        'Represented Pakistan in high-stakes international negotiations with 70+ delegates from across the world.',
        'Drafted policy papers on global security frameworks and cooperative technology regulation.'
      ]
    }
  ];

  const renderTimeline = (items) => (
    <div className="timeline">
      {items.map((exp, index) => (
        <motion.div 
          key={index} 
          className="timeline-item"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <div className="timeline-dot"></div>
          <div className="timeline-content glass-card">
            <h3 className="heading-3">{exp.role}</h3>
            <h4 className="company-name gradient-text">{exp.company}</h4>
            <div className="timeline-meta text-muted">
              <span className="meta-item"><Calendar size={16} /> {exp.date}</span>
              <span className="meta-item"><MapPin size={16} /> {exp.location}</span>
            </div>
            <ul className="timeline-points">
              {exp.points.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <section id="experience" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <Briefcase size={32} className="text-primary" />
          <h2 className="heading-2" style={{ marginBottom: 0 }}>Work <span className="gradient-text">Experience</span></h2>
        </div>
        {renderTimeline(workExperience)}

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', marginTop: '5rem' }}>
          <Award size={32} className="text-secondary" />
          <h2 className="heading-2" style={{ marginBottom: 0 }}>Leadership <span className="gradient-text">& Activities</span></h2>
        </div>
        {renderTimeline(leadership)}
        
      </motion.div>
    </section>
  );
};

export default Experience;
