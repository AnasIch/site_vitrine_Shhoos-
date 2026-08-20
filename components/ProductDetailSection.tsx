"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Check, ShieldCheck, Ruler, ArrowRight, Sparkles } from "lucide-react";
import { Product } from "@/data/products";

interface ProductDetailSectionProps {
  product: Product;
  onAddToCart: (product: Product, size: number, color: string) => void;
}

export default function ProductDetailSection({
  product,
  onAddToCart,
}: ProductDetailSectionProps) {
  const [selectedImage, setSelectedImage] = useState(
    product.gallery[0] || product.image
  );
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "");
  const [selectedSize, setSelectedSize] = useState(product.sizes[2] || 42);
  const [added, setAdded] = useState(false);
  const [showSizeChart, setShowSizeChart] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section id="product-detail" className="bg-[#0D0D0D] text-white py-24 border-b border-white/10 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#E8FF3D]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#E8FF3D] uppercase mb-12">
          <Sparkles className="w-4 h-4" />
          <span>// FEATURED ARCHITECTURE & STORY</span>
        </div>

        {/* 3-Column Layout: Left (Gallery & Selectors) | Center (Vertical Headline & Rating) | Right (Reviews) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Gallery & Product Selectors (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Main Preview Image */}
            <div className="relative h-96 rounded-2xl bg-white/5 border border-white/10 p-6 flex items-center justify-center overflow-hidden group shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={selectedImage}
                    alt={product.name}
                    fill
                    className="object-contain drop-shadow-[0_20px_30px_rgba(232,255,61,0.2)]"
                  />
                </motion.div>
              </AnimatePresence>

              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-[#E8FF3D]">
                IN STOCK (READY TO SHIP)
              </span>
            </div>

            {/* Thumbnails Row */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                    selectedImage === imgUrl
                      ? "border-[#E8FF3D] scale-105 shadow-[0_0_15px_rgba(232,255,61,0.3)]"
                      : "border-white/10 hover:border-white/30 bg-white/5 opacity-70"
                  }`}
                >
                  <Image
                    src={imgUrl}
                    alt={`${product.name} thumbnail ${idx}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Colorway & Size Selectors */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6">
              
              {/* Price & Title */}
              <div className="flex justify-between items-start border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs font-mono text-[#8A8A8A] uppercase">
                    {product.category}
                  </span>
                  <h3 className="font-display text-2xl uppercase font-bold text-white">
                    {product.name}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="font-mono text-2xl font-extrabold text-[#E8FF3D]">
                    ${product.price}
                  </span>
                </div>
              </div>

              {/* Color Selector */}
              <div>
                <label className="text-xs font-mono text-[#8A8A8A] uppercase block mb-2">
                  Select Color: <span className="text-white font-bold">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono transition-all ${
                        selectedColor === c.name
                          ? "border-[#E8FF3D] bg-white/10 text-white"
                          : "border-white/10 hover:border-white/30 text-[#8A8A8A]"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/20"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-mono text-[#8A8A8A] uppercase">
                    Select EU Size: <span className="text-white font-bold">{selectedSize} EU</span>
                  </label>
                  <button
                    onClick={() => setShowSizeChart(!showSizeChart)}
                    className="text-xs text-[#E8FF3D] hover:underline flex items-center gap-1 font-mono"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>Size Guide</span>
                  </button>
                </div>

                <div className="grid grid-cols-6 gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`py-2.5 rounded-xl font-mono text-xs font-bold transition-all border ${
                        selectedSize === s
                          ? "bg-[#E8FF3D] text-[#0D0D0D] border-[#E8FF3D] shadow-[0_0_15px_rgba(232,255,61,0.3)]"
                          : "bg-white/5 hover:bg-white/10 text-white border-white/10"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Guide Modal Dropdown */}
              {showSizeChart && (
                <div className="p-4 rounded-xl bg-white/10 border border-white/20 text-xs space-y-2 font-mono text-gray-300">
                  <div className="font-bold text-[#E8FF3D] uppercase">EU / US / CM Conversion</div>
                  <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-2">
                    <div>EU 40 = US 7.5 (25.5 cm)</div>
                    <div>EU 42 = US 9.0 (27.0 cm)</div>
                    <div>EU 44 = US 10.5 (28.5 cm)</div>
                  </div>
                </div>
              )}

              {/* Add To Cart CTA Button */}
              <button
                onClick={handleAdd}
                className={`w-full py-4 rounded-full font-display font-extrabold text-base uppercase tracking-widest flex items-center justify-center gap-3 transition-all transform active:scale-98 shadow-xl ${
                  added
                    ? "bg-emerald-400 text-[#0D0D0D]"
                    : "bg-[#E8FF3D] hover:bg-[#D6EC2B] text-[#0D0D0D] hover:shadow-[0_0_30px_rgba(232,255,61,0.3)]"
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added To Bag!</span>
                  </>
                ) : (
                  <>
                    <span>ADD TO CART — ${product.price}</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-6 text-xs text-[#8A8A8A] font-mono pt-2 border-t border-white/10">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#E8FF3D]" />
                  100% Authentic
                </span>
                <span>Free 30-Day Returns</span>
              </div>

            </div>

          </div>

          {/* Center Column: Vertical Editorial Title + Rating Summary (lg:col-span-3) */}
          <div className="lg:col-span-3 bg-gradient-to-b from-white/5 to-transparent rounded-2xl p-8 border border-white/10 flex flex-col items-center justify-between h-full min-h-[580px]">
            {/* Vertical Editorial Title */}
            <div className="writing-vertical-rl rotate-180 font-display text-4xl sm:text-5xl uppercase font-extrabold tracking-widest text-white leading-none my-auto py-6">
              EVERY PAIR TELLS A STORY <br />
              <span className="text-[#E8FF3D]">HERE'S THEIRS</span>
            </div>

            {/* Rating Summary Card */}
            <div className="bg-[#0D0D0D] border border-white/15 rounded-xl p-6 text-center space-y-3 w-full">
              <div className="text-4xl font-display font-extrabold text-[#E8FF3D]">
                4.9 <span className="text-sm font-mono text-white/50">/ 5.0</span>
              </div>
              <div className="flex justify-center text-yellow-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-[#8A8A8A] font-mono">
                Based on {product.reviewCount} verified buyer reviews
              </p>

              {/* Client Avatars */}
              <div className="flex justify-center -space-x-2 pt-2">
                <Image
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  alt="Client 1"
                  width={32}
                  height={32}
                  className="rounded-full border-2 border-[#0D0D0D]"
                />
                <Image
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80"
                  alt="Client 2"
                  width={32}
                  height={32}
                  className="rounded-full border-2 border-[#0D0D0D]"
                />
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                  alt="Client 3"
                  width={32}
                  height={32}
                  className="rounded-full border-2 border-[#0D0D0D]"
                />
                <div className="w-8 h-8 rounded-full bg-[#E8FF3D] text-[#0D0D0D] font-bold text-[10px] flex items-center justify-center border-2 border-[#0D0D0D] font-mono">
                  +140
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Stacked Customer Reviews (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display text-xl uppercase font-bold text-white mb-4 flex items-center justify-between">
              <span>COMMUNITY REVIEWS</span>
              <span className="text-xs font-mono text-[#E8FF3D]">VERIFIED</span>
            </h4>

            {/* Review Card 1 */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#E8FF3D]/40 transition-colors space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h5 className="font-bold text-sm text-white">Alexandre V.</h5>
                  <span className="text-[10px] font-mono text-[#E8FF3D]">
                    VERIFIED BUYER // OMNI 9 FLASH
                  </span>
                </div>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#8A8A8A] font-light leading-relaxed">
                "Unreal shock absorption. Wore them straight out of the box for a full weekend urban shoot. Zero blisters, insane styling."
              </p>
            </div>

            {/* Review Card 2 */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#E8FF3D]/40 transition-colors space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h5 className="font-bold text-sm text-white">Sarah K.</h5>
                  <span className="text-[10px] font-mono text-[#E8FF3D]">
                    VERIFIED BUYER // PHANTOM V
                  </span>
                </div>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#8A8A8A] font-light leading-relaxed">
                "The materials are top tier. Sizing is spot-on EU 41. Shipping to Paris took 2 days max. Packaging felt like opening a sculpture."
              </p>
            </div>

            {/* Review Card 3 */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#E8FF3D]/40 transition-colors space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h5 className="font-bold text-sm text-white">Marcus C.</h5>
                  <span className="text-[10px] font-mono text-[#E8FF3D]">
                    VERIFIED BUYER // RETRO VOLT
                  </span>
                </div>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#8A8A8A] font-light leading-relaxed">
                "The neon yellow sole trim contrasts incredibly with raw denim. Best drop of the season hands down."
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
