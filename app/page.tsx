import { Button } from "@/components/ui/button";
import { BookOpenIcon } from "@/components/ui/BookOpenIcon";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#5A3E36] text-[#FFF7E6] px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[url('/batik-pattern.webp')] bg-cover bg-center opacity-10" />

      <div className="relative z-10 text-center max-w-2xl w-full">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif mb-4 leading-tight">
          Cerita Rakyat Kita
        </h1>

        <p className="mx-auto mb-8 text-base sm:text-lg text-[#EED9C4] px-2 sm:px-4">
          Kenali dan pelajari cerita rakyat Malaysia yang kaya dan beragam.
        </p>

        <div className="flex justify-center">
          <Button className="flex items-center text-sm sm:text-base px-5 sm:px-6 py-2.5 sm:py-3">
            <BookOpenIcon className="mr-2 h-5 w-5 sm:h-6 sm:w-6" />
            Mula Membaca
          </Button>
        </div>
      </div>
    </main>
  );
}
