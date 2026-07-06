export const CITIES = [
  "Ahmedabad",
  "Bengaluru",
  "Chennai",
  "Delhi",
  "Goa",
  "Gurgaon",
  "Hyderabad",
  "Jaipur",
  "Kolkata",
  "Mumbai",
  "Noida",
  "Pune",
] as const;

export const RATING_OPTIONS = [
  { label: "Any rating", value: "" },
  { label: "5 ★ only", value: "5" },
  { label: "4 ★ & up", value: "4" },
  { label: "3 ★ & up", value: "3" },
  { label: "2 ★ & up", value: "2" },
  { label: "1 ★ & up", value: "1" },
] as const;

export const SORT_OPTIONS = [
  { label: "Recommended", value: "" },
  { label: "Price: Low to High", value: "price" },
  { label: "Price: High to Low", value: "-price" },
  { label: "Rating: Low to High", value: "rating" },
  { label: "Rating: High to Low", value: "-rating" },
] as const;

export const PAGE_SIZE = 12;
