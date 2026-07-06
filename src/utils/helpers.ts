export const formatPrice = (price: string | number): string => {
  const value = Number(price);
  if (Number.isNaN(value)) return String(price);
  return `₹${value.toLocaleString("en-IN")}`;
};

export const formatRating = (rating: number | string): string => {
  const value = Number(rating);
  if (Number.isNaN(value)) return String(rating);
  return value.toFixed(1);
};

export const getPageFromSkip = (skip: number, limit: number): number =>
  Math.floor(skip / limit) + 1;

export const getTotalPages = (total: number, limit: number): number =>
  Math.max(1, Math.ceil(total / limit));
