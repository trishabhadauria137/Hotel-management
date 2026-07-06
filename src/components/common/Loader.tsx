interface LoaderProps {
  label?: string;
}

const Loader = ({ label = "Loading..." }: LoaderProps) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-4 border-brand-primary/15" />
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-brand-primary" />
      </div>
      <p className="text-sm font-medium text-ink-light">{label}</p>
    </div>
  );
};

export default Loader;
