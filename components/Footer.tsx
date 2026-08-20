"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { InstagramIcon, TwitterIcon, YoutubeIcon } from "@/components/SocialIcons";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-[#0D0D0D] text-white pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      
      {/* Top Newsletter CTA Box */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-gradient-to-r from-white/5 via-white/[0.08] to-white/5 rounded-3xl p-8 sm:p-12 border border-white/15 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="text-xs font-mono text-[#E8FF3D] font-bold uppercase tracking-widest">
              NEVER MISS A LIMITED DROP
            </span>
            <h3 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight">
              JOIN THE <span className="text-[#E8FF3D]">HEENZY CLUB</span>
            </h3>
            <p className="text-sm text-[#8A8A8A] font-light">
              Get exclusive early access to secret drops, VIP discounts, and seasonal editorial lookbooks.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="w-full md:w-auto flex-1 max-w-md">
            <div className="relative flex items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="w-full bg-black/60 border-2 border-white/20 focus:border-[#E8FF3D] rounded-full py-4 pl-6 pr-36 text-sm text-white placeholder:text-[#8A8A8A] outline-none transition-colors"
              />
              <button
                type="submit"
                className="absolute right-1.5 px-6 py-3 rounded-full bg-[#E8FF3D] hover:bg-[#D6EC2B] text-[#0D0D0D] font-display font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all transform active:scale-95"
              >
                {subscribed ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>SUBSCRIBED</span>
                  </>
                ) : (
                  <>
                    <span>JOIN NOW</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

        </div>
      </div>

      {/* Footer Navigation Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 gap-8 mb-20 relative z-10">
        
        {/* Brand Col */}
        <div className="col-span-2 space-y-4">
          <Link href="#hero" className="inline-flex items-center gap-1 group">
            <span className="font-display text-3xl font-extrabold tracking-tight uppercase text-white group-hover:text-[#E8FF3D] transition-colors">
              HEENZY
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#E8FF3D]" />
          </Link>
          <p className="text-xs text-[#8A8A8A] font-light max-w-sm leading-relaxed">
            Reimagined comfort and high-contrast urban footwear engineered for movement across Paris, Tokyo, and New York.
          </p>

          <div className="flex items-center gap-3 pt-2 text-[#8A8A8A]">
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#E8FF3D] hover:text-[#0D0D0D] flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#E8FF3D] hover:text-[#0D0D0D] flex items-center justify-center transition-colors"
              aria-label="Twitter"
            >
              <TwitterIcon className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#E8FF3D] hover:text-[#0D0D0D] flex items-center justify-center transition-colors"
              aria-label="Youtube"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Shop Col */}
        <div className="space-y-3">
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-[#E8FF3D]">
            SHOP CATALOGUE
          </h4>
          <ul className="space-y-2 text-xs font-mono text-[#8A8A8A]">
            <li>
              <a href="#products" className="hover:text-white transition-colors">
                Omni 9 Series
              </a>
            </li>
            <li>
              <a href="#products" className="hover:text-white transition-colors">
                Phantom V Matrix
              </a>
            </li>
            <li>
              <a href="#products" className="hover:text-white transition-colors">
                Retro Volt 90
              </a>
            </li>
            <li>
              <a href="#products" className="hover:text-white transition-colors">
                Jordan Pulse High
              </a>
            </li>
            <li>
              <a href="#products" className="hover:text-white transition-colors">
                Air Stealth Shadow
              </a>
            </li>
          </ul>
        </div>

        {/* Editorial Col */}
        <div className="space-y-3">
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-[#E8FF3D]">
            EDITORIAL
          </h4>
          <ul className="space-y-2 text-xs font-mono text-[#8A8A8A]">
            <li>
              <a href="#lifestyle" className="hover:text-white transition-colors">
                Lookbook 2026
              </a>
            </li>
            <li>
              <a href="#lifestyle" className="hover:text-white transition-colors">
                Urban Stories
              </a>
            </li>
            <li>
              <a href="#brand-story" className="hover:text-white transition-colors">
                Design Lab
              </a>
            </li>
            <li>
              <a href="#brand-story" className="hover:text-white transition-colors">
                Sustainability
              </a>
            </li>
          </ul>
        </div>

        {/* Support Col */}
        <div className="space-y-3">
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-[#E8FF3D]">
            CLIENT SUPPORT
          </h4>
          <ul className="space-y-2 text-xs font-mono text-[#8A8A8A]">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Shipping & Returns
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Size Conversion Guide
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Order Tracking
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Privacy & Terms
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Giant Watermark Logo at the Bottom */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden select-none pointer-events-none mb-8">
        <h1 className="font-display text-[120px] sm:text-[220px] lg:text-[320px] font-extrabold uppercase leading-none tracking-tight text-white/[0.04] text-center whitespace-nowrap">
          HEENZY
        </h1>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#8A8A8A] gap-4">
        <div>
          © 2026 HEENZY. ALL RIGHTS RESERVED. DESIGNED FOR REIMAGINED COMFORT.
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-white transition-colors">
            TERMS OF SERVICE
          </a>
          <a href="#" className="hover:text-white transition-colors">
            PRIVACY POLICY
          </a>
        </div>
      </div>

    </footer>
  );
}
