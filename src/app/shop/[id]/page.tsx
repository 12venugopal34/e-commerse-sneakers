"use client";

import { mockProducts } from "@/lib/data";
import Image from "next/image";
import { notFound } from "next/navigation";
import { useState, use } from "react";
import { motion } from "framer-motion";
import { Check, ShoppingCart, Star } from "lucide-react";

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [added, setAdded] = useState(false);

  // In a real app, this would fetch from an API
  const product = mockProducts.find((p) => p.id === resolvedParams.id);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    if (!selectedSize) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-zinc-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover object-center"
              priority
            />
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          <div className="mb-8">
            <p className="text-zinc-400 font-bold uppercase tracking-widest mb-2">
              {product.brand}
            </p>
            <h1 className="font-heading text-5xl md:text-7xl font-bold uppercase tracking-tight leading-none mb-4">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex text-yellow-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="text-zinc-500 text-sm underline cursor-pointer">42 Reviews</span>
            </div>

            <div className="flex items-end gap-4">
              <span className="text-4xl font-bold text-white">${product.price}</span>
              {product.originalPrice && (
                <span className="text-xl text-zinc-500 line-through mb-1">
                  ${product.originalPrice}
                </span>
              )}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-300">Select Size (US)</h3>
              <button className="text-red-500 text-sm font-medium underline hover:text-red-400 transition-colors">
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 rounded-xl border font-bold text-lg transition-all ${
                    selectedSize === size
                      ? "bg-white text-zinc-950 border-white ring-2 ring-white ring-offset-2 ring-offset-zinc-950"
                      : "bg-transparent text-white border-zinc-700 hover:border-zinc-400"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            disabled={!selectedSize || added}
            className={`w-full py-5 rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 transition-colors ${
              !selectedSize
                ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                : added
                ? "bg-green-500 text-white"
                : "bg-red-500 text-white hover:bg-red-600"
            }`}
          >
            {added ? (
              <>
                <Check className="w-6 h-6" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingCart className="w-6 h-6" />
                {!selectedSize ? "Select a Size" : "Add to Cart"}
              </>
            )}
          </motion.button>
          
          <p className="text-zinc-500 text-sm text-center mt-6">
            Free shipping on orders over $150. Free 30-day returns.
          </p>
        </div>
      </div>
    </div>
  );
}
