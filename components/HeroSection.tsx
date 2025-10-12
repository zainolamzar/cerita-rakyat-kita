"use client";

import { Button } from "@/components/ui/button";
import { BookOpenIcon } from "@/components/ui/BookOpenIcon";

export default function HeroSection() {
  const handleScrollToStories = () => {
    const section = document.getElementById("stories");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative z-10 flex flex-col items-center justify-center text-center min-h-screen max-w-2xl w-full mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-500">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif mb-4 leading-tight drop-shadow-lg transition-transform duration-700 hover:scale-[1.02]">
        Cerita Rakyat Kita
      </h1>

      <p className="mx-auto mb-8 text-base sm:text-lg text-[#EED9C4] px-2 sm:px-4 transition-opacity duration-700">
        Kenali dan pelajari cerita rakyat Malaysia yang kaya dan beragam. Sesuai untuk semua peringkat umur.
      </p>

      <Button
        onClick={handleScrollToStories}
        className="flex items-center text-sm sm:text-base px-5 sm:px-6 py-2.5 sm:py-3 bg-[#D4A373] text-[#5A3E36] hover:bg-[#D97B29] hover:text-[#FFF7E6] transition-all duration-300 shadow-md hover:shadow-lg"
      >
        <BookOpenIcon className="mr-2 h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-300 group-hover:rotate-6" />
        Baca Sekarang
      </Button>
    </section>
  );
}
