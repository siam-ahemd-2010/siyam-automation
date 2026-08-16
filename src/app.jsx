import React, { useState } from 'react';
import BackgroundCanvas from './components/BackgroundCanvas';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Hero from './sections/Hero';
import Problem from './sections/Problem';
import Solutions from './sections/Solutions';
import AutomationExamples from './sections/AutomationExamples';
import BeforeAfter from './sections/BeforeAfter';
import AutomationFinder from './sections/AutomationFinder';
import HowItWorks from './sections/HowItWorks';
import WhySiyam from './sections/WhySiyam';
import About from './sections/About';
import TechStack from './sections/TechStack';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';
import FinalCTA from './sections/FinalCTA';

import ProjectModal from './components/ProjectModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [assessmentData, setAssessmentData] = useState(null);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestAssessment = (data) => {
    setAssessmentData(data);
    scrollToSection('contact');
  };

  return (
    <div className="relative min-h-screen bg-[#05070D] text-slate-100 overflow-x-hidden selection:bg-cyan-500 selection:text-black">
      
      {/* Background canvas effects */}
      <BackgroundCanvas />

      {/* Navigation */}
      <Navbar onOpenFinder={() => scrollToSection('finder')} />

      {/* Page Sections */}
      <main className="relative z-10">
        <Hero
          onOpenFinder={() => scrollToSection('finder')}
          onExplore={() => scrollToSection('solutions')}
        />

        <Problem />

        <Solutions
          onSelectSolution={() => scrollToSection('finder')}
        />

        <AutomationExamples
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <BeforeAfter />

        <AutomationFinder
          onRequestAssessment={handleRequestAssessment}
        />

        <HowItWorks />

        <WhySiyam />

        <About />

        <TechStack />

        <FAQ />

        <Contact initialData={assessmentData} />

        <FinalCTA onOpenFinder={() => scrollToSection('finder')} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Blueprint Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onCTA={() => scrollToSection('contact')}
      />

    </div>
  );
}