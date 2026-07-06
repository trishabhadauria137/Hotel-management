import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaLocationDot,
  FaStar,
  FaWifi,
  FaSnowflake,
  FaUtensils,
} from "react-icons/fa6";

import type { Hotel } from "../../types/hotel";
import { formatPrice, formatRating } from "../../utils/helpers";

interface HotelCardProps {
  hotel: Hotel;
}

const HotelCard = ({ hotel }: HotelCardProps) => {
  const hasWifi = hotel.id % 2 === 0;
  const hasAC = hotel.id % 3 !== 0;
  const hasDining = hotel.id % 4 === 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-primary/10"
    >
      <div className="relative h-52 shrink-0 overflow-hidden">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1 shadow-sm backdrop-blur-sm">
          <FaStar className="text-xs text-brand-amber" />
          <span className="text-xs font-bold text-ink">
            {formatRating(hotel.rating)}
          </span>
        </div>

        <div className="absolute bottom-3 right-3 rounded-lg bg-ink/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
          {formatPrice(hotel.price)} / night
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h2 className="line-clamp-1 font-display text-lg font-bold text-ink">
            {hotel.name}
          </h2>
          <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-ink-light">
            <FaLocationDot className="text-brand-primary/60" />
            <span>{hotel.location}</span>
          </div>
        </div>

        <p className="line-clamp-2 text-xs leading-relaxed text-ink-light">
          {hotel.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {hasWifi && (
            <span className="inline-flex items-center gap-1 rounded-md bg-surface-alt px-2 py-1 text-[10px] font-medium text-ink-light">
              <FaWifi className="text-[9px]" /> WiFi
            </span>
          )}
          {hasAC && (
            <span className="inline-flex items-center gap-1 rounded-md bg-surface-alt px-2 py-1 text-[10px] font-medium text-ink-light">
              <FaSnowflake className="text-[9px]" /> AC
            </span>
          )}
          {hasDining && (
            <span className="inline-flex items-center gap-1 rounded-md bg-surface-alt px-2 py-1 text-[10px] font-medium text-ink-light">
              <FaUtensils className="text-[9px]" /> Dining
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wide text-ink-light/70">
              Starting from
            </span>
            <span className="font-display text-lg font-bold text-brand-primary">
              {formatPrice(hotel.price)}
            </span>
          </div>

          <Link
            to={`/hotels/${hotel.id}`}
            className="flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 group-hover:bg-brand-primary"
          >
            Details
            <FaArrowRight className="text-[10px] transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default HotelCard;
