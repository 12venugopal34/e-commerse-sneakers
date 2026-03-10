"use client";

import { motion } from "framer-motion";

const brands = [
  "NIKE", "ADIDAS", "PUMA", "NEW BALANCE", "ASICS", "VANS", "CONVERSE", "REEBOK", "SALOMON", "OFF-WHITE"
];

// Duplicate the array to ensure seamless infinite scrolling
const doubledBrands = [...brands, ...brands];

export default function BrandMarquee() {
  return (
    <section className="bg-zinc-950 py-16 border-y border-zinc-900 overflow-hidden relative">
      {/* Gradient Fades for edges */}
      <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-zinc-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none" />

      <div className="marquee-container w-full overflow-hidden">
        <div className="marquee-scroller flex items-center gap-16 md:gap-32 w-max px-8">
          {doubledBrands.map((brand, index) => (
            <span
              key={index}
              className="text-4xl md:text-6xl font-heading font-black tracking-widest text-zinc-800 uppercase hover:text-white transition-colors duration-300 cursor-default select-none flex-shrink-0"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
