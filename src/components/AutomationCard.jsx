import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Store, Globe, Users, Cpu, FileSpreadsheet, ArrowRight } from 'lucide-react';

const iconMap = {
  shopify: ShoppingBag,
  ecommerce: Store,
  seo: Globe,
  leadgen: Users,
  browser: Cpu,
  excel: FileSpreadsheet
};

export default function AutomationCard({ data, onSelect }) {
  const IconComponent = iconMap[data.id] || Cpu;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="glass-card rounded-xl p-6 relative group border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Icon & Title */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all">
            <IconComponent className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase bg-slate-900 px-2 py-1 rounded border border-slate-800">
            MODULE
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
          {data.title}
        </h3>
        <p className="text-xs text-cyan-400/80 mb-5 font-mono">{data.subtitle}</p>

        {/* Bullet List */}
        <ul className="space-y-2 mb-6">
          {data.items.map((item, idx) => (
            <li key={idx} className="flex items-center gap-2 text-sm text-slate-300">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Button */}
      <button
        onClick={() => onSelect(data)}
        className="w-full flex items-center justify-between pt-4 border-t border-slate-800/80 text-xs font-semibold text-slate-400 group-hover:text-cyan-400 transition-colors"
      >
        <span>Explore Workflow</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </motion.div>
  );
}