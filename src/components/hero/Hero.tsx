import { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import { FaMagnifyingGlass, FaStar } from "react-icons/fa6";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { setQuery } from "../../features/hotels/hotelSlice";
import { CITIES } from "../../utils/constants";

const Hero = () => {
  const dispatch = useAppDispatch();
  const { query } = useAppSelector((state) => state.hotels);

  const [search, setSearch] = useState(query.search ?? "");
  const [debouncedSearch] = useDebounce(search, 500);

  useEffect(() => {
    dispatch(setQuery({ search: debouncedSearch, skip: 0 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  useEffect(() => {
    setSearch(query.search ?? "");
  }, [query.search]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-primary-dark via-brand-primary to-brand-primary-light pb-24 pt-16 md:pt-24">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-10 h-72 w-72 rounded-full bg-brand-accent/30 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#ffffff14_1px,transparent_1px)] bg-[size:26px_26px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
          <FaStar className="text-xs text-brand-amber" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-white/90">
            800+ verified stays across India
          </span>
        </div>

        <h1 className="mt-6 max-w-2xl font-display text-4xl font-bold leading-tight text-white md:text-5xl">
          Find a stay you'll{" "}
          <span className="text-brand-accent">actually love</span>
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 md:text-base">
          Compare price, location and guest ratings across 18 cities — filter
          the noise out and book with confidence.
        </p>

        {/* Search card */}
        <div className="mt-10 rounded-2xl bg-white p-3 shadow-2xl shadow-black/20 md:p-4">
          <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_auto] md:items-stretch">
            <div className="relative flex items-center rounded-xl border border-line px-4">
              <FaMagnifyingGlass className="mr-3 shrink-0 text-brand-primary/50" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search hotel name, e.g. Radisson"
                className="w-full py-3.5 text-sm text-ink outline-none placeholder-ink-light/50"
              />
            </div>

            <select
              value={query.location ?? ""}
              onChange={(e) =>
                dispatch(setQuery({ location: e.target.value, skip: 0 }))
              }
              className="w-full rounded-xl border border-line px-4 py-3.5 text-sm text-ink outline-none transition focus:border-brand-primary"
            >
              <option value="">Any city</option>
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            <a
              href="#hotels"
              className="flex items-center justify-center gap-2 rounded-xl bg-brand-accent px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-brand-accent/30 transition hover:bg-brand-accent-dark"
            >
              <FaMagnifyingGlass className="text-xs" />
              Search
            </a>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-10 grid max-w-xl grid-cols-3 gap-6 text-white">
          <div>
            <p className="font-display text-2xl font-bold md:text-3xl">800+</p>
            <p className="text-[11px] font-medium uppercase tracking-wide text-white/60">
              Verified hotels
            </p>
          </div>
          <div className="border-x border-white/15 pl-6">
            <p className="font-display text-2xl font-bold md:text-3xl">18</p>
            <p className="text-[11px] font-medium uppercase tracking-wide text-white/60">
              Cities covered
            </p>
          </div>
          <div className="pl-6">
            <p className="font-display text-2xl font-bold md:text-3xl">4.8★</p>
            <p className="text-[11px] font-medium uppercase tracking-wide text-white/60">
              Avg. guest score
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
