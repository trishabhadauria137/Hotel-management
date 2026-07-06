import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaLocationDot, FaStar } from "react-icons/fa6";

import Layout from "../components/layout/Layout";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchHotelById } from "../features/hotels/hotelSlice";
import { formatPrice, formatRating } from "../utils/helpers";

const HotelDetails = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { selectedHotel, loading, error } = useAppSelector((state) => state.hotels);

  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    if (id) {
      dispatch(fetchHotelById(Number(id)));
    }
  }, [dispatch, id]);

  useEffect(() => {
    setActivePhoto(0);
  }, [selectedHotel?.id]);

  if (loading) {
    return (
      <Layout>
        <Loader label="Loading hotel details..." />
      </Layout>
    );
  }

  if (error || !selectedHotel) {
    return (
      <Layout>
        <div className="mx-auto max-w-3xl px-6 py-20">
          <EmptyState
            title={error ? "Something went wrong" : "Hotel not found"}
            description={error ?? "This hotel may have been removed or the link is incorrect."}
            action={
              <Link to="/">
                <Button variant="secondary">Back to Hotels</Button>
              </Link>
            }
          />
        </div>
      </Layout>
    );
  }

  const gallery = [selectedHotel.thumbnail, ...(selectedHotel.photos ?? [])];

  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-brand-primary hover:text-brand-primary"
        >
          <FaArrowLeft className="text-xs" />
          Back to Hotels
        </Link>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Gallery */}
          <div>
            <div className="overflow-hidden rounded-2xl border border-line shadow-sm">
              <img
                src={gallery[activePhoto]}
                alt={selectedHotel.name}
                className="h-[420px] w-full object-cover"
              />
            </div>

            {gallery.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
                {gallery.slice(0, 5).map((photo, index) => (
                  <button
                    key={index}
                    onClick={() => setActivePhoto(index)}
                    className={`overflow-hidden rounded-xl border-2 transition ${
                      activePhoto === index
                        ? "border-brand-primary"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={photo} alt="" className="h-16 w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-6">
              <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
                {selectedHotel.name}
              </h1>

              <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-white">
                <FaStar className="text-brand-amber" />
                <span className="font-display font-bold">
                  {formatRating(selectedHotel.rating)}
                </span>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2 text-sm font-medium text-ink-light">
              <FaLocationDot className="text-brand-primary/60" />
              {selectedHotel.location}
            </div>

            <div className="mt-6 rounded-2xl bg-white border border-line p-6">
              <span className="text-xs font-semibold uppercase tracking-wide text-ink-light">
                Price per night
              </span>
              <p className="mt-1 font-display text-4xl font-bold text-brand-primary">
                {formatPrice(selectedHotel.price)}
              </p>
            </div>

            <div className="mt-6">
              <h2 className="mb-2 font-display text-lg font-semibold text-ink">
                About this property
              </h2>
              <p className="text-sm leading-relaxed text-ink-light">
                {selectedHotel.description}
              </p>
            </div>

            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="mt-8 inline-flex items-center justify-center rounded-xl bg-brand-accent px-8 py-4 text-sm font-semibold text-white shadow-md shadow-brand-accent/30 transition hover:bg-brand-accent-dark"
            >
              Book This Stay
            </a>
          </div>
        </div>

        {/* Gallery grid */}
        {selectedHotel.photos?.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 font-display text-2xl font-bold text-ink">
              Photo Gallery
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {selectedHotel.photos.map((photo, index) => (
                <img
                  key={index}
                  src={photo}
                  alt={`${selectedHotel.name} ${index + 1}`}
                  loading="lazy"
                  className="h-48 w-full rounded-xl border border-line object-cover transition duration-300 hover:scale-[1.02]"
                />
              ))}
            </div>
          </div>
        )}
      </section>
    </Layout>
  );
};

export default HotelDetails;
