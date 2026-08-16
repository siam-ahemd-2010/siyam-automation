import React from 'react';
import { whyUsCards } from '../data/siteData';
import { CheckCircle2 } from 'lucide-react';

export default function WhySiyam() {
  return (
    <section className="py-24 relative z-10 bg-slate-950/40 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">Engineering Approach</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            AUTOMATION SHOULD SOLVE A BUSINESS PROBLEM.
          </h2>
        </div>

        {/* 6 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUsCards.map((card, idx) => (
            <div
              key={idx}
              className="glass-card rounded-xl p-6 border border-slate-800 hover:border-cyan-500/30 transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
                <h3 className="text-base font-bold text-white">{card.title}</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed pl-8">
                {card.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}