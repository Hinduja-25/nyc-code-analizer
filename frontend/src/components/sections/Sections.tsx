"use client";

import { motion } from "framer-motion";
import { AlertCircle, Clock, DollarSign, FileCheck, Search, Zap, Check, ChevronRight } from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

export function ProblemSection() {
  const problems = [
    { icon: <Clock className="w-6 h-6 text-red-500" />, title: "Manual code checks take hours", desc: "Sifting through thousands of pages of NYC DOB codes is slow and prone to human error." },
    { icon: <AlertCircle className="w-6 h-6 text-red-500" />, title: "Errors are easy to miss", desc: "A single missing detail can trigger a rejection, forcing you to restart the entire submission process." },
    { icon: <DollarSign className="w-6 h-6 text-red-500" />, title: "Back-and-forth delays projects", desc: "Every rejection costs thousands in extra fees and weeks of project delays." }
  ];

  return (
    <section id="problem" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-950 mb-6 font-primary">DOB Rejections Cost <span className="text-red-600">Time & Money</span></h2>
          <p className="text-lg text-slate-600">Submitting plans to the NYC DOB can be slow, complex, and frustrating. Small compliance issues lead to rejections, delays, and costly revisions.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((p, i) => (
            <motion.div 
              key={i} 
              {...fadeIn} 
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-red-200 hover:shadow-xl hover:shadow-red-500/5 transition-all group"
            >
              <div className="bg-white rounded-xl p-3 w-fit shadow-sm mb-6 group-hover:scale-110 transition-transform">
                {p.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{p.title}</h3>
              <p className="text-slate-600 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SolutionSection() {
  const features = [
    "Upload PDFs or images",
    "AI scans against DOB rules",
    "Get clear, actionable feedback"
  ];

  return (
    <section id="solution" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-black text-slate-950 mb-6">Meet Brickly — Your <span className="text-indigo-600">AI Compliance Assistant</span></h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">Brickly analyzes your architectural plans in seconds and flags potential DOB compliance issues before submission.</p>
            
            <ul className="space-y-4">
              {features.map((f, i) => (
                <motion.li 
                  key={i} 
                  initial={{ opacity: 0, x: -10 }} 
                  whileInView={{ opacity: 1, x: 0 }} 
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 text-slate-900 font-bold text-lg"
                >
                  <div className="bg-indigo-600 rounded-full p-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  {f}
                </motion.li>
              ))}
            </ul>

            <motion.button 
              {...fadeIn}
              className="mt-10 px-8 py-4 bg-slate-900 text-white rounded-lg font-bold flex items-center gap-2 hover:bg-slate-800 transition-all active:scale-95"
            >
              Learn More About Our AI
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="flex-1 w-full flex items-center justify-center">
             <div className="relative w-full max-w-lg">
                <div className="absolute -inset-4 bg-indigo-500/10 rounded-3xl blur-2xl"></div>
                <div className="relative bg-white rounded-2xl border border-slate-200 p-6 shadow-2xl">
                   <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                      <Search className="w-5 h-5 text-indigo-500" />
                      <span className="text-sm font-bold text-slate-800">Compliance Scan in Progress...</span>
                   </div>
                   <div className="space-y-4">
                      <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 w-[70%] animate-pulse"></div>
                      </div>
                      <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                         <div className="flex items-center gap-2 text-green-700 text-sm font-bold mb-1">
                            <FileCheck className="w-4 h-4" />
                            Rule AC-201: Compliant
                         </div>
                         <p className="text-xs text-green-600">Standard wall thickness exceeds minimum NYC requirement.</p>
                      </div>
                      <div className="p-4 rounded-lg bg-red-50 border border-red-200 opacity-60">
                         <div className="flex items-center gap-2 text-red-700 text-sm font-bold mb-1">
                            <AlertCircle className="w-4 h-4" />
                            Analyzing Zoning...
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    { num: "Step 1", title: "Upload Plans", desc: "Simply drag and drop your PDFs or high-res images of your architectural plans." },
    { num: "Step 2", title: "AI Analysis", desc: "Our AI engine scans against NYC's massive database of Department of Buildings codes." },
    { num: "Step 3", title: "Get Report", desc: "Receive an instant, itemized compliance report with flagged issues and clear suggestions." }
  ];

  return (
    <section className="py-24 bg-white border-b border-slate-100">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">How It Works</h2>
          <p className="text-slate-600 font-bold">From plan to submission-ready in minutes.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 text-center">
          {steps.map((s, i) => (
            <motion.div 
               key={i} 
               {...fadeIn} 
               transition={{ delay: i * 0.1 }}
               className="relative"
            >
              {i < 2 && (
                <div className="hidden lg:block absolute top-12 left-[100%] w-full h-[2px] bg-indigo-50 -translate-x-1/2 -z-10"></div>
              )}
              <div className="w-16 h-16 bg-indigo-600 rounded-full text-white font-black text-xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/20">
                {i + 1}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{s.title}</h3>
              <p className="text-slate-600 leading-relaxed font-medium">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">Pricing Plans</h2>
            <p className="text-slate-600">Start for free, upgrade as you grow.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Starter */}
          <motion.div 
            {...fadeIn}
            className="p-10 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-2 uppercase tracking-wide">Starter</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-black text-slate-950 font-primary">$49</span>
              <span className="text-slate-500 font-bold">/ plan upload</span>
            </div>
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3 text-slate-600">
                <Check className="w-5 h-5 text-green-500" />
                Single PDF upload
              </li>
              <li className="flex items-center gap-3 text-slate-600">
                <Check className="w-5 h-5 text-green-500" />
                Basic AI DOB Check
              </li>
              <li className="flex items-center gap-3 text-slate-600">
                <Check className="w-5 h-5 text-green-500" />
                Instant Issue List
              </li>
            </ul>
            <button className="w-full py-4 rounded-xl border-2 border-slate-200 text-slate-900 font-black hover:bg-slate-50 transition-all font-primary">Pay Per Upload</button>
          </motion.div>

          {/* Pro */}
          <motion.div 
             {...fadeIn}
             transition={{ delay: 0.1 }}
             className="p-10 rounded-3xl bg-slate-900 text-white shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-indigo-500/20 blur-3xl group-hover:bg-indigo-500/40 transition-all"></div>
            <h3 className="text-xl font-bold text-indigo-400 mb-2 uppercase tracking-wide">Pro</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-black font-primary">$299</span>
              <span className="text-slate-400 font-bold">/ month</span>
            </div>
            <ul className="space-y-4 mb-10 border-indigo-400/10">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-indigo-400" />
                Unlimited Plan Uploads
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-indigo-400" />
                Advanced Compliance Logic
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-indigo-400" />
                Deep Industry Support
              </li>
            </ul>
            <button className="w-full py-4 rounded-xl bg-indigo-600 text-white font-black hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-500/20 font-primary">Start Pro Membership</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
             <h3 className="text-2xl font-black text-slate-950 mb-6 font-primary uppercase tracking-tighter">Brickly</h3>
             <p className="text-lg text-slate-500 max-w-xs font-medium">Confidence in Every Submission. AI-Powered NYC DOB Compliance.</p>
          </div>
          <div>
            <h4 className="font-black text-slate-900 mb-6 text-sm uppercase">Product</h4>
            <ul className="space-y-3 text-slate-500 font-bold">
               <li><a href="#" className="hover:text-indigo-600 transition-colors">Pricing</a></li>
               <li><a href="#" className="hover:text-indigo-600 transition-colors">About</a></li>
               <li><a href="#" className="hover:text-indigo-600 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-slate-900 mb-6 text-sm uppercase">Legal</h4>
            <ul className="space-y-3 text-slate-500 font-bold">
               <li><a href="#" className="hover:text-indigo-600 transition-colors">Terms</a></li>
               <li><a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a></li>
               <li><a href="#" className="hover:text-indigo-600 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-200 text-center md:text-left">
           <p className="text-sm text-slate-500 font-bold">© 2024 Brickly - Construction AI Technologies Inc.</p>
        </div>
      </div>
    </footer>
  );
}
