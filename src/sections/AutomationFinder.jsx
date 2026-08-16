import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Loader2, ArrowRight, HelpCircle } from 'lucide-react';

export default function AutomationFinder({ onRequestAssessment }) {
  const [businessType, setBusinessType] = useState('Shopify');
  const [taskText, setTaskText] = useState('');
  const [frequency, setFrequency] = useState('Daily');
  const [peopleCount, setPeopleCount] = useState('Just me');
  const [selectedTools, setSelectedTools] = useState(['Excel', 'Browser']);

  const [analyzing, setAnalyzing] = useState(false);
  const [resultReady, setResultReady] = useState(false);

  const toolsList = ['Excel', 'Google Sheets', 'Shopify', 'Browser', 'Website', 'CRM', 'Email', 'API'];

  const toggleTool = (tool) => {
    if (selectedTools.includes(tool)) {
      setSelectedTools(selectedTools.filter(t => t !== tool));
    } else {
      setSelectedTools([...selectedTools, tool]);
    }
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    setAnalyzing(true);
    setResultReady(false);

    setTimeout(() => {
      setAnalyzing(false);
      setResultReady(true);
    }, 1200);
  };

  return (
    <section id="finder" className="py-24 relative z-10 bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">Interactive Evaluator</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            NOT SURE WHAT CAN BE AUTOMATED?
          </h2>
          <p className="text-base text-slate-400">
            Tell me what you currently do manually.
          </p>
        </div>

        {/* Finder Container */}
        <div className="glass-panel rounded-2xl p-6 sm:p-10 border border-sky-500/30 shadow-2xl">
          <form onSubmit={handleAnalyze} className="space-y-8">
            
            {/* Q1: Business Type */}
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-3">
                1. What type of business do you run?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {['Shopify', 'E-commerce', 'SEO / Outreach', 'Lead Generation', 'Digital Marketing', 'SaaS', 'Agency', 'Other'].map((b) => (
                  <button
                    type="button"
                    key={b}
                    onClick={() => setBusinessType(b)}
                    className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition-all border text-center ${
                      businessType === b
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Q2: Task description */}
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-2">
                2. What repetitive task takes the most time?
              </label>
              <textarea
                rows={3}
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
                placeholder="E.g. I check competitor websites every morning and copy product prices into Excel."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3.5 text-slate-200 text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                required
              />
            </div>

            {/* Q3 & Q4 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-3">
                  3. How often do you do this?
                </label>
                <div className="space-y-2">
                  {['Multiple times a day', 'Daily', 'Several times a week', 'Weekly', 'Monthly'].map((f) => (
                    <button
                      type="button"
                      key={f}
                      onClick={() => setFrequency(f)}
                      className={`w-full text-left px-3.5 py-2 rounded-lg text-xs font-medium border transition-all ${
                        frequency === f
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                          : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-3">
                  4. How many people perform this task?
                </label>
                <div className="space-y-2">
                  {['Just me', '2–5', '6–10', '10+'].map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => setPeopleCount(p)}
                      className={`w-full text-left px-3.5 py-2 rounded-lg text-xs font-medium border transition-all ${
                        peopleCount === p
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                          : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Q5: Tools involved */}
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-3">
                5. Which tools are involved?
              </label>
              <div className="flex flex-wrap gap-2">
                {toolsList.map((tool) => {
                  const isChecked = selectedTools.includes(tool);
                  return (
                    <button
                      type="button"
                      key={tool}
                      onClick={() => toggleTool(tool)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                        isChecked
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                          : 'bg-slate-900/50 border-slate-800 text-slate-500'
                      }`}
                    >
                      {tool} {isChecked ? '✓' : '+'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Evaluate Button */}
            {!resultReady && (
              <button
                type="submit"
                disabled={analyzing}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-base transition-all shadow-lg shadow-cyan-500/20"
              >
                {analyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>ANALYZING WORKFLOW...</span>
                  </>
                ) : (
                  <>
                    <span>Evaluate Workflow Potential</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            )}

          </form>

          {/* Evaluation Result View */}
          {resultReady && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 pt-8 border-t border-slate-800 space-y-6"
            >
              <div className="p-4 bg-slate-900/90 rounded-xl border border-cyan-500/30">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-3">
                  POTENTIAL AUTOMATION AREAS IDENTIFIED
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-200">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-cyan-400" />
                    <span>Research Execution</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-cyan-400" />
                    <span>Data Collection</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-cyan-400" />
                    <span>Browser Automation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-cyan-400" />
                    <span>Data Processing & Excel Reporting</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  onClick={() => onRequestAssessment({ businessType, taskText, frequency, peopleCount, selectedTools })}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-sm hover:from-cyan-400 hover:to-blue-500 transition-all shadow-md"
                >
                  <span>REQUEST A FREE WORKFLOW ASSESSMENT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-[11px] text-slate-400 leading-tight max-w-xs text-center sm:text-left">
                  This is an initial opportunity assessment. Final automation feasibility depends on the actual workflow, tools, access, rules, and technical requirements.
                </p>
              </div>
            </motion.div>
          )}

        </div>

      </div>
    </section>
  );
}