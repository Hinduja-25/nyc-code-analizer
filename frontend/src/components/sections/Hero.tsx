"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layout, ShieldCheck } from "lucide-react";

export default function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100/50 text-indigo-600 text-sm font-medium mb-6"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Built for architects, engineers, and developers in NYC</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-950 mb-6 leading-tight"
          >
            AI-Powered DOB Compliance — <span className="text-indigo-600">Before You Submit</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto"
          >
            Upload your plans and get instant compliance checks against NYC Department of Buildings codes. 
            Reduce rejections. Save weeks.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              onClick={onOpenModal}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-indigo-500/25 active:scale-95 group"
            >
              Check Your Plans
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center justify-center gap-2 transition-all active:scale-95">
              See How It Works
            </button>
          </motion.div>
        </div>

        {/* Hero Mockup Area */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 relative px-4"
        >
          <div className="max-w-5xl mx-auto rounded-2xl border border-slate-200 shadow-2xl overflow-hidden bg-white/50 backdrop-blur-sm p-2 sm:p-4">
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden aspect-[16/9] flex items-center justify-center relative group">
              {/* Fake Plan Content */}
              <div className="absolute inset-0 bg-[#F6F9FC] flex flex-col items-center justify-center p-8 text-center opacity-70">
                <Layout className="w-16 h-16 text-slate-300 mb-4" />
                <p className="text-slate-400 font-mono text-sm uppercase tracking-widest">Architectural Plan - Ground Level</p>
              </div>

              {/* Scanning Effect Overlay */}
              <div className="absolute inset-x-0 h-1 bg-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.5)] z-20 animate-scan"></div>

              {/* Success Flags */}
              <div className="absolute top-1/4 left-1/4 z-30 flex items-center gap-2 px-3 py-1.5 bg-green-500 text-white rounded-lg text-sm font-medium shadow-lg animate-fade-low">
                <CheckCircle2 className="w-4 h-4" />
                Compliant (Code 202)
              </div>
              <div className="absolute bottom-1/3 right-1/4 z-30 flex items-center gap-2 px-3 py-1.5 bg-red-500 text-white rounded-lg text-sm font-medium shadow-lg animate-fade-low-delay">
                <CheckCircle2 className="w-4 h-4 rotate-180" />
                Warning (Zoning)
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { top: 10%; }
          100% { top: 90%; }
        }
        .animate-scan {
          animation: scan 3s linear infinite alternate;
        }
        @keyframes fade-low {
          0% { opacity: 0.3; transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-fade-low {
          animation: fade-low 2s ease-in-out infinite alternate;
        }
        .animate-fade-low-delay {
          animation: fade-low 2s ease-in-out 1s infinite alternate;
        }
      `}</style>
    </section>
  );
}
