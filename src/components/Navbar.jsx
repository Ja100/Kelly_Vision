export default function Navbar({ brandName = "KELLY VISION" }) {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur border-b border-stone-200/70">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="text-lg font-semibold tracking-[0.2em]">
          {brandName}
        </a>

        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-8 text-sm tracking-wide"
        >
          <a href="#home" className="hover:opacity-60 transition-opacity">
            Home
          </a>
          <a
            href="#collections"
            className="hover:opacity-60 transition-opacity"
          >
            Store
          </a>
          <a href="about" className="hover:opacity-60 transition-opacity">
            About
          </a>
          <a href="#footer" className="hover:opacity-60 transition-opacity">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
