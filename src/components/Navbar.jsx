import { Link, NavLink } from "react-router-dom";

const navItemClass = ({ isActive }) =>
  `transition-opacity ${
    isActive
      ? "opacity-100 underline underline-offset-4"
      : "opacity-80 hover:opacity-100"
  }`;

export default function Navbar({ brandName = "KELLY VISION" }) {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur border-b border-stone-200/70">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-lg font-semibold tracking-[0.2em]">
          {brandName}
        </Link>

        <nav aria-label="Primary Navigation" className="flex items-center gap-8 text-sm tracking-wide">
          <NavLink to="/" end className={navItemClass}>
            Home
          </NavLink>
          <NavLink to="/store" className={navItemClass}>
            Store
          </NavLink>
          <NavLink to="/about" className={navItemClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navItemClass}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}