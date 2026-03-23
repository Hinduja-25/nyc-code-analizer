"use client";

import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Download, 
  Share2, 
  CheckCircle2, 
  AlertTriangle, 
  Fingerprint, 
  FileText,
  Clock,
  Zap,
  ShieldCheck,
  ChevronRight,
  Loader2
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import api from "@/lib/api";

export default function PlanDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const res = await api.get(`/plans/${id}`);
        setPlan(res.data);
      } catch (err) {
        console.error("Fetch plan failed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlan();
  }, [id]);

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!plan?.analysisResult) return;
    
    const text = `
BRICKLY AI COMPLIANCE REPORT
----------------------------
Project: ${plan.fileName}
Date: ${new Date(plan.createdAt).toLocaleDateString()}
Score: ${plan.analysisResult.score}%

SUMMARY:
${plan.analysisResult.summary || "No summary provided."}

ISSUES DETECTED:
${plan.analysisResult.issues.map((i: any) => `- [${i.severity.toUpperCase()}] ${i.description} (Code: ${i.code})`).join('\n')}
    `;

    const element = document.createElement("a");
    const fileBlob = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(fileBlob);
    element.download = `Brickly_Report_${plan.fileName.split('.')[0]}.txt`;
    document.body.appendChild(element);
    element.click();
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6 text-slate-400">
         <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
         <p className="text-xl font-black text-slate-900 uppercase tracking-widest">Generating Your Report...</p>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
         <AlertTriangle className="w-12 h-12 text-red-500" />
         <p className="text-xl font-black text-slate-900">Plan Not Found</p>
         <button onClick={() => router.push('/dashboard/plans')} className="text-indigo-600 font-bold uppercase tracking-widest text-xs hover:underline">Back to History</button>
      </div>
    );
  }

  const { analysisResult } = plan;

  return (
    <main className="max-w-6xl mx-auto pb-20 space-y-10">
      {/* Header Navigation */}
      <div className="flex items-center justify-between">
         <button onClick={() => router.push('/dashboard/plans')} className="flex items-center gap-2 text-sm font-black text-slate-500 hover:text-indigo-600 transition-all">
            <ArrowLeft className="w-4 h-4" />
            Back to All Plans
         </button>
         <div className="flex gap-3">
            <button 
              onClick={handleShare}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all border ${
                copied ? 'bg-green-600 text-white border-green-600' : 'bg-white border-slate-200 hover:bg-slate-50'
              }`}
            >
               {copied ? <CheckCircle2 className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
               {copied ? "Link Copied!" : "Share Report"}
            </button>
            <button 
              onClick={handleDownload}
              className="px-5 py-2.5 bg-slate-900 text-white border border-slate-900 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10"
            >
               <Download className="w-4 h-4" />
               Download Report
            </button>
         </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden relative">
         <div className="p-10 md:p-14 border-b border-slate-100 flex flex-col md:flex-row items-start justify-between gap-8">
            <div className="max-w-xl">
               <h1 className="text-4xl font-black text-slate-950 mb-4 tracking-tighter leading-tight">{plan.fileName}</h1>
               <div className="flex items-center gap-2 text-slate-500 text-sm font-bold">
                  <Fingerprint className="w-4 h-4" /> ID: {plan.id.substring(0, 16)}...
               </div>
            </div>
            <div className="p-10 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col items-center justify-center text-center max-w-[200px] w-full">
               <span className="text-4xl md:text-5xl font-black text-slate-950 mb-1 z-10">{analysisResult.score}%</span>
               <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest z-10 text-nowrap">Compliance Score</span>
            </div>
         </div>

         <div className="grid md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="md:col-span-2 p-10 md:p-14 bg-slate-50/30">
               <h2 className="text-md font-black text-slate-950 mb-8 uppercase tracking-widest flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-indigo-600" /> Executive Summary
               </h2>
               <p className="text-sm font-bold text-slate-500 leading-relaxed mb-6">
                  {analysisResult.summary || "No summary provided."}
               </p>
               <div className="p-8 rounded-2xl bg-white border border-slate-200">
                  <h4 className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-6">AI Recommendations</h4>
                  <ul className="space-y-5">
                     {analysisResult.suggestions.map((s: any, i: number) => (
                        <li key={i} className="flex gap-3 text-sm font-bold text-slate-700 leading-relaxed">
                           <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                           {s}
                        </li>
                     ))}
                  </ul>
               </div>
            </div>
            <div className="md:col-span-3 p-10 md:p-14">
                <h2 className="text-md font-black text-slate-950 mb-8 uppercase tracking-widest flex items-center gap-3">
                  <Zap className="w-5 h-5 text-amber-500" /> Flagged Issues per Code
                </h2>
                <div className="space-y-6">
                   {analysisResult.issues.map((issue: any, i: number) => (
                      <div key={i} className="p-8 rounded-3xl border border-slate-200 bg-white hover:border-indigo-200 transition-all shadow-sm group">
                         <div className="flex items-center gap-3 mb-4">
                            <span className={`px-2.5 py-1.5 rounded-lg text-[10px] font-black uppercase text-white ${
                               issue.severity === 'high' ? 'bg-red-600' : 'bg-amber-500'
                             }`}>{issue.severity} Severity</span>
                            <span className="text-xs font-black text-slate-400">Code: <span className="text-slate-950">{issue.code}</span></span>
                         </div>
                         <h4 className="text-xl font-black text-slate-950 mb-3">{issue.type || "Code Violation"}</h4>
                         <p className="text-md font-bold text-slate-600 leading-relaxed group-hover:text-slate-950 transition-colors">{issue.description}</p>
                      </div>
                   ))}
                </div>
            </div>
         </div>
      </div>
    </main>
  );
}
