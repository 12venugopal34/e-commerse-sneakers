"use client";

import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import { ArrowRight } from "lucide-react";

export default function NewsletterCTA() {
  return (
    <section className="bg-zinc-950 py-32 border-t border-zinc-900 relative overflow-hidden bg-noise">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <h2 className="font-heading text-6xl md:text-8xl font-black uppercase tracking-tight text-white mb-6">
            Join The <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Culture</span>
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mb-12">
            Get exclusive access to limited drops, early sales, and editorial content straight to your inbox. No spam, just heat.
          </p>

          <form 
            className="w-full max-w-md relative flex items-center"
            onSubmit={(e) => e.preventDefault()}
          >
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS"
              className="w-full bg-zinc-900 border border-zinc-800 rounded-full px-8 py-5 text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500 transition-colors uppercase tracking-widest text-sm font-bold shadow-inner"
              required
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2">
              <MagneticButton className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                <ArrowRight className="w-5 h-5" />
              </MagneticButton>
            </div>
          </form>
          
          <p className="text-zinc-600 text-xs mt-6 font-bold uppercase tracking-widest">
            By signing up, you agree to our Terms & Privacy Policy
          </p>
        </motion.div>
      </div>
    </section>
  );
}
