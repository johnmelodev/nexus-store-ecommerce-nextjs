"use client";

import { Instagram, Twitter } from "lucide-react";
import Link from "next/link";
import { useEcommerceLang } from "./ecommerce-lang-context";

export function EcommerceFooter() {
  const { t } = useEcommerceLang();

  const LINKS = {
    [t.footerShop]: [t.footerAllProducts, t.footerCeramics, t.footerTextiles, t.footerFurniture],
    [t.footerAssistance]: [t.footerHelp, t.footerShipping, t.footerContact, t.footerStoreLocator],
    [t.footerStory]: [t.footerMission, t.footerMakers, t.footerSustainability, t.footerJournal],
  };

  return (
    <footer className="border-t border-[#E2DFD2] bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center gap-2">
              <span className="font-serif text-xl font-medium text-[#1A1A1A] tracking-wider uppercase">
                NEXUS <span className="text-[#8B8476]">COLLECTION</span>
              </span>
            </div>
            <p className="font-body text-sm text-[#5A5A5A] leading-relaxed max-w-xs italic">
              {t.footerQuote}
            </p>
            <div className="flex items-center gap-6">
              {[
                { icon: <Instagram className="w-5 h-5" />, href: "#" },
                { icon: <Twitter className="w-5 h-5" />, href: "#" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="text-[#8B8476] hover:text-[#1A1A1A] transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([category, items]) => (
            <div key={category} className="space-y-6">
              <h4 className="font-body text-[0.7rem] font-bold uppercase tracking-widest text-[#1A1A1A]">
                {category}
              </h4>
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={item}>
                    <button className="font-body text-sm text-[#5A5A5A] hover:text-[#1A1A1A] transition-colors duration-200 text-left">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-20 pt-10 border-t border-[#E2DFD2] flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="font-body text-[0.75rem] text-[#8B8476] uppercase tracking-widest">
            {t.footerCopy}
          </p>
          <div className="flex gap-8">
             <Link
              href="/privacy"
              className="font-body text-[0.75rem] text-[#8B8476] hover:text-[#1A1A1A] uppercase tracking-widest"
            >
              {t.footerPrivacy}
            </Link>
            <Link
              href="/terms"
              className="font-body text-[0.75rem] text-[#8B8476] hover:text-[#1A1A1A] uppercase tracking-widest"
            >
              {t.footerTerms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
