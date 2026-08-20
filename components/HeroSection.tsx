"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDownRight, Play, Flame } from "lucide-react";
import { InstagramIcon, TwitterIcon, YoutubeIcon } from "@/components/SocialIcons";
import { Product } from "@/data/products";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

interface HeroSectionProps {
  heroProduct: Product;
  onAddToCart: (product: Product) => void;
}

export default function HeroSection({ heroProduct, onAddToCart }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLHeadingElement>(null);
  const title2Ref = useRef<HTMLHeadingElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 1. Initial Page Load Animation Timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Staggered Title Reveal: REIMAGINED then COMFORT
      tl.fromTo(
        [title1Ref.current, title2Ref.current],
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.15 }
      )
        // Promo Badge fade in
        .fromTo(
          badgeRef.current,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.5 },
          "-=0.4"
        )
        // Subtext and social icons fade in right after
        .fromTo(
          [subtextRef.current, socialsRef.current],
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
          "-=0.3"
        );

      // 2. Subtly Parallax Background Image on Scroll
      if (bgImageRef.current && containerRef.current) {
        gsap.to(bgImageRef.current, {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative h-screen min-h-[700px] sm:min-h-[800px] w-full overflow-hidden bg-[#0D0D0D] border-b border-white/10 flex flex-col justify-between"
    >
      {/* 1. Full-Bleed Parallax Editorial Image Backdrop */}
      <div
        ref={bgImageRef}
        className="absolute inset-0 w-full h-[115%] -top-[5%] z-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=2000&q=80"
          alt="Heenzy Sneaker Editorial Hero Cover"
          fill
          priority
          className="object-cover object-center filter brightness-[0.75] contrast-[1.1]"
        />
        {/* Dark Vignette & Legibility Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/50 to-[#0D0D0D]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/90 via-[#0D0D0D]/40 to-transparent" />
      </div>

      {/* 2. Editorial Magazine Watermark in Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/[0.04] font-display font-extrabold text-[150px] sm:text-[280px] lg:text-[420px] tracking-widest uppercase pointer-events-none select-none whitespace-nowrap z-10">
        HEENZY
      </div>

      {/* 3. Foreground Overlay Content */}
      <div className="relative z-20 max-w-7xl mx-auto w-full h-full px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-8 flex flex-col justify-between">
        {/* Top Header Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-mono tracking-widest text-[#E8FF3D] uppercase">
              // EDITORIAL ISSUE 04 — URBAN SURGE
            </span>
            <span className="text-xs text-[#8A8A8A] font-mono hidden md:inline">
              PARIS // TOKYO // NY
            </span>
          </div>

          {/* Flash Drop 25% Badge */}
          <div
            ref={badgeRef}
            className="flex items-center gap-2.5 bg-[#E8FF3D] text-[#0D0D0D] px-4 py-1.5 rounded-full font-bold shadow-[0_0_30px_rgba(232,255,61,0.35)] animate-pulse"
          >
            <Flame className="w-4 h-4 fill-current" />
            <span className="font-display tracking-wider text-xs uppercase font-extrabold">
              FLASH DROP 25% OFF
            </span>
          </div>
        </div>

        {/* Center / Main Overlay Typography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end my-auto py-6">
          
          {/* Giant Title Superimposed on Image */}
          <div className="lg:col-span-8 space-y-0">
            <div>
              <h1
                ref={title1Ref}
                className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[130px] leading-[0.88] font-extrabold uppercase tracking-tight text-white select-none drop-shadow-2xl"
              >
                REIMAGINED
              </h1>
            </div>

            <div>
              <h1
                ref={title2Ref}
                className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[130px] leading-[0.88] font-extrabold uppercase tracking-tight text-[#E8FF3D] select-none flex items-center gap-4 drop-shadow-[0_10px_35px_rgba(232,255,61,0.25)]"
              >
                <span>COMFORT</span>
                <span className="text-sm sm:text-2xl font-mono text-[#8A8A8A] font-normal tracking-normal hidden sm:inline">
                  ©2026
                </span>
              </h1>
            </div>
          </div>

          {/* Descriptive Subtext & Action Button Overlay */}
          <div ref={subtextRef} className="lg:col-span-4 lg:pl-4 space-y-6">
            <p className="text-sm sm:text-base text-gray-300 font-light leading-relaxed drop-shadow">
              Not Just Shoes. A Lifestyle. Architected with high-density reactive air cells and dynamic street aesthetics for uncompromised mobility.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onAddToCart(heroProduct)}
                className="px-8 py-4 rounded-full bg-[#E8FF3D] hover:bg-[#D6EC2B] text-[#0D0D0D] font-display font-extrabold text-sm sm:text-base uppercase tracking-widest flex items-center gap-3 transition-all transform hover:scale-105 shadow-[0_0_35px_rgba(232,255,61,0.4)]"
              >
                <span>SHOP THE DROP</span>
                <ArrowDownRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => onAddToCart(heroProduct)}
                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-black flex items-center justify-center transition-all group"
                aria-label="Preview video"
              >
                <Play className="w-5 h-5 fill-current group-hover:scale-110 transition-transform ml-0.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Social Icons & Technical Specs Footer */}
        <div ref={socialsRef} className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
          
          {/* Social Media Links (Bottom Left) */}
          <div className="flex items-center gap-4 text-[#8A8A8A]">
            <span className="text-xs font-mono uppercase tracking-widest mr-1 text-white font-bold">
              CONNECT:
            </span>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md hover:bg-[#E8FF3D] hover:text-[#0D0D0D] text-white flex items-center justify-center transition-all border border-white/10"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md hover:bg-[#E8FF3D] hover:text-[#0D0D0D] text-white flex items-center justify-center transition-all border border-white/10"
              aria-label="Twitter"
            >
              <TwitterIcon className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md hover:bg-[#E8FF3D] hover:text-[#0D0D0D] text-white flex items-center justify-center transition-all border border-white/10"
              aria-label="Youtube"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Technical Specs Pill (Bottom Right) */}
          <div className="flex items-center gap-4 sm:gap-6 text-xs text-[#8A8A8A] font-mono">
            <div>
              <span className="text-white font-bold">MODEL:</span> OMNI 9 FLASH
            </div>
            <div className="hidden sm:block">
              <span className="text-white font-bold">CUSHION:</span> REACTIVE AIR
            </div>
            <div>
              <span className="text-white font-bold">PRICE:</span>{" "}
              <span className="text-[#E8FF3D] font-bold">${heroProduct.price}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
