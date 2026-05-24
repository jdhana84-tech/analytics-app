import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { 
  Users, 
  UserCheck, 
  Percent, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Loader2,
  Calendar,
  AlertTriangle,
  ChevronRight,
  Sparkles,
  Zap,
  Activity,
  Box
} from 'lucide-react';
import { PerformanceBarChart, TrendLineChart, DistributionPieChart } from '../components/charts/DashboardCharts';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  attendanceRate: number;
  passPercentage: number;
}

const Dashboard = () => {
  const { user, role } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [performanceData, setPerformanceData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, perfRes] = await Promise.all([
          api.get('/analytics/summary'),
          api.get('/analytics/performance')
        ]);
        setStats(statsRes.data);
        setPerformanceData(perfRes.data);
      } catch (error: any) {
        toast.error('Sync failure detected');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center">
        <div className="relative">
          <Loader2 className="w-16 h-16 text-brand-600 animate-spin" />
          <Box className="w-8 h-8 text-brand-400 absolute inset-0 m-auto animate-pulse" />
        </div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mt-10 animate-pulse">Synchronizing Intelligence...</p>
      </div>
    );
  }

  const statCards = [
    { title: 'Registered Entities', value: stats?.totalStudents, icon: Users, color: 'brand', trend: 12 },
    { title: 'Authorized Faculty', value: stats?.totalTeachers, icon: UserCheck, color: 'indigo', trend: 4 },
    { title: 'Attendance Health', value: `${stats?.attendanceRate}%`, icon: Activity, color: 'emerald', trend: -1.2 },
    { title: 'Cohort Performance', value: `${stats?.passPercentage}%`, icon: Zap, color: 'amber', trend: 5.4 },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={container}
      className="space-y-12 pb-12"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 py-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-brand-600 fill-brand-600" />
            <span className="text-[10px] font-black text-brand-600 uppercase tracking-[0.4em]">System Status: Online</span>
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">Console Executive</h1>
          <p className="text-slate-500 text-sm mt-4 font-medium max-w-lg">
            Proprietary analytics engine delivering predictive student life-cycle insights for the {role} management tier.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="h-14 flex items-center gap-3 px-6 bg-white border border-slate-100 rounded-[1.5rem] shadow-sm group hover:border-brand-500/20 transition-all cursor-default">
            <Calendar className="w-5 h-5 text-slate-400 group-hover:text-brand-600 transition-colors" />
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Fiscal Period</p>
              <p className="text-xs font-black text-slate-900 uppercase">Quarter 02 • 2026</p>
            </div>
          </div>
          <button className="h-14 px-8 bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-[1.5rem] shadow-2xl hover:bg-slate-800 transition-all flex items-center gap-3">
            Core Report <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {statCards.map((card, idx) => (
          <motion.div 
            key={idx} 
            variants={item}
            whileHover={{ y: -5 }}
            className="group glass-card p-8 rounded-[2.5rem] border-white/50 shadow-xl border-2 transition-all duration-500 cursor-default"
          >
            <div className="flex justify-between items-start mb-8">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-700 shadow-lg ${
                card.color === 'brand' ? 'bg-brand-600 shadow-brand-500/20' :
                card.color === 'indigo' ? 'bg-indigo-600 shadow-indigo-500/20' :
                card.color === 'emerald' ? 'bg-emerald-600 shadow-emerald-500/20' : 'bg-amber-600 shadow-amber-500/20'
              } group-hover:rotate-12`}>
                <card.icon className="w-7 h-7 text-white" />
              </div>
              <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border ${
                card.trend > 0 ? 'text-emerald-700 bg-emerald-50 border-emerald-100' : 'text-rose-700 bg-rose-50 border-rose-100'
              }`}>
                {card.trend > 0 ? <TrendingUp className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                {Math.abs(card.trend)}%
              </div>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1 leading-none">{card.title}</p>
            <h4 className="text-4xl font-black text-slate-900 tracking-tighter">{card.value}</h4>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Visualization */}
        <motion.div variants={item} className="lg:col-span-2 glass-card p-10 rounded-[3rem] border-white/60 shadow-2xl border-2">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-12">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Curriculum Stratification</h2>
              <p className="text-[10px] font-black text-slate-400 mt-2 uppercase tracking-widest">Global success metrics by operational unit</p>
            </div>
            <div className="flex bg-[#f8fafc] p-1.5 rounded-2xl border border-slate-100">
               <button className="px-4 py-2 bg-white rounded-xl shadow-sm text-[9px] font-black uppercase tracking-widest text-slate-900">Density</button>
               <button className="px-4 py-2 text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-brand-600 transition-colors">Cumulative</button>
            </div>
          </div>
          <div className="h-[360px]">
             <PerformanceBarChart data={performanceData?.subjectStats || []} />
          </div>
        </motion.div>

        {/* Success Probability Card */}
        <motion.div variants={item} className="glass-card p-10 rounded-[3rem] border-white/60 shadow-2xl border-2 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 -mr-8 -mt-8 group-hover:scale-125 transition-transform duration-1000">
             <Zap className="w-48 h-48 text-brand-600 fill-current" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-12 text-center uppercase">System Integrity</h2>
          <div className="relative">
            <DistributionPieChart data={[
              { name: 'Baseline Success', value: stats?.passPercentage || 0 },
              { name: 'Deviation Identified', value: 100 - (stats?.passPercentage || 0) }
            ]} />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center group-hover:scale-110 transition-transform duration-700">
                <p className="text-5xl font-black text-slate-900 tracking-tighter leading-none">{stats?.passPercentage}%</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-3">Weighted Avg</p>
              </div>
            </div>
          </div>
          <div className="mt-12 space-y-4 relative z-10">
            <StatsNavButton label="OPTIMIZED UNITS" color="brand" />
            <StatsNavButton label="INTERVENTION BUFFER" color="rose" />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div variants={item} className="glass-card p-10 rounded-[3rem] border-white/60 shadow-2xl border-2">
          <div className="flex items-center gap-3 mb-10">
            <TrendingUp className="w-6 h-6 text-brand-600" />
            <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Momentum Trend</h2>
          </div>
          <div className="h-[300px]">
            <TrendLineChart data={performanceData?.monthlyTrends || []} />
          </div>
        </motion.div>

        <motion.div variants={item} className="glass-card p-10 rounded-[3rem] border-white/60 shadow-2xl border-2">
          <div className="flex items-center gap-3 mb-10">
            <AlertTriangle className="w-6 h-6 text-rose-500" />
            <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">High-Risk Signals</h2>
          </div>
          <div className="space-y-5">
            <InsightAlert 
              type="danger" 
              title="Attendance Volatility" 
              desc="Cohort 2026-B Morning presence has deviated by -18.4% since last sync." 
            />
            <InsightAlert 
              type="success" 
              title="Ingestion Efficiency" 
              desc="Asset provisioning speed has increased following the recent pipeline optimization." 
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const StatsNavButton = ({ label, color }: any) => (
  <button className={`w-full flex items-center justify-between p-5 ${
    color === 'brand' ? 'bg-brand-50 border-brand-100/50' : 'bg-rose-50 border-rose-100/50'
  } border rounded-[1.5rem] group hover:scale-[1.02] transition-all duration-300`}>
    <div className="flex items-center gap-3">
      <div className={`w-2.5 h-2.5 rounded-full ${color === 'brand' ? 'bg-brand-500' : 'bg-rose-500'} group-hover:scale-150 transition-transform`}></div>
      <span className={`text-[10px] font-black uppercase tracking-widest ${color === 'brand' ? 'text-brand-900' : 'text-rose-900'}`}>{label}</span>
    </div>
    <ChevronRight className={`w-5 h-5 ${color === 'brand' ? 'text-brand-400' : 'text-rose-400'} group-hover:translate-x-1 transition-transform`} />
  </button>
);

const InsightAlert = ({ type, title, desc }: any) => (
  <div className={`p-6 rounded-[2rem] border transition-all duration-500 cursor-pointer group ${
    type === 'danger' ? 'bg-rose-50/50 border-rose-100 hover:bg-rose-50' : 'bg-emerald-50/50 border-emerald-100 hover:bg-emerald-50'
  }`}>
    <div className="flex gap-5">
      <div className="w-12 h-12 rounded-2xl bg-white border border-white/50 flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
        {type === 'danger' ? <AlertTriangle className="w-6 h-6 text-rose-500" /> : <TrendingUp className="w-6 h-6 text-emerald-500" />}
      </div>
      <div>
        <div className="flex items-center gap-3 mb-2">
          <p className={`text-base font-black tracking-tight ${type === 'danger' ? 'text-rose-900' : 'text-emerald-900'}`}>{title}</p>
          <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest ${
            type === 'danger' ? 'bg-rose-200 text-rose-900' : 'bg-emerald-200 text-emerald-900'
          }`}>{type === 'danger' ? 'CRITICAL' : 'OPTIMIZED'}</span>
        </div>
        <p className={`text-xs font-medium leading-relaxed opacity-70 ${type === 'danger' ? 'text-rose-700' : 'text-emerald-700'}`}>{desc}</p>
      </div>
    </div>
  </div>
);

export default Dashboard;
