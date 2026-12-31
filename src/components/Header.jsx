import { Search, UtensilsCrossed } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/businessConfig";

export function Header({ searchQuery, onSearchChange }) {
  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-4xl mx-auto px-page-margin md:px-gutter-lg py-gutter-sm md:py-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-10 h-10 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
            <UtensilsCrossed className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col min-w-0">
            <h1 className="font-headline text-[20px] font-bold text-on-surface leading-tight tracking-tight">
              {BUSINESS_CONFIG.name}
            </h1>
            <p className="font-body text-[12px] text-on-surface-variant">
              {BUSINESS_CONFIG.tagline}
            </p>
          </div>
        </div>

        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="relative flex items-center w-full"
        >
          <Search
            className="w-4 h-4 text-on-surface-variant absolute left-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Cari paket catering"
            placeholder={BUSINESS_CONFIG.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2 rounded-md bg-surface-container-low border border-outline-variant text-[14px] text-on-surface placeholder:text-on-surface-variant focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
          />
        </form>
      </div>
    </header>
  );
}