import { FaBed } from "react-icons/fa6";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import HotelCard from "./HotelCard";
import HotelSkeleton from "../HotelSkeleton";
import EmptyState from "../common/EmptyState";
import Button from "../common/Button";
import { resetQuery } from "../../features/hotels/hotelSlice";

const HotelGrid = () => {
  const dispatch = useAppDispatch();
  const { hotels, loading, error } = useAppSelector((state) => state.hotels);

  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <HotelSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        title="Something went wrong"
        description={error}
        icon={<FaBed />}
      />
    );
  }

  if (!hotels.length) {
    return (
      <EmptyState
        icon={<FaBed />}
        title="No hotels match your filters"
        description="Try widening your search — reset filters or explore a different city."
        action={
          <Button variant="secondary" onClick={() => dispatch(resetQuery())}>
            Reset Filters
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  );
};

export default HotelGrid;
