import { FaRotateLeft, FaSliders, FaStar } from "react-icons/fa6";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { resetQuery, setQuery } from "../features/hotels/hotelSlice";
import { RATING_OPTIONS, SORT_OPTIONS } from "../utils/constants";

const SearchSection = () => {
  const dispatch = useAppDispatch();
  const { query } = useAppSelector((state) => state.hotels);

  return (
    <div className="sticky top-20 z-30 -mt-12 mb-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-4 shadow-lg shadow-ink/5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink shrink-0">
            <FaSliders className="text-brand-primary" />
            Filters
          </div>

          <div className="grid flex-1 gap-3 sm:grid-cols-2">
            <div className="relative">
              <FaStar className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-amber text-xs" />
              <select
                value={query.rating_min ?? ""}
                onChange={(e) =>
                  dispatch(
                    setQuery({
                      rating_min: e.target.value
                        ? Number(e.target.value)
                        : undefined,
                      skip: 0,
                    })
                  )
                }
                className="w-full appearance-none rounded-xl border border-line bg-surface py-3 pl-9 pr-4 text-xs font-medium text-ink outline-none transition focus:border-brand-primary"
              >
                {RATING_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={query.ordering ?? ""}
              onChange={(e) =>
                dispatch(setQuery({ ordering: e.target.value, skip: 0 }))
              }
              className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-xs font-medium text-ink outline-none transition focus:border-brand-primary"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => dispatch(resetQuery())}
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl border border-line px-4 py-3 text-xs font-semibold text-ink-light transition hover:border-brand-accent hover:text-brand-accent-dark"
          >
            <FaRotateLeft className="text-xs" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchSection;
