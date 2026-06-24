"use client";

import { useState, useRef, useCallback } from "react";
import { EcommerceNavbar } from "./ecommerce-navbar";
import { EcommerceHero } from "./ecommerce-hero";
import { EcommerceFilterBar } from "./ecommerce-filter-bar";
import { EcommerceProductGrid } from "./ecommerce-product-grid";
import { EcommerceCartDrawer } from "./ecommerce-cart-drawer";
import { EcommerceBanner } from "./ecommerce-banner";
import { EcommerceFooter } from "./ecommerce-footer";
import { PRODUCTS, type Category, type Collection, type SortOption } from "./ecommerce-data";
import { EcommerceLangProvider } from "./ecommerce-lang-context";

function EcommercePageInner() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeCollection, setActiveCollection] = useState<Collection>("all");
  const [activePriceRange, setActivePriceRange] = useState<string>("all");

  const productsRef = useRef<HTMLDivElement>(null);

  const scrollToProducts = useCallback(() => {
    productsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  // Count filtered products
  const filteredCount = PRODUCTS.filter((p) => {
    const matchCategory = activeCategory === "all" || p.category === activeCategory;
    const matchCollection = activeCollection === "all" || p.collection === activeCollection;

    let matchPrice = true;
    if (activePriceRange === "under50") matchPrice = p.price < 50;
    else if (activePriceRange === "50to100") matchPrice = p.price >= 50 && p.price <= 100;
    else if (activePriceRange === "100to200") matchPrice = p.price > 100 && p.price <= 200;
    else if (activePriceRange === "above200") matchPrice = p.price > 200;

    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    return matchCategory && matchSearch && matchCollection && matchPrice;
  }).length;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A]">
      <EcommerceNavbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <main className="pt-16">
        <EcommerceHero onShopNow={scrollToProducts} />

        <EcommerceBanner />

        <div ref={productsRef} className="max-w-7xl mx-auto px-4 sm:px-6 py-12" id="products-section">
          <div className="flex flex-col md:flex-row gap-12">
            {/* Sidebar Filter */}
            <aside className="w-full md:w-64 flex-shrink-0">
              <EcommerceFilterBar
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                activeCollection={activeCollection}
                onCollectionChange={setActiveCollection}
                activePriceRange={activePriceRange}
                onPriceRangeChange={setActivePriceRange}
                sortBy={sortBy}
                onSortChange={setSortBy}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                productCount={filteredCount}
              />
            </aside>

            {/* Product Grid */}
            <section className="flex-1">
              <EcommerceProductGrid
                category={activeCategory}
                collection={activeCollection}
                priceRange={activePriceRange}
                searchQuery={searchQuery}
                sortBy={sortBy}
                viewMode={viewMode}
              />
            </section>
          </div>
        </div>
      </main>

      <EcommerceFooter />

      <EcommerceCartDrawer />
    </div>
  );
}

export function EcommercePageClient() {
  return (
    <EcommerceLangProvider>
      <EcommercePageInner />
    </EcommerceLangProvider>
  );
}
