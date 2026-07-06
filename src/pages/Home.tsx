import { useEffect } from "react";
import Layout from "../components/layout/Layout";
import Hero from "../components/hero/Hero";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchHotels, setQuery } from "../features/hotels/hotelSlice";
import SearchSection from "../components/SearchSection";
import HotelGrid from "../components/hotel/HotelGrid";
import Pagination from "../components/hotel/Pagination";
import { getPageFromSkip, getTotalPages } from "../utils/helpers";
import { PAGE_SIZE } from "../utils/constants";

const Home = () => {
  const dispatch = useAppDispatch();
  const { query, total, hotels, loading } = useAppSelector((state) => state.hotels);

  useEffect(() => {
    dispatch(fetchHotels(query));
  }, [dispatch, query]);

  const limit = query.limit ?? PAGE_SIZE;
  const currentPage = getPageFromSkip(query.skip ?? 0, limit);
  const totalPages = getTotalPages(total, limit);

  const handlePrevious = () => {
    if (currentPage === 1) return;
    dispatch(setQuery({ skip: (query.skip ?? 0) - limit }));
  };

  const handleNext = () => {
    if (currentPage === totalPages) return;
    dispatch(setQuery({ skip: (query.skip ?? 0) + limit }));
  };

  return (
    <Layout>
      <Hero />

      <SearchSection />

      <section id="hotels" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Explore Hotels
            </h2>
            <p className="mt-1 text-sm font-medium text-ink-light">
              {loading ? "Searching..." : `${hotels.length} properties found`}
            </p>
          </div>
        </div>

        <HotelGrid />

        {!loading && hotels.length > 0 && (
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            onPrevious={handlePrevious}
            onNext={handleNext}
          />
        )}
      </section>
    </Layout>
  );
};

export default Home;
