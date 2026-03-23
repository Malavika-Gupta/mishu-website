import React from "react";
import { ArrowRight, Calendar, User } from "lucide-react";
import { NavLink } from "react-router";

export default function Blog() {
  const posts = [
    {
      title: "The Enterprise Guide to Generative AI Security",
      excerpt: "How to deploy large language models within your VPC without compromising proprietary data or violating compliance frameworks.",
      category: "AI & ML",
      date: "Oct 12, 2023",
      author: "Marcus Vance",
      image: "https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyJTIwc2VydmVyJTIwcm9vbXxlbnwxfHx8fDE3NzQxNTA5ODh8MA&ixlib=rb-4.1.0&q=80&w=800"
    },
    {
      title: "Migrating from Salesforce Classic to Lightning: A Case Study",
      excerpt: "Lessons learned from transitioning a 2,000-seat enterprise environment with zero impact on quarterly revenue.",
      category: "CRM",
      date: "Sep 28, 2023",
      author: "Elena Rodriguez",
      image: "https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBhbmFseXRpY3MlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzc0MTU5MjE5fDA&ixlib=rb-4.1.0&q=80&w=800"
    },
    {
      title: "FinOps: Taming AWS Costs in High-Growth Companies",
      excerpt: "Practical strategies for implementing cost allocation tags, reserved instances, and auto-scaling to reduce your cloud bill.",
      category: "Cloud",
      date: "Sep 15, 2023",
      author: "David Chen",
      image: "https://images.unsplash.com/photo-1710488350873-392a99d1da5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBjaGFydCUyMG1lZXRpbmd8ZW58MXx8fHwxNzc0MTg0Njc3fDA&ixlib=rb-4.1.0&q=80&w=800"
    },
    {
      title: "Building a Data Lakehouse: Snowflake vs. Databricks",
      excerpt: "An architectural comparison of the top two data platforms and how to choose the right foundation for your BI needs.",
      category: "Data",
      date: "Aug 30, 2023",
      author: "Sarah Jenkins",
      image: "https://images.unsplash.com/photo-1634632409665-fc2bdbb81959?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMGFic3RyYWN0fGVufDF8fHx8MTc3NDI1NTczOXww&ixlib=rb-4.1.0&q=80&w=800"
    }
  ];

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <section className="bg-slate-900 text-white pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">Insights & Perspectives</h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Technical deep-dives, strategic frameworks, and industry analysis from our senior engineering and consulting practices.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-6 rounded-sm border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-wider">Topics</h3>
              <ul className="space-y-3">
                {["All Topics", "AI & Machine Learning", "Cloud Transformation", "CRM & RevOps", "Data Engineering", "Cybersecurity", "Digital Strategy"].map((cat, idx) => (
                  <li key={idx}>
                    <button className={`text-sm font-medium transition-colors ${idx === 0 ? "text-blue-600 font-bold" : "text-slate-600 hover:text-blue-600"}`}>
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-900 p-6 rounded-sm text-white shadow-lg">
              <h3 className="text-lg font-bold mb-3">Newsletter</h3>
              <p className="text-slate-300 text-sm mb-4">Get enterprise tech insights delivered monthly.</p>
              <input type="email" placeholder="Work email" className="w-full bg-slate-800 border border-slate-700 rounded-sm px-3 py-2 text-sm mb-3 focus:outline-none focus:border-blue-500" />
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold py-2 rounded-sm transition-colors">
                Subscribe
              </button>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {posts.map((post, idx) => (
                <article key={idx} className="bg-white rounded-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
                  <div className="h-48 overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-4 text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider">
                      <span className="text-blue-600">{post.category}</span>
                      <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors line-clamp-2">
                      <NavLink to="#">{post.title}</NavLink>
                    </h2>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                        <User size={14} className="text-slate-400" /> {post.author}
                      </div>
                      <NavLink to="#" className="text-blue-600 hover:text-blue-800">
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </NavLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <button className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold px-8 py-3 rounded-sm text-sm transition-colors shadow-sm">
                Load More Articles
              </button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
