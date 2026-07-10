import React from 'react';
import { Award, Compass, Eye, Shield } from 'lucide-react';
import './About.css';

export default function About() {
  const values = [
    {
      icon: <Compass className="value-icon" size={24} />,
      title: "Structured Strategy",
      description: "Break complex down into the simple. We apply core frameworks to structure and crack business problems."
    },
    {
      icon: <Eye className="value-icon" size={24} />,
      title: "Industry Vision",
      description: "Constantly keeping eyes on external dynamics. We bridge the classroom with real firm environments."
    },
    {
      icon: <Shield className="value-icon" size={24} />,
      title: "Collaboration & Trust",
      description: "Leadership is teammate support. We build trust by delivering impact on both official & cultural projects."
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="section-header">
        <span className="section-badge">Who We Are</span>
        <h2 className="section-title">Bridging Academia & Industry</h2>
        <p className="section-subtitle">
          MC² is the official Management & Consulting Club of the School of Engineering, Jawaharlal Nehru University.
        </p>
      </div>

      <div className="about-grid">
        {/* Story details */}
        <div className="about-story glass-card">
          <h3 className="story-title text-gradient">Our Journey</h3>
          <p className="story-text">
            MC² emerged from a simple observation: modern engineer-leaders need more than deep technical knowledge—they require business acumen, management frameworks, and communication mastery to create real-world impact.
          </p>
          <p className="story-text">
            What began as an ambitious, unofficial student initiative (which gained widespread recognition through flagship events like the multi-club <strong>Crossfade</strong> challenge) has now evolved into the <strong>Official Management & Consulting Club of JNU's School of Engineering</strong>.
          </p>
          <p className="story-text">
            Today, our members engage in live consulting projects with real companies, run national-level case competitions, host management workshops, and mentor students preparing for consulting careers, corporate management, and MBA paths.
          </p>
        </div>

        {/* Mission and Vision cards */}
        <div className="about-mission-vision">
          <div className="mv-card glass-card">
            <div className="mv-header">
              <Award className="mv-icon" size={28} />
              <h4>Our Mission</h4>
            </div>
            <p>
              To democratize consulting and business education. We empower students by teaching structured problem-solving, analytical thinking, and offering direct opportunities to solve real-world corporate challenges.
            </p>
          </div>

          <div className="mv-card glass-card">
            <div className="mv-header">
              <Eye className="mv-icon" size={28} style={{ color: '#3b82f6' }} />
              <h4>Our Vision</h4>
            </div>
            <p>
              To establish a premier node of business intelligence within school campuses, cultivating a generation of versatility-driven management experts, tech consultants, and startup founders.
            </p>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="about-values">
        <h3 className="values-main-title">Core Principles</h3>
        <div className="values-grid">
          {values.map((v, idx) => (
            <div key={idx} className="value-card glass-card">
              <div className="value-icon-wrapper">
                {v.icon}
              </div>
              <h5 className="value-card-title">{v.title}</h5>
              <p className="value-card-desc">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
