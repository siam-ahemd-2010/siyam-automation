import React from 'react';
import { ArrowRight, Zap } from 'lucide-react';

export default function FinalCTA({ onOpenFinder }) {
  return (
    <section className="py-24 relative z-10 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative glass-panel rounded-3xl p-8 sm:p-14 border border-cyan-500/40 text-center shadow-2xl overflow-hidden">
          
          {/* Subtle Glow background */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative z-10 space-y-4 max-w-3xl mx-auto">
            
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto mb-2">
              <Zap className="w-6 h-6" />
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              STOP REPEATING THE WORK.
            </h2>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-cyan-400">
              START AUTOMATING THE WORKFLOW.
            </h3>

            <p className="text-base sm:text-lg text-slate-300 font-medium pt-2">
              You explain the process. I help identify the automation opportunity.
            </p>

            <div className="pt-6">
              <button
                onClick={onOpenFinder}
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-base px-8 py-4 rounded-xl shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all transform hover:-translate-y-0.5"
              >
                <span>FIND WHAT I CAN AUTOMATE</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}