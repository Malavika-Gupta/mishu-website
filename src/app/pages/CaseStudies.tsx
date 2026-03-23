import React, { useState } from "react";
import { ArrowRight, Filter } from "lucide-react";
import { NavLink } from "react-router";

const allStudies = [
  { id: 1, title: "Modernizing Core Banking Infrastructure", client: "Tier 1 Global Bank", industry: "Financial Services", category: "Cloud", image: "https://images.unsplash.com/photo-1710488350873-392a99d1da5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBjaGFydCUyMG1lZXRpbmd8ZW58MXx8fHwxNzc0MTg0Njc3fDA&ixlib=rb-4.1.0&q=80&w=800", result: "Zero-downtime AWS migration" },
  { id: 2, title: "Predictive Analytics for Supply Chain Optimization", client: "Global Logistics Corp", industry: "Logistics", category: "AI", image: "https://images.unsplash.com/photo-1725449264087-28926bc1a610?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpc3RpY3MlMjBzaGlwcGluZyUyMGNvbnRhaW5lcnMlMjBzaGlwfGVufDF8fHx8MTc3NDI1NjcxNHww&ixlib=rb-4.1.0&q=80&w=800", result: "42% reduction in delays" },
  { id: 3, title: "Unifying Global Sales Operations", client: "Enterprise Software Co", industry: "Technology", category: "CRM", image: "https://images.unsplash.com/photo-1771147372627-7fffe86cf00b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBjb3Jwb3JhdGUlMjBtZWV0aW5nfGVufDF8fHx8MTc3NDI1NjcwMnww&ixlib=rb-4.1.0&q=80&w=800", result: "23% increase in win rates" },
  { id: 4, title: "Data Center Consolidation Strategy", client: "National Healthcare Provider", industry: "Healthcare", category: "Strategy", image: "https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyJTIwc2VydmVyJTIwcm9vbXxlbnwxfHx8fDE3NzQxNTA5ODh8MA&ixlib=rb-4.1.0&q=80&w=800", result: "$15M annual OpEx savings" },
  { id: 5, title: "Automated Fraud Detection Models", client: "FinTech Innovators", industry: "Financial Services", category: "AI", image: "https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBhbmFseXRpY3MlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzc0MTU5MjE5fDA&ixlib=rb-4.1.0&q=80&w=800", result: "99.9% detection accuracy" },
  { id: 6, title: "Enterprise Cloud Security Posture", client: "Defense Contractor", industry: "Government", category: "Cloud", image: "https://images.unsplash.com/photo-1634632409665-fc2bdbb81959?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMGFic3RyYWN0fGVufDF8fHx8MTc3NDI1NTczOXww&ixlib=rb-4.1.0&q=80&w=800", result: "FedRAMP High Authorization" },
];

export default function CaseStudies() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "AI", "Cloud", "CRM", "Strategy"];

  const filteredStudies = filter === "All" ? allStudies : allStudies.filter(s => s.category === filter);

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <section className="bg-slate-900 text-white pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">Client Outcomes</h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Explore how we've partnered with industry leaders to solve complex technical challenges and unlock sustainable business value.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b border-slate-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-500 font-semibold text-sm uppercase tracking-wider">
            <Filter size={16} /> Filter by Practice
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-sm text-sm font-semibold transition-colors ${
                  filter === c ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStudies.map((study) => (
            <div key={study.id} className="bg-white rounded-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col">
              <div className="h-56 overflow-hidden relative">
                <img src={study.image} alt={study.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-sm">
                    {study.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="text-sm font-bold text-blue-600 mb-2">{study.client} &middot; {study.industry}</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 leading-tight">{study.title}</h3>
                <div className="mt-auto pt-6 border-t border-slate-100">
                  <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold mb-1">Key Result</div>
                  <div className="text-lg font-bold text-slate-800 mb-6">{study.result}</div>
                  <NavLink to={`/case-studies/${study.id}`} className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wider">
                    Read the Study <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </NavLink>
                </div>
              </div>
            </div>
          ))}
        </div>
        {filteredStudies.length === 0 && (
          <div className="text-center py-20 text-slate-500 text-lg">
            No case studies match the selected criteria.
          </div>
        )}
      </section>
    </div>
  );
}
