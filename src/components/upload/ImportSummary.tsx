import React from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Database,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';

interface ImportSummaryProps {
  results: {
    total: number;
    success: number;
    failed: number;
    duplicatesSkipped: number;
    errors: string[];
  };
  onFinish: () => void;
}

const ImportSummary: React.FC<ImportSummaryProps> = ({ results, onFinish }) => {
  return (
    <div className="space-y-10 animate-in zoom-in-95 fade-in duration-700">
      <div className="glass-card rounded-[3.5rem] p-12 border-white/50 shadow-2xl border-2 text-center relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-2 bg-emerald-500" />
        
        <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-8 shadow-inner">
           <ShieldCheck className="w-12 h-12" />
        </div>
        
        <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase mb-4">Ingestion Complete</h2>
        <p className="text-sm font-medium text-slate-500 max-w-md mx-auto leading-relaxed">
          The dataset has been successfully processed and integrated into the core student mark management ledger.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto">
          <DetailCard label="TOTAL PROCESSED" value={results.total} color="slate" />
          <DetailCard label="SUCCESSFUL SYNC" value={results.success} color="emerald" />
          <DetailCard label="FAILURES" value={results.failed} color="rose" />
          <DetailCard label="DUPLICATES" value={results.duplicatesSkipped} color="amber" />
        </div>

        {results.errors.length > 0 && (
          <div className="mt-12 bg-rose-50/50 border border-rose-100 rounded-[2rem] p-8 text-left max-w-4xl mx-auto">
            <h3 className="text-[11px] font-black text-rose-800 uppercase tracking-widest mb-6 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              Processing Exceptions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.errors.slice(0, 6).map((error, idx) => (
                <div key={idx} className="p-4 bg-white/50 rounded-xl text-[10px] font-medium text-rose-700/80 border border-rose-50 shadow-sm">
                  {error}
                </div>
              ))}
            </div>
            {results.errors.length > 6 && (
              <p className="mt-6 text-[9px] font-black text-rose-400 uppercase tracking-widest">+ {results.errors.length - 6} Additional Interrupts Recorded</p>
            )}
          </div>
        )}

        <button 
          onClick={onFinish}
          className="mt-16 h-20 px-12 bg-slate-900 text-white rounded-[2rem] text-xs font-black uppercase tracking-[0.4em] hover:bg-brand-600 transition-all duration-700 shadow-2xl flex items-center gap-4 mx-auto group"
        >
          Return to Console
          <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <motion.div 
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="glass-card p-10 rounded-[3rem] border-white/50 shadow-xl border-2 flex items-center justify-between"
         >
            <div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 leading-none">Dataset Precision</p>
               <h4 className="text-3xl font-black text-slate-900 tracking-tighter">
                 {results.total ? Math.round((results.success / results.total) * 100) : 0}%
               </h4>
            </div>
            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500">
               <TrendingUp className="w-8 h-8" />
            </div>
         </motion.div>
         
         <motion.div 
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.1 }}
           className="bg-brand-600 p-10 rounded-[3rem] shadow-2xl shadow-brand-900/20 text-white flex items-center justify-between overflow-hidden relative group"
         >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-150 transition-transform duration-1000">
               <Database className="w-24 h-24" />
            </div>
            <div className="relative z-10">
               <p className="text-[10px] font-black text-brand-200 uppercase tracking-widest mb-2 leading-none">System Sync</p>
               <h4 className="text-3xl font-black text-white tracking-tighter italic">Ledger Updated</h4>
            </div>
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white relative z-10">
               <ShieldCheck className="w-8 h-8" />
            </div>
         </motion.div>
      </div>
    </div>
  );
};

const DetailCard = ({ label, value, color }: any) => {
  const colorMap: any = {
    slate: 'bg-slate-50 text-slate-900',
    emerald: 'bg-emerald-50 text-emerald-700',
    rose: 'bg-rose-50 text-rose-700',
    amber: 'bg-amber-50 text-amber-700'
  };
  
  return (
    <div className="text-center group">
       <div className={`aspect-square rounded-3xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-105 ${colorMap[color]}`}>
          <p className="text-4xl font-black tracking-tighter">{value}</p>
       </div>
       <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">{label}</p>
    </div>
  );
};

export default ImportSummary;
