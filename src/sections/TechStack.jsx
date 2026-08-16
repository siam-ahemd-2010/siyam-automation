import React from 'react';
import { techStackData } from '../data/siteData';
import { Cpu, CheckCircle } from 'lucide-react';

export default function TechStack() {
  return (
    <section className="py-20 relative z-10 bg-slate-950/50 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">Technical Ecosystem</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            TOOLS I BUILD WITH
          </h2>
        </div>

        {/* Technologies Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {techStackData.map((item) => (
            <div
              key={item.name}
              className="glass-card rounded-xl p-4 border border-slate-800/80 hover:border-cyan-500/40 transition-all group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <Cpu className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                <span className="text-[9px] font-mono text-slate-500 uppercase">{item.category}</span>
              </div>
              <span className="font-bold text-white text-sm font-mono group-hover:text-cyan-300 transition-colors">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        {/* Clean Credibility Box */}
        <div className="mt-12 glass-panel rounded-xl p-6 border border-slate-800 text-center max-w-3xl mx-auto">
          <h3 className="text-white font-bold text-base mb-2">Hands-On Automation Projects & Practical Workflow Systems</h3>
          <p className="text-slate-400 text-xs leading-relaxed">
            All capabilities showcased on this platform are derived from hands-on functional development, self-built automation frameworks, and continuous workflow testing.
          </p>
        </div>

      </div>
    </section>
  );
}