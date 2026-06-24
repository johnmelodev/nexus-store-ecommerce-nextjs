"use client";

import { ShoppingCart, Search, Menu, X, Globe, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useCartStore } from "./ecommerce-store";
import { type Category, type Lang } from "./ecommerce-data";
import { useEcommerceLang } from "./ecommerce-lang-context";

interface EcommerceNavbarProps {
  onSearchChange: (q: string) => void;
  searchQuery: string;
  activeCategory: Category;
  onCategoryChange: (c: Category) => void;
}

export function EcommerceNavbar({ 
  onSearchChange, 
  searchQuery,
  activeCategory,
  onCategoryChange
}: EcommerceNavbarProps) {
  const { totalItems, toggleCart } = useCartStore();
  const { lang, setLang, t } = useEcommerceLang();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const itemCount = totalItems();

  const langLabels: Record<Lang, string> = { pt: "PT", en: "EN", es: "ES" };
  const langFlags: Record<Lang, string> = { pt: "🇧🇷", en: "🇺🇸", es: "🇪🇸" };

  const navLinks: { label: string; value: Category }[] = [
    { label: t.shopAll, value: "all" },
    { label: t.navPottery, value: "ceramics" },
    { label: t.navHome, value: "home" },
    { label: t.navTextiles, value: "textiles" },
    { label: t.navGourmet, value: "gourmet" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#E2DFD2] bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo */}
          <button 
            onClick={() => onCategoryChange("all")}
            className="flex items-center gap-2 flex-shrink-0"
          >
            <span className="font-serif text-xl font-medium text-[#1A1A1A] tracking-wider uppercase">
              NEXUS <span className="text-[#8B8476]">COLLECTION</span>
            </span>
          </button>

          {/* Nav Links — desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => onCategoryChange(link.value)}
                className={`font-body text-[0.8rem] font-medium uppercase tracking-widest transition-colors duration-200 ${
                  activeCategory === link.value ? "text-[#1A1A1A] underline underline-offset-8" : "text-[#5A5A5A] hover:text-[#1A1A1A]"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            {/* Search actions */}
            <div className="hidden md:flex items-center gap-2 group cursor-pointer relative">
               <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-32 focus:w-48 bg-transparent border-b border-transparent focus:border-[#E2DFD2] font-body text-[0.8rem] text-[#1A1A1A] uppercase tracking-widest transition-all outline-none pb-1"
              />
              <Search className="w-4 h-4 text-[#5A5A5A]" />
            </div>

            {/* Cart button */}
            <motion.button
              onClick={toggleCart}
              whileTap={{ scale: 0.95 }}
              className="relative flex items-center gap-2 text-[#1A1A1A] hover:opacity-70 transition-opacity cursor-pointer p-1"
            >
              <ShoppingCart className="w-5 h-5" />
              <AnimatePresence>
                {itemCount > 0 && (
                  <motion.span
                    key="badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8B8476] text-white text-[10px] font-bold flex items-center justify-center"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1 text-[#1A1A1A] hover:opacity-70"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden border-t border-[#E2DFD2] bg-[#FAF9F6] shadow-xl"
          >
            <nav className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.value}
                  onClick={() => {
                    onCategoryChange(link.value);
                    setMobileMenuOpen(false);
                  }}
                  className={`font-body text-[0.9rem] font-medium uppercase tracking-widest text-left ${
                    activeCategory === link.value ? "text-[#1A1A1A]" : "text-[#5A5A5A]"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
