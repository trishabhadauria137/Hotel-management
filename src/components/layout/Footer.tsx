import { FaBed, FaEnvelope, FaGithub, FaLocationDot } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="border-t border-line bg-ink text-white/70">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-primary-light/20 text-brand-primary-light">
                <FaBed size={16} />
              </div>
              <span className="font-display text-lg font-bold text-white">
                Stayo
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Search, filter and compare verified hotels across India by
              price, location and rating — all in one place.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/40">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#hotels" className="transition hover:text-brand-accent">
                  Browse Hotels
                </a>
              </li>
              <li>
               
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/40">
              Get in Touch
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <FaLocationDot className="text-brand-accent" /> Across India
              </li>
              <li className="flex items-center gap-2.5">
                <FaEnvelope className="text-brand-accent" /> hello@stayo.app
              </li>
              
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} Stayo. Built for a college project —
          powered by the Demo Hotels API.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
