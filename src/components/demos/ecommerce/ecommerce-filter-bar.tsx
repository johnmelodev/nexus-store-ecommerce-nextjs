"use client";

import { ChevronDown, LayoutGrid, List } from "lucide-react";
import { CATEGORIES, COLLECTIONS, PRICE_RANGES, SORT_OPTIONS, type Category, type Collection, type SortOption } from "./ecommerce-data";
import { useState } from "react";
import { useEcommerceLang } from "./ecommerce-lang-context";

interface EcommerceFilterBarProps {
  activeCategory: Category;
  onCategoryChange: (c: Category) => void;
  activeCollection: Collection;
  onCollectionChange: (c: Collection) => void;
  activePriceRange: string;
  onPriceRangeChange: (p: string) => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  viewMode: "grid" | "list";
  onViewModeChange: (m: "grid" | "list") => void;
  productCount: number;
}

export function EcommerceFilterBar({
  activeCategory,
  onCategoryChange,
  activeCollection,
  onCollectionChange,
  activePriceRange,
  onPriceRangeChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  productCount,
}: EcommerceFilterBarProps) {
  const { t } = useEcommerceLang();
  const [openSections, setOpenSections] = useState<string[]>(["CATEGORY", "COLLECTION", "PRICE"]);

  const toggleSection = (section: string) => {
    setOpenSections(prev => 
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    );
  };

  const FilterSection = ({ sectionKey, title, children }: { sectionKey: string; title: string, children: React.ReactNode }) => (
    <div className="border-b border-[#E2DFD2] py-6 px-1">
      <button 
        onClick={() => toggleSection(sectionKey)}
        className="flex items-center justify-between w-full font-body text-[0.7rem] font-bold uppercase tracking-widest text-[#1A1A1A] mb-4"
      >
        {title}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openSections.includes(sectionKey) ? "" : "-rotate-90"}`} />
      </button>
      {openSections.includes(sectionKey) && (
        <div className="space-y-3">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <div className="sticky top-28 space-y-2">
      <div className="font-body text-[0.7rem] font-bold uppercase tracking-widest text-[#8B8476] mb-8 pb-4 border-b border-[#E2DFD2]">
        {t.filter}
      </div>

      <FilterSection sectionKey="COLLECTION" title={t.collection}>
        {COLLECTIONS.map(col => (
          <button 
            key={col.value} 
            onClick={() => onCollectionChange(col.value)}
            className={`block font-body text-[0.85rem] transition-colors ${
              activeCollection === col.value ? "text-[#1A1A1A] font-semibold underline underline-offset-4" : "text-[#5A5A5A] hover:text-[#1A1A1A]"
            }`}
          >
            {t[col.labelKey]}
          </button>
        ))}
      </FilterSection>

      <FilterSection sectionKey="PRICE" title={t.price}>
        {PRICE_RANGES.map(pr => (
          <button 
            key={pr.value} 
            onClick={() => onPriceRangeChange(pr.value)}
            className={`block font-body text-[0.85rem] transition-colors ${
              activePriceRange === pr.value ? "text-[#1A1A1A] font-semibold underline underline-offset-4" : "text-[#5A5A5A] hover:text-[#1A1A1A]"
            }`}
          >
            {t[pr.labelKey]}
          </button>
        ))}
      </FilterSection>

      <FilterSection sectionKey="CATEGORY" title={t.category}>
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.value;
          return (
            <button
              key={cat.value}
              onClick={() => onCategoryChange(cat.value)}
              className={`block w-full text-left font-body text-[0.85rem] transition-colors ${
                isActive
                  ? "text-[#1A1A1A] font-semibold underline underline-offset-4"
                  : "text-[#5A5A5A] hover:text-[#1A1A1A]"
              }`}
            >
              {t[cat.labelKey]}
            </button>
          );
        })}
      </FilterSection>

      {/* View Options */}
      <div className="pt-8 space-y-4">
        <label className="block font-body text-[0.7rem] font-bold uppercase tracking-widest text-[#1A1A1A]">
          {t.sortBy}
        </label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="w-full font-body text-sm bg-transparent border border-[#E2DFD2] text-[#5A5A5A] p-2 outline-none focus:border-[#1A1A1A] transition-colors"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {t[opt.labelKey]}
            </option>
          ))}
        </select>
        
        <div className="flex items-center justify-between pt-4">
           <p className="font-body text-[0.7rem] text-[#8B8476] uppercase tracking-widest">
            {productCount} {t.items}
          </p>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => onViewModeChange("grid")}
              className={`p-1 ${viewMode === "grid" ? "text-[#1A1A1A]" : "text-[#8B8476]"}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button 
              onClick={() => onViewModeChange("list")}
              className={`p-1 ${viewMode === "list" ? "text-[#1A1A1A]" : "text-[#8B8476]"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
