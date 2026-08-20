"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, Check, Sparkles, ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import { PRODUCTS, CATEGORIES, Product } from "@/data/products";

interface ProductGridProps {
  onAddToCart: (product: Product, size: number, color: string) => void;
  onSelectProduct: (product: Product) => void;
}

export default function ProductGrid({
  onAddToCart,
  onSelectProduct,
}: ProductGridProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-low" | "price-high">("featured");

  const filteredProducts = PRODUCTS.filter(
    (p) => activeCategory === "all" || p.category === activeCategory
  ).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    return 0;
  });

  return (
    <section id="products" className="bg-[#FFFFFF] text-[#111111] py-24 border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#8A8A8A] uppercase mb-2">
              <Sparkles className="w-4 h-4 text-black" />
              <span>// HEENZY CATALOGUE 2026</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#0D0D0D]">
              FRESH <span className="bg-[#E8FF3D] px-3 py-1 rounded-lg">DROPS</span> & CLASSICS
            </h2>
          </div>

          {/* Sort Selector */}
          <div className="mt-4 md:mt-0 flex items-center gap-3 bg-[#F7F7F5] px-4 py-2 rounded-full border border-[#E5E5E5]">
            <SlidersHorizontal className="w-4 h-4 text-[#8A8A8A]" />
            <span className="text-xs font-mono text-[#8A8A8A] uppercase">SORT:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-xs font-bold font-mono text-[#0D0D0D] outline-none cursor-pointer"
            >
              <option value="featured">FEATURED DROPS</option>
              <option value="price-low">PRICE: LOW TO HIGH</option>
              <option value="price-high">PRICE: HIGH TO LOW</option>
            </select>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Category Sidebar Column */}
          <div className="lg:col-span-3 bg-[#F7F7F5] rounded-2xl p-6 border border-[#E5E5E5] sticky top-28 space-y-6">
            <div>
              <h3 className="font-display text-xl uppercase font-bold text-[#0D0D0D] border-b border-[#E5E5E5] pb-3 mb-4 flex items-center justify-between">
                <span>CATEGORIES</span>
                <span className="text-xs font-mono text-[#8A8A8A]">
                  ({PRODUCTS.length})
                </span>
              </h3>

              {/* Category Pills / List */}
              <div className="space-y-2">
                {CATEGORIES.map((cat) => {
                  const count =
                    cat.id === "all"
                      ? PRODUCTS.length
                      : PRODUCTS.filter((p) => p.category === cat.id).length;
                  const isActive = activeCategory === cat.id;

                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-display text-sm uppercase tracking-wider transition-all duration-200 text-left ${
                        isActive
                          ? "bg-[#E8FF3D] text-[#0D0D0D] font-extrabold shadow-md translate-x-1"
                          : "bg-white hover:bg-black/5 text-[#111111] border border-[#E5E5E5]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {isActive && <Check className="w-4 h-4" />}
                        {cat.name}
                      </span>
                      <span className="font-mono text-xs opacity-70">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Vertical Sidebar Poster Promo */}
            <div className="relative rounded-xl overflow-hidden bg-[#0D0D0D] text-white p-6 flex flex-col justify-between h-64 shadow-xl">
              <div className="writing-vertical-rl rotate-180 absolute top-4 right-4 font-display text-2xl uppercase tracking-widest text-[#E8FF3D] font-bold opacity-30">
                NIKE AIR SPECIAL
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#E8FF3D] uppercase">
                  SIDEBAR DROP
                </span>
                <h4 className="font-display text-2xl uppercase font-bold mt-1">
                  NIKE AIR EDITIONS
                </h4>
                <p className="text-xs text-[#8A8A8A] mt-2">
                  Hand-curated rare colorways for the true collector.
                </p>
              </div>
              <button
                onClick={() => setActiveCategory("Nike Air")}
                className="mt-4 px-4 py-2 rounded-full bg-[#E8FF3D] text-[#0D0D0D] font-display text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-white transition-colors"
              >
                <span>EXPLORE AIR</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory + sortBy}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    onQuickView={onSelectProduct}
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {filteredProducts.length === 0 && (
              <div className="py-20 text-center text-[#8A8A8A]">
                <p className="font-display text-2xl uppercase font-bold text-[#0D0D0D]">
                  No sneakers found in this category
                </p>
                <button
                  onClick={() => setActiveCategory("all")}
                  className="mt-4 px-6 py-2 rounded-full bg-[#E8FF3D] text-[#0D0D0D] font-bold text-xs uppercase"
                >
                  View All Drops
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
