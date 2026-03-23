import React from "react";
import { useParams, NavLink } from "react-router";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function ServiceDetail() {
  const { id } = useParams();

  // Mock content generator based on ID to act as a template
  const title = id ? id.charAt(0).toUpperCase() + id.slice(1).replace('-', ' ') : "Enterprise Service";

  return (
    <div className="w-full bg-white pb-24">
      {/* Hero */}
      <section className="bg-slate-50 border-b border-slate-200 pt-20 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <NavLink to="/services" className="text-blue-600 hover:text-blue-800 text-sm font-semibold uppercase tracking-wider mb-6 inline-block">
              ← Back to Practices
            </NavLink>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
              {title} Solutions
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Accelerate time-to-value and ensure scalable, secure deployments with our proven methodologies and specialized engineering teams.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-16">
            
            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">The Challenge</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Enterprises today struggle to align complex legacy architectures with modern business demands. As organizations attempt to implement {title.toLowerCase()} initiatives, they frequently encounter technical debt, vendor lock-in, and significant security compliance hurdles.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Without a strategic approach, implementations run over budget and fail to deliver the anticipated ROI, leading to fragmented systems and frustrated end-users.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Approach</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Mishu AI approaches {title.toLowerCase()} through a holistic lens, prioritizing business outcomes over buzzwords. Our proprietary implementation framework mitigates risk while accelerating delivery cycles.
              </p>
              <div className="space-y-4">
                {[
                  "Current-state architecture assessment and dependency mapping",
                  "Vendor-agnostic platform selection and TCO analysis",
                  "Phased deployment strategy prioritizing high-value quick wins",
                  "Comprehensive change management and organizational readiness",
                  "Continuous optimization and managed support models"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 bg-slate-50 rounded-sm border border-slate-100">
                    <CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-slate-900 text-white p-10 rounded-sm shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
              <div className="relative z-10">
                <div className="text-blue-400 font-semibold tracking-wider uppercase text-sm mb-4">Case Study Highlight</div>
                <h3 className="text-2xl font-bold mb-4">Global Financial Institution</h3>
                <p className="text-slate-300 mb-8 leading-relaxed">
                  We partnered with a top-10 global bank to architect and deploy a centralized {title.toLowerCase()} platform, standardizing operations across 14 countries.
                </p>
                <div className="grid grid-cols-2 gap-8 border-t border-slate-700 pt-8 mb-8">
                  <div>
                    <div className="text-3xl font-bold text-blue-400 mb-1">40%</div>
                    <div className="text-sm text-slate-400 font-medium">Reduction in OpEx</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-400 mb-1">6mo</div>
                    <div className="text-sm text-slate-400 font-medium">Time to Value</div>
                  </div>
                </div>
                <NavLink to="/case-studies" className="inline-flex items-center text-sm font-bold text-white hover:text-blue-300 uppercase tracking-wider gap-2">
                  Read Full Case Study <ArrowRight size={16} />
                </NavLink>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-8">
              <div className="bg-slate-50 p-8 rounded-sm border border-slate-200">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Engagement Models</h3>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-sm text-slate-600 border-b border-slate-200 pb-4">
                    <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0"></span>
                    <span className="font-semibold text-slate-900">Advisory:</span> Retained strategic guidance
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-600 border-b border-slate-200 pb-4">
                    <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0"></span>
                    <span className="font-semibold text-slate-900">Project:</span> Fixed-scope implementation
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-600">
                    <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0"></span>
                    <span className="font-semibold text-slate-900">Managed:</span> Continuous optimization
                  </li>
                </ul>
                <NavLink to="/contact" className="w-full block text-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-sm text-sm font-semibold transition-colors">
                  Speak with a Partner
                </NavLink>
              </div>

              <div className="bg-white p-8 rounded-sm border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Practice Leaders</h3>
                <div className="flex items-center gap-4">
                  <img src="https://images.unsplash.com/photo-1770364022652-f3af53a889d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NzQyMjY1NDZ8MA&ixlib=rb-4.1.0&q=80&w=100" alt="Partner" className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-bold text-slate-900 text-sm">Elena Rodriguez</div>
                    <div className="text-slate-500 text-xs">Partner, {title}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
