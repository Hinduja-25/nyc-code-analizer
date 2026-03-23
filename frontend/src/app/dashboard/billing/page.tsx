"use client";

import { motion } from "framer-motion";
import { 
  CreditCard, 
  CheckCircle2, 
  Zap, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp,
  Clock,
  ExternalLink,
  Loader2,
  Sparkles
} from "lucide-react";
import { useState, useEffect } from "react";
import api from "@/lib/api";

export default function BillingPage() {
  const [usage, setUsage] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsage = async () => {
      try {
        const res = await api.get("/billing/usage");
        setUsage(res.data);
      } catch (err) {
        setUsage({ status: 'Free', used: 0, limit: 1 });
      } finally {
        setLoading(false);
      }
    };
    fetchUsage();
  }, []);

  const handleUpgrade = async (plan: string) => {
    try {
      // In a real app, this would send the specific priceId to Stripe
      const res = await api.post("/billing/create-checkout", { plan });
      window.open(res.data.url, '_blank');
    } catch (err) {
      alert("Billing portal integration is coming soon in the next release!");
    }
  };

  if (loading) {
    return (
       <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
          <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Loading billing details...</p>
       </div>
    );
  }

  const progressPercent = Math.min((usage.used / (usage.limit === Infinity ? 1 : usage.limit)) * 100, 100);

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
           <h1 className="text-3xl font-black text-slate-950 mb-1">Billing & Subscription</h1>
           <p className="text-slate-500 font-bold tracking-tight uppercase text-[10px] bg-slate-100 inline-block px-2 py-1 rounded">Quotas & Tier Management</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
           <Clock className="w-4 h-4" /> Next reset: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Usage Meter Card */}
         <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group">
            <h2 className="text-xl font-black text-slate-950 mb-8 relative z-10 flex items-center gap-2">
               <TrendingUp className="w-5 h-5 text-indigo-600" /> System Usage
            </h2>

            <div className="space-y-6 relative z-10">
               <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest text-slate-400">
                  <span>AI Scans Completed</span>
                  <span className="text-slate-950">{usage.used} / {usage.limit === Infinity ? '∞' : usage.limit}</span>
               </div>
               
               <div className="h-4 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100 p-0.5">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${progressPercent}%` }} transition={{ duration: 1 }} className={`h-full rounded-full ${progressPercent > 80 ? 'bg-red-500' : 'bg-indigo-600'}`} />
               </div>

               <div className="pt-4 flex items-center gap-2 text-xs font-black text-slate-900 uppercase">
                  Current Status: <span className="text-indigo-600">{usage.status} Plan</span>
               </div>
            </div>
         </div>

         {/* Founder Promo Card */}
         <div className="bg-indigo-600 p-10 rounded-3xl text-white shadow-2xl shadow-indigo-600/20 relative flex flex-col justify-center overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl -translate-y-1/2 translate-x-1/2 rounded-full"></div>
            <Sparkles className="w-12 h-12 text-indigo-200 mb-6 relative z-10" />
            <div className="inline-block px-3 py-1 bg-white/20 text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-4 relative z-10">Limited Founder's Offer</div>
            <h2 className="text-4xl font-black mb-4 tracking-tighter leading-none relative z-10 font-primary">Second Month Discount.</h2>
            <p className="text-indigo-100 font-bold mb-8 text-lg relative z-10 leading-relaxed">Join the Pro Tier today and get your second month for <span className="text-white underline decoration-white-400 decoration-4 underline-offset-4">$49.99</span> (83% off).</p>
            <div className="relative z-10">
               <button onClick={() => handleUpgrade('pro')} className="bg-white text-indigo-900 px-8 py-4 rounded-2xl font-black text-sm uppercase shadow-xl hover:bg-slate-50 active:scale-95 transition-all">Claim Special Offer</button>
            </div>
         </div>
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
         {/* Entry Card */}
         <div className="p-10 bg-white border border-slate-200 rounded-3xl space-y-8 relative hover:border-indigo-600/30 transition-all flex flex-col">
            <div className="space-y-2">
               <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">The Trial</h3>
               <p className="text-slate-500 font-bold text-sm">One-time compliance check.</p>
            </div>
            <div className="flex items-end gap-1">
               <span className="text-5xl font-black text-slate-950">$1</span>
               <span className="text-slate-400 font-bold mb-2">/ one-time</span>
            </div>
            <hr className="border-slate-100" />
            <ul className="space-y-4 flex-1">
               {["1 Full AI Plan Scan", "OCR Extraction", "Detailed Report PDF", "30-Day Storage"].map((feat, i) => (
                  <li key={i} className="flex gap-3 text-sm font-bold text-slate-600">
                     <CheckCircle2 className="w-5 h-5 text-slate-200" /> {feat}
                  </li>
               ))}
            </ul>
            <button onClick={() => handleUpgrade('trial')} className="w-full py-4 border-2 border-slate-950 text-slate-950 hover:bg-slate-900 hover:text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all active:scale-95">Get Started</button>
         </div>

         {/* Intro Card */}
         <div className="p-10 bg-white border-2 border-indigo-600 rounded-3xl space-y-8 relative overflow-hidden flex flex-col shadow-2xl shadow-indigo-500/10">
            <div className="absolute top-0 right-0 px-6 py-2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-bl-3xl">Founder Intro</div>
            <div className="space-y-2">
               <h3 className="text-2xl font-black text-indigo-600 uppercase tracking-tighter">Professional</h3>
               <p className="text-slate-500 font-bold text-sm">83% discount on month 2.</p>
            </div>
            <div className="flex items-end gap-1">
               <span className="text-5xl font-black text-slate-950 font-primary">$49<span className="text-2xl">.99</span></span>
               <span className="text-slate-400 font-bold mb-2">/ month</span>
            </div>
            <hr className="border-slate-100" />
            <ul className="space-y-4 flex-1">
               {["10 AI Scans / Month", "Priority Processing", "Expert Code Mapping", "Unlimited History"].map((feat, i) => (
                  <li key={i} className="flex gap-3 text-sm font-bold text-slate-600">
                     <CheckCircle2 className="w-5 h-5 text-indigo-500" /> {feat}
                  </li>
               ))}
            </ul>
            <button onClick={() => handleUpgrade('intro')} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-indigo-600/10 hover:bg-indigo-700 active:scale-95 transition-all">Subscribe Now</button>
         </div>

         {/* Pro Card */}
         <div className="p-10 bg-white border border-slate-200 rounded-3xl space-y-8 relative hover:border-slate-400 transition-all flex flex-col">
            <div className="space-y-2">
               <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Enterprise</h3>
               <p className="text-slate-500 font-bold text-sm">Month 3 onwards pricing.</p>
            </div>
            <div className="flex items-end gap-1">
               <span className="text-5xl font-black text-slate-950">$299</span>
               <span className="text-slate-400 font-bold mb-2">/ month</span>
            </div>
            <hr className="border-slate-100" />
            <ul className="space-y-4 flex-1">
               {["10 AI Scans / Month", "Bulk Uploads", "Expert Consultation", "Custom API Access"].map((feat, i) => (
                  <li key={i} className="flex gap-3 text-sm font-bold text-slate-600">
                     <CheckCircle2 className="w-5 h-5 text-slate-300" /> {feat}
                  </li>
               ))}
            </ul>
            <button onClick={() => handleUpgrade('enterprise')} className="w-full py-4 bg-slate-50 text-slate-400 rounded-2xl font-black uppercase tracking-widest text-xs cursor-default">Future Pro Tier</button>
         </div>
      </div>
    </div>
  );
}
