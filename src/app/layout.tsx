import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexus Store — Demo E-Commerce | João Melo",
  description:
    "Demo de plataforma e-commerce moderna com React, TypeScript e Zustand. Optimistic UI, filtros avançados e carrinho de compras fluido.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#FAF9F6",
              border: "1px solid #E2DFD2",
              color: "#1A1A1A",
            },
          }}
        />
      </body>
    </html>
  );
}
