"use client";

import { useState } from "react";
import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import LeadModal from "@/components/ui/LeadModal";
import { 
  ProblemSection, 
  SolutionSection, 
  HowItWorks, 
  Pricing, 
  Footer 
} from "@/components/sections/Sections";
import { motion } from "framer-motion";

export default function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <main className="min-h-screen bg-white">
      <Navbar onOpenModal={openModal} />
      
      <Hero onOpenModal={openModal} />
      
      <ProblemSection />
      
      <SolutionSection />
      
      <HowItWorks />
      
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
           <div className="p-12 md:p-20 rounded-3xl bg-indigo-600 text-white text-center relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <h2 className="text-3xl md:text-5xl font-black mb-6 relative z-10 font-primary uppercase tracking-tighter">Stop Guessing. Start Submitting with Confidence.</h2>
              <p className="text-xl text-indigo-100 mb-10 relative z-10 font-bold">Try our AI scanner today and save weeks on your next DOB filing.</p>
              <button 
                onClick={openModal}
                className="px-10 py-5 bg-white text-indigo-600 rounded-xl font-black text-xl hover:bg-slate-50 transition-all active:scale-95 shadow-xl relative z-10"
              >
                Upload Your First Plan
              </button>
           </div>
        </div>
      </section>

      <Pricing />

      <section className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6 max-w-7xl text-center">
            <blockquote className="max-w-4xl mx-auto italic text-2xl md:text-3xl font-bold text-slate-900 leading-relaxed mb-8">
              "Brickly helped us catch issues before DOB submission — saved us weeks."
            </blockquote>
            <p className="font-black text-indigo-600 tracking-widest text-sm uppercase">NYC Real Estate Developer</p>
        </div>
      </section>

      <Footer />

      <LeadModal isOpen={isModalOpen} onClose={closeModal} />
    </main>
  );
}
