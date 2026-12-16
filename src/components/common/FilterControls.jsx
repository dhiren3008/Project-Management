import { ChevronDown, Search, X } from "lucide-react";

/**
 * Shared search input with a leading search icon and inline clear button.
 */
export const SearchInput = ({
  value,
  onChange,
  onClear,
  placeholder = "Search...",
  ariaLabel,
  className = "",
}) => {
  return (
    <div className={`relative ${className}`}>
      <Search className="h-4 w-4 text-[#0F1E33]/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={onChange}
        aria-label={ariaLabel || placeholder}
        placeholder={placeholder}
        className="w-full h-9 bg-white/80 rounded-lg border border-[#0F1E33]/15 pl-9 pr-8 text-sm text-[#0F1E33] placeholder:text-[#0F1E33]/45 focus:outline-none focus:ring-2 focus:ring-[#B8945B]"
      />
      {value && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#0F1E33]/45 hover:text-[#0F1E33] hover:bg-[#F4F0E8] transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};

/**
 * Shared select dropdown with normalized appearance and custom chevron icon.
 */
export const SelectField = ({
  value,
  onChange,
  ariaLabel,
  children,
  className = "",
}) => {
  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={onChange}
        aria-label={ariaLabel}
        className="w-full h-9 appearance-none bg-white/80 rounded-lg border border-[#0F1E33]/15 pl-3 pr-8 text-sm text-[#0F1E33] focus:outline-none focus:ring-2 focus:ring-[#B8945B] cursor-pointer"
      >
        {children}
      </select>
      <ChevronDown className="h-4 w-4 text-[#0F1E33]/50 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
    </div>
  );
};
