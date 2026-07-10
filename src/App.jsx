import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhatWeDo from './components/WhatWeDo';
import Departments from './components/Departments';
import Leadership from './components/Leadership';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Recruitment from './components/Recruitment';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="mc2-app-container">
      {/* Navigation menu */}
      <Navbar />

      {/* Hero section with counts */}
      <Hero />

      {/* Main dividers & content flows */}
      <main className="content-layout-wrapper">
        {/* Core club metrics, story, vision */}
        <About />

        {/* Divisions of work */}
        <WhatWeDo />

        {/* Organizational layout */}
        <Departments />

        {/* Leaders card profiles */}
        <Leadership />

        {/* Flagship logs / orientations timeline */}
        <Events />

        {/* Filterable slideshow galleries */}
        <Gallery />

        {/* Ontake inputs form & collapsible FAQs */}
        <Recruitment />

        {/* Message dispatchers */}
        <Contact />
      </main>

      {/* Credits, links, copyright footer */}
      <Footer />
    </div>
  );
}
