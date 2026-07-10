import React from 'react';
import { Layers, Cpu, Compass, Play, Megaphone, Palette, Search } from 'lucide-react';
import './Departments.css';

export default function Departments() {
  const depts = [
    {
      icon: <Layers size={22} />,
      name: "Consulting Division",
      focus: ["Framework Analysis", "Corporate advisory", "Business models"],
      description: "Our core division. Crafts strategic frameworks for live partner clients, evaluates market entry strategies, and prepares members for top-tier advisory interviews."
    },
    {
      icon: <Cpu size={22} />,
      name: "AI & Technology",
      focus: ["Web development", "Analytics pipelines", "AI agents"],
      description: "Spearheads digital assets, connects database operations (such as Supabase integrations), and automates repetitive administrative operations with code."
    },
    {
      icon: <Compass size={22} />,
      name: "Operations",
      focus: ["Logistics coordination", "Faculty liaison", "Timeline management"],
      description: "Ensures smooth coordination between different club teams, registers meeting archives, handles office resources, and coordinates room booking and administration."
    },
    {
      icon: <Play size={22} />,
      name: "Events",
      focus: ["Competition layout", "Anchor Coordination", "Orientation setup"],
      description: "Designs the logistics for flagship activities (e.g. Crossfade and Think to Thrive). Organizes inter-departmental workshops, networking mixers and orientation."
    },
    {
      icon: <Megaphone size={22} />,
      name: "Marketing",
      focus: ["Social campaigns", "Brand positioning", "PR relations"],
      description: "Owns the external brand of MC². Crafts digital copy, operates public channels (LinkedIn, Instagram), and designs outreach campaign metrics."
    },
    {
      icon: <Palette size={22} />,
      name: "Design",
      focus: ["Brand typography", "Social layouts", "Pitch decks"],
      description: "Breathes premium visual identity into everything we release. Builds elegant assets, deck configurations, and maintains website design aesthetics."
    },
    {
      icon: <Search size={22} />,
      name: "Research",
      focus: ["Market intelligence", "Socio-econ analysis", "Briefing notes"],
      description: "Feeds analytical data, does competitor landscape audits, builds market research briefs, and supplies other divisions with sector intelligence."
    }
  ];

  return (
    <section id="departments" className="depts-section">
      <div className="section-header">
        <span className="section-badge">How We Organize</span>
        <h2 className="section-title">Club Departments</h2>
        <p className="section-subtitle">
          Various functional divisions that cooperate to execute client deliverables, manage events, and develop members.
        </p>
      </div>

      <div className="grid-container grid-2 grid-3 depts-grid">
        {depts.map((d, index) => (
          <div key={index} className="dept-card glass-card">
            <div className="dept-header">
              <div className="dept-icon-circle">
                {d.icon}
              </div>
              <h3 className="dept-name">{d.name}</h3>
            </div>
            
            <p className="dept-description">{d.description}</p>
            
            <div className="dept-focus-container">
              {d.focus.map((f, i) => (
                <span key={i} className="focus-chip">
                  • {f}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
