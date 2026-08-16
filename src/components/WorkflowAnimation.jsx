import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Database, Globe, FileSpreadsheet, Play, CheckCircle, RefreshCw, Layers } from 'lucide-react';

export default function WorkflowAnimation() {
  const [activeStep, setActiveStep] = useState(0);

  const pipeline = [
    { label: "INPUT", detail: "Target URL / Domain List" },
    { label: "ENGINE", detail: "Playwright / Python Script" },
    { label: "EXTRACT", detail: "HTML & Data Parsing" },
    { label: "PROCESS", detail: "Clean & Format Matrix" },
    { label: "OUTPUT", detail: "Excel (.xlsx) / JSON Schema" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % pipeline.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [pipeline.length]);

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-sky-500/20 shadow-2xl relative overflow-hidden">
      
      {/* Visual Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-2 font-mono text-xs text-slate-400">automation_control_center.py</span>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/20">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          STATUS: ENGINE ACTIVE
        </div>
      </div>

      {/* Manual vs Automated Graphic */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Manual Side (Small visually muted) */}
        <div className="lg:col-span-4 bg-slate-900/80 rounded-xl p-4 border border-slate-800 space-y-3 opacity-60">
          <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase block">Manual Workflow</span>
          <div className="flex flex-col gap-2 text-xs font-mono text-slate-300">
            <div className="p-2 bg-slate-950 rounded border border-slate-800 flex items-center justify-between">
              <span>1. Manual Browser Search</span>
              <Globe className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="p-2 bg-slate-950 rounded border border-slate-800 flex items-center justify-between">
              <span>2. Manual Copy-Paste</span>
              <Layers className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="p-2 bg-slate-950 rounded border border-slate-800 flex items-center justify-between">
              <span>3. Spreadsheet Editing</span>
              <FileSpreadsheet className="w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>
          <span className="text-[11px] text-red-400 font-mono block text-right">~ 4 to 6 Hours Daily</span>
        </div>

        {/* Automated Engine Pipeline */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">Automated Pipeline</span>
            <span className="text-[11px] text-emerald-400 font-mono">⚡ ~ 45 Seconds Execution</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {pipeline.map((step, idx) => {
              const isActive = activeStep === idx;
              const isPast = activeStep > idx;

              return (
                <div
                  key={step.label}
                  className={`p-3 rounded-xl border text-center transition-all duration-300 ${
                    isActive
                      ? 'bg-sky-500/20 border-cyan-400 shadow-[0_0_15px_rgba(56,189,248,0.3)] scale-105'
                      : isPast
                      ? 'bg-slate-900/90 border-emerald-500/40 text-emerald-300'
                      : 'bg-slate-900/50 border-slate-800 text-slate-500'
                  }`}
                >
                  <div className="flex justify-center mb-1.5">
                    {isPast ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    ) : isActive ? (
                      <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin" />
                    ) : (
                      <Play className="w-4 h-4 text-slate-600" />
                    )}
                  </div>
                  <div className="font-mono font-bold text-xs mb-0.5">{step.label}</div>
                  <div className="text-[9px] text-slate-400 truncate">{step.detail}</div>
                </div>
              );
            })}
          </div>

          {/* Terminal Code Snippet Preview */}
          <div className="bg-[#030712] rounded-xl p-3 border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1">
            <div className="text-slate-500 flex justify-between">
              <span>// Processing real-time stream...</span>
              <span>Python 3.11</span>
            </div>
            <div className="text-cyan-400">
              &gt; exec_pipeline(target=&quot;workflow_config.json&quot;)
            </div>
            <div className="text-emerald-400">
              [SUCCESS] Parsed 240 records → Exported to output_data.xlsx
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}