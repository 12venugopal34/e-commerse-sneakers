"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface StatItemProps {
  end: number;
  label: string;
  suffix?: string;
}

function StatItem({ end, label, suffix = "" }: StatItemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      // Calculate duration based on the number size, max 2.5 seconds
      const duration = 2000; 
      const incrementTime = 16; // ~60fps
      const steps = duration / incrementTime;
      const stepValue = end / steps;

      const timer = setInterval(() => {
        start += stepValue;
        if (start > end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center text-center">
      <div className="font-heading text-5xl md:text-7xl font-bold text-white mb-2">
        {count}{suffix}
      </div>
      <div className="text-zinc-400 text-sm md:text-base font-bold uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section className="bg-zinc-900 border-y border-zinc-800 py-20 relative overflow-hidden bg-noise">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
        <StatItem end={100} suffix="K+" label="Happy Customers" />
        <StatItem end={500} suffix="+" label="Exclusive Styles" />
        <StatItem end={48} label="Premium Brands" />
        <StatItem end={24} suffix="/7" label="Global Support" />
      </div>
    </section>
  );
}
