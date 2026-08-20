"use client";

import { useState, useEffect } from "react";
import { ShoppingBag, Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  cartItemCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ cartItemCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Homepage", href: "#hero" },
    { name: "Sneakers", href: "#products" },
    { name: "Editorial", href: "#lifestyle" },
    { name: "Story", href: "#brand-story" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#0D0D0D]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-xl"
            : "bg-gradient-to-b from-[#0D0D0D]/90 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="#hero" className="flex items-center gap-1 group">
              <span className="font-display tracking-tight text-2xl sm:text-3xl font-extrabold uppercase text-white group-hover:text-[#E8FF3D] transition-colors">
                HEENZY
              </span>
              <span className="w-2 h-2 rounded-full bg-[#E8FF3D] animate-pulse" />
            </Link>

            {/* Desktop Navigation Menu */}
            <nav className="hidden md:flex items-center gap-8 bg-white/5 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs uppercase tracking-widest font-medium text-gray-300 hover:text-[#E8FF3D] transition-colors relative py-1 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E8FF3D] group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {/* Cart CTA Button */}
              <button
                onClick={onOpenCart}
                className="group relative flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0D0D0D] border-2 border-white/20 hover:border-[#E8FF3D] text-white transition-all transform active:scale-95 hover:shadow-[0_0_20px_rgba(232,255,61,0.2)]"
              >
                <div className="relative">
                  <ShoppingBag className="w-4 h-4 text-[#E8FF3D] group-hover:rotate-12 transition-transform" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-[#E8FF3D] text-[#0D0D0D] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-mono">
                      {cartItemCount}
                    </span>
                  )}
                </div>
                <span className="font-display font-bold text-xs uppercase tracking-wider">
                  {cartItemCount > 0 ? `${cartItemCount} Items` : "Bag Empty"}
                </span>
              </button>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-full bg-white/5 border border-white/10 text-white hover:text-[#E8FF3D]"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[60px] bg-[#0D0D0D] z-30 md:hidden flex flex-col justify-between p-6 border-t border-white/10"
          >
            <div className="space-y-6 pt-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-2xl font-display uppercase tracking-widest text-white hover:text-[#E8FF3D] border-b border-white/10 pb-4"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-6 h-6 text-[#E8FF3D]" />
                </motion.a>
              ))}
            </div>

            <div className="space-y-4 pb-8">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                <p className="text-xs uppercase tracking-widest text-[#8A8A8A] mb-1">
                  Flash Drop Offer
                </p>
                <p className="text-sm font-bold text-[#E8FF3D]">
                  Use code HEENZY25 for 25% OFF
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
