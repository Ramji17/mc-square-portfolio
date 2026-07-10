import React from 'react';
import { Briefcase, Award, Users, BookOpen, Brain, Terminal } from 'lucide-react';
import './WhatWeDo.css';

export default function WhatWeDo() {
  const cards = [
    {
      icon: <Briefcase size={24} className="wwd-icon-svg" />,
      title: "Live Consulting Projects",
      subtitle: "Industry Solutions",
      description: "We collaborate with real companies and startups to solve core operations, strategy, and market entry problems, giving members real advisory exposure."
    },
    {
      icon: <Award size={24} className="wwd-icon-svg" />,
      title: "Case Competitions",
      subtitle: "Analytical Arena",
      description: "MC² organizes and prepares candidates for national-level case challenges, guesstimate hackathons, and product teardowns that test structured thinking."
    },
    {
      icon: <BookOpen size={24} className="wwd-icon-svg" />,
      title: "Workshops & Bootcamps",
      subtitle: "Skill Acceleration",
      description: "Leading training sessions on consulting frameworks, McKinsey-style structured slide design, financial modeling, and data analytics tools."
    },
    {
      icon: <Brain size={24} className="wwd-icon-svg" />,
      title: "Guesstimate Exercises",
      subtitle: "Quantitative Thinking",
      description: "Quick mental sessions tackling riddles like estimating the volume of mobile phones in a region, building rapid math modelling skills under pressure."
    },
    {
      icon: <Terminal size={24} className="wwd-icon-svg" />,
      title: "AI & Tech Integration",
      subtitle: "Future Solutions",
      description: "Leveraging generative AI, data intelligence models, and custom software tools to automate consulting workflows and forecast business trajectories."
    },
    {
      icon: <Users size={24} className="wwd-icon-svg" />,
      title: "Event Management",
      subtitle: "Operational Excellence",
      description: "Coordinating logistics, design, marketing, and cross-team execution for flagship JNU college events, building direct project coordination skills."
    }
  ];

  return (
    <section id="what-we-do" className="wwd-section">
      <div className="section-header">
        <span className="section-badge">How We Add Value</span>
        <h2 className="section-title">What We Do</h2>
        <p className="section-subtitle">
          Through strategic operations and hands-on execution, we equip students with the skills required to navigate complex business landscapes.
        </p>
      </div>

      <div className="grid-container grid-2 grid-3 wwd-grid">
        {cards.map((card, index) => (
          <div key={index} className="wwd-card glass-card">
            <div className="wwd-card-glow"></div>
            
            <div className="wwd-card-header">
              <div className="wwd-icon-box">
                {card.icon}
              </div>
              <div className="wwd-card-badge">{card.subtitle}</div>
            </div>
            
            <h3 className="wwd-card-title">{card.title}</h3>
            <p className="wwd-card-desc">{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
