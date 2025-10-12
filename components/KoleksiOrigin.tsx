import KoleksiCard from "./KoleksiCard";

interface Story {
  id: number;
  title: string;
  slug: string;
  origin: string;
  description: string;
  cover?: string;
}

export default function KoleksiOriginSection({
  origin,
  stories,
}: {
  origin: string;
  stories: Story[];
}) {
  return (
    <section>
      {/* Origin Title */}
      <h2 className="text-2xl sm:text-3xl font-serif mb-6 border-b border-[#D4A373]/40 pb-2">
        {origin}
      </h2>

      {/* Responsive Layout */}
      <div className="flex flex-col gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
        {stories.map((story) => (
          <KoleksiCard key={story.id} story={story} />
        ))}
      </div>
    </section>
  );
}
