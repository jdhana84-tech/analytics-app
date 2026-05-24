import React from 'react';
import { 
  History, 
  Calendar, 
  User, 
  FileText,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';

interface ImportHistoryProps {
  history: any[];
}

const ImportHistory: React.FC<ImportHistoryProps> = ({ history }) => {
  if (history.length === 0) {
    return (
      <div className="glass-card rounded-[3rem] p-16 flex flex-col items-center justify-center border-white/50 border-2">
        <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center text-slate-300 mb-6">
          <History className="w-10 h-10" />
        </div>
        <p className="text-xl font-black text-slate-900 tracking-tight mb-2">No Historical Data</p>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">The provisioning ledger is currently empty</p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-[3rem] border-white/50 shadow-2xl overflow-hidden border-2 bg-white/30 backdrop-blur-3xl animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="p-10 border-b border-slate-100 flex items-center gap-4">
        <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white">
          <History className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Provisioning Audit</h3>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Immutable record of batch ingestions</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="p-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Dataset Archive</th>
              <th className="p-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Authority</th>
              <th className="p-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Metric Output</th>
              <th className="p-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Temporal Stamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50/50">
            {history.map((item, idx) => (
              <tr key={item._id} className="group hover:bg-slate-50/50 transition-all duration-300">
                <td className="p-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-brand-600 shadow-sm group-hover:bg-brand-600 group-hover:text-white transition-all duration-500">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900 tracking-tight line-clamp-1">{item.fileName}</p>
                      <div className="flex gap-2 mt-2">
                        <span className="px-2 py-0.5 bg-slate-100 rounded-md text-[8px] font-black uppercase tracking-widest text-slate-500">SYSTEM LEDGER</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-8">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white text-[10px] font-black">
                        {item.uploadedBy?.name?.charAt(0)}
                      </div>
                      <p className="text-xs font-black text-slate-700 tracking-tight uppercase">{item.uploadedBy?.name}</p>
                   </div>
                </td>
                <td className="p-8">
                   <div className="flex gap-4">
                      <MetricItem label="OK" value={item.successfulRecords} color="text-emerald-600" />
                      <MetricItem label="FAIL" value={item.failedRecords} color="text-rose-600" />
                      <MetricItem label="DUP" value={item.duplicatesSkipped} color="text-amber-600" />
                   </div>
                </td>
                <td className="p-8">
                   <div className="flex items-center gap-2 text-slate-400">
                      <Clock className="w-4 h-4" />
                      <p className="text-[10px] font-black uppercase tracking-widest tabular-nums">
                        {format(new Date(item.uploadedAt), 'MMM dd, HH:mm')}
                      </p>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const MetricItem = ({ label, value, color }: any) => (
  <div>
    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <p className={`text-base font-black tracking-tight ${color}`}>{value}</p>
  </div>
);

export default ImportHistory;
