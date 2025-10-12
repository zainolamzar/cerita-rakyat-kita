"use client";

import stories from "@/data/stories.json";
import KoleksiHeader from "@/components/KoleksiHeader";
import KoleksiOriginSection from "@/components/KoleksiOrigin";

export default function KoleksiPage() {
  // Group stories by their origin
  const groupedStories = stories.reduce((groups, story) => {
    const origin = story.origin || "Lain-lain";
    if (!groups[origin]) groups[origin] = [];
    groups[origin].push(story);
    return groups;
  }, {} as Record<string, typeof stories>);

  return (
    <main className="min-h-screen bg-[#FFF7E6] text-[#5A3E36] px-4 sm:px-8 py-10 transition-colors duration-700">
      <KoleksiHeader />

      <div className="max-w-6xl mx-auto space-y-12">
        {Object.entries(groupedStories).map(([origin, stories]) => (
          <KoleksiOriginSection key={origin} origin={origin} stories={stories} />
        ))}
      </div>
    </main>
  );
}
