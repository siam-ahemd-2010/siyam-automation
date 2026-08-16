import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Zap, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';

export default function BeforeAfter() {
  const [sliderVal, setSliderVal] = useState(50);

  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">Transformation Shift</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            FROM HOURS OF MANUAL WORK TO ONE AUTOMATED WORKFLOW.
          </h2>
          <p className="text-base text-slate-400">
            Drag the interactive divider below to compare manual repetitive overhead against execution.
          </p>
        </div>

        {/* Interactive Visual Comparison Slider */}
        <div className="max-w-4xl mx-auto">
          
          <div className="relative rounded-2xl glass-panel border border-sky-500/30 overflow-hidden shadow-2xl min-h-[420px]">
            
            {/* Split View Container */}
            <div className="grid grid-cols-1 md:grid-cols-2 h-full">
              
              {/* MANUAL BEFORE */}
              <div className="p-6 sm:p-8 bg-slate-950/80 space-y-6 border-b md:border-b-0 md:border-r border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">BEFORE AUTOMATION</h3>
                    <span className="text-xs font-mono text-red-400">Manual Process • High Time Overhead</span>
                  </div>
                </div>

                <ul className="space-y-3 text-sm text-slate-300 font-mono">
                  {[
                    "Open multiple browser tabs manually",
                    "Search and research websites one-by-one",
                    "Copy information string by string",
                    "Paste raw data into unformatted Excel",
                    "Repeat loop hundreds of times",
                    "Filter out broken links manually",
                    "Spend hours creating basic reports"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 p-2 rounded bg-slate-900/60 border border-slate-800">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* AUTOMATED AFTER */}
              <div className="p-6 sm:p-8 bg-sky-950/20 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">AFTER AUTOMATION</h3>
                    <span className="text-xs font-mono text-cyan-400">Single Script • Clean Execution</span>
                  </div>
                </div>

                <ul className="space-y-3 text-sm text-slate-200 font-mono">
                  {[
                    "Run Python Automation",
                    "→ Research & Parse Target Websites",
                    "→ Extract Data Points Automatically",
                    "→ Clean & Format Text Fields",
                    "→ Filter Errors & Duplicates",
                    "→ Export Structured Excel / JSON Report"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 p-2 rounded bg-slate-900/80 border border-cyan-500/20 text-cyan-300">
                      <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}