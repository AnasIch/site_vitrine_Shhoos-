"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { LIFESTYLE_IMAGES } from "@/data/products";

export default function LifestyleMosaic() {
  return (
    <section id="lifestyle" className="bg-[#F7F7F5] text-[#111111] py-24 border-b border-[#E5E5E5] relative overflow-hidden">
      
      {/* Background Watermark Text */}
      <div className="absolute top-10 right-0 text-black/[0.03] font-display font-extrabold text-[180px] sm:text-[320px] uppercase leading-none select-none pointer-events-none whitespace-nowrap">
        EDITORIAL
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#111111]/10 pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-black/60 uppercase mb-2">
              <Sparkles className="w-4 h-4 text-black" />
              <span>// SEASONAL EDITORIAL LOOKBOOK</span>
            </div>
            <h2 className="font-display text-4xl sm:text-7xl font-extrabold uppercase tracking-tight text-[#111111]">
              LIVE THE <span className="underline decoration-[#E8FF3D] decoration-wavy decoration-4">STYLE</span>
            </h2>
          </div>

          <p className="max-w-md text-sm text-[#8A8A8A] mt-4 md:mt-0 font-light">
            Every pair is a statement. Explore how our community styles Heenzy across street corners, late-night architectural runs, and high-fashion edits worldwide.
          </p>
        </div>

        {/* First Asymmetric Mosaic Block */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch mb-20">
          
          {/* Left: Asymmetric Grid of 3 Photos (md:col-span-9) */}
          <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Photo 1 (Tall Portrait) */}
            <div className="relative h-[460px] rounded-2xl overflow-hidden group shadow-lg">
              <Image
                src={LIFESTYLE_IMAGES[0].url}
                alt={LIFESTYLE_IMAGES[0].alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-mono tracking-widest bg-[#E8FF3D] text-[#0D0D0D] px-2 py-0.5 rounded font-bold">
                  {LIFESTYLE_IMAGES[0].caption}
                </span>
                <h3 className="font-display text-lg uppercase font-bold mt-2">
                  PARIS UNDERGROUND
                </h3>
              </div>
            </div>

            {/* Photo 2 (Landscape/Square) */}
            <div className="relative h-[460px] rounded-2xl overflow-hidden group shadow-lg">
              <Image
                src={LIFESTYLE_IMAGES[1].url}
                alt={LIFESTYLE_IMAGES[1].alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-mono tracking-widest bg-white/20 backdrop-blur-md px-2 py-0.5 rounded">
                  {LIFESTYLE_IMAGES[1].caption}
                </span>
                <h3 className="font-display text-lg uppercase font-bold mt-2">
                  NEON VOLT ACCENTS
                </h3>
              </div>
            </div>

            {/* Photo 3 (Night Mood) */}
            <div className="relative h-[460px] rounded-2xl overflow-hidden group shadow-lg sm:col-span-2 lg:col-span-1">
              <Image
                src={LIFESTYLE_IMAGES[2].url}
                alt={LIFESTYLE_IMAGES[2].alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-mono tracking-widest bg-white/20 backdrop-blur-md px-2 py-0.5 rounded">
                  {LIFESTYLE_IMAGES[2].caption}
                </span>
                <h3 className="font-display text-lg uppercase font-bold mt-2">
                  TOKYO NIGHT DRIFT
                </h3>
              </div>
            </div>

          </div>

          {/* Right: Editorial Column with Vertical Typography */}
          <div className="md:col-span-3 bg-[#0D0D0D] text-white rounded-2xl p-8 flex flex-col items-center justify-between shadow-2xl relative overflow-hidden">
            
            {/* Vertical Editorial Title */}
            <div className="writing-vertical-rl rotate-180 font-display text-3xl sm:text-5xl uppercase font-extrabold tracking-widest text-[#E8FF3D] select-none my-auto py-6">
              NOT JUST SHOES. A LIFESTYLE.
            </div>

            {/* Yellow Pill CTA Button */}
            <a
              href="#products"
              className="mt-6 px-6 py-3.5 rounded-full bg-[#E8FF3D] hover:bg-[#D6EC2B] text-[#0D0D0D] font-display font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(232,255,61,0.3)] transition-all transform hover:scale-105"
            >
              <span>LIVE THE STYLE</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

          </div>

        </div>

        {/* Second Mosaic Variation: "Your Everyday Style Upgrade" */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-8 lg:p-12 border border-[#E5E5E5] shadow-sm">
          {/* Left Vertical Banner Text */}
          <div className="md:col-span-4 space-y-4">
            <span className="px-3 py-1 rounded-full bg-black/5 text-xs font-mono font-bold text-black uppercase">
              LOOKBOOK RE-EDIT
            </span>
            <h3 className="font-display text-3xl sm:text-5xl uppercase font-bold text-[#111111] leading-none">
              YOUR EVERYDAY <br />
              <span className="text-[#8A8A8A]">STYLE UPGRADE</span>
            </h3>
            <p className="text-sm text-[#8A8A8A] font-light leading-relaxed">
              Pair our high-performance silhouettes with raw denim, heavy fleece, or tailored streetwear coats for an effortless high-contrast outfit.
            </p>
            <div className="pt-2">
              <a
                href="#products"
                className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#0D0D0D] text-white hover:bg-[#E8FF3D] hover:text-[#0D0D0D] font-display font-bold text-sm uppercase tracking-wider transition-all"
              >
                <span>SHOP LOOKBOOK</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Wide Image Showcase */}
          <div className="md:col-span-8 relative h-80 sm:h-96 rounded-2xl overflow-hidden group">
            <Image
              src={LIFESTYLE_IMAGES[3].url}
              alt={LIFESTYLE_IMAGES[3].alt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-white max-w-sm">
              <div className="font-mono text-xs text-[#E8FF3D] font-bold uppercase mb-1">
                HEENZY CREW FAVOURITE
              </div>
              <h4 className="font-display text-2xl uppercase font-bold">
                OMNI 9 IN HIGH CONTRAST
              </h4>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
