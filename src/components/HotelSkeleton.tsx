const HotelSkeleton = () => {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-line bg-white">
      <div className="h-52 bg-surface-alt" />
      <div className="space-y-3 p-5">
        <div className="h-5 w-2/3 rounded bg-surface-alt" />
        <div className="h-3.5 w-1/3 rounded bg-surface-alt" />
        <div className="space-y-2">
          <div className="h-3.5 rounded bg-surface-alt" />
          <div className="h-3.5 w-4/5 rounded bg-surface-alt" />
        </div>
        <div className="mt-4 h-11 rounded-xl bg-surface-alt" />
      </div>
    </div>
  );
};

export default HotelSkeleton;
