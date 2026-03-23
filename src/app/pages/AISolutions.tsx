import React, { useState } from "react";
import { Brain, Network, Bot, Zap, ArrowRight, BarChart } from "lucide-react";

export default function AISolutions() {
  const [employees, setEmployees] = useState(500);
  const [hoursSaved, setHoursSaved] = useState(10);
  const hourlyRate = 65;
  const roi = (employees * hoursSaved * 52 * hourlyRate).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  return (
    <div className="w-full bg-white pb-24">
      {/* Hero */}
      <section className="bg-slate-900 text-white pt-24 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-700/40 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/50 border border-blue-500/30 text-blue-300 text-sm font-medium mb-8">
              Mishu AI Practice
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Operationalize Enterprise Artificial Intelligence
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-10">
              Move beyond proof-of-concept. Deploy secure, compliant, and scalable AI solutions that drive measurable ROI across your value chain.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-sm text-base font-semibold transition-all shadow-lg hover:-translate-y-0.5 inline-flex items-center gap-2">
              Assess Your AI Readiness <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Generative AI", desc: "Custom LLM deployment and fine-tuning using enterprise data within secure VPCs.", icon: <Brain /> },
            { title: "Machine Learning", desc: "Predictive models for demand forecasting, dynamic pricing, and risk management.", icon: <Network /> },
            { title: "Intelligent Automation", desc: "RPA augmented with computer vision and NLP to automate complex document workflows.", icon: <Bot /> },
            { title: "AI Strategy", desc: "Governance frameworks, ethics guidelines, and vendor selection for enterprise AI.", icon: <Zap /> }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-sm shadow-xl border border-slate-100 flex flex-col">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-sm flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-32 bg-slate-50 mt-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Quantify the Value of AI</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Enterprise AI isn't an IT experiment; it's a strategic investment. Use our preliminary calculator to estimate the annual cost savings of deploying custom automation models.
              </p>
              
              <div className="space-y-8 bg-white p-8 rounded-sm border border-slate-200 shadow-sm">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-bold text-slate-700">Number of Employees Impacted</label>
                    <span className="text-sm font-bold text-blue-600">{employees}</span>
                  </div>
                  <input 
                    type="range" min="10" max="5000" step="10" 
                    value={employees} onChange={(e) => setEmployees(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-bold text-slate-700">Hours Saved per Employee/Week</label>
                    <span className="text-sm font-bold text-blue-600">{hoursSaved} hrs</span>
                  </div>
                  <input 
                    type="range" min="1" max="20" step="1" 
                    value={hoursSaved} onChange={(e) => setHoursSaved(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
                <div className="text-xs text-slate-500 italic">
                  *Assumes an average fully-loaded hourly rate of ${hourlyRate}.
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-sm p-12 text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10"><BarChart size={120} /></div>
              <div className="relative z-10">
                <div className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">Estimated Annual Savings</div>
                <div className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">{roi}</div>
                <p className="text-slate-400 leading-relaxed mb-8">
                  This represents pure operational savings, excluding revenue generated from AI-driven net-new capabilities.
                </p>
                <button className="bg-white hover:bg-slate-100 text-slate-900 w-full py-4 rounded-sm text-base font-bold transition-colors">
                  Request a Detailed TCO Analysis
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
