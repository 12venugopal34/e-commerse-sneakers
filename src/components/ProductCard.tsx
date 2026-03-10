"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Eye } from "lucide-react";
import { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-[0_0_40px_rgba(239,68,68,0.15)] hover:border-zinc-700 transition-all duration-500 relative flex flex-col h-full bg-noise"
    >
      {/* Badges */}
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
        {product.isNew && (
          <span className="bg-white text-zinc-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
            New
          </span>
        )}
        {product.originalPrice && (
          <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
            Sale
          </span>
        )}
      </div>

      {/* Image Container with Glow Backdrop */}
      <Link href={`/shop/${product.id}`} className="block relative aspect-square overflow-hidden bg-zinc-800/50 flex-shrink-0">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out p-4 mix-blend-screen drop-shadow-xl"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Glassmorphism Quick View Overlay */}
        <div className="absolute inset-0 bg-zinc-950/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
          <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 text-white scale-75 group-hover:scale-100 transition-transform duration-500 delay-75 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            <Eye className="w-6 h-6" />
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow justify-between relative z-10 bg-zinc-900">
        <div>
          <div className="flex justify-between items-start mb-3">
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">
              {product.brand}
            </p>
            <p className="text-zinc-50 font-bold flex flex-col items-end">
              <span className="text-xl">${product.price}</span>
              {product.originalPrice && (
                <span className="text-xs text-zinc-500 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </p>
          </div>
          <Link href={`/shop/${product.id}`}>
            <h3 className="text-white font-heading text-2xl font-bold uppercase hover:text-red-500 transition-colors line-clamp-2 leading-tight">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Action Button */}
        <button 
          className="mt-6 w-full flex items-center justify-center gap-2 bg-white text-zinc-950 py-3.5 rounded-xl font-bold hover:bg-zinc-200 transition-colors uppercase tracking-wider text-sm shadow-md"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
