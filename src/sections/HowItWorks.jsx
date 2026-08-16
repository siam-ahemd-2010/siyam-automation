import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Search, Code, Play } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "YOU EXPLAIN",
      desc: "Tell me what you currently do manually.",
      icon: MessageSquare
    },
    {
      num: "02",
      title: "I ANALYZE",
      desc: "We identify repetitive and rule-based steps.",
      icon: Search
    },
    {
      num: "03",
      title: "I BUILD",
      desc: "I develop a custom automation around the workflow.",
      icon: Code
    },
    {
      num: "04",
      title: "YOU RUN",
      desc: "The automation handles the repetitive process while human judgment remains where needed.",
      icon: Play
    }
  ];

  return (
    <section id="how-it-works" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">Simple Process</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            FROM REPETITIVE TASK TO WORKING AUTOMATION.
          </h2>
        </div>

        {/* 4 Steps Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-6 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-black font-mono text-cyan-400/40">{step.num}</span>
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <span className="text-[10px] font-mono text-slate-500">STAGE {step.num} COMPLETE</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}