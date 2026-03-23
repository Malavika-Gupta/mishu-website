import React from "react";
import { ArrowRight, Target, Users, Award, Shield } from "lucide-react";

export default function About() {
  return (
    <div className="w-full bg-white pb-24">
      {/* Header */}
      <section className="bg-slate-50 pt-24 pb-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
              Engineering Enterprise <span className="text-blue-600">Excellence</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              We are a collective of former Big 4 consultants, technical architects, and industry veterans dedicated to delivering high-impact digital transformations.
            </p>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <img 
          src="https://images.unsplash.com/photo-1758599543120-c1cbcf407fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBlb3BsZSUyMHdhbGtpbmclMjBvZmZpY2V8ZW58MXx8fHwxNzc0MjU2NzAyfDA&ixlib=rb-4.1.0&q=80&w=1920" 
          alt="Mishu AI Team" 
          className="w-full h-96 md:h-[500px] object-cover rounded-sm shadow-xl"
        />
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Core Tenets</h2>
            <p className="text-lg text-slate-600">
              We don't just deliver software; we deliver measurable business outcomes governed by strict methodologies and unwavering integrity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Strategic Precision", icon: <Target className="w-8 h-8 text-blue-600" />, text: "Every technical decision is rooted in your specific business objectives and bottom line." },
              { title: "Elite Talent", icon: <Users className="w-8 h-8 text-blue-600" />, text: "We exclusively deploy senior-level talent with deep domain expertise to your projects." },
              { title: "Uncompromising Quality", icon: <Award className="w-8 h-8 text-blue-600" />, text: "Rigorous QA, security standards, and scalable architectures are baseline expectations." },
              { title: "Trusted Partnership", icon: <Shield className="w-8 h-8 text-blue-600" />, text: "We maintain transparency, operating as a true extension of your leadership team." }
            ].map((value, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-sm border border-slate-100 hover:border-slate-300 transition-colors">
                <div className="mb-6">{value.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Profile */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Leadership Perspective</h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                "When I founded Mishu AI in 2011, I saw a gap between high-level strategy consulting and tactical IT implementation. Our clients needed a partner who could seamlessly bridge the boardroom and the server room."
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                Today, we continue to solve that challenge by providing end-to-end transformation services that are technically robust and strategically sound.
              </p>
              <div className="border-l-4 border-blue-600 pl-4">
                <div className="font-bold text-xl">Marcus Vance</div>
                <div className="text-blue-400 text-sm font-medium uppercase tracking-wider mt-1">Managing Partner & Founder</div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-blue-600 rounded-sm translate-x-4 translate-y-4"></div>
              <img 
                src="https://images.unsplash.com/photo-1770364022652-f3af53a889d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NzQyMjY1NDZ8MA&ixlib=rb-4.1.0&q=80&w=800" 
                alt="Leadership" 
                className="relative z-10 w-full rounded-sm shadow-2xl grayscale"
              />
            </div>
          </div>

          <div className="border-t border-slate-800 pt-24">
            <h2 className="text-3xl font-bold text-center mb-16">Executive Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Elena Rodriguez", role: "Partner, Cloud & Infra", img: "https://images.unsplash.com/photo-1770364022652-f3af53a889d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NzQyMjY1NDZ8MA&ixlib=rb-4.1.0&q=80&w=400" },
                { name: "David Chen", role: "Partner, AI & Data", img: "https://images.unsplash.com/photo-1771147372627-7fffe86cf00b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBjb3Jwb3JhdGUlMjBtZWV0aW5nfGVufDF8fHx8MTc3NDI1NjcwMnww&ixlib=rb-4.1.0&q=80&w=400" },
                { name: "Sarah Jenkins", role: "Partner, CRM Strategy", img: "https://images.unsplash.com/photo-1758599543120-c1cbcf407fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBlb3BsZSUyMHdhbGtpbmclMjBvZmZpY2V8ZW58MXx8fHwxNzc0MjU2NzAyfDA&ixlib=rb-4.1.0&q=80&w=400" }
              ].map((member, i) => (
                <div key={i} className="text-center">
                  <img src={member.img} alt={member.name} className="w-32 h-32 rounded-full mx-auto object-cover mb-6 border-4 border-slate-800 grayscale hover:grayscale-0 transition-all duration-500" />
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <div className="text-blue-400 text-sm font-medium">{member.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">Our Journey</h2>
          
          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-slate-200">
            {[
              { year: "2011", title: "Firm Established", desc: "Founded in San Francisco by former Tier 1 strategy consultants." },
              { year: "2015", title: "Cloud Practice Launch", desc: "Expanded capabilities to include enterprise AWS and Azure migrations." },
              { year: "2018", title: "Global Expansion", desc: "Opened offices in London and Singapore to serve international clients." },
              { year: "2023", title: "AI Integration Group", desc: "Launched dedicated AI & ML practice focusing on enterprise GenAI." }
            ].map((event, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-blue-600 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-50 p-6 rounded-sm border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-blue-600 font-bold mb-1">{event.year}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{event.title}</h3>
                  <p className="text-slate-600 text-sm">{event.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Strip */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-8">Partner Certifications</h3>
          <div className="flex flex-wrap justify-center gap-8 lg:gap-16 items-center">
            {['AWS Advanced Tier', 'Salesforce Platinum', 'Microsoft Gold', 'Google Cloud Premier', 'HubSpot Diamond'].map((cert) => (
              <div key={cert} className="px-6 py-4 bg-white border border-slate-200 rounded-sm shadow-sm font-semibold text-slate-700">
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
