"use client";

import { useState } from "react";
import { mockProducts } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { SlidersHorizontal } from "lucide-react";

export default function Shop() {
  const [filter, setFilter] = useState("All");

  const brands = ["All", "Nike", "Adidas", "Puma", "New Balance"];

  const filteredProducts = mockProducts.filter((product) => {
    if (filter === "All") return true;
    return product.brand === filter;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 border-b border-zinc-800 pb-8">
        <div>
          <h1 className="font-heading text-5xl md:text-7xl font-bold uppercase tracking-wide">
            All Sneaker <span className="text-red-500">Drops</span>
          </h1>
          <p className="text-zinc-400 mt-2 text-lg">
            Browse our entire collection of premium streetwear and classics.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="text-zinc-400 w-5 h-5 mr-4" />
          <div className="flex flex-wrap gap-2">
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => setFilter(brand)}
                className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-colors border ${
                  filter === brand
                    ? "bg-white text-zinc-950 border-white"
                    : "bg-transparent text-zinc-400 border-zinc-800 hover:border-zinc-500 hover:text-white"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-24">
          <p className="text-zinc-500 text-xl font-medium">No sneakers found for this filter.</p>
        </div>
      )}
    </div>
  );
}
