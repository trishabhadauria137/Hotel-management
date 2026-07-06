import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPrevious(): void;
  onNext(): void;
}

const Pagination = ({ page, totalPages, onPrevious, onNext }: PaginationProps) => {
  return (
    <div className="mt-12 flex items-center justify-center gap-3">
      <button
        disabled={page === 1}
        onClick={onPrevious}
        className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-3 text-sm font-semibold text-ink transition-all duration-200 enabled:hover:border-brand-primary enabled:hover:text-brand-primary disabled:opacity-30"
      >
        <FaChevronLeft className="text-xs" />
        Prev
      </button>

      <span className="rounded-xl bg-surface-alt px-4 py-3 text-sm font-semibold text-ink-light">
        Page {page} of {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={onNext}
        className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-3 text-sm font-semibold text-ink transition-all duration-200 enabled:hover:border-brand-primary enabled:hover:text-brand-primary disabled:opacity-30"
      >
        Next
        <FaChevronRight className="text-xs" />
      </button>
    </div>
  );
};

export default Pagination;
