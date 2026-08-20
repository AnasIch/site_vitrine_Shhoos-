"use client";

import Image from "next/image";
import { ArrowUpRight, Flame } from "lucide-react";

export default function BrandStoryBanner() {
  return (
    <section id="brand-story" className="relative w-full overflow-hidden border-b border-[#0D0D0D]">
      
      {/* Split Screen Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px] items-stretch">
        
        {/* Left Split Screen: Black Background (lg:col-span-6) */}
        <div className="lg:col-span-6 bg-[#0D0D0D] text-white p-8 sm:p-14 flex flex-col justify-between relative overflow-hidden">
          {/* Top Label */}
          <div className="flex items-center justify-between z-10">
            <span className="px-3.5 py-1 rounded-full bg-white/10 text-[#E8FF3D] font-mono text-xs font-bold uppercase tracking-widest border border-white/15">
              THE ARCHITECTURE OF HEENZY
            </span>
            <span className="writing-vertical-rl rotate-180 font-mono text-xs text-[#8A8A8A] uppercase tracking-widest">
              LABEL // BRAND MANIFESTO
            </span>
          </div>

          {/* Giant Watermark diagonal brand text */}
          <div className="absolute top-1/2 -right-20 -translate-y-1/2 text-white/[0.04] font-display font-extrabold text-[220px] lg:text-[280px] uppercase leading-none tracking-tighter select-none pointer-events-none rotate-[-12deg] z-0">
            HEENZY
          </div>

          {/* Main Story Narrative */}
          <div className="my-auto py-12 relative z-10 space-y-6">
            <div className="flex items-center gap-2 text-[#E8FF3D]">
              <Flame className="w-5 h-5" />
              <span className="font-mono text-xs uppercase font-bold tracking-widest">
                CULTURE & DESIGN LAB
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
              WE DON'T FOLLOW <br />
              <span className="text-[#E8FF3D]">TRADITIONAL DROPS</span>
            </h2>

            <p className="text-sm sm:text-base text-[#8A8A8A] font-light max-w-lg leading-relaxed">
              Born from late-night studio sessions between Paris and Tokyo, Heenzy was built to challenge mass-produced sneaker monotony. We combine aerospace-grade cushion foams with raw street editorial energy.
            </p>

            <div className="flex items-center gap-8 pt-4 font-mono text-xs text-gray-400">
              <div>
                <span className="block text-xl font-bold text-white font-display">2026</span>
                <span>ESTABLISHED</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-[#E8FF3D] font-display">100%</span>
                <span>LIMITED RUNS</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-white font-display">04</span>
                <span>GLOBAL HUBS</span>
              </div>
            </div>
          </div>

          {/* Bottom Footer Metadata */}
          <div className="pt-4 border-t border-white/10 flex justify-between items-center text-xs font-mono text-[#8A8A8A] z-10">
            <span>HEENZY LABS INC.</span>
            <span>PARIS // TOKYO // NY</span>
          </div>

        </div>

        {/* Right Split Screen: Neon Yellow Background (lg:col-span-6) */}
        <div className="lg:col-span-6 bg-[#E8FF3D] text-[#0D0D0D] p-8 sm:p-14 flex flex-col justify-between relative overflow-hidden">
          {/* Top Header inside Yellow Panel */}
          <div className="flex items-center justify-between z-10">
            <span className="px-3.5 py-1 rounded-full bg-[#0D0D0D] text-[#E8FF3D] font-mono text-xs font-bold uppercase tracking-widest">
              THE VIBE // STATEMENT
            </span>
            <span className="writing-vertical-rl rotate-180 font-mono text-xs text-[#0D0D0D]/60 uppercase tracking-widest">
              LABEL // THE VIBE
            </span>
          </div>

          {/* Diagonal Giant Logo Typography on Yellow */}
          <div className="absolute -bottom-10 -left-10 text-[#0D0D0D]/[0.07] font-display font-extrabold text-[240px] lg:text-[300px] uppercase leading-none tracking-tighter select-none pointer-events-none rotate-[-15deg]">
            HEENZY
          </div>

          {/* Yellow Panel Core Message & Mini Shoe Cutout */}
          <div className="my-auto py-8 relative z-10 space-y-6">
            
            <h3 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#0D0D0D] leading-tight">
              STEP INTO YOUR <br />
              <span className="underline decoration-[#0D0D0D] decoration-wavy">BEST STYLE</span>
            </h3>

            <p className="text-sm sm:text-base text-[#0D0D0D]/80 font-medium max-w-md leading-relaxed">
              Elevate your footwear rotation. Engineered with reactive impact absorption and bold urban color contrast.
            </p>

            {/* Embedded Mini Shoe Cutout Preview */}
            <div className="relative h-40 w-full sm:w-80 rounded-2xl bg-[#0D0D0D] p-4 flex items-center justify-between overflow-hidden shadow-2xl border border-black/20 group">
              <div className="space-y-1 z-10">
                <span className="text-[10px] font-mono text-[#E8FF3D] uppercase">
                  LIMITED DROP
                </span>
                <h4 className="font-display text-lg uppercase font-bold text-white">
                  OMNI 9 VOLT
                </h4>
                <span className="font-mono text-xs text-white/70 block">$189 USD</span>
              </div>

              {/* Sneaker Thumbnail */}
              <div className="relative w-32 h-32">
                <Image
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
                  alt="Heenzy Mini Preview"
                  fill
                  className="object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Pill CTA Button */}
            <div className="pt-2">
              <a
                href="#products"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#0D0D0D] hover:bg-white text-white hover:text-[#0D0D0D] font-display font-extrabold text-sm uppercase tracking-widest transition-all transform hover:scale-105 shadow-2xl"
              >
                <span>STEP INTO YOUR BEST STYLE</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>

          </div>

          {/* Bottom Footer inside Yellow Panel */}
          <div className="pt-4 border-t border-[#0D0D0D]/10 flex justify-between items-center text-xs font-mono text-[#0D0D0D]/70 z-10">
            <span>©2026 HEENZY ALL RIGHTS RESERVED</span>
            <span>WORLDWIDE EXPRESS</span>
          </div>

        </div>

      </div>
    </section>
  );
}
