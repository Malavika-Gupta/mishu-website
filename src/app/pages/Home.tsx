import React from "react";
import { ArrowRight, BarChart3, Database, Cloud, Cog, ChevronRight, CheckCircle2 } from "lucide-react";
import { NavLink } from "react-router";

export default function Home() {
  const services = [
    {
      title: "AI & Machine Learning",
      description: "Deploy scalable AI models to automate workflows, personalize customer journeys, and uncover actionable insights.",
      icon: <Database className="w-6 h-6 text-blue-600" />,
      link: "/ai-solutions"
    },
    {
      title: "Cloud Transformation",
      description: "Modernize your infrastructure with secure, resilient, and highly available cloud architecture using AWS, Azure, and GCP.",
      icon: <Cloud className="w-6 h-6 text-blue-600" />,
      link: "/services/cloud"
    },
    {
      title: "CRM Ecosystems",
      description: "Unify your customer data and sales processes with enterprise-grade Salesforce and HubSpot implementations.",
      icon: <BarChart3 className="w-6 h-6 text-blue-600" />,
      link: "/services/crm"
    },
    {
      title: "Digital Strategy",
      description: "Future-proof your business model with comprehensive digital roadmaps aligned to measurable ROI.",
      icon: <Cog className="w-6 h-6 text-blue-600" />,
      link: "/services/strategy"
    }
  ];

  return (
    <div className="w-full bg-white">
      {/* Hero Section */}
      <section className="relative bg-slate-900 pt-24 pb-32 lg:pt-36 lg:pb-48 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1771147372627-7fffe86cf00b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBjb3Jwb3JhdGUlMjBtZWV0aW5nfGVufDF8fHx8MTc3NDI1NjcwMnww&ixlib=rb-4.1.0&q=80&w=1080" 
            alt="Corporate meeting"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/50 border border-blue-500/30 text-blue-300 text-sm font-medium mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              Enterprise Transformation Partners
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight leading-tight mb-8">
              Driving Digital Excellence for Global Leaders.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              We guide Fortune 500s and ambitious mid-market companies through complex AI, Cloud, and CRM transformations to accelerate growth and operational efficiency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <NavLink 
                to="/contact" 
                className="inline-flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-sm text-base font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Schedule a Consultation <ArrowRight className="w-5 h-5" />
              </NavLink>
              <NavLink 
                to="/case-studies" 
                className="inline-flex justify-center items-center gap-2 bg-transparent hover:bg-white/5 border border-slate-500 hover:border-white text-white px-8 py-4 rounded-sm text-base font-semibold transition-all"
              >
                View Client Success
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Logos Strip */}
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-slate-500 uppercase tracking-wider mb-8">
            Trusted implementation partners for
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {['Salesforce', 'AWS', 'Microsoft Azure', 'HubSpot', 'Snowflake', 'Databricks'].map((partner) => (
              <div key={partner} className="text-xl md:text-2xl font-bold font-serif text-slate-800 tracking-tight">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Core Capabilities</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Strategic consulting paired with deep technical expertise to solve your most complex operational challenges.
              </p>
            </div>
            <NavLink to="/services" className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-800 transition-colors">
              Explore all services <ChevronRight className="w-4 h-4" />
            </NavLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white border border-slate-200 rounded-sm p-8 hover:shadow-xl transition-all duration-300 group">
                <div className="w-14 h-14 bg-blue-50 rounded-sm flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                  {React.cloneElement(service.icon, { className: "w-7 h-7 text-blue-600 group-hover:text-white transition-colors" })}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <NavLink to={service.link} className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-800 uppercase tracking-wider">
                  Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </NavLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-blue-800">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">250+</div>
              <div className="text-blue-300 text-sm md:text-base font-medium">Enterprise Clients</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">$2B+</div>
              <div className="text-blue-300 text-sm md:text-base font-medium">Client Revenue Generated</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">15+</div>
              <div className="text-blue-300 text-sm md:text-base font-medium">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">98%</div>
              <div className="text-blue-300 text-sm md:text-base font-medium">Retention Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Proven Outcomes</h2>
            <p className="text-lg text-slate-600 max-w-2xl">
              See how we've helped industry leaders modernize their operations and scale.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {[
              {
                client: "Global Logistics Corp",
                title: "Predictive AI reduced supply chain delays by 42%",
                image: "https://images.unsplash.com/photo-1725449264087-28926bc1a610?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpc3RpY3MlMjBzaGlwcGluZyUyMGNvbnRhaW5lcnMlMjBzaGlwfGVufDF8fHx8MTc3NDI1NjcxNHww&ixlib=rb-4.1.0&q=80&w=1080",
                tags: ["AI Solutions", "Supply Chain"]
              },
              {
                client: "FinTech Innovations",
                title: "Complete AWS migration ensuring zero-downtime compliance",
                image: "https://images.unsplash.com/photo-1710488350873-392a99d1da5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBjaGFydCUyMG1lZXRpbmd8ZW58MXx8fHwxNzc0MTg0Njc3fDA&ixlib=rb-4.1.0&q=80&w=1080",
                tags: ["Cloud", "Financial Services"]
              }
            ].map((study, idx) => (
              <div key={idx} className="group relative rounded-sm overflow-hidden bg-slate-900 h-96 cursor-pointer">
                <img src={study.image} alt={study.title} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-40 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="flex gap-2 mb-4">
                    {study.tags.map(tag => (
                      <span key={tag} className="text-xs font-bold uppercase tracking-wider text-white bg-blue-600/80 px-2 py-1 rounded-sm backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="text-blue-300 font-medium mb-2">{study.client}</div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-100 transition-colors">{study.title}</h3>
                  <div className="inline-flex items-center gap-2 text-white font-semibold">
                    Read Case Study <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <NavLink to="/case-studies" className="inline-flex justify-center items-center gap-2 bg-white border-2 border-slate-200 hover:border-blue-600 text-slate-800 hover:text-blue-700 px-8 py-4 rounded-sm text-base font-bold transition-all">
              View All Case Studies
            </NavLink>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              {[1,2,3,4,5].map(star => <span key={star} className="text-blue-500 text-2xl">★</span>)}
            </div>
            <blockquote className="text-2xl md:text-3xl font-medium text-slate-900 leading-snug mb-8">
              "Mishu AI didn't just implement our Salesforce instance; they fundamentally transformed how our sales teams operate. Their strategic approach and technical depth are unmatched."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <img 
                src="https://images.unsplash.com/photo-1770364022652-f3af53a889d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NzQyMjY1NDZ8MA&ixlib=rb-4.1.0&q=80&w=200" 
                alt="Sarah Jenkins" 
                className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md"
              />
              <div className="text-left">
                <div className="font-bold text-slate-900">Sarah Jenkins</div>
                <div className="text-slate-500 text-sm">VP of Revenue, TechCorp Global</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Ready to architect your future?</h2>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed">
            Speak with our senior partners to discover how we can align technology with your strategic business objectives.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <NavLink to="/contact" className="inline-flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-sm text-lg font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              Book a Discovery Call
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
}
