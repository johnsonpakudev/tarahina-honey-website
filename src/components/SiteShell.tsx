"use client";

import { BagProvider } from "@/context/BagContext";
import { BagDrawer } from "@/components/BagDrawer";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProcessSection } from "@/components/ProcessSection";
import { ProductDetails } from "@/components/ProductDetails";
import { ProductReserve } from "@/components/ProductReserve";
import { ProductStory } from "@/components/ProductStory";
import { StickyBuyBar } from "@/components/StickyBuyBar";

export function SiteShell() {
  return (
    <BagProvider>
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <ProcessSection />
        <ProductReserve />
        <ProductDetails />
        <ProductStory />
      </main>
      <Footer />
      <StickyBuyBar />
      <BagDrawer />
    </BagProvider>
  );
}
