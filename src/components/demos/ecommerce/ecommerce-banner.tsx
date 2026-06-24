"use client";

import { motion } from "framer-motion";
import { Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react";
import { useEcommerceLang } from "./ecommerce-lang-context";

export function EcommerceBanner() {
  const { t } = useEcommerceLang();

  const PERKS = [
    {
      icon: <Truck className="w-4 h-4" />,
      title: t.perkShipping,
      desc: t.perkShippingDesc,
    },
    {
      icon: <RotateCcw className="w-4 h-4" />,
      title: t.perkEco,
      desc: t.perkEcoDesc,
    },
    {
      icon: <ShieldCheck className="w-4 h-4" />,
      title: t.perkSecure,
      desc: t.perkSecureDesc,
    },
    {
      icon: <Headphones className="w-4 h-4" />,
      title: t.perkSupport,
      desc: t.perkSupportDesc,
    },
  ];

  return (
    <section className="border-b border-[#E2DFD2] bg-[#F4F1ED]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {PERKS.map((perk, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3"
            >
              <div className="flex-shrink-0 text-[#8B8476] mt-0.5">{perk.icon}</div>
              <div className="space-y-0.5">
                <p className="font-body text-[0.65rem] font-bold uppercase tracking-widest text-[#1A1A1A]">
                  {perk.title}
                </p>
                <p className="font-body text-[0.65rem] text-[#8B8476] uppercase tracking-widest">{perk.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
