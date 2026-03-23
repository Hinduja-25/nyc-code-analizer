"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Upload, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Loader2,
  FileCode,
  Download
} from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import api from "@/lib/api";
import { usePlanStore } from "@/lib/store/planStore";
import { io } from "socket.io-client";

interface UploadPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UploadPlanModal({ isOpen, onClose }: UploadPlanModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'analyzing' | 'completed' | 'error'>('idle');
  const [progress, setProgress] = useState(0);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [errorHeader, setErrorHeader] = useState("Something went wrong");
  
  const fetchPlans = usePlanStore(state => state.fetchPlans);

  useEffect(() => {
    if (!isOpen) {
      setFile(null);
      setStatus('idle');
      setProgress(0);
      setAnalysisResult(null);
    }
  }, [isOpen]);

  // Socket.io for real-time scan progress
  useEffect(() => {
    if (status === 'analyzing') {
       const socket = io("http://localhost:5000");
       
       socket.on('analysis-status', (data) => {
         if (data.progress) setProgress(data.progress);
         
         if (data.status === 'COMPLETE') {
            setAnalysisResult(data.report);
            setStatus('completed');
            fetchPlans();
            socket.disconnect();
         }

         if (data.status === 'FAILED') {
            setErrorHeader(data.error || "Analysis failed");
            setStatus('error');
            socket.disconnect();
         }
       });

       return () => {
         socket.disconnect();
       };
    }
  }, [status]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFile(acceptedFiles[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.png', '.jpg', '.jpeg']
    },
    multiple: false
  });

  const handleUpload = async () => {
    if (!file) return;

    setStatus('uploading');
    setProgress(10);

    const formData = new FormData();
    formData.append('plan', file);

    try {
      const response = await api.post('/plans/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / (progressEvent.total || 100));
          if (percentCompleted < 90) setProgress(percentCompleted);
        }
      });

      setStatus('analyzing');
      // No need to set completed here - Socket.io listener handles it!

    } catch (err: any) {
      console.error(err);
      setErrorHeader(err.response?.data?.message || "Upload failed");
      setStatus('error');
    }
  };

  const handleDownload = () => {
    if (!analysisResult) return;
    
    const text = `
BRICKLY AI COMPLIANCE REPORT
----------------------------
Project: ${file?.name}
Date: ${new Date().toLocaleDateString()}
Score: ${analysisResult.score}%

SUMMARY:
${analysisResult.summary}

ISSUES DETECTED:
${analysisResult.issues.map((i: any) => `- [${i.severity.toUpperCase()}] ${i.description} (Code: ${i.code})`).join('\n')}
    `;

    const element = document.createElement("a");
    const fileBlob = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(fileBlob);
    element.download = `Brickly_Report_${file?.name.split('.')[0]}.txt`;
    document.body.appendChild(element);
    element.click();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            onClick={onClose} 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200"
          >
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-black text-slate-950 tracking-tight">AI Compliance Check</h2>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-1">Beta v1.0</p>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {status === 'idle' && (
                <div className="space-y-6">
                  <div 
                    {...getRootProps()} 
                    className={`
                      border-2 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer
                      ${isDragActive ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-200 hover:border-indigo-400 hover:bg-slate-50'}
                    `}
                  >
                    <input {...getInputProps()} />
                    <div className="bg-indigo-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Upload className="w-8 h-8 text-indigo-600" />
                    </div>
                    {file ? (
                      <div className="space-y-1">
                        <p className="font-black text-slate-900">{file.name}</p>
                        <p className="text-sm text-slate-500 font-bold">{(file.size / 1024 / 1024).toFixed(2)} MB • Ready to analyze</p>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <p className="font-black text-slate-900 text-lg">Drop your PDF or Image here</p>
                        <p className="text-sm text-slate-500 font-bold">Standard architectural plans supported</p>
                      </div>
                    )}
                  </div>

                  <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-4">
                     <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                     <p className="text-xs font-bold text-amber-800 leading-relaxed">
                        Note: AI analysis is for advisory purposes only. We recommend professional review before formal DOB submission.
                     </p>
                  </div>

                  <button 
                    disabled={!file}
                    onClick={handleUpload}
                    className={`
                      w-full py-4 rounded-2xl font-black text-white shadow-lg transition-all active:scale-95
                      ${file ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20' : 'bg-slate-200 cursor-not-allowed'}
                    `}
                  >
                    {file ? 'Start Compliance Analysis' : 'Select a File to Continue'}
                  </button>
                </div>
              )}

              {(status === 'uploading' || status === 'analyzing') && (
                <div className="text-center py-12 space-y-8">
                  <div className="relative w-32 h-32 mx-auto">
                    <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle 
                        cx="64" cy="64" r="60" 
                        className="fill-none stroke-indigo-600 stroke-[4] transition-all duration-500"
                        strokeDasharray={377}
                        strokeDashoffset={377 - (377 * progress) / 100}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-slate-950 uppercase tracking-tighter">
                      {status === 'uploading' ? 'Transmitting Data...' : 'AI is reading your plans...'}
                    </h3>
                    <p className="text-slate-400 font-bold text-sm">
                      {status === 'uploading' ? `Upload at ${progress}%` : 'Comparing against NYC Building Code Title 28'}
                    </p>
                  </div>
                </div>
              )}

              {status === 'completed' && analysisResult && (
                <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
                  <div className="flex items-center gap-4 bg-green-50 border border-green-100 p-6 rounded-3xl">
                    <div className="bg-green-600 text-white p-3 rounded-2xl">
                       <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-green-900 leading-tight">Analysis Complete</h3>
                      <p className="text-sm font-bold text-green-700/80">Building plan health score: {analysisResult.score}%</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Issues Found</p>
                        <p className="text-2xl font-black text-slate-900">{analysisResult.issues.length}</p>
                     </div>
                     <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Severity</p>
                        <p className="text-2xl font-black text-red-600">
                           {analysisResult.issues.filter((i: any) => i.severity === 'high').length} Critical
                        </p>
                     </div>
                  </div>

                  <div className="max-h-48 overflow-y-auto space-y-3 custom-scrollbar">
                     {analysisResult.issues.map((issue: any, idx: number) => (
                        <div key={idx} className="flex gap-3 p-3 bg-white border border-slate-100 rounded-xl hover:border-indigo-100 transition-colors">
                           <AlertCircle className={`w-4 h-4 shrink-0 ${issue.severity === 'high' ? 'text-red-500' : 'text-amber-500'}`} />
                           <div>
                              <p className="text-sm font-black text-slate-900">{issue.description}</p>
                              <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">Rule: {issue.code}</p>
                           </div>
                        </div>
                     ))}
                  </div>

                  <div className="flex gap-4">
                    <button 
                      onClick={handleDownload}
                      className="flex-1 bg-slate-900 hover:bg-black text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 active:scale-95 transition-all"
                    >
                      <Download className="w-5 h-5" />
                      Download Report
                    </button>
                    <button 
                      onClick={onClose}
                      className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-900 py-4 rounded-2xl font-black active:scale-95 transition-all"
                    >
                      Finish
                    </button>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="text-center py-12 space-y-6">
                  <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                    <AlertCircle className="w-10 h-10 text-red-600" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-slate-950 uppercase tracking-tighter">{errorHeader}</h3>
                    <p className="text-slate-400 font-bold text-sm">Please try again or contact support if the issue persists.</p>
                  </div>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-2xl font-black shadow-lg shadow-indigo-500/20"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
