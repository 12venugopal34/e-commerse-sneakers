"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function LifestyleSection() {
  return (
    <section className="bg-zinc-950 overflow-hidden border-y border-zinc-900">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Image Side */}
        <motion.div 
          className="relative aspect-square lg:aspect-auto lg:h-[800px] w-full"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Image
            src="https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=1600"
            alt="Lifestyle sneaker editorial"
            fill
            className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        {/* Text Side */}
        <motion.div 
          className="flex flex-col justify-center p-12 md:p-24 lg:p-32 bg-zinc-900 relative"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          {/* Decorative Elements */}
          <div className="absolute top-12 right-12 text-zinc-800 font-heading text-9xl font-black opacity-20 pointer-events-none select-none">
            01
          </div>
          
          <h2 className="font-heading text-5xl md:text-7xl font-bold uppercase tracking-wide text-white mb-8 leading-tight z-10">
            Define Your <br/>
            <span className="text-red-500 italic">Narrative.</span>
          </h2>
          
          <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-12 max-w-lg z-10">
            More than just footwear. We curate collections that speak to the culture, honoring the legacy of the classics while pushing the boundaries of modern streetwear.
          </p>

          <Link 
            href="/about"
            className="group flex items-center gap-4 text-white font-bold uppercase tracking-widest text-sm w-max z-10"
          >
            <span className="pb-1 border-b-2 border-red-500 group-hover:border-white transition-colors">
              Read Our Story
            </span>
            <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-red-500 transition-colors">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
