import React, { useState } from 'react';
import { 
  Users, 
  BookOpen, 
  CheckCircle2, 
  AlertTriangle,
  Plus,
  Search,
  Filter,
  ChevronRight,
  TrendingUp,
  Mail,
  MoreVertical,
  Calendar
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { motion } from 'motion/react';

const TeacherDashboard = () => {
  const performanceData = [
    { name: 'A', count: 12 },
    { name: 'B', count: 24 },
    { name: 'C', count: 18 },
    { name: 'D', count: 8 },
    { name: 'F', count: 3 },
  ];

  const weakStudents = [
    { name: 'Alice Johnson', id: 'STU001', score: 42, subject: 'Mathematics', avatar: 'AJ' },
    { name: 'Bob Smith', id: 'STU012', score: 38, subject: 'Physics', avatar: 'BS' },
    { name: 'Charlie Davis', id: 'STU045', score: 45, subject: 'Computer Science', avatar: 'CD' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-10 pb-12"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></div>
            <span className="text-[10px] font-black text-brand-600 uppercase tracking-[0.3em]">Curriculum Active</span>
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none">Instructor Console</h1>
          <p className="text-slate-500 text-sm mt-3 font-medium">Batch 2026 • Computer Science • Section A</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="h-12 px-6 bg-white border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-600 rounded-2xl flex items-center gap-3 hover:bg-slate-50 transition-all shadow-sm">
             <Calendar className="w-4 h-4" /> Attendance Hub
          </button>
          <button className="h-12 px-6 bg-brand-600 text-[10px] font-black uppercase tracking-widest text-white rounded-2xl flex items-center gap-3 shadow-lg shadow-brand-500/20 hover:bg-brand-700 transition-all">
             <Plus className="w-4 h-4" /> Provision Marks
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TeacherStatCard 
          label="Active Students" 
          value="65" 
          change="+2 joining"
          icon={Users} 
          color="bg-brand-500"
        />
        <TeacherStatCard 
          label="Cohort Avg Score" 
          value="78.4%" 
          change="+3.2% trend"
          icon={TrendingUp} 
          color="bg-indigo-500"
        />
        <TeacherStatCard 
          label="Risk Threshold" 
          value="05" 
          change="-2 improved"
          icon={AlertTriangle} 
          color="bg-rose-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Performance Visualization */}
        <motion.div variants={itemVariants} className="glass-card p-10 rounded-[2.5rem] border-white/50 shadow-2xl">
          <div className="flex justify-between items-center mb-10">
             <div>
               <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">Grade Stratification</h3>
               <p className="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-widest leading-none">Class distribution overview</p>
             </div>
             <MoreVertical className="text-slate-400 cursor-pointer" />
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }}
                  dy={15} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }}
                />
                <Tooltip 
                   cursor={{ fill: 'transparent' }}
                   contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="count" radius={[12, 12, 4, 4]} barSize={50}>
                  {performanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index > 3 ? '#f43f5e' : '#6366f1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Priority Intervention Students */}
        <motion.div variants={itemVariants} className="glass-card p-10 rounded-[2.5rem] border-white/50 shadow-2xl flex flex-col">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">High Priority</h3>
              <p className="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-widest">Students below performance baseline</p>
            </div>
            <button className="text-[10px] font-black text-brand-600 bg-brand-50 px-4 py-2 rounded-xl uppercase tracking-widest hover:bg-brand-100 transition-colors">Notify All</button>
          </div>
          <div className="flex-1 space-y-5">
            {weakStudents.map((student) => (
              <div key={student.id} className="group p-5 bg-[#f8fafc] rounded-3xl border border-slate-100 hover:border-brand-500/20 hover:bg-white hover:shadow-2xl transition-all duration-500 cursor-pointer">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-sm font-black text-slate-400 group-hover:text-brand-600 group-hover:scale-110 transition-all duration-500">
                      {student.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900 tracking-tight">{student.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{student.id} • {student.subject}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black text-rose-600 tracking-tighter">{student.score}%</p>
                    <div className="flex items-center gap-1.5 justify-end">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></div>
                      <p className="text-[10px] text-rose-500 font-black uppercase tracking-widest">Critical</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-8 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center hover:bg-slate-800 transition-all group">
            Open Advanced Gradebook <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>

      {/* Class Management Interaction */}
      <motion.div variants={itemVariants} className="glass-card rounded-[3rem] border-white shadow-2xl overflow-hidden">
        <div className="p-10 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">Registry Management</h3>
            <p className="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-widest">Cohort A-26 Enrollment List</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
              <input 
                type="text" 
                placeholder="RECORDS SEARCH..." 
                className="bg-[#f8fafc] border border-slate-100 pl-11 pr-4 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 focus:bg-white outline-none w-72 transition-all"
              />
            </div>
            <button className="w-12 h-12 flex items-center justify-center bg-[#f8fafc] border border-slate-100 rounded-2xl text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-all">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#f8fafc]/50">
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Student Identity</th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Presence Index</th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Latest Delta</th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Health Status</th>
                <th className="px-10 py-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <StudentRow name="David Miller" attendance="94%" lastMark="88/100" status="Excellent" avatar="DM" />
              <StudentRow name="Emily Watson" attendance="82%" lastMark="72/100" status="Average" avatar="EW" />
              <StudentRow name="Gary Vayner" attendance="65%" lastMark="45/100" status="At Risk" avatar="GV" />
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
};

const TeacherStatCard = ({ label, value, change, icon: Icon, color }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-card p-8 rounded-[2.5rem] border-white/50 shadow-xl flex items-center group cursor-default"
  >
    <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mr-6 shadow-lg shadow-brand-500/10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div>
      <p className="text-[10px] font-black text-slate-400 mb-1 uppercase tracking-widest">{label}</p>
      <h4 className="text-3xl font-black text-slate-900 tracking-tighter leading-none">{value}</h4>
      <p className="text-[10px] text-slate-400 mt-2 font-black uppercase tracking-widest">{change}</p>
    </div>
  </motion.div>
);

const StudentRow = ({ name, attendance, lastMark, status, avatar }: any) => (
  <tr className="group hover:bg-[#f8fafc]/50 transition-all duration-300">
    <td className="px-10 py-6">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 shadow-sm group-hover:text-brand-600 transition-colors">
          {avatar}
        </div>
        <span className="text-sm font-black text-slate-900 tracking-tight">{name}</span>
      </div>
    </td>
    <td className="px-10 py-6 text-[11px] font-black text-slate-500 uppercase tracking-widest">{attendance}</td>
    <td className="px-10 py-6 text-sm font-black text-slate-900">{lastMark}</td>
    <td className="px-10 py-6">
      <div className={`inline-flex items-center px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.1em] border ${
        status === 'Excellent' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
        status === 'At Risk' ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-brand-50 text-brand-600 border-brand-100'
      }`}>
        {status}
      </div>
    </td>
    <td className="px-10 py-6 text-right">
      <button className="w-10 h-10 flex items-center justify-center hover:bg-white hover:shadow-lg hover:border-slate-100 border border-transparent rounded-xl text-slate-400 hover:text-brand-600 transition-all transition-all duration-500">
        <ChevronRight className="w-5 h-5" />
      </button>
    </td>
  </tr>
);

export default TeacherDashboard;
