import React from 'react';
import { motion } from 'framer-motion';
import { problemAreas } from '../data/siteData';
import { Search, ShoppingBag, TrendingUp, Users, Copy, FileSpreadsheet, Database, Globe } from 'lucide-react';

const iconComponents = {
  Search,
  ShoppingBag,
  TrendingUp,
  Users,
  Copy,
  FileSpreadsheet,
  Database,
  Globe
};

export default function Problem() {
  return (
    <section className="py-20 relative z-10 border-t border-slate-900 bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">The Problem</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            YOUR BUSINESS MAY BE SPENDING HOURS ON WORK A MACHINE COULD HANDLE.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Repetitive work can quietly consume hours every week. Researching websites, collecting product data, checking competitors, copying information, processing spreadsheets, and repeating browser tasks can all become time-consuming when done manually.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {problemAreas.map((item, index) => {
            const IconComp = iconComponents[item.icon] || Globe;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-xl p-5 border border-slate-800/80 hover:border-cyan-500/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/30 transition-colors mb-4">
                  <IconComp className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1.5 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}