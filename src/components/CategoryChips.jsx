import { BUSINESS_CONFIG } from "../config/businessConfig";

export function CategoryChips({ activeCategory, onSelectCategory }) {
  return (
    <nav
      aria-label="Kategori paket catering"
      className="-mx-page-margin px-page-margin md:mx-0 md:px-0 overflow-x-auto no-scrollbar"
    >
      <div className="flex items-center gap-gutter-sm py-gutter-xs">
        {BUSINESS_CONFIG.categories.map((category) => {
          const isSelected = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectCategory(category)}
              className={`inline-flex items-center justify-center px-4 py-2 rounded-full border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isSelected
                  ? "bg-primary text-on-primary border-primary focus-visible:ring-offset-2"
                  : "bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-surface-container-low"
              }`}
            >
              <span className="font-label text-[12px] font-bold tracking-[0.2px]">
                {category}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}