import React from 'react';
import { 
  FileUp, 
  FileCheck, 
  X, 
  Loader2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface UploadZoneProps {
  file: File | null;
  setFile: (file: File | null) => void;
  loading: boolean;
  dragActive: boolean;
  setDragActive: (active: boolean) => void;
  onUpload: () => void;
}

const UploadZone: React.FC<UploadZoneProps> = ({ 
  file, 
  setFile, 
  loading, 
  dragActive, 
  setDragActive,
  onUpload
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      const ext = droppedFile.name.split('.').pop()?.toLowerCase();
      if (['csv', 'xlsx', 'xls'].includes(ext || '')) {
        setFile(droppedFile);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div 
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-[3rem] p-16 flex flex-col items-center justify-center transition-all duration-700 cursor-pointer group overflow-hidden ${
          dragActive ? 'border-brand-500 bg-brand-500/5 rotate-1 translate-y-1' : 
          file ? 'border-brand-400 bg-brand-50/50' : 'border-slate-100 bg-slate-50/50 hover:border-brand-300 hover:bg-white'
        }`}
      >
        <AnimatePresence mode="wait">
          {file ? (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center"
            >
              <div className="w-24 h-24 bg-brand-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl mb-8 text-white rotate-3 group-hover:rotate-0 transition-transform duration-500">
                <FileCheck className="w-12 h-12" />
              </div>
              <p className="text-xl font-black text-slate-900 tracking-tight mb-2">{file.name}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] leading-none mb-6">
                Ready for validation • {(file.size / 1024).toFixed(1)} KB
              </p>
              <button 
                onClick={(e) => { e.stopPropagation(); setFile(null); }}
                className="w-12 h-12 rounded-full bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:shadow-2xl transition-all duration-500 hover:scale-110"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center"
            >
              <div className="w-24 h-24 bg-white rounded-[2.5rem] shadow-2xl flex items-center justify-center mb-8 text-slate-300 group-hover:text-brand-600 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-700">
                <FileUp className="w-12 h-12" />
              </div>
              <p className="text-xl font-black text-slate-900 tracking-tight mb-2">Stage Dataset</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] leading-none">
                Drag dataset or <span className="text-brand-600 border-b-2 border-brand-600/20">browse local</span>
              </p>
              <div className="mt-10 flex gap-3">
                {['XLSX', 'CSV', 'XLS'].map(ext => (
                  <span key={ext} className="px-4 py-2 bg-white border border-slate-100 rounded-xl text-[9px] font-black text-slate-400 tracking-widest shadow-sm">{ext}</span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <input 
          ref={fileInputRef}
          type="file" 
          className="hidden" 
          accept=".csv, .xlsx, .xls"
          onChange={(e) => e.target.files && setFile(e.target.files[0])}
        />
      </div>

      <button
        disabled={!file || loading}
        onClick={onUpload}
        className="w-full h-20 bg-slate-900 text-white text-xs font-black uppercase tracking-[0.3em] rounded-[2rem] hover:bg-slate-800 disabled:opacity-20 disabled:cursor-not-allowed flex items-center justify-center gap-4 transition-all duration-500 shadow-2xl relative group overflow-hidden"
      >
        <div className="absolute inset-0 bg-brand-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        {loading ? (
          <>
            <Loader2 className="w-6 h-6 animate-spin text-brand-500" />
            Parsing Dataset...
          </>
        ) : (
          <>
            <FileCheck className="w-6 h-6 text-brand-500" />
            Initialize Validation
          </>
        )}
      </button>
    </div>
  );
};

export default UploadZone;
