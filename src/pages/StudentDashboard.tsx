import React from 'react';
import { 
  Trophy, 
  Calendar, 
  BookOpen, 
  Target,
  ArrowRight,
  Download,
  AlertCircle,
  TrendingUp,
  Award,
  Zap,
  MoreVertical,
  Clock
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { motion } from 'motion/react';

const StudentDashboard = () => {
  const performanceTrends = [
    { month: 'Jan', gpa: 3.2 },
    { month: 'Feb', gpa: 3.4 },
    { month: 'Mar', gpa: 3.1 },
    { month: 'Apr', gpa: 3.6 },
    { month: 'May', gpa: 3.8 },
  ];

  const currentSubjects = [
    { name: 'Computer Science', grade: 'A', progress: 92, teacher: 'Dr. Smith', color: 'bg-brand-500' },
    { name: 'Mathematics', grade: 'B+', progress: 78, teacher: 'Prof. Jameel', color: 'bg-indigo-500' },
    { name: 'Physics', grade: 'A-', progress: 85, teacher: 'Ms. Clara', color: 'bg-emerald-500' },
    { name: 'Digital Logic', grade: 'C+', progress: 62, teacher: 'Mr. Wilson', color: 'bg-amber-500' },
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
      {/* Dynamic Welcome Header */}
      <motion.div variants={itemVariants} className="relative overflow-hidden bg-slate-900 px-10 py-12 rounded-[3rem] text-white shadow-2xl border border-slate-800">
        <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[150%] bg-brand-600/10 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex items-center gap-6">
             <div className="w-20 h-20 bg-white/5 backdrop-blur-2xl rounded-3xl flex items-center justify-center text-4xl border border-white/10 shadow-2xl">
               <motion.span animate={{ rotate: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 2 }}>👋</motion.span>
             </div>
             <div>
               <div className="flex items-center gap-3 mb-2">
                 <span className="text-[10px] font-black text-brand-500 uppercase tracking-[0.4em]">Student Hub</span>
                 <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                 <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Active Session</span>
               </div>
               <h1 className="text-4xl font-black tracking-tight leading-none">Alex Rivera</h1>
               <p className="text-slate-400 text-sm mt-3 font-medium uppercase tracking-widest">CS Engineering • 4th Semester • Section B</p>
             </div>
          </div>
          
          <div className="flex bg-white/5 backdrop-blur-2xl border border-white/10 p-2 rounded-[2rem]">
            <div className="px-8 py-4 text-center">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-brand-500 mb-1">Cumulative GPA</p>
              <p className="text-3xl font-black tracking-tighter">3.82</p>
            </div>
            <div className="px-8 py-4 text-center border-l border-white/10">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-1">Attendance Index</p>
              <p className="text-3xl font-black tracking-tighter">94%</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Academic Trends */}
        <motion.div variants={itemVariants} className="lg:col-span-2 glass-card p-10 rounded-[2.5rem] border-white/50 shadow-2xl">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">Performance Velocity</h3>
              <p className="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-widest">Academic growth vector analysis</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl">
               <TrendingUp className="w-4 h-4 text-brand-600" />
               <span className="text-[10px] font-black text-slate-900 uppercase">Top 5% Cohort</span>
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceTrends}>
                <defs>
                  <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                   dataKey="month" 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }}
                   dy={15} 
                />
                <YAxis 
                   axisLine={false} 
                   tickLine={false} 
                   domain={[0, 4]} 
                   tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }}
                />
                <Tooltip 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-900 p-4 rounded-2xl shadow-2xl border border-slate-800">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{payload[0].payload.month}</p>
                          <p className="text-xl font-black text-white">{payload[0].value} <span className="text-[10px] text-slate-500 uppercase tracking-widest ml-1">GPA</span></p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area type="monotone" dataKey="gpa" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorGpa)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Priority Milestones */}
        <motion.div variants={itemVariants} className="glass-card p-10 rounded-[2.5rem] border-white/50 shadow-2xl">
          <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase mb-10">Critical Deadlines</h3>
          <div className="space-y-6">
            <DeadlineItem 
              title="Algorithm Architecture" 
              date="Tomorrow • 23:59" 
              tag="Major" 
              color="text-rose-600 bg-rose-50"
            />
            <DeadlineItem 
              title="Neural Network Quiz" 
              date="Thu • 14:00" 
              tag="Exam" 
              color="text-amber-600 bg-amber-50"
            />
            <DeadlineItem 
              title="Graph Theory Lab" 
              date="Next Mon" 
              tag="Lab" 
              color="text-brand-600 bg-brand-50"
            />
          </div>
          <button className="mt-12 w-full py-5 bg-slate-900 text-white rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3">
             Access Portal Calendar <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>

      {/* Course Core */}
      <motion.section variants={itemVariants}>
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-10 px-4">
          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Academic Load</h3>
            <p className="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-widest">Active subject-level orchestrations</p>
          </div>
          <button className="h-10 px-6 border border-slate-200 bg-white rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-600 flex items-center gap-3 hover:bg-slate-50 transition-all shadow-sm">
             Archive Transcript <Download className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentSubjects.map((sub, i) => (
            <motion.div 
              key={sub.name} 
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-[2.5rem] border-white/60 shadow-xl group cursor-default"
            >
              <div className="flex justify-between items-start mb-8">
                <div className={`w-14 h-14 ${sub.color} rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                   <BookOpen className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-slate-900 tracking-tighter group-hover:text-brand-600 transition-colors">{sub.grade}</span>
                </div>
              </div>
              <h4 className="text-sm font-black text-slate-900 mb-1 uppercase tracking-tight leading-none">{sub.name}</h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-8">{sub.teacher}</p>
              
              <div className="space-y-3">
                <div className="flex justify-between text-[9px] font-black uppercase tracking-[0.1em] text-slate-400">
                  <span>Knowledge Index</span>
                  <span className="text-slate-900">{sub.progress}%</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden p-0.5 shadow-inner">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${sub.progress}%` }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                    className={`h-full ${sub.color} rounded-full`}
                  ></motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Adaptive Notifications */}
      <motion.div variants={itemVariants} className="relative overflow-hidden bg-amber-50 group border border-amber-100 p-8 rounded-[2.5rem] flex items-start gap-6 shadow-xl shadow-amber-900/5 transition-all duration-500">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200/20 rounded-full -mr-16 -mt-16 group-hover:scale-125 transition-transform duration-700"></div>
        <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 shrink-0 shadow-sm border border-amber-200 group-hover:rotate-12 transition-transform">
          <AlertCircle className="w-7 h-7" />
        </div>
        <div className="relative z-10">
           <h4 className="text-lg font-black text-amber-900 uppercase tracking-tight mb-2">Intervention Recommended</h4>
           <p className="text-amber-800 text-sm font-medium leading-relaxed max-w-2xl opacity-80">
             Your performance index in <span className="font-black">"Digital Logic"</span> has deviated from the class baseline (62%). We recommend accessing the supplemental resource library or synchronizing with Prof. Wilson during designated office hours (Wed, 16:00).
           </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const DeadlineItem = ({ title, date, tag, color }: any) => (
  <div className="flex items-start space-x-5 group">
    <div className="w-1.5 h-12 rounded-full bg-slate-100 group-hover:bg-brand-500 transition-colors shrink-0"></div>
    <div className="flex-1">
      <div className="flex justify-between items-start mb-1.5">
        <h4 className="text-sm font-black text-slate-800 tracking-tight leading-tight group-hover:text-brand-600 transition-colors">{title}</h4>
        <span className={`px-2.5 py-1 rounded-lg text-[8px] font-black uppercase tracking-[0.1em] ${color} shadow-sm`}>{tag}</span>
      </div>
      <div className="flex items-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
        <Clock className="w-3.5 h-3.5 mr-2" />
        {date}
      </div>
    </div>
  </div>
);

export default StudentDashboard;
