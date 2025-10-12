"use client";

import HeroSection from "@/components/HeroSection";
import StoriesSection from "@/components/StoriesSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative flex flex-col min-h-screen overflow-hidden bg-[#5A3E36] text-[#FFF7E6] scroll-smooth">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('/batik-pattern.webp')] bg-cover bg-center opacity-10 transition-opacity duration-700" />

      {/* Page Sections */}
      <HeroSection />
      <StoriesSection />
      <Footer />
    </main>
  );
}
