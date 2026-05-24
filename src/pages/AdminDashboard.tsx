import React, { useEffect, useState } from 'react';
import { 
  Users, 
  GraduationCap, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Zap,
  Globe,
  Plus
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { motion } from 'motion/react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 1240,
    totalTeachers: 86,
    attendanceRate: 92.4,
    passRate: 84.5
  });

  const attendanceData = [
    { name: 'Mon', rate: 85, target: 90 },
    { name: 'Tue', rate: 90, target: 90 },
    { name: 'Wed', rate: 95, target: 90 },
    { name: 'Thu', rate: 88, target: 90 },
    { name: 'Fri', rate: 92, target: 90 },
  ];

  const enrollmentData = [
    { name: 'Computer Science', value: 450 },
    { name: 'Electronics', value: 300 },
    { name: 'Mechanical', value: 250 },
    { name: 'Civil Engineering', value: 240 },
  ];

  const COLORS = ['#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe'];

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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
            <span className="text-[10px] font-black text-brand-600 uppercase tracking-[0.3em]">Institutional Pulse</span>
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none">Administration Hub</h1>
          <p className="text-slate-500 text-sm mt-3 font-medium">Monitoring orchestrations across all departments in real-time.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="h-11 px-5 bg-white border border-slate-200 text-xs font-black uppercase tracking-widest text-slate-700 rounded-2xl flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
             Download Report <Globe className="w-4 h-4" />
          </button>
          <button className="h-11 px-5 bg-brand-600 text-xs font-black uppercase tracking-widest text-white rounded-2xl flex items-center gap-2 shadow-lg shadow-brand-500/20 hover:bg-brand-700 transition-all">
             New Entry <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Enrollment" 
          value={stats.totalStudents.toLocaleString()} 
          change="+12.4% / mo" 
          icon={Users}
          trend="up"
          color="bg-brand-500"
        />
        <StatCard 
          title="Active Faculty" 
          value={stats.totalTeachers.toString()} 
          change="8 New this sem" 
          icon={GraduationCap}
          trend="up"
          color="bg-indigo-500"
        />
        <StatCard 
          title="System Attendance" 
          value={`${stats.attendanceRate}%`} 
          change="-0.2% variance" 
          icon={Activity}
          trend="down"
          color="bg-amber-500"
        />
        <StatCard 
          title="Avg. Qualification" 
          value={`${stats.passRate}%`} 
          change="+1.5% improvement" 
          icon={CheckCircle2}
          trend="up"
          color="bg-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Analytics Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2 glass-card p-10 rounded-[2.5rem] border-white/40 shadow-2xl shadow-brand-900/5">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-10">
            <div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">Presence Distribution</h3>
              <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Attendance metrics by cycle</p>
            </div>
            <div className="flex items-center p-1 bg-slate-100 rounded-xl">
              {['7D', '30D', '90D'].map(period => (
                <button key={period} className={`px-4 py-1.5 text-[10px] font-black rounded-lg transition-all ${period === '7D' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>
                  {period}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceData}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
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
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-900 p-4 rounded-2xl shadow-2xl border border-slate-800">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{payload[0].payload.name}</p>
                          <p className="text-xl font-black text-white">{payload[0].value}% <span className="text-[10px] text-slate-500">Attendance</span></p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area type="monotone" dataKey="rate" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorRate)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Distribution Chart */}
        <motion.div variants={itemVariants} className="glass-card p-10 rounded-[2.5rem] border-white/40 shadow-2xl">
          <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase mb-2">Department Mix</h3>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-10">Institutional Load</p>
          <div className="h-[240px] relative mb-10">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={enrollmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={95}
                  paddingAngle={8}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {enrollmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-black text-slate-900">4</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sectors</span>
            </div>
          </div>
          <div className="space-y-4">
             {enrollmentData.map((item, index) => (
               <div key={item.name} className="flex justify-between items-center group">
                 <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: COLORS[index] }}></div>
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-slate-900 transition-colors">{item.name}</span>
                 </div>
                 <span className="text-sm font-black text-slate-900">{item.value}</span>
               </div>
             ))}
          </div>
        </motion.div>
      </div>

      {/* System Logs */}
      <motion.div variants={itemVariants} className="glass-card p-10 rounded-[3rem] border-white shadow-2xl">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">Infrastructure Logs</h3>
            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Real-time system state monitoring</p>
          </div>
          <button className="text-[10px] font-black text-brand-600 uppercase tracking-widest hover:underline px-4 py-2 bg-brand-50 rounded-xl">Full Audit Trail</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          <ActivityItem 
            user="Director Office" 
            action="Executed Batch Data Ingestion" 
            time="14m ago" 
            icon={Zap}
            color="bg-amber-100 text-amber-600"
          />
          <ActivityItem 
            user="Institutional Bot" 
            action="Generated Compliance Reports" 
            time="52m ago" 
            icon={Clock}
            color="bg-blue-100 text-blue-600"
          />
          <ActivityItem 
            user="Prof. Elias Thorne" 
            action="Authorized Attendance Cycle" 
            time="2h ago" 
            icon={GraduationCap}
            color="bg-indigo-100 text-indigo-600"
          />
          <ActivityItem 
            user="System Admin" 
            action="Updated Core RBAC Settings" 
            time="5h ago" 
            icon={Users}
            color="bg-slate-100 text-slate-600"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

const StatCard = ({ title, value, change, icon: Icon, trend, color }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-card p-8 rounded-[2.5rem] border-white/50 shadow-xl shadow-brand-900/5 group cursor-default"
  >
    <div className="flex justify-between items-start mb-6">
      <div className={`p-4 ${color} rounded-2xl shadow-lg shadow-brand-500/10 group-hover:scale-110 transition-transform`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <button className="text-slate-300 hover:text-slate-600 transition-colors">
        <MoreVertical className="w-5 h-5" />
      </button>
    </div>
    <div>
      <p className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">{title}</p>
      <h4 className="text-3xl font-black text-slate-900 tracking-tighter leading-none mb-4">{value}</h4>
      <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
        {trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1.5" /> : <ArrowDownRight className="w-3 h-3 mr-1.5" />}
        {change}
      </div>
    </div>
  </motion.div>
);

const ActivityItem = ({ user, action, time, icon: Icon, color }: any) => (
  <div className="flex items-center space-x-5 group">
    <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-all duration-300`}>
      <Icon className="w-6 h-6" />
    </div>
    <div className="flex-1">
      <div className="flex justify-between items-start mb-1">
        <p className="text-xs font-black text-slate-900 uppercase tracking-wide group-hover:text-brand-600 transition-colors">{user}</p>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{time}</span>
      </div>
      <p className="text-xs text-slate-500 font-medium leading-relaxed">{action}</p>
    </div>
  </div>
);

export default AdminDashboard;
