"use client";

import { motion } from "framer-motion";
import { 
  FileCheck, 
  AlertTriangle, 
  Clock, 
  Activity, 
  TrendingUp, 
  ChevronRight,
  Plus,
  Loader2,
  Trash2
} from "lucide-react";
import { useEffect } from "react";
import { usePlanStore } from "@/lib/store/planStore";
import Link from "next/link";

export default function DashboardOverview() {
  const { fetchPlans, deletePlan, filteredPlans, loading } = usePlanStore();
  const plans = filteredPlans();

  useEffect(() => {
    fetchPlans();
  }, []);

  const totalAnalyzed = plans.length;
  const totalIssues = plans.reduce((acc, p) => acc + (p.analysisResult?.issues?.length || 0), 0);
  const avgScore = plans.length > 0 
    ? Math.round(plans.reduce((acc, p) => acc + (p.analysisResult?.score || 0), 0) / plans.length) 
    : 0;

  const stats = [
    { label: "Plans Analyzed", value: totalAnalyzed, icon: <FileCheck className="w-5 h-5" />, trend: "+Current", color: "indigo" },
    { label: "Issues Detected", value: totalIssues, icon: <AlertTriangle className="w-5 h-5" />, trend: "Real-time", color: "red" },
    { label: "Avg Health Score", value: `${avgScore}%`, icon: <Activity className="w-5 h-5" />, trend: "AI Insights", color: "green" },
    { label: "Process Method", value: "GPT-4o", icon: <Clock className="w-5 h-5" />, trend: "Stripe-Ready", color: "blue" },
  ];

  if (loading && plans.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Syncing Command Center...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="animate-in fade-in slide-in-from-left-4 duration-500">
          <h1 className="text-3xl font-black text-slate-950 mb-1 tracking-tight">Command Center</h1>
          <p className="text-slate-500 font-bold">Manage your projects and see AI-detected DOB compliance trends.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group overflow-hidden relative"
          >
             <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform"></div>
            <div className="flex items-center justify-between mb-4 relative z-10">
               <div className={`p-2 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all`}>
                  {stat.icon}
               </div>
               <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">{stat.trend}</span>
            </div>
            <div className="space-y-1 relative z-10">
               <h3 className="text-3xl font-black text-slate-950">{stat.value}</h3>
               <p className="text-sm font-bold text-slate-500">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Grid: Recent Activity & News */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
             <h2 className="text-xl font-black text-slate-950 font-primary uppercase tracking-tighter">Recent Analysis History</h2>
             <Link href="/dashboard/plans" className="text-xs font-black text-indigo-600 hover:text-indigo-800 uppercase tracking-widest border-b-2 border-indigo-200">View All Plans</Link>
          </div>
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
             <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                   <thead>
                      <tr className="bg-slate-50/50 border-b border-slate-100">
                         <th className="px-6 py-5 text-xs font-black text-slate-500 uppercase tracking-widest">Plan Name</th>
                         <th className="px-6 py-5 text-xs font-black text-slate-500 uppercase tracking-widest text-center">Status</th>
                         <th className="px-6 py-5 text-xs font-black text-slate-500 uppercase tracking-widest text-center">Score</th>
                         <th className="px-6 py-5 text-xs font-black text-slate-500 uppercase tracking-widest text-right"></th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                      {plans.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-6 py-20 text-center text-slate-400 font-bold">No plans found. Try a different search or upload a new plan.</td>
                        </tr>
                      ) : plans.slice(0, 5).map((plan, i) => (
                        <tr key={i} className="hover:bg-slate-50/50 transition-colors group cursor-pointer">
                           <td className="px-6 py-5">
                             <Link href={`/dashboard/plans/${plan.id}`}>
                                <p className="text-sm font-black text-slate-900 leading-tight hover:text-indigo-600">{plan.fileName}</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">ID: {plan.id.substring(0, 8)}</p>
                             </Link>
                           </td>
                           <td className="px-6 py-5 text-center">
                              <span className={`px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                plan.status === 'analyzed' 
                                  ? 'bg-green-100 text-green-700' 
                                  : 'bg-amber-100 text-amber-700'
                              }`}>
                                {plan.status}
                              </span>
                           </td>
                           <td className="px-6 py-5 text-center text-sm font-black text-slate-900">{plan.analysisResult?.score || 0}%</td>
                           <td className="px-6 py-5 text-right">
                              <div className="flex items-center justify-end gap-2">
                                 <Link href={`/dashboard/plans/${plan.id}`} className="p-2 hover:bg-slate-200 rounded-lg text-slate-400 transition-colors">
                                    <ChevronRight className="w-4 h-4" />
                                 </Link>
                                 <button 
                                    onClick={(e) => { e.preventDefault(); deletePlan(plan.id); }}
                                    className="p-2 hover:bg-red-50 rounded-lg text-slate-300 hover:text-red-600 transition-colors"
                                 >
                                    <Trash2 className="w-4 h-4" />
                                 </button>
                              </div>
                           </td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>
        </div>

        {/* Sidebar Mini-feed */}
        <div className="space-y-6">
           <h2 className="text-xl font-black text-slate-950 uppercase tracking-tighter">Insights Feed</h2>
           <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-8 rounded-3xl text-white shadow-xl shadow-indigo-600/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl group-hover:bg-white/20 transition-all"></div>
              <TrendingUp className="w-8 h-8 text-indigo-200 mb-6" />
              <h3 className="text-lg font-black mb-2 leading-tight uppercase tracking-tight">Active DOB Alert.</h3>
              <p className="text-indigo-100 text-sm font-bold mb-6">New fire safety regulations for residential towers in Brooklyn have been updated in your checks.</p>
              <button className="flex items-center gap-2 text-xs font-black hover:gap-3 transition-all uppercase tracking-widest text-white/90">
                 Read Full Update
                 <ChevronRight className="w-4 h-4" />
              </button>
           </div>
           
           <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-black text-slate-950 uppercase tracking-widest mb-4">Plan Health Chart</h3>
              <div className="flex items-end gap-1 h-20 mb-4">
                 {[40, 70, 45, 90, 65, 80, 50, 95].map((h, i) => (
                    <div key={i} className="flex-1 bg-indigo-50 rounded-full h-full relative overflow-hidden group cursor-pointer">
                       <motion.div initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.5 + (i * 0.05) }} className="absolute bottom-0 w-full bg-indigo-600 group-hover:bg-indigo-400" />
                    </div>
                 ))}
              </div>
              <p className="text-xs text-slate-500 font-bold">Your plans are averaging <span className="text-indigo-600">82% compliance</span> this week.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
