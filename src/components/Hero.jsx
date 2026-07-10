import React, { useEffect, useState } from 'react';
import { ArrowRight, BarChart2, Calendar, Target, Users } from 'lucide-react';
import './Hero.css';

function CountUp({ end, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const rate = Math.min(progress / duration, 1);
      
      // Easing function (easeOutQuad)
      const easeRate = rate * (2 - rate);
      const currentVal = Math.floor(easeRate * end);
      
      setCount(currentVal);
      
      if (rate < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
}

export default function Hero() {
  const handleScrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="glow-bubble glow-bubble-1 animate-pulse-slow"></div>
      <div className="glow-bubble glow-bubble-2 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      <div className="hero-content">
        <div className="hero-badge animate-float">
          <span className="badge-pulsar"></span>
          School of Engineering, JNU Official Club
        </div>
        
        <h1 className="hero-title">
          Where Analytics <br />
          Meets Strategy. <br />
          <span className="gradient-text">Welcome to MC²</span>
        </h1>
        
        <p className="hero-description">
          Bridging the gap between academia and industry. We empower future leaders, solve complex modern business puzzles, and drive strategic growth for growing ventures.
        </p>

        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => handleScrollToSection('recruitment')}>
            Apply to Join <ArrowRight size={18} />
          </button>
          <button className="btn btn-secondary" onClick={() => handleScrollToSection('about')}>
            Learn More
          </button>
        </div>

        {/* Stats Section */}
        <div className="hero-stats">
          <div className="stat-card glass-card">
            <div className="stat-icon-wrapper purple-glow">
              <Users className="stat-icon" size={24} />
            </div>
            <div className="stat-number">
              <CountUp end={50} suffix="+" />
            </div>
            <div className="stat-label">Active Members</div>
          </div>
          
          <div className="stat-card glass-card">
            <div className="stat-icon-wrapper blue-glow">
              <Calendar className="stat-icon" size={24} />
            </div>
            <div className="stat-number">
              <CountUp end={10} suffix="+" />
            </div>
            <div className="stat-label">Events & Workshops</div>
          </div>

          <div className="stat-card glass-card">
            <div className="stat-icon-wrapper indigo-glow">
              <Target className="stat-icon" size={24} />
            </div>
            <div className="stat-number">
              <CountUp end={5} suffix="+" />
            </div>
            <div className="stat-label">Client Consults</div>
          </div>

          <div className="stat-card glass-card">
            <div className="stat-icon-wrapper green-glow">
              <BarChart2 className="stat-icon" size={24} />
            </div>
            <div className="stat-number">
              <CountUp end={2025} duration={1500} />
            </div>
            <div className="stat-label">Year Established</div>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll-indicator" onClick={() => handleScrollToSection('about')}>
        <div className="scroll-mouse">
          <span className="scroll-wheel"></span>
        </div>
        <p className="scroll-text">Scroll to explore</p>
      </div>
    </section>
  );
}
