"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import Image from "next/image";
import { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  selectedSize: number;
  selectedColor: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const freeShippingThreshold = 250;
  const progressPercent = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0D0D0D] border-l border-white/10 text-white z-50 flex flex-col justify-between shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E8FF3D] text-[#0D0D0D] flex items-center justify-center font-bold">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display tracking-wider text-xl uppercase font-bold text-white">
                    Your Cart ({items.reduce((a, b) => a + b.quantity, 0)})
                  </h3>
                  <p className="text-xs text-[#8A8A8A]">
                    Reserved for 15:00 min
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="px-6 py-3 bg-white/[0.02] border-b border-white/5">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-[#8A8A8A]">
                  {subtotal >= freeShippingThreshold ? (
                    <span className="text-[#E8FF3D] font-medium">
                      🎉 You unlocked Free Express Shipping!
                    </span>
                  ) : (
                    <>
                      Add{" "}
                      <strong className="text-white">
                        ${freeShippingThreshold - subtotal}
                      </strong>{" "}
                      more for Free Shipping
                    </>
                  )}
                </span>
                <span className="text-[#E8FF3D] font-mono font-bold">
                  {progressPercent}%
                </span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#E8FF3D] h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Item List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-[#8A8A8A] space-y-4">
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-white/30" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white uppercase font-display tracking-wide">
                      Your bag is empty
                    </p>
                    <p className="text-sm text-[#8A8A8A] mt-1 max-w-xs">
                      Discover our new drop and elevate your style.
                    </p>
                  </div>
                </div>
              ) : (
                items.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}-${idx}`}
                    className="flex gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/15 transition-all group"
                  >
                    {/* Image */}
                    <div className="relative w-20 h-20 bg-white/5 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-display font-bold text-sm tracking-wide text-white uppercase">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(idx)}
                            className="text-[#8A8A8A] hover:text-red-400 transition-colors p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#8A8A8A] mt-0.5">
                          Size: {item.selectedSize} EU | Color: {item.selectedColor}
                        </p>
                      </div>

                      <div className="flex justify-between items-center mt-2">
                        {/* Qty controller */}
                        <div className="flex items-center gap-2 bg-white/5 rounded-md px-2 py-0.5 border border-white/10">
                          <button
                            onClick={() => onUpdateQuantity(idx, -1)}
                            className="text-[#8A8A8A] hover:text-white transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-mono font-bold w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(idx, 1)}
                            className="text-[#8A8A8A] hover:text-white transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Price */}
                        <span className="font-mono font-bold text-sm text-[#E8FF3D]">
                          ${item.product.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#0D0D0D] space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#8A8A8A]">
                    <span>Subtotal</span>
                    <span className="font-mono text-white">${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#8A8A8A]">
                    <span>Shipping</span>
                    <span className="font-mono text-white">
                      {subtotal >= freeShippingThreshold ? "FREE" : "$15"}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold pt-2 border-t border-white/10 text-white">
                    <span>Total</span>
                    <span className="font-mono text-[#E8FF3D] text-lg">
                      ${subtotal + (subtotal >= freeShippingThreshold ? 0 : 15)}
                    </span>
                  </div>
                </div>

                <button className="w-full py-4 rounded-full bg-[#E8FF3D] hover:bg-[#D6EC2B] text-[#0D0D0D] font-display font-bold text-lg uppercase tracking-wider flex items-center justify-center gap-2 group transition-all transform active:scale-98">
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
