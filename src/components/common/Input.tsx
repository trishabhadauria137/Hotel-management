import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  label?: string;
}

const Input = ({ icon, label, className = "", id, ...rest }: InputProps) => {
  return (
    <label className="block space-y-1.5" htmlFor={id}>
      {label && (
        <span className="text-xs font-semibold uppercase tracking-wide text-ink-light">
          {label}
        </span>
      )}
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/60">
            {icon}
          </span>
        )}
        <input
          id={id}
          className={`w-full rounded-xl border border-line bg-white py-3.5 text-sm text-ink placeholder-ink-light/50 outline-none transition focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10 ${icon ? "pl-11 pr-4" : "px-4"} ${className}`}
          {...rest}
        />
      </div>
    </label>
  );
};

export default Input;
