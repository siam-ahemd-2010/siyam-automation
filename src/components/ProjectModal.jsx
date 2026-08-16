import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ProjectModal({ project, onClose, onCTA }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Overlay Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl glass-panel rounded-2xl border border-sky-500/30 p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-slate-800 pb-4 mb-6">
            <div>
              <span className="inline-block px-2.5 py-1 text-[11px] font-mono font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 rounded mb-2">
                {project.tag}
              </span>
              <h3 className="text-2xl font-bold text-white">{project.title}</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Details */}
          <div className="space-y-6 text-sm">
            <div>
              <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-1">Overview</h4>
              <p className="text-slate-300 leading-relaxed">{project.details}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 bg-slate-900/80 rounded-xl border border-slate-800">
                <span className="text-xs font-mono text-cyan-400 block mb-1">Target Input</span>
                <span className="text-slate-200 font-medium">{project.input}</span>
              </div>
              <div className="p-3.5 bg-slate-900/80 rounded-xl border border-slate-800">
                <span className="text-xs font-mono text-cyan-400 block mb-1">Structured Output</span>
                <span className="text-slate-200 font-medium">{project.output}</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-3">Automation Execution Pipeline</h4>
              <ul className="space-y-2.5">
                {project.automationSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-300 bg-slate-900/40 p-2.5 rounded-lg border border-slate-800/60">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom CTAs */}
          <div className="mt-8 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 text-sm font-medium transition-all"
            >
              Close Preview
            </button>
            <button
              onClick={() => {
                onClose();
                onCTA();
              }}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-semibold text-sm hover:from-cyan-400 hover:to-blue-500 transition-all shadow-md"
            >
              <span>Build Similar Automation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}