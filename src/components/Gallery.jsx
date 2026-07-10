import React, { useState } from 'react';
import { Maximize2, Plus, Sparkles, X, Target, Users, BookOpen } from 'lucide-react';
import './Gallery.css';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'orientation', label: 'Orientations' },
    { id: 'bootcamp', label: 'Bootcamps' },
    { id: 'competitions', label: 'Competitions' }
  ];

  const galleryItems = [
    {
      id: 1,
      category: 'orientation',
      title: 'SoE Orientation Lecture',
      desc: 'Introducing freshman students to professional frameworks and structure strategies.',
      date: 'January 2025',
      icon: <Users size={32} />,
      bg: 'linear-gradient(135deg, rgba(168, 85, 247, 0.45) 0%, rgba(99, 102, 241, 0.25) 100%)'
    },
    {
      id: 2,
      category: 'bootcamp',
      title: 'Think to Thrive Bootcamp',
      desc: 'Hands-on session cracking financial cases, guesstimates, and operations problems.',
      date: 'Feb 2025',
      icon: <BookOpen size={32} />,
      bg: 'linear-gradient(135deg, rgba(99, 102, 241, 0.45) 0%, rgba(59, 130, 246, 0.25) 100%)'
    },
    {
      id: 3,
      category: 'competitions',
      title: 'Crossfade Cultural Clash',
      desc: 'Flagship inter-club contest showing structural management and operational versatility.',
      date: 'November 2024',
      icon: <Sparkles size={32} />,
      bg: 'linear-gradient(135deg, rgba(244, 114, 182, 0.45) 0%, rgba(139, 92, 246, 0.25) 100%)'
    },
    {
      id: 4,
      category: 'bootcamp',
      title: 'Guesstimate Workshop',
      desc: 'Deep-dive session teaching quantitative estimation techniques and rapid prototyping math models.',
      date: 'March 2025',
      icon: <Target size={32} />,
      bg: 'linear-gradient(135deg, rgba(59, 130, 246, 0.45) 0%, rgba(16, 185, 129, 0.25) 100%)'
    },
    {
      id: 5,
      category: 'orientation',
      title: 'Inter-Department Mixer',
      desc: 'Networking event allowing members from all departments to sync and brainstorm ideas.',
      date: 'April 2025',
      icon: <Users size={32} />,
      bg: 'linear-gradient(135deg, rgba(16, 185, 129, 0.45) 0%, rgba(99, 102, 241, 0.25) 100%)'
    },
    {
      id: 6,
      category: 'competitions',
      title: 'Mock Case Study Challenge',
      desc: 'Intra-club tournament evaluating market entry decks for a hypothetical EV startup.',
      date: 'May 2025',
      icon: <Target size={32} />,
      bg: 'linear-gradient(135deg, rgba(245, 158, 11, 0.45) 0%, rgba(236, 72, 153, 0.25) 100%)'
    }
  ];

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" className="gallery-section">
      <div className="section-header">
        <span className="section-badge">Gallery & Highlights</span>
        <h2 className="section-title">Visual Portfolio</h2>
        <p className="section-subtitle">
          Take a look at the workshops, team meetups, and interactive competition structures that shape our club culture.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="gallery-filters">
        {categories.map((c) => (
          <button
            key={c.id}
            className={`filter-tab ${filter === c.id ? 'active' : ''}`}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="gallery-grid">
        {filteredItems.map((item) => (
          <div 
            key={item.id} 
            className="gallery-card glass-card"
            onClick={() => setLightboxItem(item)}
          >
            <div className="gallery-visual-box" style={{ background: item.bg }}>
              <div className="gallery-icon-wrap">
                {item.icon}
              </div>
              <div className="gallery-overlay">
                <span className="overlay-action">
                  <Maximize2 size={20} /> Inspect Slide
                </span>
              </div>
            </div>
            
            <div className="gallery-info">
              <span className="gallery-cat-tag">{item.category}</span>
              <h3 className="gallery-item-title">{item.title}</h3>
              <p className="gallery-item-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="lightbox-backdrop" onClick={() => setLightboxItem(null)}>
          <div className="lightbox-content glass-card" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightboxItem(null)}>
              <X size={24} />
            </button>
            
            <div className="lightbox-visual" style={{ background: lightboxItem.bg }}>
              <div className="lightbox-icon-reveal">
                {lightboxItem.icon}
              </div>
            </div>
            
            <div className="lightbox-details">
              <div className="lightbox-meta">
                <span className="gallery-cat-tag">{lightboxItem.category}</span>
                <span className="lightbox-date">{lightboxItem.date}</span>
              </div>
              <h3 className="lightbox-title">{lightboxItem.title}</h3>
              <p className="lightbox-desc">{lightboxItem.desc}</p>
              
              <div className="lightbox-placeholder-note">
                <Sparkles size={16} style={{ color: '#c084fc', marginRight: '6px' }} />
                <span>Full resolution media index (pending official photo uploads).</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
