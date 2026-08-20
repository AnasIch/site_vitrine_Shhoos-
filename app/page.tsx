"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LifestyleMosaic from "@/components/LifestyleMosaic";
import ProductGrid from "@/components/ProductGrid";
import ProductDetailSection from "@/components/ProductDetailSection";
import CollectionBanner from "@/components/CollectionBanner";
import BrandStoryBanner from "@/components/BrandStoryBanner";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import CartDrawer, { CartItem } from "@/components/CartDrawer";
import { PRODUCTS, Product } from "@/data/products";

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: PRODUCTS[0],
      selectedSize: 42,
      selectedColor: "Neon Volt / Black",
      quantity: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<Product>(
    PRODUCTS[0]
  );

  const handleAddToCart = (
    product: Product,
    size?: number,
    color?: string
  ) => {
    const finalSize = size || product.sizes[2] || 42;
    const finalColor = color || product.colors[0]?.name || "Standard";

    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === finalSize &&
          item.selectedColor === finalColor
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      }

      return [
        ...prev,
        {
          product,
          selectedSize: finalSize,
          selectedColor: finalColor,
          quantity: 1,
        },
      ];
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (index: number, delta: number) => {
    setCartItems((prev) => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) {
        return updated.filter((_, i) => i !== index);
      }
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white selection:bg-[#E8FF3D] selection:text-[#0D0D0D]">
      {/* 1. Navbar */}
      <Navbar
        cartItemCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* 2. Hero Section */}
      <HeroSection
        heroProduct={PRODUCTS[0]}
        onAddToCart={(p) => handleAddToCart(p, 42, "Neon Volt / Black")}
      />

      {/* 3. Lifestyle Mosaic Section */}
      <LifestyleMosaic />

      {/* 4. Product Grid Section */}
      <ProductGrid
        onAddToCart={(p, size, color) => handleAddToCart(p, size, color)}
        onSelectProduct={(p) => {
          setSelectedProductForDetail(p);
          const el = document.getElementById("product-detail");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* 5. Product Detail Section */}
      <ProductDetailSection
        product={selectedProductForDetail}
        onAddToCart={(p, size, color) => handleAddToCart(p, size, color)}
      />

      {/* 6. Collection Banner (Poster Style) */}
      <CollectionBanner />

      {/* 7. Brand Story Banner (Split Screen) */}
      <BrandStoryBanner />

      {/* 8. Testimonials Section */}
      <Testimonials />

      {/* 9. Footer */}
      <Footer />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </main>
  );
}
