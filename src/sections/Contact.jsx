import React, { useState } from 'react';
import { Loader2, CheckCircle2, Send } from 'lucide-react';

export default function Contact({ initialData }) {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    website: '',
    whatsApp: '',
    businessType: initialData?.businessType || 'Shopify',
    workflowDescription: initialData?.taskText || ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("https://formspree.io/f/xjybeprq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert("Something went wrong! Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Submission failed. Check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10 bg-slate-950/80 border-t border-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">Direct Inquiry</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            HAVE A REPETITIVE WORKFLOW?
          </h2>
          <p className="text-base text-slate-400">
            Tell me what you currently do manually. Let&apos;s explore what can realistically be automated.
          </p>
        </div>

        {/* Contact Form Box */}
        <div className="glass-panel rounded-2xl p-6 sm:p-10 border border-sky-500/30 shadow-2xl">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white">WORKFLOW REQUEST RECEIVED</h3>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                Thank you for providing your workflow details. I will review the process parameters and reach out shortly to discuss potential automation viability.
              </p>
              <button
                onClick={() => {
                  setFormData({
                    name: '',
                    businessName: '',
                    email: '',
                    website: '',
                    whatsApp: '',
                    businessType: 'Shopify',
                    workflowDescription: ''
                  });
                  setSubmitted(false);
                }}
                className="mt-4 px-6 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-cyan-400 hover:bg-slate-800 transition-all"
              >
                Submit Another Workflow
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Full Name"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-2">Business Name</label>
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    placeholder="Company or Brand Name"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@business.com"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-2">Website</label>
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://yourwebsite.com"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-2">WhatsApp / Telegram (Optional)</label>
                  <input
                    type="text"
                    name="whatsApp"
                    value={formData.whatsApp}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-2">Business Category</label>
                  <select
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors"
                  >
                    <option value="Shopify">Shopify</option>
                    <option value="E-commerce">E-commerce</option>
                    <option value="SEO / Outreach">SEO / Outreach</option>
                    <option value="Lead Generation">Lead Generation</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="SaaS">SaaS</option>
                    <option value="Agency">Agency</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-2">Workflow Description *</label>
                <textarea
                  rows={4}
                  name="workflowDescription"
                  required
                  value={formData.workflowDescription}
                  onChange={handleChange}
                  placeholder="Describe your current manual steps (e.g. tools used, data gathered, frequency...)"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-base transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing Submission...</span>
                  </>
                ) : (
                  <>
                    <span>REQUEST AUTOMATION ASSESSMENT</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-400">
                No obligation. Just explain the workflow.
              </p>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}