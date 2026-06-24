"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "./ecommerce-data";
import { useCartStore } from "./ecommerce-store";
import { useEcommerceLang } from "./ecommerce-lang-context";

interface ProductCardProps {
  product: Product;
  viewMode?: "grid" | "list";
}

export function EcommerceProductCard({ product, viewMode = "grid" }: ProductCardProps) {
  const { addItem, items } = useCartStore();
  const { t } = useEcommerceLang();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addItem(product);
    setJustAdded(true);
    toast.success(`${product.name} ${t.addedMsg}`, {
      style: {
        background: "#FAF9F6",
        color: "#1A1A1A",
        border: "1px solid #E2DFD2",
      }
    });
    setTimeout(() => setJustAdded(false), 2000);
  };

  if (viewMode === "list") {
    return (
      <motion.article
        layout
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="group flex gap-8 border-b border-[#E2DFD2] py-8"
      >
        <div className="relative w-48 h-48 flex-shrink-0 bg-[#F4F1ED] overflow-hidden grayscale-[0.3] hover:grayscale-0 transition-all duration-700">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
        <div className="flex-1 space-y-4 flex flex-col justify-center">
          <div>
            <p className="font-body text-[0.65rem] text-[#8B8476] uppercase tracking-[0.2em] mb-1">{product.brand}</p>
            <h3 className="font-serif text-2xl text-[#1A1A1A]">{product.name}</h3>
          </div>
          <p className="font-body text-sm text-[#5A5A5A] max-w-md line-clamp-2">{product.description}</p>
          <div className="flex items-center gap-6">
            <span className="font-serif text-xl text-[#1A1A1A]">${product.price.toFixed(2)}</span>
            <button
               onClick={handleAddToCart}
               disabled={!product.inStock}
               className="font-body text-[0.7rem] font-bold uppercase tracking-widest px-8 py-3 bg-[#8B8476] text-white hover:bg-[#1A1A1A] transition-colors disabled:opacity-50"
            >
              {justAdded ? t.addedToCart : !product.inStock ? t.outOfStock : t.addToCart}
            </button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden bg-[#F4F1ED] grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        {product.badge && (
          <span className="absolute top-4 left-4 font-body text-[0.6rem] font-bold uppercase tracking-widest text-white bg-[#1A1A1A] px-2 py-1">
            {product.badge}
          </span>
        )}
      </div>

      <div className="pt-6 space-y-2 flex flex-col flex-1">
        <div>
           <p className="font-body text-[0.6rem] text-[#8B8476] uppercase tracking-[0.2em] mb-1">{product.brand}</p>
           <h3 className="font-serif text-[1rem] text-[#1A1A1A] font-medium leading-snug group-hover:text-[#8B8476] transition-colors duration-300">
            {product.name}
          </h3>
        </div>
        <p className="font-serif text-[1.1rem] text-[#1A1A1A] font-medium">
          ${product.price.toFixed(2)}
        </p>

        <div className="pt-2 mt-auto">
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full font-body text-[0.7rem] font-bold uppercase tracking-widest py-3.5 transition-all duration-300 ${
              !product.inStock
                ? "bg-[#F4F1ED] text-[#AFAFAF] cursor-not-allowed"
                : justAdded
                ? "bg-[#1A1A1A] text-white"
                : "bg-[#8B8476]/20 text-[#1A1A1A] hover:bg-[#8B8476] hover:text-white"
            }`}
          >
            {justAdded ? t.addedToCart : !product.inStock ? t.outOfStock : t.addToCart}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
