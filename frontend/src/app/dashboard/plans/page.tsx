"use client";

import { motion } from "framer-motion";
import { 
  FileText, 
  Search, 
  Filter, 
  Trash2, 
  ChevronRight,
  Loader2,
  AlertCircle
} from "lucide-react";
import { useEffect } from "react";
import { usePlanStore } from "@/lib/store/planStore";
import Link from "next/link";

export default function PlansHub() {
  const { fetchPlans, deletePlan, filteredPlans, loading, searchQuery, setSearchQuery, filter, setFilter } = usePlanStore();
  const plans = filteredPlans();

  useEffect(() => {
    fetchPlans();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-950 tracking-tight">My Plans</h1>
          <p className="text-slate-500 font-bold">Your architectural compliance archive.</p>
        </div>
      </div>

      <div className="flex flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
          <input 
            type="text" 
            placeholder="Search plans..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 font-medium transition-all"
          />
        </div>
        <div className="flex items-center gap-3">
           <button 
             onClick={() => setFilter(filter === 'critical' ? 'all' : 'critical')}
             className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all border ${
               filter === 'critical' 
                 ? 'bg-red-50 border-red-200 text-red-600' 
                 : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
             }`}
           >
              <Filter className="w-4 h-4" />
              {filter === 'critical' ? 'Showing: High Severity Only' : 'Filter: All Plans'}
           </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        {loading && plans.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center gap-4 text-slate-400 font-bold">
            <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
            <p>Syncing your archive...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest">Project Name</th>
                  <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest">Created</th>
                  <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest text-center">Status</th>
                  <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest text-center">Score</th>
                  <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {plans.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-20 text-center text-slate-400 font-bold">
                       {searchQuery ? "No matches found for your search." : "No plans in your history yet."}
                    </td>
                  </tr>
                ) : plans.map((plan, i) => (
                  <motion.tr 
                    key={plan.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group hover:bg-slate-50/50 transition-all"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-black text-slate-900 group-hover:text-indigo-600 transition-colors truncate">{plan.fileName}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5 tracking-tight">ID: {plan.id.substring(0, 8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-sm font-bold text-slate-500">{new Date(plan.createdAt).toLocaleDateString()}</p>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        plan.status === 'analyzed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {plan.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <p className="text-sm font-black text-slate-900">{plan.analysisResult?.score || 0}%</p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <Link 
                           href={`/dashboard/plans/${plan.id}`}
                           className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-black hover:border-indigo-500 hover:text-indigo-600 transition-all shadow-sm"
                         >
                            View Report
                            <ChevronRight className="w-4 h-4" />
                         </Link>
                         <button 
                            onClick={() => deletePlan(plan.id)}
                            className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                         >
                            <Trash2 className="w-4 h-4" />
                         </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
