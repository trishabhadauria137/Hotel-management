import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBed } from "react-icons/fa6";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-white/90 shadow-sm backdrop-blur-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-primary-light text-white shadow-md shadow-brand-primary/25">
            <FaBed size={18} />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold leading-none text-ink">
              Stayo
            </h1>
            <p className="text-[11px] font-medium leading-none text-ink-light mt-1">
              Hotels made simple
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-ink-light md:flex">
          <a href="#hotels" className="transition hover:text-brand-primary">
            Explore Hotels
          </a>
          
        </nav>

        <a
          href="#hotels"
          className="hidden rounded-xl bg-brand-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-accent/30 transition hover:bg-brand-accent-dark sm:inline-flex"
        >
          Find a Stay
        </a>
      </div>
    </header>
  );
};

export default Header;
