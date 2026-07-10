import React from 'react';
import { Calendar, Users, Award, Zap } from 'lucide-react';
import './Events.css';

export default function Events() {
  const events = [
    {
      title: "Club Orientation 2025",
      date: "Spring 2025",
      role: "Official Introduction",
      description: "A joint orientation for all School of Engineering clubs. MC² introduced active-problem classes, consulting career roadmap sessions, and recruiting phases to a massive batch of prospective engineering students.",
      impact: "150+ Attended",
      type: "Official",
      icon: <Users size={18} />
    },
    {
      title: "Think to Thrive",
      date: "Academic Term",
      role: "Analytical Bootcamp",
      description: "Our flagship training event. Introduced core case solving blocks, MECE (Mutually Exclusive, Collectively Exhaustive) structuring methods, and mock strategy challenges, testing students' ability to solve corporate bottlenecks on the fly.",
      impact: "70+ Active Participants",
      type: "Flagship",
      icon: <Award size={18} />
    },
    {
      title: "Crossfade (Unofficial Flagship)",
      date: "Founding Phase",
      role: "Vanguard Event",
      description: "Conducted unofficially by the founding team to prove management capabilities before MC² received official university recognition. The goal: determine the 'Best Cultural Club of JNU'. Teams of 10 from each cultural club competed outside their domain (e.g., Music club in drama sessions). Versatility was mandatory. The event solidified the founders' tactical execution.",
      impact: "40+ Elite Competitors | Key Flagship",
      type: "Unofficial",
      icon: <Zap size={18} />
    }
  ];

  return (
    <section id="events" className="events-section">
      <div className="section-header">
        <span className="section-badge">Our Footprint</span>
        <h2 className="section-title">Events & Timeline</h2>
        <p className="section-subtitle">
          Explore the academic orientation sessions, strategic workshops, and cultural challenges that define MC²'s legacy.
        </p>
      </div>

      <div className="timeline-container">
        {events.map((e, index) => (
          <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
            <div className="timeline-dot-wrapper">
              <div className="timeline-dot"></div>
            </div>
            
            <div className="timeline-card glass-card">
              <div className="event-tag-row">
                <span className={`event-type-badge ${e.type.toLowerCase()}-tag`}>
                  {e.type}
                </span>
                <span className="event-date">
                  <Calendar size={12} style={{ marginRight: '4px' }} />
                  {e.date}
                </span>
              </div>
              
              <h3 className="event-title">{e.title}</h3>
              <h4 className="event-role-title">{e.role}</h4>
              <p className="event-desc">{e.description}</p>
              
              <div className="event-impact">
                <span className="impact-label">Impact metrics:</span>
                <span className="impact-value">{e.impact}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
