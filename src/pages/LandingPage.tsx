import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  BarChart3, 
  ArrowRight, 
  CheckCircle2,
  PieChart,
  LayoutDashboard,
  Zap,
  Globe,
  Star,
  Shield,
  Layers,
  Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#f8fafc] selection:bg-brand-500 selection:text-white font-sans overflow-x-hidden">
      {/* Dynamic Background Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-500/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-[100px]"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 transition-all duration-300">
        <div className="max-w-7xl mx-auto h-16 glass-card rounded-[2rem] px-8 flex items-center justify-between border-white/40 shadow-xl shadow-brand-900/5">
          <div className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-brand-600 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black text-slate-900 tracking-tight leading-none">EduInsight</span>
              <span className="text-[10px] font-black text-brand-600 uppercase tracking-widest mt-1">Analytics</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            {['Solutions', 'Analytics', 'Methodology', 'Enterprise'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-black text-slate-500 hover:text-brand-600 uppercase tracking-widest transition-colors relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-600 transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link to="/login" className="text-xs font-black text-slate-600 hover:text-brand-600 px-4 uppercase tracking-widest transition-colors">SignIn</Link>
            <Link 
              to="/register" 
              className="btn-primary flex items-center gap-2 group text-xs uppercase tracking-widest shadow-brand-500/20"
            >
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-52 pb-32 px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full shadow-sm mb-10 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-500/5 to-transparent w-full"></div>
              <Sparkles className="w-4 h-4 text-brand-600 relative z-10" />
              <span className="text-[10px] font-black italic text-slate-600 uppercase tracking-widest relative z-10">
                New: AI-Powered Predictive Student Performance
              </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-10">
              Future-Proof<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-indigo-600 to-brand-700 italic">Academic Strategy.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-12 font-medium">
              Transform raw student data into actionable instructional strategies. Leverage centralized analytics to empower faculty and accelerate institutional growth.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <Link to="/register" className="h-16 px-10 bg-slate-900 text-white rounded-3xl text-sm font-black uppercase tracking-widest shadow-2xl hover:bg-slate-800 hover:-translate-y-1 transition-all flex items-center gap-3">
              Deploy Solution
              <Globe className="w-5 h-5" />
            </Link>
            <button className="h-16 px-10 bg-white text-slate-700 border border-slate-200 rounded-3xl text-sm font-black uppercase tracking-widest hover:bg-slate-50 hover:-translate-y-1 transition-all flex items-center gap-3 shadow-md">
              View Architecture
              <Layers className="w-5 h-5" />
            </button>
          </motion.div>

          {/* User Trust Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-20 flex flex-col items-center gap-6"
          >
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Institutional Partners</p>
            <div className="flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
              {['Vercel', 'Linear', 'Stripe', 'Notion', 'Meta'].map(client => (
                <span key={client} className="text-lg font-black text-slate-600 tracking-tighter">{client}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section id="solutions" className="py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-[10px] font-black text-brand-600 uppercase tracking-[0.4em] mb-4">Core Ecosystem</h2>
            <p className="text-4xl font-black text-slate-900 tracking-tight">The Modern Data Stack for Education.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: LayoutDashboard, 
                title: 'High-Fidelity Portals', 
                desc: 'Bespoke interfaces for students, faculty, and system architects, perfectly synchronized with institutional roles.',
                accent: 'bg-brand-50 text-brand-600'
              },
              { 
                icon: BarChart3, 
                title: 'Predictive Analytics', 
                desc: 'Go beyond historical data. Identify attrition risks and academic bottlenecks before they impact your metrics.',
                accent: 'bg-indigo-50 text-indigo-600'
              },
              { 
                icon: Zap, 
                title: 'Automated Pipelines', 
                desc: 'One-click CSV/Excel ingestion. Real-time processing for gradebooks, attendance logs, and performance distributions.',
                accent: 'bg-amber-50 text-amber-600'
              }
            ].map((feature, i) => (
              <div key={i} className="group glass-card p-10 rounded-[3rem] border border-white hover:border-brand-500/20 hover:scale-[1.02] transition-all duration-500 cursor-default shadow-2xl">
                <div className={`w-16 h-16 ${feature.accent} rounded-3xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Visualization Section */}
      <section id="analytics" className="py-32 bg-slate-900 rounded-[5rem] mx-6 px-12 overflow-hidden relative border border-slate-800">
        <div className="absolute top-0 right-0 w-full h-full">
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-brand-600/10 rounded-full blur-[150px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <div className="flex-1">
              <span className="text-[10px] font-black text-brand-500 uppercase tracking-[0.4em] mb-6 block">Intelligence Center</span>
              <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tighter leading-none">Precise Insights. <br/><span className="text-brand-500">Zero Intuition.</span></h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                {[
                  { icon: Shield, title: 'Compliant Architecture', desc: 'Enterprise-grade data security protocols.' },
                  { icon: Star, title: 'Success Optimization', desc: 'Proprietary student performance algorithms.' }
                ].map((item, i) => (
                  <div key={i}>
                    <div className="w-10 h-10 bg-brand-600/20 rounded-xl flex items-center justify-center mb-4 border border-brand-500/30">
                      <item.icon className="w-5 h-5 text-brand-500" />
                    </div>
                    <p className="text-sm font-black text-white mb-2 uppercase tracking-wide">{item.title}</p>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-6">
                {[
                  'Real-time Gradebook Synchronization',
                  'Anomaly Detection in Attendance Patterns',
                  'Cross-Institutional Performance Benchmarking',
                  'Advanced CSV Processing Engine'
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-6 h-6 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center group-hover:scale-125 transition-transform">
                      <CheckCircle2 className="w-4 h-4 text-brand-500" />
                    </div>
                    <span className="font-bold text-slate-300 text-sm tracking-wide">{text}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex-1 relative w-full lg:w-auto">
              <div className="relative glass-card p-12 rounded-[4rem] border-white/5 bg-white/5 shadow-2xl backdrop-blur-2xl">
                <div className="flex justify-between items-center mb-12">
                  <div>
                    <p className="text-[10px] font-black text-brand-500 uppercase tracking-widest mb-1">Live Engine Preview</p>
                    <p className="text-2xl font-black text-white tracking-tight">Institutional Health Avg</p>
                  </div>
                  <PieChart className="text-brand-500 w-8 h-8 animate-pulse" />
                </div>
                <div className="space-y-8">
                  {[
                    { label: 'Retention Rate', val: '92%', color: 'bg-brand-600', w: '92%' },
                    { label: 'Avg Exam Score', val: '78%', color: 'bg-indigo-600', w: '78%' },
                    { label: 'Faculty Engagement', val: '85%', color: 'bg-emerald-600', w: '85%' },
                  ].map((stat, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-end mb-3">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
                        <span className="text-xs font-black text-white">{stat.val}</span>
                      </div>
                      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden p-0.5">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: stat.w }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className={`h-full ${stat.color} rounded-full`}
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final Stats Section */}
      <section className="py-40 px-6">
        <div className="max-w-4xl mx-auto glass-card p-20 rounded-[4rem] text-center relative overflow-hidden border-white shadow-2xl shadow-brand-500/5">
          <div className="absolute top-0 left-0 w-24 h-24 bg-brand-500/10 rounded-full -ml-12 -mt-12"></div>
          <h2 className="text-5xl font-black text-slate-900 mb-8 tracking-tighter">Ready to Optimize?</h2>
          <p className="text-lg text-slate-500 font-medium mb-12 max-w-xl mx-auto leading-relaxed">
            Join the Next Generation of Data-First Campuses. Deploy EduInsight today and architect the future of your institution.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/register" className="h-16 px-12 bg-brand-600 text-white rounded-3xl text-sm font-black uppercase tracking-widest shadow-2xl shadow-brand-600/30 hover:bg-brand-700 hover:-translate-y-1 transition-all flex items-center justify-center">
              Provision Workspace
            </Link>
            <button className="h-16 px-12 bg-white text-slate-900 border border-slate-200 rounded-3xl text-sm font-black uppercase tracking-widest hover:bg-slate-50 hover:-translate-y-1 transition-all flex items-center justify-center shadow-md">
              Talk to Architect
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-32 px-12 mt-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center">
                  <GraduationCap className="text-white w-7 h-7" />
                </div>
                <span className="text-2xl font-black text-white tracking-tight">EduInsight.</span>
              </div>
              <p className="text-slate-500 max-w-sm leading-relaxed font-medium italic">
                Architecting institutional intelligence through high-precision data processing and predictive student analytics.
              </p>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-6">Product Core</p>
              <ul className="space-y-4 text-sm font-black text-slate-500 uppercase tracking-widest">
                <li><a href="#" className="hover:text-brand-500 transition-colors">Portals</a></li>
                <li><a href="#" className="hover:text-brand-500 transition-colors">Analytics</a></li>
                <li><a href="#" className="hover:text-brand-500 transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-6">Resources</p>
              <ul className="space-y-4 text-sm font-black text-slate-500 uppercase tracking-widest">
                <li><a href="#" className="hover:text-brand-500 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-brand-500 transition-colors">Compliance</a></li>
                <li><a href="#" className="hover:text-brand-500 transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-slate-800/50 gap-8">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">
              © 2026 EduInsight Institutional Platform. All Rights Reserved.
            </p>
            <div className="flex gap-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">TOS</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">SLA</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
