"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEcommerceLang } from "./ecommerce-lang-context";

interface EcommerceHeroProps {
  onShopNow: () => void;
}

export function EcommerceHero({ onShopNow }: EcommerceHeroProps) {
  const { t } = useEcommerceLang();

  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] border-b border-[#E2DFD2]">
      <div className="relative max-w-[1600px] mx-auto min-h-[500px] flex items-center">
        {/* Background Image/Panel */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1767032485205-3eb089e5dc33?auto=format&fit=crop&w=1600&q=80"
            alt="Artisan Showcase"
            fill
            className="object-cover opacity-60 grayscale-[0.2]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6] via-[#FAF9F6]/80 to-transparent" />
        </div>

        <div className="relative z-10 w-full px-4 sm:px-6 py-20 lg:py-32">
          <div className="max-w-2xl space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="font-body text-[0.7rem] uppercase tracking-[0.3em] text-[#8B8476] font-semibold mb-4 block">
                {t.heroTag}
              </span>

              <h1 className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.1] text-[#1A1A1A] font-medium italic">
                {t.heroTitle1}<br />{t.heroTitle2}
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-body text-lg text-[#5A5A5A] leading-relaxed max-w-lg"
            >
              {t.heroDesc}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button 
                onClick={onShopNow}
                className="bg-[#1A1A1A] text-white font-body text-[0.75rem] font-bold uppercase tracking-widest px-10 py-4 hover:bg-[#333] transition-colors"
              >
                {t.shopNow}
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
