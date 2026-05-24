import React from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle,
  Database,
  ArrowRight,
  Filter,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface ValidationPreviewProps {
  data: any[];
  summary: any;
  onCancel: () => void;
  onConfirm: (action: 'skip' | 'overwrite') => void;
  loading: boolean;
}

const ValidationPreview: React.FC<ValidationPreviewProps> = ({ 
  data, 
  summary, 
  onCancel, 
  onConfirm,
  loading
}) => {
  const [filter, setFilter] = React.useState<'all' | 'valid' | 'invalid' | 'duplicates'>('all');
  const [action, setAction] = React.useState<'skip' | 'overwrite'>('overwrite');

  const filteredData = data.filter(row => {
    if (filter === 'valid') return row.status === 'valid' && !row.isDuplicate;
    if (filter === 'invalid') return row.status === 'invalid';
    if (filter === 'duplicates') return row.isDuplicate;
    return true;
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <SummaryCard 
          label="Total Entities" 
          value={summary.total} 
          icon={Database} 
          color="bg-slate-50 text-slate-900"
          active={filter === 'all'}
          onClick={() => setFilter('all')}
        />
        <SummaryCard 
          label="Valid Sync" 
          value={summary.valid - summary.duplicates} 
          icon={CheckCircle2} 
          color="bg-emerald-50 text-emerald-700" 
          active={filter === 'valid'}
          onClick={() => setFilter('valid')}
        />
        <SummaryCard 
          label="Duplicates Found" 
          value={summary.duplicates} 
          icon={AlertTriangle} 
          color="bg-amber-50 text-amber-700" 
          active={filter === 'duplicates'}
          onClick={() => setFilter('duplicates')}
        />
        <SummaryCard 
          label="Schema Errors" 
          value={summary.invalid} 
          icon={XCircle} 
          color="bg-rose-50 text-rose-700" 
          active={filter === 'invalid'}
          onClick={() => setFilter('invalid')}
        />
      </div>

      <div className="glass-card rounded-[3rem] border-white/50 shadow-2xl overflow-hidden border-2">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
             <Filter className="w-5 h-5 text-slate-400" />
             <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Dataset Preview</h3>
          </div>
          <div className="flex bg-white p-1.5 rounded-2xl border border-slate-100">
             {(['all', 'valid', 'duplicates', 'invalid'] as const).map(f => (
               <button 
                 key={f}
                 onClick={() => setFilter(f)}
                 className={cn(
                   "px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all",
                   filter === f ? "bg-slate-900 text-white shadow-lg" : "text-slate-400 hover:text-slate-900"
                 )}
               >
                 {f}
               </button>
             ))}
          </div>
        </div>

        <div className="max-h-[500px] overflow-auto scrollbar-thin scrollbar-thumb-slate-200">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-white z-10">
              <tr>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Identifer</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Academic Entity</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Department</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Integrity Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredData.map((row, idx) => (
                <tr key={idx} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="p-6">
                    <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{row.data.studentId || 'N/A'}</p>
                    <p className="text-[10px] font-medium text-slate-400 mt-1">{row.data.email || 'No Email'}</p>
                  </td>
                  <td className="p-6">
                    <p className="text-sm font-black text-slate-900 tracking-tight">{row.data.name || 'Unknown'}</p>
                  </td>
                  <td className="p-6">
                    <p className="inline-flex px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-black text-slate-600 uppercase tracking-widest">
                      {row.data.department || 'N/A'} • S{row.data.semester || '?'}
                    </p>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center gap-2">
                       {row.status === 'valid' && !row.isDuplicate && (
                         <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase rounded-lg">
                           <CheckCircle2 className="w-3 h-3" /> Ready
                         </span>
                       )}
                       {row.isDuplicate && (
                         <span className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 text-[10px] font-black uppercase rounded-lg">
                           <AlertTriangle className="w-3 h-3" /> Duplicate
                         </span>
                       )}
                       {row.status === 'invalid' && (
                         <span className="flex items-center gap-1.5 px-3 py-1 bg-rose-50 text-rose-700 text-[10px] font-black uppercase rounded-lg">
                           <XCircle className="w-3 h-3" /> Error
                         </span>
                       )}
                    </div>
                    {row.errors.length > 0 && (
                      <p className="text-[10px] font-medium text-rose-500 mt-2">{row.errors[0]}</p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 glass-card p-10 rounded-[3rem] border-white/50 shadow-xl border-2">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-8">Conflict Strategy</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <StrategyButton 
              title="Overwrite Existing" 
              desc="Update academic profiles for identified duplicates." 
              active={action === 'overwrite'}
              onClick={() => setAction('overwrite')}
            />
            <StrategyButton 
              title="Skip Conflicts" 
              desc="Preserve system integrity by ignoring duplicate entries." 
              active={action === 'skip'}
              onClick={() => setAction('skip')}
            />
          </div>
        </div>

        <div className="lg:w-96 flex flex-col gap-4">
           <button 
             disabled={loading || summary.valid === 0}
             onClick={() => onConfirm(action)}
             className="flex-1 bg-brand-600 text-white rounded-[2.5rem] flex flex-col items-center justify-center gap-3 hover:bg-brand-700 transition-all p-8 shadow-2xl group"
           >
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Check className="w-6 h-6" />
              </div>
              <div className="text-center">
                 <p className="text-xs font-black uppercase tracking-[0.3em]">Commit Dataset</p>
                 <p className="text-[10px] font-medium opacity-60 mt-1">Initialize bulk sync into ledger</p>
              </div>
           </button>
           <button 
             onClick={onCancel}
             className="h-16 border-2 border-slate-100 rounded-3xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:bg-slate-50 transition-all"
           >
             Cancel Pipeline
           </button>
        </div>
      </div>
    </div>
  );
};

const SummaryCard = ({ label, value, icon: Icon, color, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={cn(
      "p-6 rounded-[2rem] border transition-all duration-500 text-left group",
      active ? "border-brand-500 shadow-xl scale-[1.02]" : "border-slate-100 hover:border-brand-200"
    )}
  >
    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:rotate-12", color)}>
      <Icon className="w-5 h-5" />
    </div>
    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">{label}</p>
    <p className="text-3xl font-black text-slate-900 tracking-tighter">{value}</p>
  </button>
);

const StrategyButton = ({ title, desc, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={cn(
      "p-6 rounded-3xl border-2 text-left transition-all group",
      active ? "bg-slate-900 border-slate-900 text-white" : "border-slate-100 hover:border-slate-200"
    )}
  >
    <div className={cn(
      "w-8 h-8 rounded-lg flex items-center justify-center mb-4 transition-all",
      active ? "bg-brand-600" : "bg-slate-100"
    )}>
      <ArrowRight className="w-4 h-4" />
    </div>
    <p className={cn("text-[11px] font-black uppercase tracking-widest mb-1.5", active ? "text-white" : "text-slate-900")}>{title}</p>
    <p className={cn("text-[10px] font-medium leading-relaxed", active ? "text-slate-400" : "text-slate-500")}>{desc}</p>
  </button>
);

export default ValidationPreview;
