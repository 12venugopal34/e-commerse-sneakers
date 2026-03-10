"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

export default function HeroBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax values
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const sneakerY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={containerRef} className="relative h-[90vh] w-full bg-zinc-950 overflow-hidden flex items-center justify-center bg-noise">
      {/* Background Image Overlay (Slower scroll) */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1552346154-21d32810baa3?auto=format&fit=crop&q=80&w=2000"
          alt="Sneaker background"
          fill
          className="object-cover object-center opacity-30 mix-blend-luminosity"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-950/70 to-zinc-950" />
      </motion.div>

      {/* Floating Isolated Sneaker Layer (Faster scroll, upwards) */}
      <motion.div 
        style={{ y: sneakerY, opacity }}
        className="absolute z-10 w-full max-w-5xl aspect-[16/9] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-50 xl:opacity-80 mix-blend-screen"
      >
         <Image
          // Example isolated sneaker, adjust to an actual transparent PNG if you have one
          src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=1600&fm=png&bg=transparent"
          alt="Floating Sneaker"
          fill
          className="object-contain object-right drop-shadow-[0_0_30px_rgba(239,68,68,0.3)] filter brightness-110 saturate-150"
          priority
        />
      </motion.div>

      {/* Content Area (Slightly slower downward scroll) */}
      <motion.div 
        style={{ y: textY, opacity }}
        className="relative z-20 max-w-7xl mx-auto px-6 w-full flex flex-col items-center md:items-start text-center md:text-left pt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="max-w-3xl"
        >
          <h1 className="font-heading text-7xl md:text-9xl font-bold text-white uppercase leading-[0.85] tracking-tight mb-6 drop-shadow-2xl">
            <span className="block text-red-500">Unleash</span> 
            Your Stride
          </h1>
          <p className="text-zinc-300 text-lg md:text-xl font-medium max-w-xl mb-10 leading-relaxed drop-shadow-md">
            Discover the most exclusive sneaker drops, timeless classics, and modern streetwear icons. Step into greatness.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center md:justify-start">
            <Link 
              href="/shop"
              className="bg-red-500 text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-red-600 transition-all flex items-center gap-2 hover:gap-4 shrink-0 shadow-[0_0_20px_rgba(239,68,68,0.4)]"
            >
              Shop Latest Drops
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/shop?filter=sale"
              className="bg-zinc-800/80 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-zinc-700 transition-colors shrink-0"
            >
              View Sale
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 z-30"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-xs font-bold uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-zinc-500 to-transparent" />
      </motion.div>
    </div>
  );
}
