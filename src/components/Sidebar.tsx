import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  BookOpen, 
  CheckSquare, 
  BarChart3, 
  Upload,
  LogOut,
  UserCircle,
  FileText,
  Activity,
  Settings,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const Sidebar = () => {
  const { role, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Executive Console', path: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'teacher', 'student'] },
    { name: 'Student Directory', path: '/students', icon: Users, roles: ['admin', 'teacher'] },
    { name: 'Faculty Staff', path: '/teachers', icon: GraduationCap, roles: ['admin'] },
    { name: 'Academic Ledger', path: '/marks', icon: BookOpen, roles: ['teacher', 'student'] },
    { name: 'Attendance Hub', path: '/attendance', icon: CheckSquare, roles: ['teacher', 'student', 'admin'] },
    { name: 'Assignments', path: '/assignments', icon: FileText, roles: ['teacher', 'student'] },
    { name: 'Data Pipeline', path: '/upload', icon: Upload, roles: ['admin', 'teacher'] },
    { name: 'Analytics Suite', path: '/analytics', icon: BarChart3, roles: ['admin', 'teacher'] },
  ];

  const filteredItems = navItems.filter(item => role && item.roles.includes(role));

  return (
    <div className="w-80 h-screen bg-slate-950 text-slate-400 flex flex-col sticky top-0 z-40 border-r border-white/5">
      <div className="p-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-brand-900/40 rotate-3">
            <GraduationCap className="text-white w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tighter leading-none">EduInsight</h1>
            <p className="text-[9px] text-brand-500 font-black uppercase tracking-[0.4em] mt-1">Intelligence</p>
          </div>
        </motion.div>
      </div>

      <nav className="flex-1 px-6 space-y-2 overflow-y-auto py-4 scrollbar-none">
        <p className="px-4 mb-6 text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">Operational Workspace</p>
        {filteredItems.map((item, idx) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "group relative flex items-center px-5 py-4 text-xs font-black uppercase tracking-widest rounded-2xl transition-all duration-500",
              isActive 
                ? "bg-white/5 text-white shadow-2xl ring-1 ring-white/10" 
                : "hover:bg-white/5 hover:text-white"
            )}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div 
                    layoutId="activeNav"
                    className="absolute left-0 w-1.5 h-6 bg-brand-600 rounded-r-full"
                  />
                )}
                <item.icon className={cn("w-5 h-5 mr-4 transition-all duration-500", isActive ? "text-brand-500" : "text-slate-600 group-hover:text-brand-400 group-hover:scale-110")} />
                <span className="relative z-10">{item.name}</span>
                {isActive && <Activity className="w-3 h-3 ml-auto text-brand-500 animate-pulse" />}
              </>
            )}
          </NavLink>
        ))}

        <div className="pt-10">
          <p className="px-4 mb-6 text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">Personal Account</p>
          <NavLink
            to="/profile"
            className={({ isActive }) => cn(
              "group relative flex items-center px-5 py-4 text-xs font-black uppercase tracking-widest rounded-2xl transition-all duration-500",
              isActive 
                ? "bg-white/5 text-white shadow-2xl ring-1 ring-white/10" 
                : "hover:bg-white/5 hover:text-white"
            )}
          >
            <UserCircle className="w-5 h-5 mr-4 text-slate-600 group-hover:text-brand-400" />
            Profile Console
          </NavLink>
          <NavLink
            to="/settings"
            className={({ isActive }) => cn(
              "group relative flex items-center px-5 py-4 text-xs font-black uppercase tracking-widest rounded-2xl transition-all duration-500",
              isActive 
                ? "bg-white/5 text-white shadow-2xl ring-1 ring-white/10" 
                : "hover:bg-white/5 hover:text-white"
            )}
          >
            <Settings className="w-5 h-5 mr-4 text-slate-600 group-hover:text-brand-400" />
            Control Panel
          </NavLink>
        </div>
      </nav>

      <div className="p-6">
        <div className="p-6 bg-slate-900/50 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:rotate-45 transition-transform duration-1000">
             <Sparkles className="w-12 h-12 text-brand-600" />
          </div>
          <div className="flex items-center gap-4 mb-6 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center text-white font-black text-lg shadow-xl shadow-brand-900/40">
              {user?.name?.charAt(0)}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-black text-white truncate leading-none mb-1.5 underline decoration-brand-600/50 underline-offset-4">{user?.name}</p>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest leading-none">{role}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center h-12 text-[10px] font-black text-slate-400 hover:text-rose-400 hover:bg-rose-400/5 border border-white/5 rounded-xl transition-all duration-500 uppercase tracking-[0.2em]"
          >
            <LogOut className="w-4 h-4 mr-3" />
            Terminate
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
