"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function CollectionBanner() {
  return (
    <section className="relative w-full bg-[#1A2623] text-white py-32 overflow-hidden border-b border-white/10">
      
      {/* Background Poster Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/90 via-[#1A2623]/80 to-transparent z-10" />

      {/* Background Editorial Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/[0.04] font-display font-extrabold text-[300px] lg:text-[420px] uppercase tracking-widest pointer-events-none select-none whitespace-nowrap">
        ELEVATE
      </div>

      {/* Main Full-Bleed Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Title & Narrative (lg:col-span-6) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Model Name Badge */}
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-[#E8FF3D] text-[#0D0D0D] font-mono text-xs font-bold uppercase tracking-widest">
                SEASONAL POSTER // OMNI 9 EDITION
              </span>
              <span className="text-xs font-mono text-white/50">DROP 04 / 2026</span>
            </div>

            {/* Giant Title + Vertical Accent */}
            <div className="flex items-start gap-4">
              {/* Vertical Accent Text */}
              <div className="writing-vertical-rl rotate-180 font-display text-3xl text-[#E8FF3D] tracking-widest border-r border-[#E8FF3D]/30 pr-4">
                COLLECTION POSTER
              </div>

              <div>
                <h2 className="font-display text-6xl sm:text-8xl lg:text-9xl uppercase font-extrabold tracking-tight leading-[0.88] text-white">
                  ELEVATE <br />
                  <span className="text-[#E8FF3D]">YOUR MOTION</span>
                </h2>

                <p className="text-sm sm:text-base text-gray-300 font-light mt-6 max-w-md leading-relaxed">
                  Sculpted with ultra-dense energy-retention air cells. Designed for urban explorers who demand high-fashion aesthetics without sacrificing performance.
                </p>

                <div className="pt-6">
                  <a
                    href="#products"
                    className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#E8FF3D] hover:bg-white text-[#0D0D0D] font-display font-extrabold text-sm uppercase tracking-widest transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(232,255,61,0.3)]"
                  >
                    <span>EXPLORE OMNI 9 COLLECTION</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Action Sneaker Photo (lg:col-span-6) */}
          <div className="lg:col-span-6 relative h-[450px] lg:h-[550px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
            <Image
              src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=80"
              alt="Elevate Omni 9 Sneaker Action"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent opacity-80" />

            {/* Poster Corner Metadata Overlay */}
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end text-white">
              <div>
                <span className="text-[10px] font-mono text-[#E8FF3D] uppercase">
                  SPECS // HIGH ENERGY RETURN
                </span>
                <h4 className="font-display text-2xl uppercase font-bold">
                  OMNI 9 STEALTH TEAL
                </h4>
              </div>

              <div className="font-mono text-xl font-extrabold text-[#E8FF3D] bg-[#0D0D0D]/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
                $189 USD
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
