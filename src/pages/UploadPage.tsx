import React, { useState, useEffect } from 'react';
import { 
  Database, 
  History as HistoryIcon
} from 'lucide-react';
import api from '../services/api';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import UploadZone from '../components/upload/UploadZone';
import ValidationPreview from '../components/upload/ValidationPreview';
import ImportSummary from '../components/upload/ImportSummary';
import ImportHistory from '../components/upload/ImportHistory';

type WorkflowStep = 'upload' | 'validate' | 'summary';

const UploadPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [step, setStep] = useState<WorkflowStep>('upload');
  
  const [validationResult, setValidationResult] = useState<{
    fileName: string;
    data: any[];
    summary: any;
  } | null>(null);
  
  const [importResult, setImportResult] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const { data } = await api.get('/upload-history');
      setHistory(data);
    } catch (error) {
      console.error('History fetch failed', error);
    }
  };

  const handleStartValidation = async () => {
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const { data } = await api.post('/validate-students', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setValidationResult(data);
      setStep('validate');
      toast.success('Dataset validated successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Validation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmImport = async (action: 'skip' | 'overwrite') => {
    if (!validationResult) return;

    setLoading(true);
    try {
      const { data } = await api.post('/confirm-upload', {
        data: validationResult.data.filter(row => row.status === 'valid').map((row: any) => row.data),
        fileName: validationResult.fileName,
        action
      });
      setImportResult(data.results);
      setStep('summary');
      toast.success('Bulk ingestion complete');
      fetchHistory();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Sync failed');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setValidationResult(null);
    setImportResult(null);
    setStep('upload');
  };

  return (
    <div className="space-y-12 pb-24">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 py-6 border-b border-slate-100">
        <div>
           <div className="flex items-center gap-3 mb-3">
             <div className="w-8 h-8 bg-brand-50 rounded-xl flex items-center justify-center">
               <Database className="w-4 h-4 text-brand-600" />
             </div>
             <span className="text-[10px] font-black text-brand-600 uppercase tracking-[0.4em]">Integrated Data Pipeline</span>
           </div>
           <h1 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">Record Ingestion</h1>
           <p className="text-slate-500 text-sm mt-4 font-medium">Enterprise bulk provisioning console for academic entities.</p>
        </div>
        
        <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-[1.5rem] border border-slate-100">
           {(['upload', 'validate', 'summary'] as const).map((s, idx) => (
             <div key={s} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${
                  step === s ? 'bg-slate-900 text-white scale-110 shadow-lg' : 'bg-white text-slate-400 border border-slate-200'
                }`}>
                  0{idx + 1}
                </div>
                {idx < 2 && <div className="hidden sm:block w-8 h-[2px] bg-slate-200" />}
             </div>
           ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 'upload' && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="grid grid-cols-1 xl:grid-cols-3 gap-12"
          >
            <div className="xl:col-span-2">
              <UploadZone 
                file={file}
                setFile={setFile}
                loading={loading}
                dragActive={dragActive}
                setDragActive={setDragActive}
                onUpload={handleStartValidation}
              />
            </div>
            <div className="space-y-8">
               <div className="glass-card p-10 rounded-[3rem] border-white/50 shadow-xl border-2">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-8">Documentation</h3>
                  <div className="space-y-6">
                    <DocItem id="01" title="Dataset Schema" desc="Must include: name, email, studentId, department, semester" />
                    <DocItem id="02" title="Unique Constants" desc="Emails and Student IDs must be unique across the ledger." />
                    <DocItem id="03" title="Auto-Provisioning" desc="Accounts generated automatically with default credentials." />
                  </div>
               </div>
               <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white overflow-hidden relative group">
                  <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:rotate-45 transition-transform duration-700">
                    <Database className="w-16 h-16" />
                  </div>
                  <p className="text-xs font-medium opacity-60 leading-relaxed relative z-10">
                    High-volume sync processes are logged in the audit trail. Dataset integrity is crucial for system stability.
                  </p>
               </div>
            </div>
          </motion.div>
        )}

        {step === 'validate' && validationResult && (
          <motion.div
            key="validate"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
          >
            <ValidationPreview 
              data={validationResult.data}
              summary={validationResult.summary}
              onCancel={handleReset}
              onConfirm={handleConfirmImport}
              loading={loading}
            />
          </motion.div>
        )}

        {step === 'summary' && importResult && (
          <motion.div
            key="summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <ImportSummary 
              results={importResult}
              onFinish={handleReset}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* History Section - Always Visible */}
      <div className="pt-24 border-t border-slate-100">
        <div className="flex items-center gap-4 mb-10">
           <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white">
             <HistoryIcon className="w-5 h-5" />
           </div>
           <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Recent Activity</h3>
        </div>
        <ImportHistory history={history} />
      </div>
    </div>
  );
};

const DocItem = ({ id, title, desc }: any) => (
  <div className="flex gap-5 group">
    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 group-hover:text-brand-600 transition-colors">
      {id}
    </div>
    <div>
      <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none mb-2">{title}</p>
      <p className="text-xs text-slate-500 leading-relaxed font-medium">{desc}</p>
    </div>
  </div>
);

export default UploadPage;
