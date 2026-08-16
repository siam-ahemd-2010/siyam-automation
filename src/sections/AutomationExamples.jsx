import React from 'react';
import { motion } from 'framer-motion';
import { projectExamples } from '../data/siteData';
import { ArrowRight, Terminal, CheckCircle2 } from 'lucide-react';

export default function AutomationExamples({ onSelectProject }) {
  return (
    <section id="automations" className="py-24 relative z-10 bg-slate-950/50 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">Practical Demonstration</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            REAL WORKFLOWS. REAL AUTOMATION.
          </h2>
          <p className="text-base text-slate-400">
            Explore functional workflow architecture built to eliminate repetitive browser and data overhead.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectExamples.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -4 }}
              className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 rounded uppercase">
                    {project.tag}
                  </span>
                  <Terminal className="w-4 h-4 text-slate-500" />
                </div>

                <h3 className="text-xl font-bold text-white mb-4">{project.title}</h3>

                <div className="space-y-3 mb-6 font-mono text-xs">
                  <div className="p-3 bg-slate-900/90 rounded-lg border border-slate-800">
                    <span className="text-slate-500 block mb-0.5">INPUT:</span>
                    <span className="text-slate-200 font-sans text-sm">{project.input}</span>
                  </div>

                  <div className="p-3 bg-slate-900/90 rounded-lg border border-slate-800">
                    <span className="text-cyan-400 block mb-1">AUTOMATION STEPS:</span>
                    <ul className="space-y-1 font-sans text-xs text-slate-300">
                      {project.automationSteps.slice(0, 3).map((step, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 bg-slate-900/90 rounded-lg border border-slate-800">
                    <span className="text-slate-500 block mb-0.5">OUTPUT:</span>
                    <span className="text-emerald-400 font-sans text-sm">{project.output}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onSelectProject(project)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-400 font-semibold text-sm transition-all"
              >
                <span>View Full Automation Blueprint</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}