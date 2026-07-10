import React from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'what-we-do', label: 'What We Do' },
    { id: 'departments', label: 'Departments' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'events', label: 'Events' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'recruitment', label: 'Recruitment' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleScrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      const elPos = elRect - bodyRect;
      window.scrollTo({
        top: elPos - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer-container">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo" onClick={handleScrollToTop}>
            <span className="footer-logo-symbol">MC²</span>
            <span className="footer-logo-text">Consulting Club</span>
          </div>
          <p className="footer-brand-desc">
            Bridging academia and industry. Shaping structural analysts, strategic thinkers, and visionary management leaders at the School of Engineering, JNU.
          </p>
        </div>

        <div className="footer-nav">
          <h4 className="footer-title">General Navigation</h4>
          <ul className="footer-links-grid">
            {navLinks.map(link => (
              <li key={link.id}>
                <button className="footer-link-btn" onClick={() => handleScrollToSection(link.id)}>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copy">
          <span>&copy; {new Date().getFullYear()} MC² (Management & Consulting Club), SoE, JNU. All rights reserved.</span>
          <div className="footer-sub-note">
            <Sparkles size={12} style={{ color: '#c084fc' }} />
            <span>Official student-run body established in 2025.</span>
          </div>
        </div>

        <button className="footer-back-to-top" onClick={handleScrollToTop} aria-label="Scroll back to top">
          Back to Top <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}
