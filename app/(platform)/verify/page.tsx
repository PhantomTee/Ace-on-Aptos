"use client";

import GlobalNav from "@/components/global-nav";
import { BadgeCheck, Info } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function VerifyPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast.success("Verification request submitted successfully.");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#f4f4f5] font-sans selection:bg-[#FF5F15] selection:text-white pb-20">
      <GlobalNav />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20">
        <div className="border-4 border-black bg-white p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
          <BadgeCheck className="absolute -right-10 -bottom-10 w-96 h-96 text-black/5" strokeWidth={1} />
          
          <div className="relative z-10">
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic">Get Verified</h1>
            <div className="flex items-center gap-2 mt-4 inline-flex px-3 py-1 bg-black text-white text-xs font-mono font-bold uppercase tracking-widest">
              <span>Manual Review Process</span>
            </div>

            {submitted ? (
              <div className="mt-12 border-4 border-[#FF5F15] bg-[#FF5F15]/10 p-8 text-center space-y-4">
                <BadgeCheck className="w-16 h-16 text-[#FF5F15] mx-auto" />
                <h3 className="text-2xl font-black uppercase tracking-tight text-black">Application Received</h3>
                <p className="font-mono font-bold text-gray-700 text-sm">
                  Your request is in our queue. We manually review all applications to maintain quality and trust. You will receive a notification once reviewed.
                </p>
              </div>
            ) : (
              <div className="mt-10">
                <div className="bg-[#f0f0f0] border-l-4 border-[#FF5F15] p-4 flex gap-3 mb-8">
                  <Info className="text-[#FF5F15] shrink-0 mt-0.5" size={20} />
                  <p className="text-sm font-mono font-bold text-gray-700 leading-relaxed">
                    Verification highlights authentic, notable creators. Please provide links that prove your identity and impact in the web3/blockchain space.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 border-t-2 border-dashed border-gray-300 pt-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-black font-mono block">Professional Portfolio / Website</label>
                    <input 
                      type="url" 
                      required
                      placeholder="https://" 
                      className="w-full border-4 border-black p-4 bg-white font-mono font-bold text-sm focus:outline-none focus:border-[#FF5F15] transition-colors"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-black font-mono block">Twitter / X Profile</label>
                    <input 
                      type="url" 
                      required
                      placeholder="https://x.com/yourhandle" 
                      className="w-full border-4 border-black p-4 bg-white font-mono font-bold text-sm focus:outline-none focus:border-[#FF5F15] transition-colors"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-black font-mono block">Why do you need verification?</label>
                    <textarea 
                      required
                      rows={4}
                      className="w-full border-4 border-black p-4 bg-white font-mono font-bold text-sm focus:outline-none focus:border-[#FF5F15] transition-colors resize-none"
                      placeholder="Briefly explain your contributions to the space..."
                    ></textarea>
                  </div>

                  <button 
                    disabled={loading}
                    className="w-full bg-[#FF5F15] text-white font-black text-xl md:text-2xl uppercase tracking-tighter italic border-4 border-black px-8 py-5 hover:bg-black hover:text-[#FF5F15] transition-all disabled:opacity-50 mt-8"
                  >
                    {loading ? "Submitting..." : "Submit Application"}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
