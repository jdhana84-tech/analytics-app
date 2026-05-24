import React, { useEffect, useState } from 'react';
import { 
  Users, 
  Search, 
  MoreVertical, 
  UserPlus, 
  Trash2, 
  Shield, 
  ShieldCheck, 
  GraduationCap,
  Loader2,
  Filter,
  ArrowUpDown,
  Mail,
  UserCheck,
  ChevronRight,
  MoreHorizontal
} from 'lucide-react';
import api from '../services/api';
import { User, UserRole } from '../types';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

const ManageUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/admin/users');
      setUsers(data);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleUpdate = async (id: string, newRole: UserRole) => {
    try {
      await api.put(`/admin/users/${id}/role`, { role: newRole });
      toast.success(`Role updated successfully`);
      fetchUsers();
    } catch (error) {
      toast.error('Privilege escalation failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('IRREVERSIBLE ACTION: Are you sure you want to purge this record?')) return;
    try {
      await api.delete(`/admin/users/${id}`);
      toast.success('Core record purged');
      setUsers(users.filter(u => u._id !== id));
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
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
             <Shield className="w-3 h-3 text-brand-600" />
             <span className="text-[10px] font-black text-brand-600 uppercase tracking-[0.3em]">Governance Module</span>
           </div>
           <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none">Identity Management</h1>
           <p className="text-slate-500 text-sm mt-3 font-medium">Provision institutional roles and authority levels.</p>
        </div>
        <button className="h-14 px-8 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-3xl flex items-center gap-3 shadow-2xl hover:bg-slate-800 transition-all group overflow-hidden relative">
          <div className="absolute inset-0 bg-brand-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <UserPlus className="w-4 h-4" />
          Provision New Entity
        </button>
      </div>

      <motion.div variants={itemVariants} className="glass-card rounded-[2.5rem] border-white shadow-2xl overflow-hidden">
        <div className="p-10 border-b border-slate-100 flex flex-col xl:flex-row gap-6">
          <div className="relative flex-1 group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
            <input 
              type="text" 
              placeholder="SEARCH BY IDENTITY OR ALIAS..." 
              className="w-full pl-14 pr-6 py-4 bg-[#f8fafc] border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 focus:bg-white transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-5 py-4 bg-[#f8fafc] border border-slate-100 rounded-2xl">
               <Filter className="w-4 h-4 text-slate-400" />
               <select 
                 className="bg-transparent text-[10px] font-black text-slate-600 uppercase tracking-widest outline-none appearance-none pr-8 cursor-pointer"
                 value={roleFilter}
                 onChange={(e) => setRoleFilter(e.target.value)}
               >
                 <option value="all">ALL PRIVILEGE LEVELS</option>
                 <option value="admin">SYSTEM ADMINISTRATORS</option>
                 <option value="teacher">INSTRUCTIONAL FACULTY</option>
                 <option value="student">ACADEMIC ENTITIES</option>
               </select>
             </div>
             
             <div className="flex bg-slate-100 p-1.5 rounded-2xl">
               <button className="px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-200 text-[9px] font-black uppercase tracking-widest text-slate-900">Advanced</button>
               <button className="px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-brand-600 transition-colors">Export JSON</button>
             </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f8fafc]/50">
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Entity Identity</th>
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Authority Level</th>
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Presence Status</th>
                <th className="px-10 py-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Orchestration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <AnimatePresence mode="popLayout">
                {loading ? (
                  <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <td colSpan={4} className="px-10 py-32 text-center">
                      <Loader2 className="w-12 h-12 text-brand-600 animate-spin mx-auto mb-6" />
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Synchronizing Registry...</p>
                    </td>
                  </motion.tr>
                ) : filteredUsers.length === 0 ? (
                  <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <td colSpan={4} className="px-10 py-32 text-center">
                      <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
                        <Users className="w-8 h-8 text-slate-300" />
                      </div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">No entities matched the current query.</p>
                    </td>
                  </motion.tr>
                ) : (
                  filteredUsers.map((user) => (
                    <motion.tr 
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      key={user._id} 
                      className="hover:bg-[#f8fafc]/50 transition-all duration-300 group"
                    >
                      <td className="px-10 py-6">
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-[11px] font-black text-slate-400 group-hover:text-brand-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-sm">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-black text-slate-900 tracking-tight leading-none mb-1.5">{user.name}</p>
                            <div className="flex items-center gap-2 text-slate-400">
                               <Mail className="w-3 h-3" />
                               <p className="text-[10px] font-bold uppercase tracking-widest">{user.email}</p>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-6">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                            user.role === 'admin' ? 'bg-brand-50 text-brand-600' :
                            user.role === 'teacher' ? 'bg-emerald-50 text-emerald-600' :
                            'bg-slate-100 text-slate-500'
                          }`}>
                            {user.role === 'admin' && <ShieldCheck className="w-4 h-4" />}
                            {user.role === 'teacher' && <GraduationCap className="w-4 h-4" />}
                            {user.role === 'student' && <Users className="w-4 h-4" />}
                          </div>
                          <span className={`text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border transition-colors ${
                            user.role === 'admin' ? 'bg-brand-50 text-brand-700 border-brand-100' :
                            user.role === 'teacher' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                            'bg-slate-100 text-slate-600 border-slate-200'
                          }`}>
                            {user.role}
                          </span>
                        </div>
                      </td>
                      <td className="px-10 py-6">
                        <div className="inline-flex items-center gap-2.5 py-2 px-5 rounded-full text-[9px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-700 border border-emerald-100">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          ACTIVE_ENTITY
                        </div>
                      </td>
                      <td className="px-10 py-6 text-right">
                        <div className="flex items-center justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                          <div className="flex items-center bg-white border border-slate-100 rounded-2xl p-1 shadow-xl">
                            <button 
                              onClick={() => handleRoleUpdate(user._id, 'student')}
                              className={`w-9 h-9 rounded-xl flex items-center justify-center hover:bg-slate-50 transition-all ${user.role === 'student' ? 'bg-slate-50 border border-slate-100' : ''}`}
                              title="Provision as Student"
                            >
                              <Users className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
                            </button>
                            <button 
                              onClick={() => handleRoleUpdate(user._id, 'teacher')}
                              className={`w-9 h-9 rounded-xl flex items-center justify-center hover:bg-emerald-50 transition-all ${user.role === 'teacher' ? 'bg-emerald-50 border border-emerald-100 shadow-sm' : ''}`}
                              title="Escalate to Faculty"
                            >
                              <GraduationCap className={`w-4 h-4 ${user.role === 'teacher' ? 'text-emerald-600' : 'text-slate-400 hover:text-emerald-600'}`} />
                            </button>
                            <button 
                              onClick={() => handleRoleUpdate(user._id, 'admin')}
                              className={`w-9 h-9 rounded-xl flex items-center justify-center hover:bg-brand-50 transition-all ${user.role === 'admin' ? 'bg-brand-50 border border-brand-100 shadow-sm' : ''}`}
                              title="Escalate to System Root"
                            >
                              <Shield className={`w-4 h-4 ${user.role === 'admin' ? 'text-brand-600' : 'text-slate-400 hover:text-brand-600'}`} />
                            </button>
                          </div>
                          <button 
                            onClick={() => handleDelete(user._id)}
                            className="w-11 h-11 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 rounded-2xl transition-all duration-500"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ManageUsers;
