import React from 'react';
import { siteConfig } from '../data/siteData';
import { Terminal, Code, Cpu, Database } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-panel rounded-2xl p-8 sm:p-12 border border-sky-500/30 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Owner Intro Badge */}
            <div className="lg:col-span-4 space-y-4 text-center lg:text-left">
              <div className="w-24 h-24 mx-auto lg:mx-0 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-cyan-400">
                  <Terminal className="w-10 h-10" />
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-extrabold text-white">HI, I&apos;M {siteConfig.owner.toUpperCase()}.</h2>
                <p className="text-xs font-mono text-cyan-400 mt-1 uppercase tracking-wider">
                  {siteConfig.role}
                </p>
              </div>

              <div className="pt-2">
                <span className="inline-block px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-xs font-mono">
                  Python • Web • Data Automation
                </span>
              </div>
            </div>

            {/* Narrative Content */}
            <div className="lg:col-span-8 space-y-5 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                I build practical automation solutions for repetitive business workflows.
              </p>
              <p className="text-slate-400">
                My work focuses on Python automation, browser automation, web scraping, data extraction, website research, e-commerce workflows, lead generation, SEO research, and Excel/data automation.
              </p>
              <p className="text-slate-400">
                I enjoy taking a repetitive manual process and turning it into a structured workflow that can be executed more efficiently.
              </p>

              {/* Methodology Flow */}
              <div className="pt-4 border-t border-slate-800/80">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block mb-3">
                  MY WORKFLOW APPROACH
                </span>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300">
                  <span className="bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800">UNDERSTAND THE PROBLEM</span>
                  <span className="text-cyan-400">→</span>
                  <span className="bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800">ANALYZE WORKFLOW</span>
                  <span className="text-cyan-400">→</span>
                  <span className="bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800">IDENTIFY OPPORTUNITIES</span>
                  <span className="text-cyan-400">→</span>
                  <span className="bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800">BUILD SOLUTION</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}