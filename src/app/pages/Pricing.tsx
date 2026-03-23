import React, { useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { NavLink } from "react-router";

export default function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");

  const plans = [
    {
      name: "Advisory Retainer",
      desc: "Strategic guidance for IT leadership and architecture boards.",
      price: billing === "annual" ? "$4,500" : "$5,000",
      period: "/month",
      features: [
        "10 hours/mo of Senior Partner consulting",
        "Quarterly tech-stack audits",
        "Vendor negotiation support",
        "Direct Slack access to engineering leads"
      ]
    },
    {
      name: "Dedicated Squad",
      desc: "A fully autonomous engineering team integrated into your workflow.",
      price: billing === "annual" ? "$35,000" : "$40,000",
      period: "/month",
      features: [
        "1 Technical Lead / Architect",
        "3 Senior Engineers (Cloud/AI/CRM)",
        "1 Agile Project Manager",
        "Daily standups & sprint ceremonies",
        "Guaranteed 160 hrs/mo per resource"
      ],
      popular: true
    },
    {
      name: "Managed Transformation",
      desc: "Turnkey enterprise migration and modernization services.",
      price: "Custom",
      period: "Fixed Scope",
      features: [
        "End-to-end architecture design",
        "Legacy system retirement",
        "Data migration and validation",
        "Change management & training",
        "90-day post-launch hypercare"
      ]
    }
  ];

  return (
    <div className="w-full bg-white pb-24">
      {/* Header */}
      <section className="bg-slate-50 pt-24 pb-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">Engagement Models</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10">
            Transparent pricing structures designed for enterprise scale. We align our commercial models with your desired business outcomes.
          </p>
          
          <div className="inline-flex items-center p-1 bg-slate-200 rounded-sm mx-auto">
            <button 
              onClick={() => setBilling("monthly")}
              className={`px-6 py-2 rounded-sm text-sm font-bold transition-all ${billing === "monthly" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
            >
              Monthly Billing
            </button>
            <button 
              onClick={() => setBilling("annual")}
              className={`px-6 py-2 rounded-sm text-sm font-bold transition-all ${billing === "annual" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
            >
              Annual Contract (Save 10-15%)
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div key={idx} className={`bg-white rounded-sm border ${plan.popular ? 'border-blue-600 shadow-2xl relative' : 'border-slate-200 shadow-lg'} p-8 flex flex-col`}>
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Common
                </div>
              )}
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed h-10">{plan.desc}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                <span className="text-slate-500 font-medium ml-1">{plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <NavLink 
                to="/contact" 
                className={`w-full py-4 rounded-sm text-center font-bold transition-colors ${
                  plan.popular ? "bg-blue-600 hover:bg-blue-700 text-white shadow-md" : "bg-slate-100 hover:bg-slate-200 text-slate-900"
                }`}
              >
                Let's Discuss
              </NavLink>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Compare Engagement Models</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-4 px-6 text-slate-900 font-bold w-1/3">Capability</th>
                <th className="py-4 px-6 text-slate-900 font-bold text-center">Advisory</th>
                <th className="py-4 px-6 text-slate-900 font-bold text-center">Dedicated Squad</th>
                <th className="py-4 px-6 text-slate-900 font-bold text-center">Managed Transformation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { feature: "Senior Partner Access", tiers: [true, true, true] },
                { feature: "Hands-on Development", tiers: [false, true, true] },
                { feature: "Agile Project Management", tiers: [false, true, true] },
                { feature: "Fixed Cost Predictability", tiers: [true, true, false] },
                { feature: "Guaranteed Delivery Dates", tiers: [false, false, true] },
                { feature: "24/7 SLA Support", tiers: [false, false, true] }
              ].map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-6 text-slate-700 font-medium text-sm">{row.feature}</td>
                  {row.tiers.map((hasFeature, tIdx) => (
                    <td key={tIdx} className="py-4 px-6 text-center">
                      {hasFeature ? (
                        <CheckCircle2 className="w-5 h-5 text-blue-600 mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-slate-300 mx-auto" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
