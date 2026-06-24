"use client";

import { motion, AnimatePresence } from "framer-motion";
import { PackageSearch } from "lucide-react";
import { useMemo } from "react";
import { PRODUCTS, type Category, type Collection, type SortOption } from "./ecommerce-data";
import { EcommerceProductCard } from "./ecommerce-product-card";
import { useEcommerceLang } from "./ecommerce-lang-context";

interface EcommerceProductGridProps {
  category: Category;
  collection: Collection;
  priceRange: string;
  searchQuery: string;
  sortBy: SortOption;
  viewMode: "grid" | "list";
}

export function EcommerceProductGrid({
  category,
  collection,
  priceRange,
  searchQuery,
  sortBy,
  viewMode,
}: EcommerceProductGridProps) {
  const { t } = useEcommerceLang();

  const products = useMemo(() => {
    let result = [...PRODUCTS];

    // Category filter
    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    // Collection filter — uses the collection field on each product
    if (collection !== "all") {
      result = result.filter((p) => p.collection === collection);
    }

    // Price range filter
    if (priceRange === "under50") result = result.filter(p => p.price < 50);
    else if (priceRange === "50to100") result = result.filter(p => p.price >= 50 && p.price <= 100);
    else if (priceRange === "100to200") result = result.filter(p => p.price > 100 && p.price <= 200);
    else if (priceRange === "above200") result = result.filter(p => p.price > 200);

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => (b.badge === "new" ? 1 : a.badge === "new" ? -1 : 0));
        break;
      default:
        result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return result;
  }, [category, collection, priceRange, searchQuery, sortBy]);

  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-40 space-y-6 text-center"
      >
        <div className="w-20 h-20 rounded-full bg-[#F4F1ED] flex items-center justify-center border border-[#E2DFD2]">
          <PackageSearch className="w-8 h-8 text-[#8B8476]" />
        </div>
        <div className="space-y-2">
          <p className="font-serif text-xl text-[#1A1A1A]">
            {t.noPieces}
          </p>
          <p className="font-body text-sm text-[#5A5A5A]">
            {t.noFilter}
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <div className={
      viewMode === "grid"
        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
        : "flex flex-col gap-0"
    }>
      <AnimatePresence mode="popLayout">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            <EcommerceProductCard product={product} viewMode={viewMode} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
