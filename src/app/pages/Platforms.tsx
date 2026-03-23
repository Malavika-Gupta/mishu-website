import React, { useState } from "react";
import { Search, ExternalLink, Filter } from "lucide-react";

export default function Platforms() {
  const [filter, setFilter] = useState("All");
  
  const platforms = [
    { name: "Salesforce", category: "CRM", tier: "Platinum Partner" },
    { name: "HubSpot", category: "CRM", tier: "Diamond Partner" },
    { name: "AWS", category: "Cloud", tier: "Advanced Tier" },
    { name: "Microsoft Azure", category: "Cloud", tier: "Gold Partner" },
    { name: "Google Cloud", category: "Cloud", tier: "Premier Partner" },
    { name: "Snowflake", category: "Data", tier: "Elite Partner" },
    { name: "Databricks", category: "Data", tier: "Consulting Partner" },
    { name: "OpenAI", category: "AI", tier: "Enterprise Partner" },
    { name: "Anthropic", category: "AI", tier: "Integration Partner" },
    { name: "MuleSoft", category: "Integration", tier: "Strategic Partner" },
    { name: "Workday", category: "ERP", tier: "Implementation Partner" },
    { name: "ServiceNow", category: "ITSM", tier: "Elite Partner" }
  ];

  const categories = ["All", ...new Set(platforms.map(p => p.category))];
  const filtered = filter === "All" ? platforms : platforms.filter(p => p.category === filter);

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      <section className="bg-slate-900 text-white pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">Partner Ecosystem</h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              We maintain top-tier certifications with leading enterprise technology platforms to ensure you get the best implementations possible.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-sm text-sm font-semibold transition-colors ${
                  filter === c ? "bg-blue-600 text-white shadow-md" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="w-full sm:w-72 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search platforms..." 
              className="w-full pl-10 pr-4 py-2.5 rounded-sm border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((platform) => (
            <div key={platform.name} className="bg-white p-6 rounded-sm border border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all group cursor-pointer flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-sm mb-6 flex items-center justify-center text-xl font-bold font-serif text-slate-800 tracking-tight group-hover:bg-blue-50 transition-colors">
                {platform.name.substring(0,2).toUpperCase()}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">{platform.name}</h3>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">{platform.category}</div>
              <div className="mt-auto pt-4 border-t border-slate-100 w-full flex items-center justify-between text-sm font-medium text-blue-600">
                {platform.tier}
                <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
