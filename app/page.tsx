"use client";

import { Button } from "@/components/ui/button";
import { BookOpenIcon } from "@/components/ui/BookOpenIcon";
import stories from "@/data/stories.json";

export default function Home() {
  // Scroll smoothly to stories section
  const handleScrollToStories = () => {
    const section = document.getElementById("stories");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative flex flex-col min-h-screen overflow-hidden bg-[#5A3E36] text-[#FFF7E6] scroll-smooth">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('/batik-pattern.webp')] bg-cover bg-center opacity-10 transition-opacity duration-700" />

      {/* Hero Section */}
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

      {/* Stories Section */}
      <section
        id="stories"
        className="relative z-10 w-full bg-[#FFF7E6] text-[#5A3E36] py-12 sm:py-16 px-3 sm:px-6 lg:px-8 transition-colors duration-700"
      >
        <div className="max-w-6xl mx-auto text-center mb-10 px-2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-3 sm:mb-4 transition-transform duration-500 hover:scale-105">
            Koleksi Cerita
          </h2>
          <p className="text-[#5A3E36]/80 text-sm sm:text-base max-w-2xl mx-auto transition-opacity duration-700">
            Jelajahi kisah-kisah rakyat yang membentuk identiti budaya Malaysia.
          </p>
        </div>

        {/* Render stories from JSON */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-6xl mx-auto">
          {stories.map((story) => (
            <div
              key={story.id}
              className="flex flex-col rounded-2xl border border-[#D4A373] bg-[#FFF7E6] overflow-hidden shadow-md hover:shadow-lg transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Cover Image */}
              <div className="relative w-full h-44 sm:h-48 md:h-56 overflow-hidden">
                <img
                  src={story.cover || "/images/default-cover.webp"}
                  alt={story.title}
                  loading="lazy"
                  className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Card Content */}
              <div className="flex flex-col flex-1 p-4 sm:p-6 text-center sm:text-left">
                <h3 className="text-lg sm:text-xl font-semibold mb-2">{story.title}</h3>
                <p className="text-[#5A3E36]/80 mb-4 text-sm sm:text-base leading-relaxed">
                  Cerita menarik dari warisan rakyat Malaysia.
                </p>
                <div className="mt-auto">
                  <Button
                    className="w-full sm:w-auto text-sm px-4 py-2 bg-[#D4A373] text-[#5A3E36] hover:bg-[#D97B29] hover:text-[#FFF7E6] transition-colors duration-300"
                    onClick={() => (window.location.href = `/${story.slug}`)}
                  >
                    Baca Sekarang
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 w-full bg-[#3E2A24] text-[#EED9C4] text-center py-6 mt-auto transition-all duration-500 px-4">
        <p className="text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
          © {new Date().getFullYear()} <strong>Cerita Rakyat Kita</strong> — Menyemai warisan melalui kisah.
        </p>
      </footer>
    </main>
  );
}
