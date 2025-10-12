export default function Footer() {
  return (
    <footer className="relative z-10 w-full bg-[#3E2A24] text-[#EED9C4] text-center py-6 mt-auto transition-all duration-500 px-4">
      <p className="text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
        © {new Date().getFullYear()} <strong>Cerita Rakyat Kita</strong> — Menyemai warisan melalui kisah.
      </p>
    </footer>
  );
}
