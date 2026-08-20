"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, Star, Check } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size: number, color: string) => void;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onQuickView,
}: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const [selectedColor] = useState(product.colors[0]?.name || "Standard");
  const [selectedSize] = useState(product.sizes[2] || product.sizes[0] || 42);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      onClick={() => onQuickView && onQuickView(product)}
      className="group relative bg-white rounded-2xl border border-[#E5E5E5] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      {/* Top Card Badge Header */}
      <div className="p-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          {product.isNew && (
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-mono font-bold tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              NEW DROP
            </span>
          )}
          {product.isPromo && (
            <span className="px-2.5 py-1 rounded-full bg-[#E8FF3D] text-[#0D0D0D] text-[10px] font-mono font-bold tracking-wider uppercase border border-black/10">
              {product.tag || "PROMO"}
            </span>
          )}
        </div>

        {/* Rating pill */}
        <div className="flex items-center gap-1 bg-[#F7F7F5] px-2 py-0.5 rounded-md text-xs font-mono text-black/70">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="font-bold">{product.rating}</span>
        </div>
      </div>

      {/* Main Image Container & Vertical "Add to Cart" strip */}
      <div className="relative h-64 sm:h-72 w-full bg-[#F9F9F8] p-4 flex items-center justify-center overflow-hidden">
        {/* Sneaker Image */}
        <motion.div
          whileHover={{ scale: 1.08, rotate: -3 }}
          transition={{ duration: 0.4 }}
          className="relative w-full h-full"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain drop-shadow-md"
          />
        </motion.div>

        {/* Side Vertical "ADD TO CART" Strip Button */}
        <button
          onClick={handleAdd}
          className={`absolute top-0 right-0 bottom-0 w-12 flex flex-col items-center justify-center border-l transition-all duration-300 z-20 ${
            added
              ? "bg-black text-[#E8FF3D] border-black"
              : product.isPromo
              ? "bg-[#E8FF3D] hover:bg-[#D6EC2B] text-[#0D0D0D] border-black/10"
              : "bg-white hover:bg-[#0D0D0D] hover:text-[#E8FF3D] text-[#0D0D0D] border-[#E5E5E5]"
          }`}
          title="Add to Cart"
        >
          {added ? (
            <Check className="w-5 h-5 animate-bounce" />
          ) : (
            <div className="writing-vertical-rl rotate-180 flex items-center gap-2 font-display font-extrabold text-xs uppercase tracking-widest py-2">
              <ShoppingBag className="w-4 h-4 rotate-90" />
              <span>{added ? "ADDED" : "ADD TO CART"}</span>
            </div>
          )}
        </button>
      </div>

      {/* Card Bottom Meta */}
      <div className="p-5 border-t border-[#E5E5E5] bg-white flex items-end justify-between pr-14">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#8A8A8A] uppercase">
            {product.category} // {product.modelCode}
          </span>
          <h3 className="font-display text-lg uppercase font-bold text-[#111111] leading-tight mt-0.5 group-hover:text-black transition-colors">
            {product.name}
          </h3>
          {/* Available Colors preview dots */}
          <div className="flex items-center gap-1.5 mt-2">
            {product.colors.map((c, i) => (
              <span
                key={i}
                className="w-3 h-3 rounded-full border border-black/20"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        </div>

        {/* Price Tag */}
        <div className="text-right">
          {product.originalPrice && (
            <span className="text-xs font-mono text-[#8A8A8A] line-through block">
              ${product.originalPrice}
            </span>
          )}
          <span className="font-mono font-extrabold text-xl text-[#0D0D0D]">
            ${product.price}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
