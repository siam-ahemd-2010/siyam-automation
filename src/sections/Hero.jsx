import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Database, Globe, Cpu } from 'lucide-react';
import WorkflowAnimation from '../components/WorkflowAnimation';

export default function Hero({ onOpenFinder, onExplore }) {
  const trustBadges = ['Python', 'Playwright', 'Selenium', 'Web Scraping', 'Data Automation'];

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-wider uppercase shadow-[0_0_15px_rgba(56,189,248,0.15)]">
            <Cpu className="w-3.5 h-3.5 animate-pulse" />
            <span>PYTHON • WEB • BUSINESS AUTOMATION</span>
          </div>
        </motion.div>

        {/* Main Headlines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center max-w-4xl mx-auto space-y-3"
        >
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            STOP DOING REPETITIVE WORK MANUALLY.
          </h1>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
            LET AUTOMATION HANDLE IT.
          </h2>
        </motion.div>

        {/* Subtitles & Descriptions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center max-w-3xl mx-auto mt-6 space-y-4"
        >
          <p className="text-base sm:text-lg text-slate-200 font-medium leading-relaxed">
            I build custom Python and web automation solutions that turn repetitive business workflows into faster, more reliable processes.
          </p>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            From Shopify and e-commerce research to web data collection, lead generation, browser automation, SEO research, and Excel reporting — tell me what you do manually, and let&apos;s explore what can be automated.
          </p>
        </motion.div>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
        >
          <button
            onClick={onOpenFinder}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-base px-7 py-3.5 rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all transform hover:-translate-y-0.5"
          >
            <span>Find What I Can Automate</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={onExplore}
            className="w-full sm:w-auto flex items-center justify-center gap-2 glass-panel hover:bg-slate-800/80 text-slate-200 font-semibold text-base px-7 py-3.5 rounded-xl border border-slate-700 hover:border-slate-500 transition-all"
          >
            <span>Explore Automation</span>
          </button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-mono text-slate-400"
        >
          <span className="text-slate-500 mr-2">TECH STACK:</span>
          {trustBadges.map((badge) => (
            <span
              key={badge}
              className="px-3 py-1 rounded-md bg-slate-900/90 border border-slate-800 text-slate-300"
            >
              {badge}
            </span>
          ))}
        </motion.div>

        {/* Hero Interactive Control Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 max-w-5xl mx-auto"
        >
          <WorkflowAnimation />
        </motion.div>

      </div>
    </section>
  );
}