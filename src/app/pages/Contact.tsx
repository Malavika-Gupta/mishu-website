import React from "react";
import { Mail, Phone, MapPin, Building, ArrowRight, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <section className="bg-slate-900 text-white pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">Let's Discuss Your Architecture</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Schedule a discovery call with our senior partners to evaluate your current technology stack and discuss potential solutions.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
        <div className="bg-white rounded-sm shadow-2xl border border-slate-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Contact Form */}
            <div className="p-8 md:p-12 lg:p-16">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Request a Consultation</h2>
              <p className="text-slate-600 mb-8 text-sm">Fill out the form below or book directly on our calendar.</p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" placeholder="Jane" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" placeholder="Doe" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Work Email</label>
                  <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" placeholder="jane@company.com" />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Company Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" placeholder="Acme Corp" />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Primary Interest</label>
                  <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-slate-700">
                    <option>Select an option...</option>
                    <option>AI & Machine Learning</option>
                    <option>Cloud Migration</option>
                    <option>CRM Implementation</option>
                    <option>Data Engineering</option>
                    <option>Digital Strategy Assessment</option>
                    <option>Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Project Details</label>
                  <textarea rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm" placeholder="Briefly describe your goals..."></textarea>
                </div>
                
                <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-sm transition-colors flex items-center justify-center gap-2">
                  Submit Request <ArrowRight size={18} />
                </button>
              </form>
            </div>
            
            {/* Sidebar info */}
            <div className="bg-slate-900 text-white p-8 md:p-12 lg:p-16 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-8">Direct Contact</h3>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-slate-800 rounded-sm flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <div className="font-bold text-lg mb-1">Sales & Partnerships</div>
                      <a href="tel:+18005550199" className="text-blue-400 hover:text-blue-300 transition-colors">+1 (800) 555-0199</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-slate-800 rounded-sm flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <div className="font-bold text-lg mb-1">General Inquiries</div>
                      <a href="mailto:contact@Mishu AI.com" className="text-blue-400 hover:text-blue-300 transition-colors">contact@MishuAI.com</a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-16 pt-12 border-t border-slate-800">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <Building className="w-5 h-5 text-blue-400" /> Global Headquarters
                </h3>
                <address className="not-italic text-slate-300 leading-loose">
                  Mishu AI Consulting<br />
                  100 Innovation Drive, Suite 4400<br />
                  San Francisco, CA 94105<br />
                  United States
                </address>
              </div>
            </div>

          </div>
        </div>
        
        {/* Chat / Calendar Placeholder */}
        <div className="mt-16 max-w-3xl mx-auto bg-blue-50 border border-blue-100 p-8 rounded-sm text-center">
          <MessageSquare className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">Need immediate assistance?</h3>
          <p className="text-slate-600 mb-6">
            Skip the form. Use our automated scheduling tool to find a 15-minute slot with an architecture principal right now.
          </p>
          <button className="bg-white border border-slate-300 hover:border-blue-600 text-slate-800 font-bold px-8 py-3 rounded-sm transition-colors shadow-sm inline-flex items-center gap-2">
            Open Booking Calendar
          </button>
        </div>
      </section>
    </div>
  );
}
