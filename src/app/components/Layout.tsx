import React from "react";
import { NavLink, Outlet } from "react-router";
import { Menu, X, ChevronRight, Briefcase, Mail, Phone, MapPin } from "lucide-react";

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Case Studies", path: "/case-studies" },
    { name: "AI Solutions", path: "/ai-solutions" },
    { name: "Platforms", path: "/platforms" },
    { name: "Pricing", path: "/pricing" },
    { name: "Insights", path: "/blog" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <NavLink to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-700 rounded-sm flex items-center justify-center">
                  <span className="text-white font-bold text-xl leading-none">A</span>
                </div>
                <span className="font-bold text-2xl tracking-tight text-slate-900">
                  Mishu<span className="text-blue-700">AI</span>
                </span>
              </NavLink>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors ${
                      isActive ? "text-blue-700" : "text-slate-600 hover:text-slate-900"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center">
              <NavLink
                to="/contact"
                className="bg-blue-700 text-white px-5 py-2.5 rounded-sm text-sm font-semibold hover:bg-blue-800 transition-colors shadow-sm"
              >
                Contact Us
              </NavLink>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 hover:text-slate-900 focus:outline-none"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 shadow-lg absolute w-full">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md text-base font-medium ${
                      isActive
                        ? "text-blue-700 bg-blue-50"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <NavLink
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center mt-4 bg-blue-700 text-white px-4 py-3 rounded-md text-base font-medium hover:bg-blue-800"
              >
                Contact Us
              </NavLink>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded-sm flex items-center justify-center">
                  <span className="text-white font-bold text-xl leading-none">A</span>
                </div>
                <span className="font-bold text-2xl tracking-tight text-white">
                  Mishu<span className="text-blue-500">AI</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Enterprise consulting for the digital age. We guide industry leaders through AI, Cloud, and CRM transformations.
              </p>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-blue-500" />
                  <span>100 Innovation Drive, SF, CA 94105</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-blue-500" />
                  <span>+1 (800) 555-0199</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-blue-500" />
                  <span>contact@MishuAI.com</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-6">Services</h3>
              <ul className="space-y-3 text-sm">
                <li><NavLink to="/services/ai" className="hover:text-blue-400 transition-colors">AI & Machine Learning</NavLink></li>
                <li><NavLink to="/services/cloud" className="hover:text-blue-400 transition-colors">Cloud Transformation</NavLink></li>
                <li><NavLink to="/services/crm" className="hover:text-blue-400 transition-colors">CRM Implementations</NavLink></li>
                <li><NavLink to="/services/data" className="hover:text-blue-400 transition-colors">Data Analytics</NavLink></li>
                <li><NavLink to="/services/strategy" className="hover:text-blue-400 transition-colors">Digital Strategy</NavLink></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-6">Company</h3>
              <ul className="space-y-3 text-sm">
                <li><NavLink to="/about" className="hover:text-blue-400 transition-colors">About Us</NavLink></li>
                <li><NavLink to="/case-studies" className="hover:text-blue-400 transition-colors">Client Success</NavLink></li>
                <li><NavLink to="/platforms" className="hover:text-blue-400 transition-colors">Partners & Platforms</NavLink></li>
                <li><NavLink to="/blog" className="hover:text-blue-400 transition-colors">Insights & News</NavLink></li>
                <li><NavLink to="/pricing" className="hover:text-blue-400 transition-colors">Engagement Models</NavLink></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-6">Newsletter</h3>
              <p className="text-slate-400 text-sm mb-4">
                Insights on enterprise transformation, delivered to your inbox.
              </p>
              <form className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Corporate Email Address"
                  className="bg-slate-800 border border-slate-700 rounded-sm px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="button"
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-sm px-4 py-2.5 text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                  Subscribe <ChevronRight size={16} />
                </button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Mishu AI Consulting. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
