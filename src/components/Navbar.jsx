import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "FRAMES", to: "/store" },
  { label: "ABOUT", to: "/about" },
  { label: "CONTACT", to: "/contact" },
];

export default function Navbar({
  brandName = "KELLY VISION",
  links = NAV_LINKS,
  scrollThreshold = 40,
}) {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > scrollThreshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollThreshold]);

  // On Home at top: transparent over hero with white text.
  // On inner pages (/store, /buy, etc.) or when scrolled: crisp warm-white bar with dark stone text.
  const isSolidSurface = !isHome || scrolled || menuOpen;

  const headerClasses = isSolidSurface
    ? "bg-[#FAF8F5]/95 text-stone-900 border-b border-stone-200/80 backdrop-blur-xs"
    : "bg-transparent text-white";

  const linkClasses = isSolidSurface
    ? "text-stone-700 hover:text-stone-950"
    : "text-white/90 hover:text-white";

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 w-full transition-colors duration-300 ${headerClasses}`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Brand Mark */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-xs sm:text-sm font-medium uppercase tracking-[0.26em] shrink-0"
        >
          {brandName}
        </Link>

        {/* Desktop Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={closeMenu}
              className={`text-[11px] font-medium uppercase tracking-[0.22em] transition-colors ${linkClasses}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="md:hidden p-2 -mr-2 cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Responsive Mobile Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-stone-200/80 bg-[#FAF8F5] text-stone-900 px-5 py-5 space-y-2"
        >
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={closeMenu}
              className="block py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-stone-800 hover:text-stone-950 border-b border-stone-200/60 last:border-b-0"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}