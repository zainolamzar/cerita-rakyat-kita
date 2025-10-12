"use client";

import { useRouter } from "next/navigation";
import { BookOpenIcon } from "lucide-react";

interface Story {
  id: number;
  title: string;
  slug: string;
  origin: string;
  description: string;
  cover?: string;
}

export default function KoleksiCard({ story }: { story: Story }) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/kisah/${story.slug}`);
  };

  return (
    <div
      onClick={handleClick}
      className="
        group cursor-pointer 
        flex flex-row sm:flex-col 
        rounded-xl sm:rounded-2xl 
        border border-[#D4A373]/60 bg-[#FFF7E6] 
        overflow-hidden shadow-sm hover:shadow-md 
        transition-all duration-300 hover:-translate-y-1 hover:shadow-lg
        focus-within:ring-2 focus-within:ring-[#D4A373]/70
      "
      tabIndex={0}
      role="button"
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      {/* Cover Image */}
      <div className="relative w-24 h-24 sm:w-full sm:h-48 md:h-56 flex-shrink-0 overflow-hidden">
        <img
          src={story.cover || "/images/default-cover.webp"}
          alt={story.title}
          loading="lazy"
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-3 sm:p-5 justify-between text-left">
        <div>
          <h3
            className="
              text-base sm:text-lg font-semibold mb-1 line-clamp-1 
              transition-colors duration-300 group-hover:text-[#D97B29]
            "
          >
            {story.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#5A3E36]/70">
            {story.description}
          </p>
        </div>

        <div className="flex items-center gap-2 mt-2 text-[#D4A373] group-hover:text-[#D97B29] transition-colors duration-300">
          <BookOpenIcon className="h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-300 group-hover:translate-x-1" />
          <span className="text-xs sm:text-sm">Baca Sekarang</span>
        </div>
      </div>
    </div>
  );
}
