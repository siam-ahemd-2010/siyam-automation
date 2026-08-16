import React from 'react';
import { solutionsData } from '../data/siteData';
import AutomationCard from '../components/AutomationCard';

export default function Solutions({ onSelectSolution }) {
  return (
    <section id="solutions" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">Core Expertise</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            WHAT CAN I AUTOMATE?
          </h2>
          <p className="text-base text-slate-400">
            I build automation around your actual workflow — not generic one-size-fits-all software.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutionsData.map((data) => (
            <AutomationCard
              key={data.id}
              data={data}
              onSelect={onSelectSolution}
            />
          ))}
        </div>

      </div>
    </section>
  );
}