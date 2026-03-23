import React from "react";
import { ArrowRight, Database, Cloud, BarChart3, ShieldCheck, Cog, Cpu, Smartphone, Globe, Code, LineChart, Network, CheckSquare } from "lucide-react";
import { NavLink } from "react-router";

export default function Services() {
  const services = [
    { id: "ai", title: "AI & Machine Learning", desc: "Enterprise AI strategy and implementation.", icon: <Cpu /> },
    { id: "cloud", title: "Cloud Architecture", desc: "AWS, Azure, and GCP migrations and management.", icon: <Cloud /> },
    { id: "crm", title: "CRM Implementation", desc: "Salesforce and HubSpot ecosystem development.", icon: <BarChart3 /> },
    { id: "data", title: "Data Engineering", desc: "Data lakes, warehousing, and BI analytics.", icon: <Database /> },
    { id: "security", title: "Cybersecurity", desc: "Zero-trust architecture and compliance audits.", icon: <ShieldCheck /> },
    { id: "strategy", title: "Digital Strategy", desc: "IT roadmapping and vendor selection.", icon: <Cog /> },
    { id: "mobile", title: "Mobile Enterprise", desc: "Native iOS and Android enterprise apps.", icon: <Smartphone /> },
    { id: "web", title: "Web Portals", desc: "Secure B2B and B2C web applications.", icon: <Globe /> },
    { id: "custom", title: "Custom Software", desc: "Bespoke system development and integration.", icon: <Code /> },
    { id: "finance", title: "FinOps", desc: "Cloud cost optimization and management.", icon: <LineChart /> },
    { id: "iot", title: "IoT Solutions", desc: "Connected device infrastructure and edge computing.", icon: <Network /> },
    { id: "qa", title: "QA & Testing", desc: "Automated testing and quality assurance.", icon: <CheckSquare /> }
  ];

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      <section className="bg-slate-900 text-white pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">Capabilities & Practices</h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Comprehensive consulting and engineering services designed to modernize legacy systems, optimize operations, and drive enterprise growth.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-sm shadow-lg border border-slate-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-sm flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {React.cloneElement(service.icon as React.ReactElement, { size: 24 })}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">{service.desc}</p>
              <NavLink to={`/services/${service.id}`} className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wider gap-2">
                View Practice <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </NavLink>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-32 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-6">Not sure where to begin?</h2>
        <p className="text-lg text-slate-600 mb-8">
          Our senior partners can conduct a comprehensive maturity assessment to identify your highest-impact transformation opportunities.
        </p>
        <NavLink to="/contact" className="inline-flex justify-center items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-sm text-base font-semibold transition-all shadow-md">
          Request an Assessment
        </NavLink>
      </section>
    </div>
  );
}
