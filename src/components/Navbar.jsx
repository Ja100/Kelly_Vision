import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

export default function Navbar({ brandName = "OPTICA", scrollThreshold = 40 }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  const isHome = pathname === "/";
  const showColoredBar = !isHome || isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > scrollThreshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollThreshold]);

  const navLinkClass = ({ isActive }) =>
    `relative py-1 font-semibold transition-colors duration-300 ${
      isActive
        ? showColoredBar
          ? "text-[#C8A96E]"
          : "text-[#8B5E2B]"
        : showColoredBar
          ? "text-[#F5F2EB] hover:text-[#C8A96E]"
          : "text-[#141210] hover:text-[#8B5E2B]"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
        showColoredBar
          ? "bg-[#141210]/95 backdrop-blur-md border-b border-[#C8A96E]/30 shadow-md"
          : "bg-linear-to-b from-white/80 via-white/40 to-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          to="/"
          className={`text-lg font-bold tracking-[0.22em] transition-colors duration-300 ${
            showColoredBar ? "text-[#F5F2EB]" : "text-[#141210]"
          }`}
        >
          {brandName}
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-8 text-sm tracking-wide"
        >
          {[
            { to: "/", label: "Home", end: true },
            { to: "/store", label: "Store" },
            { to: "/about", label: "About" },
            { to: "/contact", label: "Contact" },
          ].map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={navLinkClass}>
              {({ isActive }) => (
                <>
                  {label}
                  {isActive && (
                    <span
                      className={`block h-0.5 w-full mt-0.5 rounded-full ${
                        showColoredBar ? "bg-[#C8A96E]" : "bg-[#8B5E2B]"
                      }`}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}