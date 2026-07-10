import React from 'react';
import { Mail, Phone, ExternalLink, ShieldCheck } from 'lucide-react';
import './Leadership.css';

export default function Leadership() {
  const leaders = [
    {
      name: "Dr. Deepak Sharma",
      role: "Faculty Coordinator",
      initials: "DS",
      description: "Dr. Deepak Sharma guides the club's alignment with institutional standards and supports administrative clearances, connecting the student board with JNU's engineering department.",
      areas: ["Academic Mentorship", "Institutional Support", "Policy Advisory"],
      phone: null,
      email: "dsharma7309@gmail.com",
      accent: "linear-gradient(135deg, #10b981 0%, #059669 100%)"
    },
    {
      name: "Ramji Porwal",
      role: "Founding President",
      initials: "RP",
      description: "As the Founding President of MC², Ramji has been the driving force behind establishing the club's vision of bridging academia and industry, leading its evolution from an unofficial student setup to JNU's official consulting club.",
      areas: ["Strategic Leadership", "Consulting & Business Strategy", "Industry Collaborations", "Student Mentorship"],
      phone: "+91 7017363090",
      email: "ramjiporwal.22@gmail.com",
      jnuEmail: "ramji20_soe@jnu.ac.in",
      accent: "linear-gradient(135deg, #c084fc 0%, #818cf8 100%)"
    },
    {
      name: "Samarth Gupta",
      role: "Vice President",
      initials: "SG",
      description: "Leads MC²'s strategic execution, digital/technology roadmap, and operational setup. He designs learning programs that teach students quantitative thinking, data intelligence and consulting methodologies.",
      areas: ["Operations & Strategy", "AI & Technology", "Project Management", "Problem Solving", "Member Growth"],
      phone: "+91 7275584103",
      email: "samarthgupta826@gmail.com",
      jnuEmail: "samart41_soe@jnu.ac.in",
      accent: "linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)"
    },
    {
      name: "Devananda SreeKumar",
      role: "Secretary",
      initials: "DS",
      description: "Ensures operational execution of club activities, coordinates cross-functional workflow pipelines, controls internal documentation registers, and supports program logistics.",
      areas: ["Administration", "Event Coordination", "Internal Communication", "Documentation", "Team Synergy"],
      phone: "+91 8138060110",
      email: "devanandashree23@gmail.com",
      jnuEmail: "devana97_soe@jnu.ac.in",
      accent: "linear-gradient(135deg, #f472b6 0%, #ec4899 100%)"
    }
  ];

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    alert(`MC² Alert: ${type} copied to clipboard!`);
  };

  return (
    <section id="leadership" className="lead-section">
      <div className="section-header">
        <span className="section-badge">Club Officers</span>
        <h2 className="section-title">Leadership Core</h2>
        <p className="section-subtitle">
          Meet the founding board and advisor responsible for shaping MC²'s strategy, industry projects, and student development.
        </p>
      </div>

      <div className="lead-grid">
        {leaders.map((l, index) => (
          <div key={index} className="lead-card glass-card">
            <div className="lead-visual">
              {/* Initials Avatar Box */}
              <div className="avatar-initials" style={{ background: l.accent }}>
                <span>{l.initials}</span>
                <div className="avatar-ring"></div>
              </div>
              <div className="lead-meta">
                <h3 className="lead-name">{l.name}</h3>
                <span className="lead-role">
                  {index === 0 ? <ShieldCheck size={14} style={{ color: '#10b981', marginRight: '4px' }} /> : null}
                  {l.role}
                </span>
              </div>
            </div>

            <p className="lead-bio">{l.description}</p>
            
            {/* Areas of Focus */}
            <div className="lead-focus">
              <h4 className="focus-label">Core Focus Areas:</h4>
              <div className="focus-badges">
                {l.areas.map((area, i) => (
                  <span key={i} className="lead-focus-badge">{area}</span>
                ))}
              </div>
            </div>

            {/* Contacts Footer */}
            <div className="lead-contacts">
              {l.phone && (
                <div className="contact-item" onClick={() => handleCopy(l.phone, 'Phone')}>
                  <Phone size={14} className="contact-icon" />
                  <span className="contact-val">{l.phone}</span>
                </div>
              )}
              {l.email && (
                <div className="contact-item" onClick={() => handleCopy(l.email, 'Email')}>
                  <Mail size={14} className="contact-icon" />
                  <span className="contact-val">{l.email}</span>
                </div>
              )}
              {l.jnuEmail && (
                <div className="contact-item jnu-email-item" onClick={() => handleCopy(l.jnuEmail, 'University Email')}>
                  <Mail size={14} className="contact-icon" />
                  <span className="contact-val val-jnu">{l.jnuEmail}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
