"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Minus,
  Plus,
} from "lucide-react";
import Image from "next/image";
import { useCartStore } from "./ecommerce-store";
import { toast } from "sonner";
import { useEcommerceLang } from "./ecommerce-lang-context";

export function EcommerceCartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, clearCart, totalPrice } =
    useCartStore();
  const { t } = useEcommerceLang();

  const subtotal = totalPrice();
  const shipping = subtotal >= 200 ? 0 : 15;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    toast.success(t.cartCheckout + "!", {
      style: {
        background: "#FAF9F6",
        color: "#1A1A1A",
        border: "1px solid #E2DFD2",
      }
    });
    clearCart();
    closeCart();
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-[450px] z-50 flex flex-col bg-[#FAF9F6] border-l border-[#E2DFD2] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-8 border-b border-[#E2DFD2]">
                <h2 className="font-serif text-2xl text-[#1A1A1A]">
                  {t.cartTitle}
                </h2>
                <button
                  onClick={closeCart}
                  className="p-2 text-[#1A1A1A] hover:opacity-50 transition-opacity"
                >
                  <X className="w-6 h-6" />
                </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-8">
              <AnimatePresence mode="popLayout">
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center space-y-6"
                  >
                    <div className="space-y-2">
                       <p className="font-serif text-xl text-[#1A1A1A]">
                        {t.cartEmpty}
                      </p>
                      <p className="font-body text-sm text-[#8B8476]">
                        {t.cartEmptyDesc}
                      </p>
                    </div>
                    <button
                      onClick={closeCart}
                      className="font-body text-[0.7rem] font-bold uppercase tracking-widest text-[#1A1A1A] border-b border-[#1A1A1A] pb-1"
                    >
                      {t.cartContinue}
                    </button>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-6 group relative"
                    >
                      <div className="relative w-24 h-24 flex-shrink-0 bg-[#F4F1ED] overflow-hidden">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-body text-[0.65rem] text-[#8B8476] uppercase tracking-widest mb-1">
                              {item.product.brand}
                            </p>
                            <p className="font-serif text-base text-[#1A1A1A]">
                              {item.product.name}
                            </p>
                          </div>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="text-[#8B8476] hover:text-[#1A1A1A] transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-[#E2DFD2]">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center text-[#1A1A1A] hover:bg-[#F4F1ED]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center font-body text-xs text-[#1A1A1A]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center text-[#1A1A1A] hover:bg-[#F4F1ED]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <p className="font-serif text-base text-[#1A1A1A]">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-8 py-10 border-t border-[#E2DFD2] bg-[#F4F1ED]/50 space-y-6">
                <div className="space-y-3 text-sm font-body">
                  <div className="flex justify-between text-[#5A5A5A]">
                    <span className="uppercase tracking-widest text-[0.7rem] font-bold">{t.cartSubtotal}</span>
                    <span className="font-serif text-lg">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#5A5A5A]">
                    <span className="uppercase tracking-widest text-[0.7rem] font-bold">{t.cartShipping}</span>
                    <span className="font-serif text-lg">{shipping === 0 ? "✓" : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-6 border-t border-[#E2DFD2]">
                    <span className="uppercase tracking-widest text-[0.8rem] font-bold text-[#1A1A1A]">Total</span>
                    <span className="font-serif text-3xl text-[#1A1A1A]">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-[#1A1A1A] text-white font-body text-[0.75rem] font-bold uppercase tracking-widest py-5 hover:bg-[#333] transition-colors"
                >
                  {t.cartCheckout}
                </button>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
