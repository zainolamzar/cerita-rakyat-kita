"use client";

import { Button } from "@/components/ui/button";
import stories from "@/data/stories.json";

export default function StoriesSection() {
  // Show only first 3 stories
  const visibleStories = stories.slice(0, 3);

  return (
    <section
      id="stories"
      className="relative z-10 w-full bg-[#FFF7E6] text-[#5A3E36] py-10 sm:py-14 px-3 sm:px-6 lg:px-8 transition-colors duration-700"
    >
      {/* Section Title */}
      <div className="max-w-6xl mx-auto text-center mb-8 sm:mb-10 px-2">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-2 sm:mb-3 transition-transform duration-500 hover:scale-105">
          Koleksi Cerita
        </h2>
        <p className="text-[#5A3E36]/80 text-sm sm:text-base max-w-2xl mx-auto transition-opacity duration-700">
          Jelajahi kisah-kisah rakyat yang membentuk identiti budaya Malaysia.
        </p>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
        {visibleStories.map((story) => (
          <div
            key={story.id}
            className="flex flex-col rounded-xl sm:rounded-2xl border border-[#D4A373] bg-[#FFF7E6] overflow-hidden shadow-sm hover:shadow-md transition-transform duration-300 hover:-translate-y-1"
          >
            {/* Cover Image */}
            <div className="relative w-full h-36 sm:h-44 md:h-52 overflow-hidden">
              <img
                src={story.cover || "/images/default-cover.webp"}
                alt={story.title}
                loading="lazy"
                className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Card Content */}
            <div className="flex flex-col flex-1 p-3 sm:p-5 text-center sm:text-left">
              <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2 line-clamp-1">
                {story.title}
              </h3>
              <p className="text-[#5A3E36]/80 mb-3 text-xs sm:text-sm leading-relaxed line-clamp-2">
                Cerita menarik dari warisan rakyat Malaysia.
              </p>
              <div className="mt-auto">
                <Button
                  className="w-full sm:w-auto text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 bg-[#D4A373] text-[#5A3E36] hover:bg-[#D97B29] hover:text-[#FFF7E6] transition-colors duration-300"
                  onClick={() => (window.location.href = `/kisah/${story.slug}`)}
                >
                  Baca Sekarang
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* See More Button */}
      <div className="text-center mt-8 sm:mt-10">
        <Button
          className="text-sm sm:text-base px-5 sm:px-6 py-2 sm:py-2.5 bg-[#D4A373] text-[#5A3E36] hover:bg-[#D97B29] hover:text-[#FFF7E6] transition-all duration-300"
          onClick={() => (window.location.href = "/koleksi")}
        >
          Lihat Lagi
        </Button>
      </div>
    </section>
  );
}
