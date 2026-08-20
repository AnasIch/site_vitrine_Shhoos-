"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Quote, Sparkles } from "lucide-react";
import { TESTIMONIALS } from "@/data/products";

export default function Testimonials() {
  return (
    <section className="bg-[#F7F7F5] text-[#111111] py-24 border-b border-[#E5E5E5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#8A8A8A] uppercase bg-white px-4 py-1 rounded-full border border-[#E5E5E5]">
            <Sparkles className="w-4 h-4 text-black" />
            <span>COMMUNITY FEEDBACK & TESTIMONIALS</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#0D0D0D]">
            VOICES OF THE <span className="bg-[#E8FF3D] px-3 py-1 rounded-lg">CULTURE</span>
          </h2>
          <p className="text-sm text-[#8A8A8A] font-light">
            Real feedback from creative directors, stylists, and sneakerheads worldwide who wear Heenzy daily.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-8 border border-[#E5E5E5] flex flex-col justify-between shadow-sm hover:shadow-xl transition-all relative group"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-black/5 group-hover:text-[#E8FF3D]/40 transition-colors" />

              <div className="space-y-4 relative z-10">
                {/* Rating stars */}
                <div className="flex text-yellow-400 gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-gray-700 font-light leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-6 mt-6 border-t border-[#E5E5E5] flex items-center gap-4 relative z-10">
                <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-black/10">
                  <Image
                    src={t.avatar}
                    alt={t.author}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h4 className="font-display text-base font-bold uppercase text-[#0D0D0D]">
                    {t.author}
                  </h4>
                  <p className="text-xs text-[#8A8A8A] font-mono">{t.role}</p>
                  <span className="inline-block text-[10px] font-mono text-black font-bold bg-[#E8FF3D] px-2 py-0.5 rounded mt-1">
                    VERIFIED // {t.sneakerModel}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
