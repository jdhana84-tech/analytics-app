import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Mail, Lock, Loader2, ArrowRight, AlertCircle, Shield } from 'lucide-react';
import { motion } from 'motion/react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Authentication Failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white font-sans">
      {/* Visual Branding Side */}
      <div className="hidden lg:flex relative overflow-hidden bg-slate-900 items-center justify-center p-12">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-600/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[100px]"></div>
        </div>
        
        <div className="relative z-10 max-w-lg">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-16 h-16 bg-brand-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-brand-500/40">
              <GraduationCap className="text-white w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white tracking-tight">EduInsight</h2>
              <p className="text-xs font-black text-brand-500 uppercase tracking-[0.3em]">Institutional Intelligence</p>
            </div>
          </motion.div>
          
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl font-black text-white leading-tight mb-8"
          >
            Predictive Analytics for <span className="text-brand-500 italic">Future-Ready</span> Education.
          </motion.h3>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg leading-relaxed mb-12"
          >
            Empower your faculty with the data pipeline needed to enhance student success and streamline academic workflows.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm shadow-2xl transition-transform hover:-translate-y-1">
              <p className="text-3xl font-black text-white mb-1">98%</p>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-tight">Sync Reliability</p>
            </div>
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm shadow-2xl transition-transform hover:-translate-y-1">
              <p className="text-3xl font-black text-white mb-1">1.2M+</p>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-tight">Data Points Analyzed</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Authentication Form Side */}
      <div className="flex items-center justify-center p-8 bg-[#f8fafc]">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-sm"
        >
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-3">Portal Login</h1>
            <p className="text-slate-500 font-medium text-sm">Secure access to the EduInsight Analytics Engine.</p>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-200">
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mb-8 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start text-rose-700 text-xs font-bold leading-relaxed"
              >
                <AlertCircle className="w-5 h-5 mr-3 shrink-0 text-rose-500" />
                <p>{error}</p>
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Work Email</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="name@institution.edu"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold placeholder:text-slate-400 outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2 ml-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Master Key</label>
                  <button type="button" className="text-[10px] font-black text-brand-600 uppercase tracking-widest hover:underline">Reset</button>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold placeholder:text-slate-400 outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary h-14 flex items-center justify-center gap-3 relative overflow-hidden group shadow-brand-500/20"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <span className="relative z-10 text-sm">Synchronize Access</span>
                    <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
            </form>

            <div className="mt-10">
              <div className="relative mb-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-100"></div>
                </div>
                <div className="relative flex justify-center text-[10px] font-black uppercase tracking-[0.2em]">
                  <span className="bg-white px-4 text-slate-400">Collaborative SSO</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <button className="flex items-center justify-center gap-3 py-3 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-slate-100 transition-colors group">
                  <Shield className="w-4 h-4 text-brand-600 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">Enterprise Shield SSO</span>
                </button>
              </div>
            </div>
          </div>

          <p className="mt-8 text-center text-sm font-medium text-slate-500">
            Unauthorized? {' '}
            <Link to="/register" className="text-brand-600 font-black hover:underline underline-offset-4">Register your Campus</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
